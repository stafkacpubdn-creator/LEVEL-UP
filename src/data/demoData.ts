import type {
  DemoAdminModuleRecord,
  DemoAdminUserRecord,
  DemoParticipantRecord,
  FutureNavConcept,
  GameLevelDefinition,
  HabitArcPhase,
  SampleQuestScenario,
  UserRole,
  WorldZone,
} from '../types/levelup';

export const BRAND_INFO = {
  parentName: 'MA·CAN',
  parentFullName: 'Millah Abraham Communicators Academy Next-Gen',
  productName: 'LEVEL UP',
  tagline: 'Discover Yourself. Develop Your Skills. Level Up Your Life.',
  phaseLabel: 'Mode Demo · Prototipe Fase 1',
};

export const ROLE_DESCRIPTIONS: Record<
  UserRole,
  { label: string; titleId: string; summaryId: string; destinationLabel: string }
> = {
  PLAYER: {
    label: 'PLAYER',
    titleId: 'Peserta / Pemain',
    summaryId: 'Masuk ke Dunia Game MA·CAN untuk menjelajahi level PEMULA dan misi komunikasi.',
    destinationLabel: 'Masuk ke Game World',
  },
  FACILITATOR: {
    label: 'FACILITATOR',
    titleId: 'Fasilitator Pendamping',
    summaryId: 'Portal terpisah untuk memantau progres peserta, refleksi, dan umpan balik contoh.',
    destinationLabel: 'Masuk ke Portal Facilitator',
  },
  ADMIN: {
    label: 'ADMIN',
    titleId: 'Administrator Ekosistem',
    summaryId: 'Portal manajemen terpisah untuk meninjau peran, struktur level, dan konfigurasi.',
    destinationLabel: 'Masuk ke Portal Admin',
  },
};

export const GAME_LEVELS: GameLevelDefinition[] = [
  {
    code: 'BASIC',
    order: 1,
    title: 'Know Yourself',
    subtitleId: 'Fondasi Kesadaran Diri & Komunikasi',
    summaryId:
      'Mengenali kebiasaan komunikasi pribadi, menyimak aktif, kejelasan verbal, kesadaran non-verbal, empati, dan refleksi diri.',
    focusTopicsId: [
      'Menyimak Aktif (Active Listening)',
      'Kejelasan Verbal & Ringkas',
      'Kesadaran Non-Verbal',
      'Empati & Kecerdasan Emosional',
      'Umpan Balik Konstruktif',
      'Observasi & Refleksi Diri',
    ],
    status: 'active_preview',
  },
  {
    code: 'ABLE',
    order: 2,
    title: 'Take Action',
    subtitleId: 'Kepercayaan Diri & Inisiatif Interaksi',
    summaryId:
      'Melatih keberanian memulai percakapan, menyampaikan ide dengan jelas, mengajukan pertanyaan, dan mengatasi keraguan.',
    focusTopicsId: ['Inisiatif Interaksi', 'Menyampaikan Gagasan', 'Kepercayaan Diri Praktis'],
    status: 'coming_soon',
  },
  {
    code: 'FUN',
    order: 3,
    title: 'Make Connections',
    subtitleId: 'Koneksi Sosial & Alur Percakapan',
    summaryId:
      'Mengembangkan alur obrolan yang hangat, adaptabilitas sosial, membangun kedekatan (rapport), dan keterlibatan kelompok.',
    focusTopicsId: ['Alur Percakapan', 'Adaptabilitas Sosial', 'Membangun Relasi'],
    status: 'coming_soon',
  },
  {
    code: 'RUN',
    order: 4,
    title: 'Apply Skills',
    subtitleId: 'Persuasi Etis, Negosiasi & Kepemimpinan',
    summaryId:
      'Menerapkan komunikasi strategis dalam negosiasi, pengelolaan konflik, penanganan keberatan, dan koordinasi tim secara etis.',
    focusTopicsId: ['Negosiasi Etis', 'Manajemen Konflik', 'Komunikasi Tim'],
    status: 'coming_soon',
  },
  {
    code: 'EXPERT',
    order: 5,
    title: 'Master Communication',
    subtitleId: 'Public Speaking, Mentoring & Pengaruh Etis',
    summaryId:
      'Menguasai komunikasi publik, pendampingan (mentoring), pengaruh etis, dan komunikasi adaptif pada situasi kompleks.',
    focusTopicsId: ['Public Speaking', 'Mentoring', 'Kepemimpinan Komunikasi'],
    status: 'coming_soon',
  },
];

export const LEARNING_CYCLE_STEPS = [
  { code: 'DISCOVER', labelId: 'Temukan' },
  { code: 'UNDERSTAND', labelId: 'Pahami' },
  { code: 'PRACTICE', labelId: 'Latih' },
  { code: 'SIMULATE', labelId: 'Simulasikan' },
  { code: 'ACT', labelId: 'Terapkan' },
  { code: 'REFLECT', labelId: 'Refleksikan' },
  { code: 'GROW', labelId: 'Bertumbuh' },
];

export const WORLD_ZONES: WorldZone[] = [
  {
    id: 'lounge',
    code: '01',
    name: 'Lounge Kampus MA·CAN',
    roleLabel: 'Area Masuk Utama Game World',
    imagePath:
      `${import.meta.env.BASE_URL}assets/aistudio/01._Lounge_Kampus_Lingkungan_utama_saat_Player_memasuki_Game_World_022788d0.jpg`,
    imageAlt:
      'Suasana Lounge Kampus MA·CAN dengan sofa biru modern, meja kayu bundar, jendela kaca tinggi, dan logo MA·CAN Millah Abraham Communicators Academy Next-Gen di dinding kayu.',
    description:
      'Titik awal saat Player memasuki dunia LEVEL UP di kampus MA·CAN. Jelajahi sudut ruangan untuk melihat misi level PEMULA atau berpindah ke zona latihan.',
    recommendedAction: 'Klik titik interaksi pada layar atau buka pratinjau level PEMULA.',
    hotspots: [
      {
        id: 'hs-lounge-sofa',
        zoneId: 'lounge',
        xPercent: 56,
        yPercent: 72,
        label: 'Sapa Rekan di Lounge',
        contextTag: 'Misi Contoh · BASIC',
        description:
          'Latih kepekaan menyimak dan cara membuka obrolan singkat yang natural bersama rekan baru di area santai MA·CAN.',
        actionLabel: 'Coba Contoh Quest',
        actionType: 'open_basic_quest',
      },
      {
        id: 'hs-lounge-signage',
        zoneId: 'lounge',
        xPercent: 81,
        yPercent: 40,
        label: 'Dinding Identitas MA·CAN',
        contextTag: 'Peta 5 Level',
        description:
          'Lihat perjalanan lengkap lima level komunikasi dalam ekosistem MA·CAN dari PEMULA hingga PAKAR.',
        actionLabel: 'Buka Peta Level',
        actionType: 'open_level_map',
      },
      {
        id: 'hs-lounge-tables',
        zoneId: 'lounge',
        xPercent: 41,
        yPercent: 57,
        label: 'Menuju Area Diskusi',
        contextTag: 'Navigasi Ruang',
        description:
          'Berpindah ke ruang meja bundar kaca untuk melihat lingkungan latihan interaksi komunikasi kelompok.',
        actionLabel: 'Masuk Area Diskusi',
        actionType: 'switch_zone',
        targetZoneId: 'discussion',
      },
    ],
  },
  {
    id: 'discussion',
    code: '02',
    name: 'Area Diskusi Modern',
    roleLabel: 'Zona Interaksi & Latihan Komunikasi',
    imagePath:
      `${import.meta.env.BASE_URL}assets/aistudio/02_Area_Diskusi_Tempat_interaksi_dan_latihan_komunikasi_8653b4dc.jpg`,
    imageAlt:
      'Ruang Area Diskusi MA·CAN dengan meja persegi panjang kayu terang, kursi kerja ergonomis, atrium kaca bertingkat, dan emblem MA·CAN di dinding panel kayu.',
    description:
      'Ruang kolaborasi terstruktur untuk melatih kejelasan verbal, mendengarkan tanpa memotong, dan menyampaikan pendapat secara konstruktif.',
    recommendedAction: 'Tinjau fokus kompetensi BASIC atau coba simulasi dialog contoh.',
    hotspots: [
      {
        id: 'hs-discussion-table',
        zoneId: 'discussion',
        xPercent: 54,
        yPercent: 74,
        label: 'Meja Simulasi Dialog',
        contextTag: 'Pratinjau PEMULA',
        description:
          'Lihat bagaimana siklus DISCOVER → REFLECT → GROW bekerja pada topik Active Listening dan Kejelasan Verbal.',
        actionLabel: 'Buka Pratinjau PEMULA',
        actionType: 'open_basic_overview',
      },
      {
        id: 'hs-discussion-atrium',
        zoneId: 'discussion',
        xPercent: 60,
        yPercent: 42,
        label: 'Pindah ke Sudut Refleksi',
        contextTag: 'Navigasi Ruang',
        description:
          'Lanjutkan ke ruang tenang dengan rak buku dan kursi santai untuk melihat pratinjau perjalanan kebiasaan 21 hari.',
        actionLabel: 'Masuk Sudut Refleksi',
        actionType: 'switch_zone',
        targetZoneId: 'reflection',
      },
    ],
  },
  {
    id: 'reflection',
    code: '03',
    name: 'Sudut Refleksi',
    roleLabel: 'Zona Refleksi & Pengembangan Diri',
    imagePath: `${import.meta.env.BASE_URL}assets/aistudio/03_Sudut_Refleksi_232b3115.jpg`,
    imageAlt:
      'Sudut Refleksi MA·CAN dengan rak buku kayu penuh literatur, kursi lounge kulit hitam, pencahayaan alami di sisi jendela pepohonan, dan plakat MA·CAN di dinding beton.',
    description:
      'Ruang tenang untuk merangkum pengalaman interaksi, mencatat kesadaran diri, dan meninjau kerangka perjalanan kebiasaan tanpa tekanan angka.',
    recommendedAction: 'Jelajahi kerangka 21 hari level PEMULA (Data Ilustrasi).',
    hotspots: [
      {
        id: 'hs-reflection-chairs',
        zoneId: 'reflection',
        xPercent: 46,
        yPercent: 75,
        label: 'Kerangka Kebiasaan 21 Hari',
        contextTag: 'Data Ilustrasi · PEMULA',
        description:
          'Tinjau ilustrasi tahapan Kesadaran, Praktik, dan Integrasi yang dirancang suportif tanpa hukuman streak.',
        actionLabel: 'Lihat Perjalanan 21 Hari',
        actionType: 'open_basic_habit',
      },
      {
        id: 'hs-reflection-back',
        zoneId: 'reflection',
        xPercent: 20,
        yPercent: 55,
        label: 'Kembali ke Lounge Kampus',
        contextTag: 'Navigasi Ruang',
        description: 'Kembali ke area masuk utama Game World di Lounge Kampus MA·CAN.',
        actionLabel: 'Ke Lounge Kampus',
        actionType: 'switch_zone',
        targetZoneId: 'lounge',
      },
    ],
  },
];

export const FUTURE_PLAYER_NAV_CONCEPTS: FutureNavConcept[] = [
  {
    id: 'character',
    label: 'CHARACTER',
    phaseNote: 'Segera Hadir · Fase Lanjutan',
    description:
      'Studio identitas & penyesuaian avatar digital realistis. Pada Fase 1, identitas Player masih bersifat sementara (Demo).',
  },
  {
    id: 'learning',
    label: 'LEARNING',
    phaseNote: 'Segera Hadir · Fase Kurikulum',
    description:
      'Modul pembelajaran interaktif terstruktur setelah kurikulum resmi level PEMULA disetujui.',
  },
  {
    id: 'social-sim',
    label: 'SOCIAL SIM',
    phaseNote: 'Segera Hadir · Fase Simulasi Sosial',
    description:
      'Mesin dialog bercabang deterministik dengan NPC fiktif dan refleksi multi-perspektif.',
  },
  {
    id: 'habit-journey',
    label: 'HABIT JOURNEY',
    phaseNote: 'Segera Hadir · Fase Kebiasaan',
    description:
      'Pelacakan misi harian 21 hari yang suportif tanpa hukuman streak atau pengurangan XP.',
  },
  {
    id: 'skill-tree',
    label: 'SKILL TREE',
    phaseNote: 'Segera Hadir · Fase Progresi',
    description:
      'Visualisasi perkembangan kompetensi komunikasi seperti Active Listening, Empati, dan Kejelasan Verbal.',
  },
  {
    id: 'achievements',
    label: 'ACHIEVEMENTS',
    phaseNote: 'Segera Hadir · Fase Progresi',
    description:
      'Pencapaian bermakna berbasis usaha, konsistensi latihan, dan kedalaman refleksi.',
  },
  {
    id: 'journal',
    label: 'JOURNAL',
    phaseNote: 'Segera Hadir · Privat Secara Default',
    description:
      'Catatan refleksi pribadi Player yang bersifat privat dan tidak pernah dipublikasikan secara sosial.',
  },
];

export const BASIC_HABIT_ARC_ILLUSTRATION: HabitArcPhase[] = [
  {
    id: 'phase-awareness',
    phaseTitle: 'Fase 1 · Kesadaran (Awareness)',
    dayRange: 'Hari 1–7 (Ilustrasi)',
    focusSummary: 'Mengamati kebiasaan komunikasi pribadi tanpa menghakimi.',
    sampleTopics: [
      'Mengenali pola komunikasi saat berinteraksi',
      'Kesadaran kontak mata, postur, dan gestur',
      'Menyadari kebiasaan menyimak vs memotong pembicaraan',
    ],
  },
  {
    id: 'phase-practice',
    phaseTitle: 'Fase 2 · Praktik (Practice)',
    dayRange: 'Hari 8–14 (Ilustrasi)',
    focusSummary: 'Melatih langkah kecil komunikasi dalam situasi sehari-hari.',
    sampleTopics: [
      'Menyapa dan membuka interaksi dengan nyaman',
      'Mengajukan pertanyaan terbuka dan menyimak aktif',
      'Menyampaikan pendapat dan apresiasi secara jelas',
    ],
  },
  {
    id: 'phase-integration',
    phaseTitle: 'Fase 3 · Integrasi (Integration)',
    dayRange: 'Hari 15–21 (Ilustrasi)',
    focusSummary: 'Menyatukan keterampilan mendengar, menanggapi, dan refleksi.',
    sampleTopics: [
      'Mendengarkan lalu merangkum poin lawan bicara',
      'Menyampaikan perbedaan pendapat secara hormat',
      'Komunikasi kelompok dan refleksi pertumbuhan',
    ],
  },
];

export const SAMPLE_BASIC_QUEST: SampleQuestScenario = {
  id: 'quest-demo-basic-01',
  title: 'Contoh Misi BASIC: Menyimak Sebelum Menanggapi',
  locationLabel: 'Lounge Kampus MA·CAN · Contoh Interaksi Fase 1',
  context:
    'Rekan satu kelompokmu terlihat ragu saat menjelaskan idenya di Lounge Kampus karena takut dianggap kurang relevan. Bagaimana respons komunikasimu?',
  npcName: 'Damar (Karakter Fiktif Demo)',
  npcRole: 'Rekan Diskusi Kampus',
  npcLine:
    '"Sebenarnya aku punya ide soal format presentasi kita nanti, tapi kayaknya terlalu sederhana deh dibanding ide teman-teman lain..."',
  reflectionPrompt:
    'Catatan refleksi pribadi (hanya tersimpan di sesi lokal browser ini, tidak dikirim ke server): Hal apa yang ingin kamu perhatikan saat mendengarkan teman minggu ini?',
  options: [
    {
      id: 'opt-listen',
      choiceText:
        '"Menarik, Damar. Boleh ceritain dulu bagian mana yang menurutmu paling penting? Aku pengin denger lengkapnya."',
      approachLabel: 'Pendekatan Menyimak Aktif & Terbuka',
      feedbackTitle: 'Mengundang Kejelasan & Rasa Aman',
      interpretationNote:
        'Dalam simulasi fiktif ini, lawan bicara cenderung merasa lebih dihargai sehingga bersedia memaparkan idenya secara utuh.',
      whatWorked:
        'Pertanyaan terbuka memberi ruang tanpa langsung menilai sederhana atau tidaknya gagasan tersebut.',
      alternativeTip:
        'Setelah ia selesai bicara, kamu bisa merangkum 1 kalimat inti sebelum menambahkan sudut pandangmu.',
    },
    {
      id: 'opt-reassure-fast',
      choiceText:
        '"Santai aja, ide sederhana biasanya justru bagus kok. Langsung aja kita pakai format biasanya biar cepat."',
      approachLabel: 'Pendekatan Cepat & Langsung Memutuskan',
      feedbackTitle: 'Niat Baik, Namun Ruang Eksplorasi Tertutup',
      interpretationNote:
        'Lawan bicara mungkin merasa tenang sesaat, tetapi idenya sendiri belum sempat didengar dan dipahami kelompok.',
      whatWorked:
        'Nada bicara terdengar suportif dan tidak menghakimi.',
      alternativeTip:
        'Sisihkan 30 detik untuk bertanya lebih dulu sebelum mengambil keputusan agar kontribusi anggota tetap muncul.',
    },
    {
      id: 'opt-clarify-goal',
      choiceText:
        '"Justru yang sederhana sering lebih gampang dipahami audiens. Kamu kepikiran alur pembukanya seperti apa?"',
      approachLabel: 'Pendekatan Validasi & Pertanyaan Spesifik',
      feedbackTitle: 'Memvalidasi Sekaligus Mengarahkan Fokus',
      interpretationNote:
        'Pendekatan ini membantu rekan yang ragu agar fokus pada langkah awal yang konkret tanpa merasa tertekan.',
      whatWorked:
        'Mengubah keraguan menjadi pertanyaan spesifik yang mudah dijawab.',
      alternativeTip:
        'Pastikan nada suara tetap tenang dan beri jeda agar lawan bicara tidak merasa diburu-buru.',
    },
  ],
};

export const DEMO_FACILITATOR_PARTICIPANTS: DemoParticipantRecord[] = [
  {
    id: 'demo-p-01',
    name: 'Raka Pratama (Contoh)',
    cohort: 'Kohort Remaja A · Contoh',
    activeLevel: 'BASIC',
    habitStageLabel: 'Fase 1 · Kesadaran (Ilustrasi)',
    completedReflectionsCount: 4,
    engagementStatus: 'Aktif Berlatih',
    latestReflectionSnippet:
      'Contoh catatan: Minggu ini mulai sadar kalau saya sering memotong kalimat teman saat sedang bersemangat.',
    facilitatorNotePreview:
      'Contoh umpan balik: Apresiasi kesadaran diri awal; ajak latihan jeda 2 detik sebelum menanggapi.',
  },
  {
    id: 'demo-p-02',
    name: 'Nadia Putri (Contoh)',
    cohort: 'Kohort Remaja A · Contoh',
    activeLevel: 'BASIC',
    habitStageLabel: 'Fase 2 · Praktik (Ilustrasi)',
    completedReflectionsCount: 6,
    engagementStatus: 'Aktif Berlatih',
    latestReflectionSnippet:
      'Contoh catatan: Mencoba mengajukan pertanyaan terbuka saat diskusi kelompok dan suasananya terasa lebih cair.',
    facilitatorNotePreview:
      'Contoh umpan balik: Pertanyaan terbuka sudah tepat; lanjutkan latihan merangkum poin teman.',
  },
  {
    id: 'demo-p-03',
    name: 'Bagas Wijaya (Contoh)',
    cohort: 'Kohort Gen-Z B · Contoh',
    activeLevel: 'BASIC',
    habitStageLabel: 'Fase 1 · Kesadaran (Ilustrasi)',
    completedReflectionsCount: 1,
    engagementStatus: 'Perlu Dukungan',
    latestReflectionSnippet:
      'Contoh catatan: Masih merasa canggung memulai sapaan di ruang diskusi baru.',
    facilitatorNotePreview:
      'Contoh umpan balik: Tidak ada penalti jeda—mulai lagi dengan target sederhana menyapa satu orang.',
  },
  {
    id: 'demo-p-04',
    name: 'Salsa Amelia (Contoh)',
    cohort: 'Kohort Gen-Z B · Contoh',
    activeLevel: 'BASIC',
    habitStageLabel: 'Pengenalan Awal (Ilustrasi)',
    completedReflectionsCount: 2,
    engagementStatus: 'Baru Bergabung',
    latestReflectionSnippet:
      'Contoh catatan: Menjelajahi perbedaan bahasa verbal yang jelas dan nada suara yang ramah.',
    facilitatorNotePreview:
      'Contoh umpan balik: Dukung eksplorasi awal dengan misi singkat di Area Diskusi.',
  },
];

export const DEMO_ADMIN_USERS: DemoAdminUserRecord[] = [
  {
    id: 'adm-u-1',
    displayName: 'Peserta Demo 01 (Contoh)',
    email: 'player.contoh@demo.local',
    role: 'PLAYER',
    cohortOrUnit: 'Kohort Remaja A (Demo)',
    accountState: 'Aktif (Demo)',
  },
  {
    id: 'adm-u-2',
    displayName: 'Fasilitator Demo (Contoh)',
    email: 'facilitator.contoh@demo.local',
    role: 'FACILITATOR',
    cohortOrUnit: 'Pendamping Kohort A & B (Demo)',
    accountState: 'Aktif (Demo)',
  },
  {
    id: 'adm-u-3',
    displayName: 'Admin Demo (Contoh)',
    email: 'admin.contoh@demo.local',
    role: 'ADMIN',
    cohortOrUnit: 'Tata Kelola Ekosistem MA·CAN (Demo)',
    accountState: 'Aktif (Demo)',
  },
  {
    id: 'adm-u-4',
    displayName: 'Peserta Demo 02 (Contoh)',
    email: 'peserta2.contoh@demo.local',
    role: 'PLAYER',
    cohortOrUnit: 'Kohort Gen-Z B (Demo)',
    accountState: 'Menunggu Tinjauan (Demo)',
  },
];

export const DEMO_ADMIN_MODULES: DemoAdminModuleRecord[] = [
  {
    id: 'mod-1',
    level: 'BASIC',
    title: 'Menyimak Aktif & Kesadaran Diri (Contoh)',
    learningCycleStage: 'DISCOVER · UNDERSTAND · REFLECT',
    approvalStatus: 'Pratinjau Fase 1',
  },
  {
    id: 'mod-2',
    level: 'BASIC',
    title: 'Kerangka Perjalanan Kebiasaan 21 Hari (Ilustrasi)',
    learningCycleStage: 'PRACTICE · ACT · GROW',
    approvalStatus: 'Kerangka Rencana',
  },
  {
    id: 'mod-3',
    level: 'ABLE',
    title: 'Inisiatif & Keberanian Berbicara',
    learningCycleStage: 'Tahap Lanjutan',
    approvalStatus: 'Segera Hadir',
  },
  {
    id: 'mod-4',
    level: 'FUN',
    title: 'Membangun Koneksi Sosial Autentik',
    learningCycleStage: 'Tahap Lanjutan',
    approvalStatus: 'Segera Hadir',
  },
  {
    id: 'mod-5',
    level: 'RUN',
    title: 'Persuasi Etis & Manajemen Konflik',
    learningCycleStage: 'Tahap Lanjutan',
    approvalStatus: 'Segera Hadir',
  },
  {
    id: 'mod-6',
    level: 'EXPERT',
    title: 'Kepemimpinan Komunikasi & Mentoring',
    learningCycleStage: 'Tahap Lanjutan',
    approvalStatus: 'Segera Hadir',
  },
];
