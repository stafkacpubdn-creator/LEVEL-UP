import { POIN_KUIS_KELULUSAN, POIN_KUIS_MINGGUAN } from './habit.ts';
import type { Jawaban, KumpulanKunci, SoalMesin } from './types.ts';

export interface HasilKuis {
  benar: number;
  total: number;
  persen: number;
  detail: { soalId: string; benar: boolean; jawabanBenar: string }[];
}

/** Menilai kuis di server. Soal yang belum dijawab dihitung belum tepat. */
export function nilaiKuis(soal: readonly SoalMesin[], kunci: KumpulanKunci, jawaban: readonly Jawaban[]): HasilKuis {
  const dipilih = new Map(jawaban.map((j) => [j.soalId, j.pilihan] as const));
  const detail = soal.map((s) => {
    const k = kunci[s.id];
    if (!k || k.tipe !== 'BENAR') throw new Error(`Kunci kuis ${s.id} harus bertipe BENAR`);
    return { soalId: s.id, benar: dipilih.get(s.id) === k.benar, jawabanBenar: k.benar };
  });
  const benar = detail.filter((d) => d.benar).length;
  return { benar, total: soal.length, persen: soal.length === 0 ? 0 : (benar / soal.length) * 100, detail };
}

/** Kuis mingguan 3 soal: 2 atau 3 benar = "baik", 0 atau 1 = ulas modul (Naskah Dialog Asisten). */
export function kategoriKuisMingguan(benar: number): 'BAIK' | 'ULAS' {
  return benar >= 2 ? 'BAIK' : 'ULAS';
}

export function lulusKuisKelulusan(benar: number, benarMin: number): boolean {
  return benar >= benarMin;
}

export function poinKuis(jenis: 'MINGGUAN' | 'KELULUSAN', lulus: boolean): number {
  if (!lulus) return 0;
  return jenis === 'MINGGUAN' ? POIN_KUIS_MINGGUAN : POIN_KUIS_KELULUSAN;
}
