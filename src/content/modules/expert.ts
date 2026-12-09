import type { LearningModule } from '../../types/learning';

export const EXPERT_MODULES: LearningModule[] = [
  {
    id: 'E01', level: 'PERUMUS', order: 1,
    title: 'Communication Mastery',
    hook: 'Penguasaan berarti mampu menganalisis situasi kompleks, membaca risikonya, dan merancang strategi komunikasi yang terukur.',
    keyPoints: [
      'Audit komunikasi: apa yang berhasil, apa yang gagal, dan apa buktinya.',
      'Analisis multidimensi: audiens, konteks, saluran, waktu, dan risiko.',
      'Rancang strategi dengan indikator keberhasilan yang bisa diukur.',
    ],
    example: {
      setting: 'Organisasi kesulitan menyampaikan perubahan aturan ke ratusan anggota.',
      lessEffective: 'Satu pengumuman panjang di grup chat.',
      moreEffective: 'Tiga saluran sesuai segmen, FAQ singkat, sesi tanya jawab, dan indikator pemahaman yang dicek seminggu kemudian.',
    },
    practice: {
      title: 'Communication Strategy Master Lab',
      steps: [
        'Pilih masalah komunikasi nyata di lingkunganmu.',
        'Lakukan audit, analisis multidimensi, dan susun strategi beserta indikatornya.',
        'Presentasikan strategi dan catat masukan yang membuatnya lebih kuat.',
      ],
      evidenceHint: 'Dokumen audit, strategi, dan indikator keberhasilan.',
    },
    reflectionPrompt: 'Bias apa dalam dirimu yang paling mungkin memengaruhi analisis komunikasimu?',
    microHabit: 'Tinjau satu komunikasi pentingmu hari ini: tulis satu hal yang berhasil dan satu yang perlu diubah.',
  },
  {
    id: 'E02', level: 'PERUMUS', order: 2,
    title: 'Mentoring & Coaching Communicators',
    hook: 'Keahlian paling matang terlihat saat kamu membantu orang lain berkembang dengan cara yang sesuai kebutuhan mereka.',
    keyPoints: [
      'Mulai dari kebutuhan dan tujuan mentee, bukan dari preferensimu.',
      'Gabungkan pertanyaan, feedback, dan tantangan bertahap.',
      'Ukur kemajuan mentee dengan bukti, dan hormati kerahasiaannya.',
    ],
    example: {
      setting: 'Mendampingi seorang mahasiswa baru yang gugup berbicara di depan kelas.',
      lessEffective: '"Santai aja, nanti juga terbiasa."',
      moreEffective: 'Menyepakati target kecil, latihan bersama, umpan balik spesifik, dan tinjauan mingguan atas kemajuannya.',
    },
    practice: {
      title: 'Mentor a Communicator',
      steps: [
        'Pilih satu mentee dan sepakati tujuan serta jadwal.',
        'Lakukan sedikitnya tiga sesi dengan pola pertanyaan, praktik, dan feedback.',
        'Dokumentasikan perkembangan mentee dan refleksi dirimu sebagai mentor (tanpa data sensitif).',
      ],
      evidenceHint: 'Catatan sesi mentoring dan bukti kemajuan mentee dengan izinnya.',
    },
    reflectionPrompt: 'Apa tantangan terbesar saat mendampingi orang lain tanpa mengambil alih jalannya?',
    microHabit: 'Ajukan satu pertanyaan coaching hari ini: "Menurutmu langkah berikutnya apa?".',
  },
  {
    id: 'E03', level: 'PERUMUS', order: 3,
    title: 'Facilitation Mastery',
    hook: 'Fasilitasi tingkat mahir mengelola kelompok besar atau beragam, merancang proses, dan mengadaptasinya saat berjalan.',
    keyPoints: [
      'Rancang proses: tujuan, alur, metode, dan waktu, sekaligus rencana cadangan.',
      'Gunakan beragam metode agar semua gaya partisipasi terakomodasi.',
      'Kelola energi dan konflik kelompok tanpa mengambil alih hasilnya.',
    ],
    example: {
      setting: 'Memandu lokakarya 30 orang dengan tingkat pengalaman berbeda.',
      lessEffective: 'Ceramah panjang lalu tanya jawab singkat.',
      moreEffective: 'Pembukaan 5 menit, kerja kelompok kecil, berbagi hasil, ringkasan, dan evaluasi cepat di akhir.',
    },
    practice: {
      title: 'Facilitation Masterclass',
      steps: [
        'Rancang sesi 45–60 menit lengkap dengan tujuan, alur, metode, dan rencana cadangan.',
        'Pandu sesi, adaptasi saat dinamika berubah, dan kumpulkan umpan balik.',
        'Tulis pembelajaran dan perbaikan desain sesi.',
      ],
      evidenceHint: 'Desain sesi, dokumentasi, dan hasil umpan balik peserta.',
    },
    reflectionPrompt: 'Bagian mana dari proses fasilitasimu yang masih bergantung pada keberuntungan, bukan desain?',
    microHabit: 'Rancang satu pertemuan hari ini dengan tujuan, alur, dan hasil yang diharapkan di atas kertas.',
  },
  {
    id: 'E04', level: 'PERUMUS', order: 4,
    title: 'Communication Leadership & Influence',
    hook: 'Kepemimpinan komunikasi berarti menyampaikan visi, menggerakkan orang, dan menjaga integritas pengaruhmu.',
    keyPoints: [
      'Sampaikan visi yang jelas dan relevan bagi orang yang dipimpin.',
      'Bangun pengaruh dari kredibilitas, bukan posisi atau tekanan.',
      'Tangani situasi sulit dengan transparan dan bertanggung jawab.',
    ],
    example: {
      setting: 'Menyampaikan kegagalan program kepada tim dan pemangku kepentingan.',
      lessEffective: 'Menyalahkan faktor luar dan menghindari pertanyaan.',
      moreEffective: 'Mengakui kegagalan, menjelaskan pelajaran, menyampaikan langkah perbaikan, dan terbuka terhadap pertanyaan.',
    },
    practice: {
      title: 'Communication Leadership Challenge',
      steps: [
        'Hadapi satu tantangan kepemimpinan komunikasi (misal menyampaikan perubahan sulit).',
        'Susun pesan visi, bukti, dan ajakan, lalu sampaikan ke kelompok sungguhan.',
        'Evaluasi dampak dan refleksikan integritas pengaruhmu.',
      ],
      evidenceHint: 'Pesan yang disusun, bukti penyampaian, dan evaluasi dampak.',
    },
    reflectionPrompt: 'Apa yang membuat orang mau mengikuti seseorang, dan bagaimana kamu menguji pengaruhmu secara etis?',
    microHabit: 'Sampaikan satu pesan hari ini dengan format: mengapa penting, apa yang perlu dilakukan, apa dukungannya.',
  },
  {
    id: 'E05', level: 'PERUMUS', order: 5,
    title: 'Communication Systems & Culture',
    hook: 'Komunikasi yang baik bertahan karena sistem: standar, kebiasaan, dan budaya yang menopangnya.',
    keyPoints: [
      'Identifikasi pola komunikasi yang berulang dan penyebabnya (alur, norma, alat).',
      'Rancang standar sederhana: format rapat, alur informasi, aturan umpan balik.',
      'Ukur dan perbaiki, bukan berhenti di dokumen.',
    ],
    example: {
      setting: 'Rapat organisasi selalu molor dan keputusan tidak jelas.',
      lessEffective: 'Menegur peserta yang bicara terlalu lama.',
      moreEffective: 'Menetapkan agenda tertulis, pembatas waktu, pencatat keputusan, dan tinjauan bulanan atas efektivitas rapat.',
    },
    practice: {
      title: 'Communication Culture Blueprint',
      steps: [
        'Pilih satu komunitas atau tim yang kamu kenal baik.',
        'Petakan pola komunikasi, rancang tiga standar atau kebiasaan perbaikan, dan indikator keberhasilan.',
        'Uji satu intervensi kecil dan catat hasilnya.',
      ],
      evidenceHint: 'Blueprint budaya komunikasi dan hasil uji intervensi kecil.',
    },
    reflectionPrompt: 'Norma komunikasi apa di lingkunganmu yang paling perlu diubah, dan siapa yang perlu dilibatkan?',
    microHabit: 'Catat satu kebiasaan komunikasi di timmu hari ini yang bisa dijadikan standar.',
  },
  {
    id: 'E06', level: 'PERUMUS', order: 6,
    title: 'Impact, Reflection & Legacy',
    hook: 'Tahap akhir bukan soal seberapa banyak kamu tahu, tetapi dampak apa yang bertahan setelah kamu dan bagaimana ilmunya berpindah.',
    keyPoints: [
      'Tetapkan indikator dampak sebelum bertindak, lalu kumpulkan buktinya.',
      'Dokumentasikan proses supaya orang lain bisa mengulang (transfer).',
      'Refleksikan perjalananmu dan tinggalkan sesuatu yang berguna bagi penerus.',
    ],
    example: {
      setting: 'Menjalankan program latihan komunikasi untuk adik tingkat.',
      lessEffective: 'Program selesai tanpa catatan, lalu terlupakan.',
      moreEffective: 'Ada indikator awal-akhir, panduan singkat, dan satu penerus yang siap melanjutkan.',
    },
    practice: {
      title: 'Impact & Legacy Project',
      steps: [
        'Rancang proyek dampak dengan indikator terukur dan sasaran nyata.',
        'Jalankan, kumpulkan bukti, lalu evaluasi hasilnya.',
        'Dokumentasikan transfer pembelajaran: panduan, template, atau penerus.',
      ],
      evidenceHint: 'Laporan proyek, evaluasi dampak, dan dokumen transfer.',
    },
    reflectionPrompt: 'Apa warisan komunikasi yang ingin kamu tinggalkan, dan bukti apa yang menunjukkan ia bertahan?',
    microHabit: 'Tulis satu catatan pembelajaran hari ini yang bisa dipakai orang lain.',
  },
];
