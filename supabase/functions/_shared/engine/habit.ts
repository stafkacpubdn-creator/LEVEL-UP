export type StatusTugas = 'SELESAI' | 'SEBAGIAN' | 'BELUM';

export const POIN_TUGAS: Record<StatusTugas, number> = { SELESAI: 2, SEBAGIAN: 1, BELUM: 0 };
export const BONUS_LAPORAN_LENGKAP = 2;
export const POIN_MODUL = 10;
export const POIN_KUIS_MINGGUAN = 10;
export const POIN_KUIS_KELULUSAN = 30;
export const MILESTONE_STREAK = [3, 7, 14, 21, 28] as const;

/** Maksimal 6 poin dari 3 kebiasaan, bonus 2 bila laporan malam lengkap (maksimal 8 per hari). */
export function poinHarian(status: readonly StatusTugas[], laporanLengkapAtauTidak: boolean): number {
  const dasar = status.reduce((jumlah, s) => jumlah + POIN_TUGAS[s], 0);
  return dasar + (laporanLengkapAtauTidak ? BONUS_LAPORAN_LENGKAP : 0);
}

export interface IsiLaporan {
  suasanaHati?: number | null;
  momen?: string | null;
  syukur?: string | null;
  perbaikan?: string | null;
}

/** Laporan malam lengkap bila pertanyaan 2 sampai 5 terisi. */
export function laporanLengkap(l: IsiLaporan): boolean {
  const isi = (t?: string | null) => typeof t === 'string' && t.trim().length > 0;
  return l.suasanaHati != null && isi(l.momen) && isi(l.syukur) && isi(l.perbaikan);
}

/** Tanggal berupa string 'YYYY-MM-DD' (tanggal lokal peserta), dihitung di UTC agar bebas zona waktu. */
export function tambahHari(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/**
 * Streak = hari berturut-turut dengan laporan malam tersimpan. Hari Istirahat menjaga streak tetap
 * utuh (menjembatani hari kosong) tanpa menambah hitungan. Bila hari ini belum terisi, streak tidak
 * putus; penghitungan dimulai dari kemarin.
 */
export function hitungStreak(hariTerisi: readonly string[], hariIstirahat: readonly string[], hariIni: string): number {
  const terisi = new Set(hariTerisi);
  const istirahat = new Set(hariIstirahat);
  let kursor = terisi.has(hariIni) ? hariIni : tambahHari(hariIni, -1);
  let streak = 0;
  for (let langkah = 0; langkah < 3660; langkah++) {
    if (terisi.has(kursor)) streak++;
    else if (!istirahat.has(kursor)) break;
    kursor = tambahHari(kursor, -1);
  }
  return streak;
}

/** Ambang streak yang baru terlewati (untuk memberi lencana). */
export function milestoneBaru(streakSebelum: number, streakSesudah: number): number[] {
  return MILESTONE_STREAK.filter((m) => streakSebelum < m && streakSesudah >= m);
}
