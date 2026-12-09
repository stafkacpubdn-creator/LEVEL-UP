import { KONFIG } from './konfigurasi.ts';
import { KODE_BAROMETER } from './types.ts';
import type { Perbandingan } from './bandingkan.ts';
import type { TipeHasil } from './peta-diri.ts';
import type { Archetype, BenderaKualitas, KodeBarometer, PilihanVsHasil, TingkatBarometer } from './types.ts';

export type JenisBlok =
  | 'ARCHETYPE'
  | 'BAROMETER'
  | 'BAROMETER_NAMA'
  | 'LATIHAN'
  | 'KERANGKA'
  | 'KUALITAS'
  | 'PERBANDINGAN';

/** Satu baris tabel blok_narasi. Varian lain tinggal ditambahkan sebagai baris baru. */
export interface BlokNarasi {
  jenis: JenisBlok;
  kode: string;
  archetype: Archetype | null;
  tingkat: string | null;
  varian: number;
  teks: string;
}

export const LABEL_TINGKAT: Record<TingkatBarometer, string> = {
  BERKEMBANG: 'Berkembang',
  KUAT: 'Kuat',
  SANGAT_KUAT: 'Sangat Kuat',
};

export function hashFnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function isiTemplate(teks: string, nilai: Record<string, string>): string {
  return teks.replace(/\{(\w+)\}/g, (_m, kunci: string) => {
    const v = nilai[kunci];
    if (v === undefined) throw new Error(`Placeholder {${kunci}} tidak terisi`);
    return v;
  });
}

export function pecahKalimat(teks: string): string[] {
  return teks.split(/(?<=[.!?])\s+/).map((k) => k.trim()).filter(Boolean);
}

export function hitungKata(kalimat: string): number {
  return kalimat.split(/\s+/).filter(Boolean).length;
}

export interface Pencari {
  semua(jenis: JenisBlok, kode: string, archetype?: Archetype | null, tingkat?: string | null): BlokNarasi[];
  /** Memilih varian secara deterministik dari `seed` (mis. id sesi): hasil sama bila dijalankan ulang. */
  pilih(seed: string, jenis: JenisBlok, kode: string, archetype?: Archetype | null, tingkat?: string | null): string;
}

function kunciBlok(jenis: string, kode: string, archetype: string | null, tingkat: string | null): string {
  return `${jenis}|${kode}|${archetype ?? ''}|${tingkat ?? ''}`;
}

export function buatPencari(blok: readonly BlokNarasi[]): Pencari {
  const peta = new Map<string, BlokNarasi[]>();
  for (const b of blok) {
    const k = kunciBlok(b.jenis, b.kode, b.archetype, b.tingkat);
    const daftar = peta.get(k) ?? [];
    daftar.push(b);
    peta.set(k, daftar);
  }
  for (const daftar of peta.values()) daftar.sort((a, b) => a.varian - b.varian);

  return {
    semua(jenis, kode, archetype = null, tingkat = null) {
      return peta.get(kunciBlok(jenis, kode, archetype, tingkat)) ?? [];
    },
    pilih(seed, jenis, kode, archetype = null, tingkat = null) {
      const k = kunciBlok(jenis, kode, archetype, tingkat);
      const daftar = peta.get(k);
      if (!daftar || daftar.length === 0) throw new Error(`Blok narasi tidak ditemukan: ${k}`);
      return daftar[hashFnv1a(`${seed}|${k}`) % daftar.length].teks;
    },
  };
}

export interface SegmenNaskah {
  id: string;
  teks: string;
  /** Jeda sebelum segmen berikutnya dibacakan. */
  jedaSetelahMs: number;
}

export interface HalamanHasil {
  sapaan: string;
  tipe: string;
  kekuatan: string;
  sisiBayangan: string;
  areaTumbuh: string;
  tantangan7Hari: string;
  pilihanVsHasil: string | null;
  kaitanHabit: string;
  barometer: { kode: KodeBarometer; nama: string; tingkat: TingkatBarometer; tingkatLabel: string; teks: string }[];
  /** Perubahan nyata pada asesmen ulang. Kosong pada asesmen pertama. */
  perubahan: string[];
  /** Saran lembut: mengulang beberapa soal, atau menunggu sebelum mengulang asesmen. */
  saran: string[];
  disclaimer: string;
}

export interface Narasi {
  halaman: HalamanHasil;
  segmen: SegmenNaskah[];
}

export interface InputNarasi {
  seed: string;
  nama: string;
  tipe: TipeHasil;
  avatar: Archetype | null;
  pilihanVsHasil: PilihanVsHasil;
  tingkatBarometer: Record<KodeBarometer, TingkatBarometer>;
  bendera: readonly BenderaKualitas[];
  perbandingan: Perbandingan | null;
}

const JEDA_BIASA_MS = 600;
const JEDA_SETELAH_KEKUATAN_MS = 2000;

export function susunNarasi(p: Pencari, i: InputNarasi): Narasi {
  const { tipe } = i;
  const pilih = (jenis: JenisBlok, kode: string, archetype: Archetype | null = null, tingkat: string | null = null) =>
    p.pilih(i.seed, jenis, kode, archetype, tingkat);
  const namaArch = (a: Archetype) => pilih('ARCHETYPE', 'nama', a);

  const nilai: Record<string, string> = {
    nama: i.nama,
    Utama: namaArch(tipe.utama),
    Pendamping: namaArch(tipe.pendamping),
    Julukan: pilih('ARCHETYPE', 'julukan', tipe.utama),
    Pilihan: i.avatar ? namaArch(i.avatar) : '',
    Dilatih: tipe.dilatihDulu ? namaArch(tipe.dilatihDulu) : '',
    A: tipe.ganda ? namaArch(tipe.ganda[0]) : '',
    B: tipe.ganda ? namaArch(tipe.ganda[1]) : '',
  };
  const isi = (t: string, tambahan: Record<string, string> = {}) => isiTemplate(t, { ...nilai, ...tambahan });

  const kodeTipe = tipe.serbaguna ? 'serbaguna' : tipe.ganda ? 'tipe_ganda' : 'tipe';
  const barometer = KODE_BAROMETER.map((kode) => {
    const tingkat = i.tingkatBarometer[kode];
    return {
      kode,
      nama: pilih('BAROMETER_NAMA', kode),
      tingkat,
      tingkatLabel: LABEL_TINGKAT[tingkat],
      teks: pilih('BAROMETER', kode, null, tingkat),
    };
  });

  const perubahan: string[] = [];
  const saran: string[] = i.bendera.map((f) => pilih('KUALITAS', f.toLowerCase()));
  if (i.perbandingan) {
    for (const b of barometer) {
      const c = i.perbandingan.barometer[b.kode];
      const dasar = { barometer: b.nama, dari: LABEL_TINGKAT[c.tingkatSebelum], ke: LABEL_TINGKAT[c.tingkatSesudah] };
      if (c.arah === 'NAIK') perubahan.push(isi(pilih('PERBANDINGAN', 'naik'), dasar));
      else if (c.arah === 'TURUN') perubahan.push(isi(pilih('PERBANDINGAN', 'turun'), dasar));
    }
    for (const a of i.perbandingan.archetypeBermakna) {
      perubahan.push(
        isi(pilih('PERBANDINGAN', 'archetype_naik'), { archetype: namaArch(a), selisih: String(i.perbandingan.selisihArchetype[a]) }),
      );
    }
    if (i.perbandingan.terlaluCepat) saran.push(isi(pilih('PERBANDINGAN', 'jeda_ulang'), { hari: String(i.perbandingan.hariAntara) }));
  }

  const halaman: HalamanHasil = {
    sapaan: isi(pilih('KERANGKA', 'sapaan')),
    tipe: isi(pilih('KERANGKA', kodeTipe)),
    kekuatan: pilih('ARCHETYPE', 'kekuatan', tipe.utama),
    sisiBayangan: pilih('ARCHETYPE', 'sisi_bayangan', tipe.utama),
    areaTumbuh: pilih('ARCHETYPE', 'area_tumbuh', tipe.areaTumbuh),
    tantangan7Hari: pilih('ARCHETYPE', 'tantangan', tipe.utama),
    pilihanVsHasil:
      i.pilihanVsHasil === 'SELARAS'
        ? isi(pilih('KERANGKA', 'selaras'))
        : i.pilihanVsHasil === 'BERBEDA'
          ? isi(pilih('KERANGKA', 'berbeda'))
          : null,
    kaitanHabit: pilih('KERANGKA', 'kaitan_habit'),
    barometer,
    perubahan,
    saran,
    disclaimer: pilih('KERANGKA', 'disclaimer'),
  };

  // Naskah untuk suara asisten: urutan mengikuti kerangka halaman hasil.
  const s = (id: string, teks: string, jeda = JEDA_BIASA_MS): SegmenNaskah => ({ id, teks, jedaSetelahMs: jeda });
  const segmen: SegmenNaskah[] = [
    s('sapaan', halaman.sapaan),
    s('tipe', halaman.tipe),
    s('kekuatan', halaman.kekuatan, JEDA_SETELAH_KEKUATAN_MS),
    s('jembatan_kekuatan', pilih('KERANGKA', 'jembatan_kekuatan')),
    s('sisi_bayangan', `${pilih('KERANGKA', 'masuk_bayangan')} ${halaman.sisiBayangan}`),
    s('area_tumbuh', `${pilih('KERANGKA', 'masuk_area_tumbuh')} ${halaman.areaTumbuh}`),
    s('tantangan', halaman.tantangan7Hari),
    ...barometer.map((b) => s(`barometer_${b.kode.toLowerCase()}`, `${b.nama.replace('&', 'dan')}, level ${b.tingkatLabel}. ${b.teks}`)),
  ];
  if (halaman.pilihanVsHasil) segmen.push(s('pilihan_vs_hasil', halaman.pilihanVsHasil));
  if (perubahan.length > 0) segmen.push(s('perubahan', perubahan.join(' ')));
  segmen.push(s('kaitan_habit', halaman.kaitanHabit));
  segmen.push(s('disclaimer', halaman.disclaimer));
  segmen.push(s('penutup', pilih('KERANGKA', 'penutup'), 0));
  return { halaman, segmen };
}

/** Batas panjang kalimat untuk TTS (Naskah Dialog Asisten): daftar kalimat yang melebihi batas. */
export function kalimatTerlaluPanjang(teks: string, maks: number = KONFIG.maksKataPerKalimat): string[] {
  return pecahKalimat(teks).filter((k) => hitungKata(k) > maks);
}
