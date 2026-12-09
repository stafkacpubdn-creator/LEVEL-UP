import { KONFIG } from './konfigurasi.ts';
import type { BenderaKualitas, Jawaban, KumpulanKunci, SoalMesin } from './types.ts';

function median(angka: number[]): number {
  const u = [...angka].sort((a, b) => a - b);
  const t = Math.floor(u.length / 2);
  return u.length % 2 === 1 ? u[t] : (u[t - 1] + u[t]) / 2;
}

/**
 * Langkah 2: menandai pola yang mengurangi ketepatan. Bendera tidak menghukum dan tidak
 * mengubah skor; asisten hanya menyarankan mengulang beberapa soal.
 */
export function periksaKualitas(
  soal: readonly SoalMesin[],
  kunci: KumpulanKunci,
  jawaban: readonly Jawaban[],
): BenderaKualitas[] {
  const bendera: BenderaKualitas[] = [];
  const jenisSoal = new Map(soal.map((s) => [s.id, s.jenis] as const));
  const k = KONFIG.kualitas;

  // 1) Peta Diri: posisi tampil yang sama dipilih terus-menerus.
  const petaDiri = jawaban.filter((j) => jenisSoal.get(j.soalId) === 'PETA_DIRI' && j.posisi != null);
  if (petaDiri.length >= 10) {
    const hitung = new Map<number, number>();
    for (const j of petaDiri) hitung.set(j.posisi as number, (hitung.get(j.posisi as number) ?? 0) + 1);
    const terbanyak = Math.max(...hitung.values());
    if (terbanyak / petaDiri.length >= k.posisiSeragamMinRasio) bendera.push('POSISI_SERAGAM');
  }

  // 2) Waktu jawab terlalu singkat.
  const waktu = jawaban.map((j) => j.waktuJawabMs).filter((w): w is number => typeof w === 'number');
  if (waktu.length >= k.waktuMinData) {
    const kilat = waktu.filter((w) => w < k.jawabanKilatMaxMs).length / waktu.length;
    if (median(waktu) < k.waktuMedianMinMs || kilat >= k.jawabanKilatMinRasio) bendera.push('TERLALU_CEPAT');
  }

  // 3) Makna & Nilai: semua pernyataan dijawab skor tertinggi.
  const makna = jawaban.filter((j) => jenisSoal.get(j.soalId) === 'MAKNA');
  if (makna.length > 0) {
    const semuaTertinggi = makna.every((j) => {
      const kk = kunci[j.soalId];
      if (!kk || kk.tipe !== 'POIN') return false;
      return kk.poin[j.pilihan] === Math.max(...Object.values(kk.poin));
    });
    if (semuaTertinggi) bendera.push('MAKNA_SEMUA_TERTINGGI');
  }
  return bendera;
}
