// Ambang dan parameter mesin. Nilai bertanda USULAN belum ada di dokumen dan perlu
// dikalibrasi dari uji coba 10 sampai 20 peserta.

export const VERSI_MESIN = '1.0.0';

export const KONFIG = {
  /** Dokumen Bank Soal: Tinggi 8 atau lebih, Sedang 5 sampai 7, Rendah 4 atau kurang. */
  ambangArchetype: { tinggiMin: 8, sedangMin: 5 },

  /** Dokumen Bank Soal, tabel barometer. */
  barometer: {
    NALAR: { min: 0, maks: 6, kuatMin: 3, sangatKuatMin: 5 },
    EMOSI: { min: 0, maks: 18, kuatMin: 9, sangatKuatMin: 14 },
    MAKNA: { min: 6, maks: 30, kuatMin: 18, sangatKuatMin: 25 },
  },

  /** Selisih skor tertinggi dan terendah yang masih dianggap Serbaguna (3 poin atau kurang). */
  serbagunaMaksSelisih: 3,

  /** Penentu seri: skor di soal 16 sampai 25. */
  subskorNomorMin: 16,
  subskorNomorMaks: 25,

  /** USULAN. */
  kualitas: {
    /** Peta Diri: posisi tampil yang sama dipilih pada sekian bagian jawaban atau lebih. */
    posisiSeragamMinRasio: 0.8,
    /** Median waktu jawab di bawah ini dianggap terlalu cepat. */
    waktuMedianMinMs: 2000,
    /** Jawaban di bawah ini dianggap kilat; bila bagiannya cukup besar, ditandai. */
    jawabanKilatMaxMs: 1000,
    jawabanKilatMinRasio: 0.3,
    /** Jumlah minimum data waktu agar pemeriksaan kecepatan dijalankan. */
    waktuMinData: 20,
  },

  /** Dokumen: mengulang kurang dari 14 hari, asisten menyarankan menunggu. */
  jedaUlangMinHari: 14,

  /** USULAN: selisih minimal agar perubahan disorot sebagai perubahan nyata. */
  perubahanBermakna: { archetype: 3, NALAR: 2, EMOSI: 3, MAKNA: 4 },

  /** Batas kata per kalimat untuk teks yang dibacakan TTS (Naskah Dialog Asisten). */
  maksKataPerKalimat: 20,
} as const;
