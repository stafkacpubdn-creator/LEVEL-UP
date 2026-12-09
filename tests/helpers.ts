import { readFileSync } from 'node:fs';
import { URUTAN_ARCHETYPE } from '../supabase/functions/_shared/engine/index.ts';
import type { Archetype, BlokNarasi, Jawaban, KumpulanKunci, SoalMesin } from '../supabase/functions/_shared/engine/index.ts';

function baca<T>(nama: string): T {
  return JSON.parse(readFileSync(new URL(`../data/${nama}.json`, import.meta.url), 'utf8')) as T;
}

export interface SoalJson {
  id: string; nomor: number; jenis: SoalMesin['jenis']; kelompok: string; kelas: string | null; sesi: number | null;
  teks: string; pilihan: { id: string; teks: string }[]; acak: boolean; gambar: string | null; gambar_alt: string | null;
}

export const SOAL_JSON = baca<{ versi: string; soal: SoalJson[] }>('soal').soal;
export const KUNCI = baca<{ versi: string; kunci: KumpulanKunci }>('kunci').kunci;
export const NARASI_JSON = baca<{ versi: string; blok: (BlokNarasi & { asal: string })[] }>('narasi');
export const NARASI: BlokNarasi[] = NARASI_JSON.blok;
export const KELAS_JSON = baca<{ kelas: { kode: string; durasi_minggu: number; syarat_lulus: Record<string, unknown> }[] }>('kelas').kelas;
export const LENCANA_JSON = baca<{ lencana: { kode: string }[] }>('lencana').lencana;
export const KEBIASAAN_JSON = baca<{ kebiasaan: { kode: string; jenis: string; archetype: string | null }[] }>('kebiasaan').kebiasaan;

export const mesin = (s: SoalJson): SoalMesin => ({ id: s.id, nomor: s.nomor, jenis: s.jenis, pilihan: s.pilihan });
export const SOAL_ASESMEN: SoalMesin[] = SOAL_JSON.filter((s) => s.jenis !== 'KUIS').map(mesin);

export interface PolaJawaban {
  /** archetype yang dipilih untuk soal 1..25 */
  peta: Archetype[];
  /** jumlah soal nalar (26..31) yang dijawab benar, dihitung dari soal 26 */
  nalarBenar: number;
  /** poin emosi yang dipilih untuk soal 32..37 */
  emosi: number[];
  /** nilai skala 1..5 untuk soal 38..43 */
  makna: number[];
  posisi: (nomor: number) => number;
  waktuMs: number;
}

/** Membuat jawaban lengkap 43 soal sesuai pola, dengan memakai kunci untuk memilih opsi yang tepat. */
export function buatJawaban(sebagian: Partial<PolaJawaban> = {}): Jawaban[] {
  const p: PolaJawaban = {
    peta: new Array<Archetype>(25).fill('PJ'),
    nalarBenar: 3,
    emosi: [3, 2, 2, 1, 3, 2],
    makna: [3, 4, 2, 4, 3, 4],
    posisi: (n) => (n % 4) + 1,
    waktuMs: 5000,
    ...sebagian,
  };
  const hasil: Jawaban[] = [];
  const tambah = (soalId: string, nomor: number, pilihan: string) =>
    hasil.push({ soalId, pilihan, posisi: p.posisi(nomor), waktuJawabMs: p.waktuMs });

  for (let n = 1; n <= 25; n++) {
    const id = `peta-${String(n).padStart(2, '0')}`;
    const k = KUNCI[id];
    if (k.tipe !== 'ARCHETYPE') throw new Error('kunci peta salah');
    const huruf = Object.keys(k.bobot).find((h) => k.bobot[h] === p.peta[n - 1]);
    if (!huruf) throw new Error(`tidak ada pilihan ${p.peta[n - 1]} di ${id}`);
    tambah(id, n, huruf);
  }
  for (let n = 26; n <= 31; n++) {
    const id = `nalar-${n}`;
    const k = KUNCI[id];
    if (k.tipe !== 'BENAR') throw new Error('kunci nalar salah');
    const benar = n - 26 < p.nalarBenar;
    const pilihan = benar ? k.benar : (SOAL_ASESMEN.find((s) => s.id === id)?.pilihan ?? []).map((o) => o.id).find((h) => h !== k.benar)!;
    tambah(id, n, pilihan);
  }
  for (let n = 32; n <= 37; n++) {
    const id = `emosi-${n}`;
    const k = KUNCI[id];
    if (k.tipe !== 'POIN') throw new Error('kunci emosi salah');
    const huruf = Object.keys(k.poin).find((h) => k.poin[h] === p.emosi[n - 32]);
    if (!huruf) throw new Error(`tidak ada poin ${p.emosi[n - 32]} di ${id}`);
    tambah(id, n, huruf);
  }
  for (let n = 38; n <= 43; n++) tambah(`makna-${n}`, n, String(p.makna[n - 38]));
  return hasil;
}

/** Mengubah skor per archetype (jumlah 25) menjadi urutan jawaban peta: PJ dulu, lalu PM, dst. */
export function polaDariSkor(skor: Record<Archetype, number>): Archetype[] {
  const pola = URUTAN_ARCHETYPE.flatMap((a) => new Array<Archetype>(skor[a]).fill(a));
  if (pola.length !== 25) throw new Error(`jumlah skor harus 25, dapat ${pola.length}`);
  return pola;
}
