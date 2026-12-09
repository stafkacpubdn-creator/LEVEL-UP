export interface SyaratLulus {
  modul_min?: number;
  rata_kuis_mingguan_min_persen?: number;
  kuis_kelulusan?: { benar_min: number; total: number };
  hari_terisi_min?: number;
  hari_total?: number;
  asesmen_ulang?: boolean;
  proyek?: boolean;
}

export interface Capaian {
  modulSelesai: number;
  /** Persen tiap kuis mingguan (0..100). */
  persenKuisMingguan: number[];
  /** Skor benar terbaik di kuis kelulusan; null bila belum dicoba. */
  kuisKelulusanBenarTerbaik: number | null;
  hariTerisi: number;
  asesmenUlangSelesai: boolean;
  proyekTerkirim: boolean;
}

export interface HasilKelulusan {
  lulus: boolean;
  /** Bagian yang belum terpenuhi, dibahasakan positif untuk ditampilkan ke peserta. */
  belumTerpenuhi: string[];
}

export function cekKelulusan(syarat: SyaratLulus, c: Capaian): HasilKelulusan {
  const belum: string[] = [];
  if (syarat.modul_min !== undefined && c.modulSelesai < syarat.modul_min) {
    belum.push(`Selesaikan ${syarat.modul_min} modul (sekarang ${c.modulSelesai})`);
  }
  if (syarat.rata_kuis_mingguan_min_persen !== undefined) {
    const rata = c.persenKuisMingguan.length === 0 ? 0 : c.persenKuisMingguan.reduce((a, b) => a + b, 0) / c.persenKuisMingguan.length;
    if (rata < syarat.rata_kuis_mingguan_min_persen) {
      belum.push(`Rata-rata kuis mingguan perlu minimal ${syarat.rata_kuis_mingguan_min_persen}%`);
    }
  }
  if (syarat.kuis_kelulusan) {
    const { benar_min, total } = syarat.kuis_kelulusan;
    if (c.kuisKelulusanBenarTerbaik === null || c.kuisKelulusanBenarTerbaik < benar_min) {
      belum.push(`Kuis kelulusan perlu minimal ${benar_min} dari ${total} soal benar (boleh diulang)`);
    }
  }
  if (syarat.hari_terisi_min !== undefined && c.hariTerisi < syarat.hari_terisi_min) {
    belum.push(`Laporan malam terisi minimal ${syarat.hari_terisi_min} hari (sekarang ${c.hariTerisi})`);
  }
  if (syarat.asesmen_ulang && !c.asesmenUlangSelesai) belum.push('Selesaikan asesmen ulang');
  if (syarat.proyek && !c.proyekTerkirim) belum.push('Kirim proyek akhir');
  return { lulus: belum.length === 0, belumTerpenuhi: belum };
}
