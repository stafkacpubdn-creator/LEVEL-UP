import { BANK_SOAL } from '../content/bankSoal';

export type Kode = 'PJ' | 'PM' | 'PH' | 'PC' | 'PR';
export const KODE: Kode[] = ['PJ', 'PM', 'PH', 'PC', 'PR'];
export const VERSI_MESIN = '1.0';
/** id soal -> indeks pilihan ASLI (bukan urutan acak di layar). */
export type Jawaban = Record<number, number>;
export type Tingkat = 'Berkembang' | 'Kuat' | 'Sangat Kuat';
export type Barometer = 'NALAR' | 'EMOSI' | 'MAKNA';

export interface Hasil {
  versi: string;
  skor: Record<Kode, number>;
  tingkatArchetype: Record<Kode, 'Tinggi' | 'Sedang' | 'Rendah'>;
  utama: Kode;
  /** Terisi hanya jika seri posisi utama tidak bisa dipecahkan. */
  utamaGanda: Kode | null;
  pendamping: Kode;
  areaTumbuh: Kode;
  serbaguna: boolean;
  selaras: boolean;
  barometer: Record<Barometer, { skor: number; maks: number; tingkat: Tingkat }>;
  maknaSeragamTinggi: boolean;
}

const BATAS: Record<Barometer, { maks: number; kuat: number; sangat: number }> = {
  NALAR: { maks: 6, kuat: 3, sangat: 5 },
  EMOSI: { maks: 18, kuat: 9, sangat: 14 },
  MAKNA: { maks: 30, kuat: 18, sangat: 25 },
};

export const belumDijawab = (j: Jawaban) => BANK_SOAL.filter((s) => !s.pilihan[j[s.id]]).map((s) => s.id);

export function hitungHasil(jawaban: Jawaban, avatar: Kode): Hasil {
  if (belumDijawab(jawaban).length) throw new Error('Semua soal wajib dijawab.');
  const nol = () => ({ PJ: 0, PM: 0, PH: 0, PC: 0, PR: 0 }) as Record<Kode, number>;
  const skor = nol();
  const akhir = nol(); // soal 16-25, pemecah seri
  const total: Record<Barometer, number> = { NALAR: 0, EMOSI: 0, MAKNA: 0 };
  for (const s of BANK_SOAL) {
    const k = s.pilihan[jawaban[s.id]].k;
    if (s.jenis === 'PETA_DIRI') {
      skor[k as Kode] += 1;
      if (s.id >= 16) akhir[k as Kode] += 1;
    } else total[s.jenis] += Number(k);
  }

  const maks = Math.max(...KODE.map((k) => skor[k]));
  const min = Math.min(...KODE.map((k) => skor[k]));
  const serbaguna = maks - min <= 3;
  let seri = KODE.filter((k) => skor[k] === maks);
  let utamaGanda: Kode | null = null;
  if (seri.length > 1 && seri.includes(avatar)) seri = [avatar];
  if (seri.length > 1) {
    const top = Math.max(...seri.map((k) => akhir[k]));
    seri = seri.filter((k) => akhir[k] === top);
    if (seri.length > 1) utamaGanda = seri[1];
  }
  const utama = seri[0];
  const urut = (a: Kode, b: Kode) => skor[b] - skor[a] || akhir[b] - akhir[a];
  const pendamping = utamaGanda ?? KODE.filter((k) => k !== utama).sort(urut)[0];
  const areaTumbuh = KODE.filter((k) => k !== utama && k !== pendamping).sort((a, b) => skor[a] - skor[b] || akhir[a] - akhir[b])[0];

  const barometer = {} as Hasil['barometer'];
  (Object.keys(BATAS) as Barometer[]).forEach((b) => {
    const { maks: m, kuat, sangat } = BATAS[b];
    barometer[b] = { skor: total[b], maks: m, tingkat: total[b] >= sangat ? 'Sangat Kuat' : total[b] >= kuat ? 'Kuat' : 'Berkembang' };
  });

  const tingkatArchetype = {} as Hasil['tingkatArchetype'];
  KODE.forEach((k) => (tingkatArchetype[k] = skor[k] >= 8 ? 'Tinggi' : skor[k] >= 5 ? 'Sedang' : 'Rendah'));

  return {
    versi: VERSI_MESIN, skor, tingkatArchetype, utama, utamaGanda, pendamping, areaTumbuh, serbaguna,
    selaras: avatar === utama || avatar === pendamping,
    barometer, maknaSeragamTinggi: total.MAKNA === 30,
  };
}
