// Membuat supabase/seed.sql dari berkas JSON di folder data/.
// Jalankan: npm run seed
// Soal dan kunci sengaja ditulis ke tabel berbeda (kunci_soal tidak bisa dibaca peserta).
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface DataSeed {
  kelas: { kode: string; nama: string; urutan: number; durasi_minggu: number; syarat_lulus: unknown }[];
  lencana: { kode: string; nama: string; syarat: unknown }[];
  kebiasaan: {
    kode: string; kelas: string; minggu: number | null; jenis: string;
    archetype: string | null; teks: string; cara_menandai: string | null;
  }[];
  soal: {
    id: string; nomor: number; jenis: string; kelompok: string; kelas: string | null; sesi: number | null;
    teks: string; pilihan: unknown; acak: boolean; gambar: string | null; gambar_alt: string | null;
  }[];
  kunci: Record<string, unknown>;
  narasi: { versi: string; blok: { jenis: string; kode: string; archetype: string | null; tingkat: string | null; varian: number; teks: string; asal: string }[] };
}

export const sqlStr = (s: string): string => `'${s.replaceAll("'", "''")}'`;
const sqlNullStr = (s: string | null): string => (s === null ? 'null' : sqlStr(s));
const sqlNullNum = (n: number | null): string => (n === null ? 'null' : String(n));
const sqlJson = (v: unknown): string => `${sqlStr(JSON.stringify(v))}::jsonb`;
const idKelas = (kode: string | null): string => (kode === null ? 'null' : `(select id from public.kelas where kode = ${sqlStr(kode)})`);

export function buatSeedSql(d: DataSeed): string {
  const out: string[] = [];
  out.push('-- Dihasilkan oleh scripts/buat-seed.ts dari folder data/. Jangan diedit manual; ubah JSON lalu jalankan `npm run seed`.');
  out.push('begin;', '');

  out.push('-- Kelas');
  out.push('insert into public.kelas (kode, nama, urutan, durasi_minggu, syarat_lulus) values');
  out.push(d.kelas.map((k) => `  (${sqlStr(k.kode)}, ${sqlStr(k.nama)}, ${k.urutan}, ${k.durasi_minggu}, ${sqlJson(k.syarat_lulus)})`).join(',\n'));
  out.push('on conflict (kode) do update set nama = excluded.nama, urutan = excluded.urutan,',
    '  durasi_minggu = excluded.durasi_minggu, syarat_lulus = excluded.syarat_lulus;', '');

  out.push('-- Lencana');
  out.push('insert into public.lencana (kode, nama, syarat) values');
  out.push(d.lencana.map((l) => `  (${sqlStr(l.kode)}, ${sqlStr(l.nama)}, ${sqlJson(l.syarat)})`).join(',\n'));
  out.push('on conflict (kode) do update set nama = excluded.nama, syarat = excluded.syarat;', '');

  out.push('-- Kebiasaan');
  out.push('insert into public.kebiasaan (kode, kelas_id, minggu, jenis, archetype, teks, cara_menandai) values');
  out.push(d.kebiasaan.map((k) =>
    `  (${sqlStr(k.kode)}, ${idKelas(k.kelas)}, ${sqlNullNum(k.minggu)}, ${sqlStr(k.jenis)}, ${sqlNullStr(k.archetype)}, ${sqlStr(k.teks)}, ${sqlNullStr(k.cara_menandai)})`).join(',\n'));
  out.push('on conflict (kode) do update set kelas_id = excluded.kelas_id, minggu = excluded.minggu, jenis = excluded.jenis,',
    '  archetype = excluded.archetype, teks = excluded.teks, cara_menandai = excluded.cara_menandai;', '');

  out.push('-- Soal (tanpa kunci)');
  out.push('insert into public.soal (id, nomor, jenis, kelompok, kelas_id, sesi, teks, pilihan, acak, gambar, gambar_alt) values');
  out.push(d.soal.map((s) =>
    `  (${sqlStr(s.id)}, ${s.nomor}, ${sqlStr(s.jenis)}, ${sqlStr(s.kelompok)}, ${idKelas(s.kelas)}, ${sqlNullNum(s.sesi)}, ${sqlStr(s.teks)}, ${sqlJson(s.pilihan)}, ${s.acak}, ${sqlNullStr(s.gambar)}, ${sqlNullStr(s.gambar_alt)})`).join(',\n'));
  out.push('on conflict (id) do update set nomor = excluded.nomor, jenis = excluded.jenis, kelompok = excluded.kelompok,',
    '  kelas_id = excluded.kelas_id, sesi = excluded.sesi, teks = excluded.teks, pilihan = excluded.pilihan,',
    '  acak = excluded.acak, gambar = excluded.gambar, gambar_alt = excluded.gambar_alt;', '');

  out.push('-- Kunci soal (hanya dibaca server)');
  out.push('insert into public.kunci_soal (soal_id, kunci) values');
  out.push(Object.entries(d.kunci).map(([id, k]) => `  (${sqlStr(id)}, ${sqlJson(k)})`).join(',\n'));
  out.push('on conflict (soal_id) do update set kunci = excluded.kunci;', '');

  out.push(`-- Blok narasi versi ${d.narasi.versi}`);
  out.push(`delete from public.blok_narasi where versi = ${sqlStr(d.narasi.versi)};`);
  out.push('insert into public.blok_narasi (jenis, kode, archetype, tingkat, varian, teks, versi, asal) values');
  out.push(d.narasi.blok.map((b) =>
    `  (${sqlStr(b.jenis)}, ${sqlStr(b.kode)}, ${sqlNullStr(b.archetype)}, ${sqlNullStr(b.tingkat)}, ${b.varian}, ${sqlStr(b.teks)}, ${sqlStr(d.narasi.versi)}, ${sqlStr(b.asal)})`).join(',\n') + ';');
  out.push('', 'commit;', '');
  return out.join('\n');
}

export function muatData(): DataSeed {
  const baca = (n: string) => JSON.parse(readFileSync(new URL(`../data/${n}.json`, import.meta.url), 'utf8'));
  return {
    kelas: baca('kelas').kelas,
    lencana: baca('lencana').lencana,
    kebiasaan: baca('kebiasaan').kebiasaan,
    soal: baca('soal').soal,
    kunci: baca('kunci').kunci,
    narasi: baca('narasi'),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const tujuan = new URL('../supabase/seed.sql', import.meta.url);
  writeFileSync(tujuan, buatSeedSql(muatData()), 'utf8');
  console.log(`Ditulis: ${fileURLToPath(tujuan)}`);
}
