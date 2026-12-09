// Tipe dan konstanta bersama untuk mesin pembaca diri LevelUp.
// Hanya sintaks yang bisa dihapus (erasable): tanpa enum/namespace, supaya jalan di Node
// (type stripping), Deno (Edge Function), dan tsc.

export const URUTAN_ARCHETYPE = ['PJ', 'PM', 'PH', 'PC', 'PR'] as const;
export type Archetype = (typeof URUTAN_ARCHETYPE)[number];

export const KODE_BAROMETER = ['NALAR', 'EMOSI', 'MAKNA'] as const;
export type KodeBarometer = (typeof KODE_BAROMETER)[number];

export const URUTAN_TINGKAT_BAROMETER = ['BERKEMBANG', 'KUAT', 'SANGAT_KUAT'] as const;
export type TingkatBarometer = (typeof URUTAN_TINGKAT_BAROMETER)[number];

export type TingkatArchetype = 'TINGGI' | 'SEDANG' | 'RENDAH';

export type JenisSoal = 'PETA_DIRI' | 'NALAR' | 'EMOSI' | 'MAKNA' | 'KUIS';

/** Jenis soal yang membentuk satu sesi asesmen (43 soal). */
export const JENIS_SOAL_ASESMEN = ['PETA_DIRI', 'NALAR', 'EMOSI', 'MAKNA'] as const;

export interface Pilihan {
  id: string;
  teks: string;
}

/** Soal sebagaimana dibutuhkan mesin. Tidak memuat kunci. */
export interface SoalMesin {
  id: string;
  nomor: number;
  jenis: JenisSoal;
  pilihan: Pilihan[] | null;
}

/** Kunci soal. Hanya ada di server, tidak pernah dikirim ke browser. */
export type KunciSoal =
  | { tipe: 'ARCHETYPE'; bobot: Record<string, Archetype> }
  | { tipe: 'BENAR'; benar: string }
  | { tipe: 'POIN'; poin: Record<string, number> };

export type KumpulanKunci = Record<string, KunciSoal>;

export interface Jawaban {
  soalId: string;
  /** id pilihan (a..e) atau '1'..'5' untuk skala Makna & Nilai */
  pilihan: string;
  /** posisi pilihan saat ditampilkan (1..n). Dibutuhkan untuk mendeteksi pola "selalu posisi yang sama". */
  posisi?: number | null;
  waktuJawabMs?: number | null;
}

export type SkorArchetype = Record<Archetype, number>;

export function nolArchetype(): SkorArchetype {
  return { PJ: 0, PM: 0, PH: 0, PC: 0, PR: 0 };
}

export type BenderaKualitas = 'POSISI_SERAGAM' | 'TERLALU_CEPAT' | 'MAKNA_SEMUA_TERTINGGI';

export type PilihanVsHasil = 'SELARAS' | 'BERBEDA' | 'TANPA_PILIHAN';

/** Ringkasan hasil yang disimpan agar bisa dibandingkan pada asesmen ulang. */
export interface RingkasanHasil {
  skorPetaDiri: SkorArchetype;
  nalar: number;
  emosi: number;
  makna: number;
  tingkatBarometer: Record<KodeBarometer, TingkatBarometer>;
  selesaiPada: string; // ISO 8601
}
