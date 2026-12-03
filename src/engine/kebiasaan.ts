// Aturan dari dokumen "LevelUp: Rancangan Habit Tracking" (kelas Pemula, 28 hari).
export type Status = 'SELESAI' | 'SEBAGIAN' | 'BELUM';
export interface Laporan { status: [Status, Status, Status]; momen: string; suasana: number; syukur: string; perbaikan: string }
/** kunci: tanggal lokal YYYY-MM-DD */
export type Catatan = Record<string, Laporan>;

export const LAMA_HARI = 28;
export const TARGET_HARI = 20;

export const INTI = [
  { tema: 'Mengenal Diri', teks: 'Jeda 2 menit: tulis satu kekuatan komunikasi yang kamu pakai hari ini.' },
  { tema: 'Mendengar', teks: 'Simak satu orang selama 3 menit tanpa memotong, lalu catat satu hal yang kamu pelajari.' },
  { tema: 'Menyampaikan', teks: 'Sampaikan satu pesan dengan inti satu kalimat yang jelas.' },
  { tema: 'Karakter Komunikator', teks: 'Tepati satu janji kecil dan sampaikan satu kejujuran dengan santun.' },
];

export const tanggalLokal = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** Nomor hari ke-n sejak mulai (mulai = hari 1). */
export const hariKe = (mulai: string, tanggal: string) => Math.round((Date.parse(tanggal) - Date.parse(mulai)) / 864e5) + 1;
export const mingguKe = (hari: number) => Math.min(4, Math.max(1, Math.ceil(hari / 7)));

export function poin(l: Laporan) {
  const dasar = l.status.reduce((n, s) => n + (s === 'SELESAI' ? 2 : s === 'SEBAGIAN' ? 1 : 0), 0);
  const lengkap = l.momen.trim() && l.suasana && l.syukur.trim() && l.perbaikan.trim();
  return dasar + (lengkap ? 2 : 0);
}

/** Streak dengan 1 "Hari Istirahat" per blok 7 hari. Hari ini yang belum diisi tidak memutus. */
export function streak(c: Catatan, mulai: string, hariIni: string) {
  const isi = new Set(Object.keys(c).map((t) => hariKe(mulai, t)));
  let n = 0;
  const dipakai = new Set<number>();
  let h = hariKe(mulai, hariIni);
  if (!isi.has(h)) h--;
  for (; h >= 1; h--) {
    if (isi.has(h)) n++;
    else {
      const blok = Math.ceil(h / 7);
      if (dipakai.has(blok)) break;
      dipakai.add(blok);
    }
  }
  return n;
}

export function lencana(c: Catatan, mulai: string, hariIni: string) {
  const daftar = Object.entries(c).map(([t, l]) => ({ hari: hariKe(mulai, t), l }));
  const intiSelesai = (m: number) => daftar.filter((x) => mingguKe(x.hari) === m && x.l.status[0] === 'SELESAI').length;
  const hasil: string[] = [];
  if (daftar.length) hasil.push('Langkah Pertama');
  if (intiSelesai(2) >= 5) hasil.push('Penyimak Setia');
  if (intiSelesai(3) >= 5) hasil.push('Penutur Jelas');
  if (intiSelesai(4) >= 5) hasil.push('Jujur dan Santun');
  const s = streak(c, mulai, hariIni);
  [3, 7, 14, 21, 28].filter((x) => s >= x).forEach((x) => hasil.push(`Streak ${x} hari`));
  return hasil;
}
