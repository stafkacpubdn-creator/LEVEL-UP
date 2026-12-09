import { KONFIG } from './konfigurasi.ts';
import { KODE_BAROMETER } from './types.ts';
import type { Jawaban, KodeBarometer, KumpulanKunci, SoalMesin, TingkatBarometer } from './types.ts';

export type SkorBarometer = Record<KodeBarometer, number>;

const JENIS_KE_KODE = { NALAR: 'NALAR', EMOSI: 'EMOSI', MAKNA: 'MAKNA' } as const;

/**
 * Nalar: 1 poin per jawaban benar. Emosi: poin 0 sampai 3 per soal. Makna: skala 1 sampai 5.
 * Bobot dibaca dari kunci (server), tidak pernah dari browser.
 */
export function skorBarometer(
  soal: readonly SoalMesin[],
  kunci: KumpulanKunci,
  jawaban: readonly Jawaban[],
): SkorBarometer {
  const hasil: SkorBarometer = { NALAR: 0, EMOSI: 0, MAKNA: 0 };
  const dipilih = new Map(jawaban.map((j) => [j.soalId, j.pilihan] as const));
  for (const s of soal) {
    if (s.jenis !== 'NALAR' && s.jenis !== 'EMOSI' && s.jenis !== 'MAKNA') continue;
    const pilihan = dipilih.get(s.id);
    if (pilihan === undefined) continue;
    const k = kunci[s.id];
    if (!k) throw new Error(`Kunci soal ${s.id} tidak ditemukan`);
    const kode = JENIS_KE_KODE[s.jenis];
    if (s.jenis === 'NALAR') {
      if (k.tipe !== 'BENAR') throw new Error(`Kunci soal ${s.id} harus bertipe BENAR`);
      if (pilihan === k.benar) hasil[kode] += 1;
    } else {
      if (k.tipe !== 'POIN') throw new Error(`Kunci soal ${s.id} harus bertipe POIN`);
      const p = k.poin[pilihan];
      if (typeof p !== 'number') throw new Error(`Pilihan "${pilihan}" pada soal ${s.id} tidak punya poin`);
      hasil[kode] += p;
    }
  }
  return hasil;
}

export function tingkatBarometer(kode: KodeBarometer, skor: number): TingkatBarometer {
  const a = KONFIG.barometer[kode];
  if (skor >= a.sangatKuatMin) return 'SANGAT_KUAT';
  if (skor >= a.kuatMin) return 'KUAT';
  return 'BERKEMBANG';
}

export function tingkatSemuaBarometer(skor: SkorBarometer): Record<KodeBarometer, TingkatBarometer> {
  return {
    NALAR: tingkatBarometer('NALAR', skor.NALAR),
    EMOSI: tingkatBarometer('EMOSI', skor.EMOSI),
    MAKNA: tingkatBarometer('MAKNA', skor.MAKNA),
  };
}

/**
 * Latihan harian barometer yang disarankan: barometer dengan skor ternormalisasi terendah.
 * Seri: urutan Nalar, Emosi, Makna.
 */
export function latihanBarometerDisarankan(skor: SkorBarometer): KodeBarometer {
  let terbaik: KodeBarometer = 'NALAR';
  let nilaiTerbaik = Infinity;
  for (const kode of KODE_BAROMETER) {
    const { min, maks } = KONFIG.barometer[kode];
    const norm = (skor[kode] - min) / (maks - min);
    if (norm < nilaiTerbaik) {
      nilaiTerbaik = norm;
      terbaik = kode;
    }
  }
  return terbaik;
}
