// Edge Function: menyelesaikan satu sesi asesmen di server.
// Deploy: supabase functions deploy proses-asesmen
// Panggil dari aplikasi: supabase.functions.invoke('proses-asesmen', { body: { sesi_id } })
// BELUM DIUJI di lingkungan Supabase; mesin yang dipanggilnya sudah diuji (npm test).
import { createClient } from 'npm:@supabase/supabase-js@2';
import { prosesAsesmen } from '../_shared/engine/index.ts';
import type { Archetype, BlokNarasi, KumpulanKunci, RingkasanHasil, SoalMesin } from '../_shared/engine/index.ts';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ galat: 'Gunakan POST' }, 405);

  const url = Deno.env.get('SUPABASE_URL')!;
  const pengguna = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  });
  const { data: u, error: eu } = await pengguna.auth.getUser();
  if (eu || !u.user) return json({ galat: 'Harus login' }, 401);
  const uid = u.user.id;

  const { sesi_id } = await req.json().catch(() => ({}));
  if (typeof sesi_id !== 'string') return json({ galat: 'sesi_id wajib diisi' }, 400);

  // Service role: membaca kunci soal dan menulis hasil. Kunci ini tidak pernah keluar dari fungsi.
  const db = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  const { data: sesi } = await db.from('sesi_asesmen').select('id, pengguna_id, status').eq('id', sesi_id).maybeSingle();
  if (!sesi || sesi.pengguna_id !== uid) return json({ galat: 'Sesi tidak ditemukan' }, 404);
  if (sesi.status !== 'BERJALAN') return json({ galat: 'Sesi sudah selesai' }, 409);

  const [profil, jawaban, soal, kunci, narasi, terakhir] = await Promise.all([
    db.from('profil').select('nama_tampil, archetype_pilihan').eq('id', uid).single(),
    db.from('jawaban_asesmen').select('soal_id, pilihan, posisi, waktu_jawab_ms').eq('sesi_id', sesi_id),
    db.from('soal').select('id, nomor, jenis, pilihan').in('jenis', ['PETA_DIRI', 'NALAR', 'EMOSI', 'MAKNA']),
    db.from('kunci_soal').select('soal_id, kunci'),
    db.from('blok_narasi').select('jenis, kode, archetype, tingkat, varian, teks, versi').order('versi', { ascending: false }),
    db.from('hasil_asesmen').select('ringkasan').eq('pengguna_id', uid).order('dibuat_pada', { ascending: false }).limit(1),
  ]);
  for (const r of [profil, jawaban, soal, kunci, narasi, terakhir]) {
    if (r.error) return json({ galat: 'Gagal membaca data', rincian: r.error.message }, 500);
  }

  const versiNarasi: string = narasi.data![0]?.versi;
  if (!versiNarasi) return json({ galat: 'Blok narasi belum diimpor (jalankan seed)' }, 500);
  const kumpulanKunci: KumpulanKunci = Object.fromEntries(kunci.data!.map((k) => [k.soal_id, k.kunci]));

  const hasil = prosesAsesmen({
    sesiId: sesi_id,
    namaTampil: profil.data!.nama_tampil,
    avatar: (profil.data!.archetype_pilihan as Archetype | null) ?? null,
    soal: soal.data! as SoalMesin[],
    kunci: kumpulanKunci,
    jawaban: jawaban.data!.map((j) => ({ soalId: j.soal_id, pilihan: j.pilihan, posisi: j.posisi, waktuJawabMs: j.waktu_jawab_ms })),
    narasi: narasi.data!.filter((b) => b.versi === versiNarasi) as BlokNarasi[],
    versiNarasi,
    sebelumnya: (terakhir.data?.[0]?.ringkasan as RingkasanHasil | undefined) ?? null,
  });
  if (!hasil.ok) return json({ galat: 'Jawaban belum lengkap atau tidak sah', rincian: hasil.galat }, 422);
  const h = hasil.hasil;

  const { error: ei } = await db.from('hasil_asesmen').insert({
    sesi_id,
    pengguna_id: uid,
    skor: h.skor,
    utama: h.tipe.utama,
    pendamping: h.tipe.pendamping,
    area_tumbuh: h.tipe.areaTumbuh,
    tingkat_barometer: h.tingkatBarometer,
    narasi: h.narasi,
    hasil: h,
    ringkasan: h.ringkasan,
    bendera_kualitas: h.bendera,
    versi_mesin: h.versiMesin,
    versi_narasi: h.versiNarasi,
  });
  if (ei) return json({ galat: 'Gagal menyimpan hasil', rincian: ei.message }, 500);

  const { error: es } = await db.from('sesi_asesmen').update({ status: 'SELESAI', selesai: h.ringkasan.selesaiPada }).eq('id', sesi_id);
  if (es) return json({ galat: 'Hasil tersimpan, status sesi gagal diperbarui', rincian: es.message }, 500);

  return json({ hasil: h });
});
