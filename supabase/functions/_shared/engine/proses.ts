import { bandingkanHasil } from './bandingkan.ts';
import type { Perbandingan } from './bandingkan.ts';
import { latihanBarometerDisarankan, skorBarometer, tingkatSemuaBarometer } from './barometer.ts';
import { VERSI_MESIN } from './konfigurasi.ts';
import { periksaKualitas } from './kualitas.ts';
import { buatPencari, susunNarasi } from './narasi.ts';
import type { BlokNarasi, Narasi } from './narasi.ts';
import { bandingkanDenganAvatar, skorPetaDiri, tentukanTipe, tingkatArchetype } from './peta-diri.ts';
import type { TipeHasil } from './peta-diri.ts';
import { URUTAN_ARCHETYPE } from './types.ts';
import type {
  Archetype,
  BenderaKualitas,
  Jawaban,
  KodeBarometer,
  KumpulanKunci,
  PilihanVsHasil,
  RingkasanHasil,
  SkorArchetype,
  SoalMesin,
  TingkatArchetype,
  TingkatBarometer,
} from './types.ts';
import { validasiJawaban } from './validasi.ts';

export interface InputProses {
  sesiId: string;
  namaTampil: string;
  /** archetype avatar yang dipilih peserta; null bila belum memilih */
  avatar: Archetype | null;
  soal: readonly SoalMesin[];
  kunci: KumpulanKunci;
  jawaban: readonly Jawaban[];
  narasi: readonly BlokNarasi[];
  versiNarasi: string;
  /** Hasil asesmen sebelumnya (untuk asesmen ulang), bila ada. */
  sebelumnya?: RingkasanHasil | null;
  /** Hanya untuk pengujian agar hasil deterministik. */
  sekarang?: Date;
}

export interface Rekomendasi {
  /** archetype yang kebiasaan penguat dan tantangan penyeimbangnya dipakai */
  kebiasaanPenguat: Archetype;
  /** archetype area tumbuh: kebiasaan pertumbuhan */
  kebiasaanPertumbuhan: Archetype;
  tantanganPenyeimbang: Archetype;
  latihanBarometer: KodeBarometer;
}

export interface HasilAsesmen {
  versiMesin: string;
  versiNarasi: string;
  skor: { petaDiri: SkorArchetype; subskor1625: SkorArchetype; nalar: number; emosi: number; makna: number };
  tingkatArchetype: Record<Archetype, TingkatArchetype>;
  tingkatBarometer: Record<KodeBarometer, TingkatBarometer>;
  tipe: TipeHasil;
  pilihanVsHasil: PilihanVsHasil;
  bendera: BenderaKualitas[];
  rekomendasi: Rekomendasi;
  perbandingan: Perbandingan | null;
  ringkasan: RingkasanHasil;
  narasi: Narasi;
}

export type HasilProses = { ok: true; hasil: HasilAsesmen } | { ok: false; galat: string[] };

/**
 * Alur pemrosesan (Alur Layar dan Database, langkah 1 sampai 8 dan 10).
 * Fungsi murni dan deterministik: tanpa akses jaringan atau database. Penyimpanan (langkah 9)
 * dilakukan pemanggil (Edge Function).
 */
export function prosesAsesmen(input: InputProses): HasilProses {
  // 1. Validasi kelengkapan
  const v = validasiJawaban(input.soal, input.kunci, input.jawaban);
  if (!v.valid) return { ok: false, galat: v.galat };

  // 2. Kualitas jawaban
  const bendera = periksaKualitas(input.soal, input.kunci, input.jawaban);

  // 3. Skoring dan 4. tingkat
  const peta = skorPetaDiri(input.soal, input.kunci, input.jawaban);
  const tingkatArch = {} as Record<Archetype, TingkatArchetype>;
  for (const a of URUTAN_ARCHETYPE) tingkatArch[a] = tingkatArchetype(peta.total[a]);
  const bar = skorBarometer(input.soal, input.kunci, input.jawaban);
  const tingkatBar = tingkatSemuaBarometer(bar);

  // 5. Tipe dan 6. perbandingan dengan pilihan avatar
  const tipe = tentukanTipe(peta.total, peta.subskor, input.avatar);
  const pilihanVsHasil = bandingkanDenganAvatar(tipe, input.avatar);

  const sekarang = input.sekarang ?? new Date();
  const ringkasan: RingkasanHasil = {
    skorPetaDiri: peta.total,
    nalar: bar.NALAR,
    emosi: bar.EMOSI,
    makna: bar.MAKNA,
    tingkatBarometer: tingkatBar,
    selesaiPada: sekarang.toISOString(),
  };
  const perbandingan = input.sebelumnya ? bandingkanHasil(input.sebelumnya, ringkasan) : null;

  // 8. Rekomendasi kebiasaan
  const rekomendasi: Rekomendasi = {
    kebiasaanPenguat: tipe.utama,
    kebiasaanPertumbuhan: tipe.areaTumbuh,
    tantanganPenyeimbang: tipe.utama,
    latihanBarometer: latihanBarometerDisarankan(bar),
  };

  // 7. dan 10. Narasi dan naskah untuk asisten
  const narasi = susunNarasi(buatPencari(input.narasi), {
    seed: input.sesiId,
    nama: input.namaTampil,
    tipe,
    avatar: input.avatar,
    pilihanVsHasil,
    tingkatBarometer: tingkatBar,
    bendera,
    perbandingan,
  });

  return {
    ok: true,
    hasil: {
      versiMesin: VERSI_MESIN,
      versiNarasi: input.versiNarasi,
      skor: { petaDiri: peta.total, subskor1625: peta.subskor, nalar: bar.NALAR, emosi: bar.EMOSI, makna: bar.MAKNA },
      tingkatArchetype: tingkatArch,
      tingkatBarometer: tingkatBar,
      tipe,
      pilihanVsHasil,
      bendera,
      rekomendasi,
      perbandingan,
      ringkasan,
      narasi,
    },
  };
}
