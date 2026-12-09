import { JENIS_SOAL_ASESMEN } from './types.ts';
import type { Jawaban, KumpulanKunci, SoalMesin } from './types.ts';

export interface HasilValidasi {
  valid: boolean;
  galat: string[];
}

/** Langkah 1 pada alur pemrosesan: semua soal terjawab, tidak ada soal asing, pilihan sah. */
export function validasiJawaban(
  soal: readonly SoalMesin[],
  kunci: KumpulanKunci,
  jawaban: readonly Jawaban[],
): HasilValidasi {
  const galat: string[] = [];
  const soalAsesmen = soal.filter((s) => (JENIS_SOAL_ASESMEN as readonly string[]).includes(s.jenis));
  const petaSoal = new Map(soalAsesmen.map((s) => [s.id, s] as const));

  const sudah = new Set<string>();
  for (const j of jawaban) {
    const s = petaSoal.get(j.soalId);
    if (!s) {
      galat.push(`Jawaban untuk soal tidak dikenal: ${j.soalId}`);
      continue;
    }
    if (sudah.has(j.soalId)) {
      galat.push(`Soal ${s.nomor} dijawab lebih dari sekali`);
      continue;
    }
    sudah.add(j.soalId);
    if (!s.pilihan || !s.pilihan.some((p) => p.id === j.pilihan)) {
      galat.push(`Soal ${s.nomor}: pilihan "${j.pilihan}" tidak sah`);
    }
    if (j.posisi != null && (!Number.isInteger(j.posisi) || j.posisi < 1 || (s.pilihan && j.posisi > s.pilihan.length))) {
      galat.push(`Soal ${s.nomor}: posisi tampil tidak sah`);
    }
    if (j.waktuJawabMs != null && (!Number.isFinite(j.waktuJawabMs) || j.waktuJawabMs < 0)) {
      galat.push(`Soal ${s.nomor}: waktu jawab tidak sah`);
    }
  }

  for (const s of soalAsesmen) {
    if (!kunci[s.id]) galat.push(`Kunci untuk soal ${s.nomor} (${s.id}) tidak ditemukan`);
    if (!sudah.has(s.id)) galat.push(`Soal ${s.nomor} belum dijawab`);
  }
  return { valid: galat.length === 0, galat };
}
