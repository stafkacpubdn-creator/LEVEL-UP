import type { LevelCode } from '../types/levelup';
import type {
  ArchetypeId,
  EqDimensionId,
  LearningModule,
  LevelDefinition,
  RubricGroup,
  RubricLevel,
} from '../types/learning';
import { ABLE_MODULES } from './modules/able';
import { BASIC_MODULES } from './modules/basic';
import { EXPERT_MODULES } from './modules/expert';
import { FUN_MODULES } from './modules/fun';
import { RUN_MODULES } from './modules/run';

/** Source: "LEVEL UP — Master Instrumen 5 Level" slides 2, 3, 9-13. Module texts are DRAFT. */
export const LEVELS: LevelDefinition[] = [
  {
    code: 'PEMULA', domain: 'PENGKABAR', order: 1, stage: 'Knowing', stageEn: 'Know Yourself', nameId: 'Pemula',
    guidingQuestion: 'Bagaimana pola komunikasiku?',
    focus: 'Awareness & baseline',
    mainEvidence: 'Refleksi, rekaman, observasi dasar',
    tagline: 'Mengenali pola komunikasi, emosi, kekuatan dan area pengembangan.',
    rubricGroup: 'PENGKABAR',
    finalChallenge: {
      title: 'Tantangan Akhir Pemula',
      evidence: ['Audit diri', 'Listening/paraphrase', 'Pesan 60 detik', 'Refleksi emosi', 'Interaksi positif'],
      note: 'Baseline rekaman/refleksi, self-assessment, observasi dasar, dan case kritik, cerita, perbedaan pendapat.',
    },
    modules: BASIC_MODULES,
  },
  {
    code: 'MANDIRI', domain: 'PENGKABAR', order: 2, stage: 'Doing', stageEn: 'Take Action', nameId: 'Mandiri',
    guidingQuestion: 'Apakah aku mampu melakukannya?',
    focus: 'Skill dalam tindakan',
    mainEvidence: 'Praktik terstruktur dan rubrik',
    tagline: 'Mengubah pengetahuan dasar menjadi keterampilan yang dilakukan mandiri.',
    rubricGroup: 'PENGKABAR',
    finalChallenge: {
      title: 'Tantangan Akhir Mandiri',
      evidence: ['Opening conversation', 'Active listening', 'Clear speaking', 'Questioning', 'Respons kritik', 'Constructive interaction'],
      note: '25 butir archetype, 25 butir EQ, skill practice, role-play dan bukti mandiri.',
    },
    modules: ABLE_MODULES,
  },
  {
    code: 'UTAMA', domain: 'PENGKABAR', order: 3, stage: 'Connecting', stageEn: 'Make Connections', nameId: 'Utama',
    guidingQuestion: 'Apakah komunikasiku membangun koneksi?',
    focus: 'Relasi, empati, inklusi',
    mainEvidence: 'Interaksi sosial dan kolaborasi',
    tagline: 'Membangun hubungan, kepercayaan, inklusi, empati dan kolaborasi.',
    rubricGroup: 'PENGKABAR',
    finalChallenge: {
      title: 'Connection Project',
      evidence: ['Kelompok merancang aktivitas', 'Diobservasi: inklusi, empati, trust, konflik, kolaborasi'],
      note: 'Peer observation, project evidence, rubrik inklusi/empati/kolaborasi.',
    },
    modules: FUN_MODULES,
  },
  {
    code: 'MENTOR', domain: 'PEMBINA', order: 4, stage: 'Applying Adaptively', stageEn: 'Apply Skills', nameId: 'Mentor',
    guidingQuestion: 'Apakah aku efektif dan adaptif?',
    focus: 'Strategi, fasilitasi, persuasi, konflik',
    mainEvidence: 'Simulasi kompleks',
    tagline: 'Menerapkan komunikasi secara terarah, strategis, efektif dan adaptif.',
    rubricGroup: 'PEMBINA',
    finalChallenge: {
      title: 'Enam Simulasi Mentor',
      evidence: ['Strategi untuk audiens berbeda', 'Persuasi dan objection', 'Fasilitasi', 'Negosiasi', 'Coaching', 'Adaptive leadership'],
      note: '6 simulasi; evidence strategi, performa, keputusan, agreement dan action plan.',
    },
    modules: RUN_MODULES,
  },
  {
    code: 'PERUMUS', domain: 'PEMBINA', order: 5, stage: 'Developing Others & Impact', stageEn: 'Master Communication', nameId: 'Perumus',
    guidingQuestion: 'Apakah aku mengembangkan orang dan sistem?',
    focus: 'Mastery, mentoring, leadership, impact',
    mainEvidence: 'Proyek autentik dan transfer',
    tagline: 'Mengembangkan komunikator, strategi, budaya, sistem dan dampak berkelanjutan.',
    rubricGroup: 'PEMBINA',
    finalChallenge: {
      title: 'Portofolio Perumus',
      evidence: ['Strategi', 'Mentoring dan coaching', 'Fasilitasi', 'Leadership', 'Culture blueprint', 'Impact project, evaluasi dan transfer'],
      note: 'Portfolio, proyek, bukti mentoring dan impact, evaluasi, refleksi dan transfer pembelajaran.',
    },
    modules: EXPERT_MODULES,
  },
];

export const LEVEL_BY_CODE: Record<LevelCode, LevelDefinition> = Object.fromEntries(
  LEVELS.map((l) => [l.code, l]),
) as Record<LevelCode, LevelDefinition>;

export const ALL_MODULES: LearningModule[] = LEVELS.flatMap((l) => l.modules);

export const MODULE_BY_ID: Record<string, LearningModule> = Object.fromEntries(
  ALL_MODULES.map((m) => [m.id, m]),
);

export function getLevel(code: LevelCode): LevelDefinition {
  return LEVEL_BY_CODE[code];
}

export function nextLevelCode(code: LevelCode): LevelCode | null {
  const order = LEVEL_BY_CODE[code].order;
  return LEVELS.find((l) => l.order === order + 1)?.code ?? null;
}

/** Rubric anchors L1-L4 per level group (PDF slide 7). */
export const RUBRIC_ANCHORS: Record<RubricGroup, Record<RubricLevel, string>> = {
  PENGKABAR: {
    1: 'Belum mengenali atau menunjukkan skill.',
    2: 'Skill dengan panduan.',
    3: 'Mengenali dan menerapkan skill.',
    4: 'Mengintegrasikan skill secara fleksibel.',
  },
  PEMBINA: {
    1: 'Belum mampu merancang, membimbing, mengevaluasi.',
    2: 'Strategi atau mentoring sebagian dengan arahan.',
    3: 'Merancang dan menjalankan secara mandiri.',
    4: 'Mengembangkan orang dan sistem, mengukur impact dan transfer.',
  },
};

/** General anchors (PDF slide 6). */
export const RUBRIC_GENERAL: Record<RubricLevel, { name: string; text: string }> = {
  1: { name: 'Belum Tampak', text: 'Perilaku belum terlihat meskipun kesempatan atau instruksi tersedia.' },
  2: { name: 'Dengan Arahan', text: 'Sebagian perilaku muncul dengan bantuan, contoh, atau prompt.' },
  3: { name: 'Mandiri', text: 'Mampu menerapkan secara mandiri dalam situasi yang dikenal.' },
  4: { name: 'Adaptif', text: 'Menyesuaikan strategi dengan konteks, perubahan, dan dinamika berbeda.' },
};

export const ARCHETYPES: Record<ArchetypeId, { name: string; essence: string; growth: Record<'PEMULA' | 'MANDIRI' | 'UTAMA' | 'MENTOR' | 'PERUMUS', string>; style: string; stretch: string }> = {
  observer: {
    name: 'Observer', essence: 'Mengamati detail dan konteks',
    growth: { PEMULA: 'Mengamati detail dan konteks', MANDIRI: 'Mengamati detail dan konteks', UTAMA: 'Mengamati detail dan konteks', MENTOR: 'Analisis konteks, timing, risiko', PERUMUS: 'Analisis multidimensi dan risiko' },
    style: 'Kamu cenderung paling nyaman latihan lewat pengamatan dulu. Beri dirimu waktu mencatat sebelum berlatih.',
    stretch: 'Ubah satu pengamatanmu hari ini menjadi satu ucapan langsung kepada seseorang.',
  },
  connector: {
    name: 'Connector', essence: 'Memperhatikan relasi dan perasaan',
    growth: { PEMULA: 'Memperhatikan relasi dan perasaan', MANDIRI: 'Memperhatikan relasi dan perasaan', UTAMA: 'Memperhatikan relasi dan perasaan', MENTOR: 'Menjembatani kepentingan', PERUMUS: 'Mengembangkan kepercayaan dan jaringan' },
    style: 'Kamu cenderung berkembang lewat latihan bersama orang lain. Ajak satu partner latihan.',
    stretch: 'Sampaikan satu pendapat jujur hari ini, bahkan jika berisiko tidak populer.',
  },
  expressor: {
    name: 'Expressor', essence: 'Aktif mengungkap gagasan',
    growth: { PEMULA: 'Aktif mengungkap gagasan', MANDIRI: 'Aktif mengungkap gagasan', UTAMA: 'Aktif mengungkap gagasan', MENTOR: 'Persuasi berbasis alasan dan bukti', PERUMUS: 'Menyampaikan visi' },
    style: 'Kamu cenderung bersemangat bicara. Latihan terbaik: berbicara lalu sengaja berhenti untuk mendengar.',
    stretch: 'Dalam satu obrolan, tahan diri bicara sampai orang lain selesai dua kali.',
  },
  structurer: {
    name: 'Structurer', essence: 'Sistematis',
    growth: { PEMULA: 'Sistematis', MANDIRI: 'Sistematis', UTAMA: 'Sistematis', MENTOR: 'Mengelola alur dan keputusan', PERUMUS: 'Membangun sistem, standar, metode' },
    style: 'Kamu cenderung suka rencana. Gunakan daftar periksa kecil untuk setiap latihan.',
    stretch: 'Lakukan satu percakapan tanpa naskah atau rencana, lalu catat apa yang terjadi.',
  },
  initiator: {
    name: 'Initiator', essence: 'Menggerakkan percakapan',
    growth: { PEMULA: 'Menggerakkan percakapan', MANDIRI: 'Menggerakkan percakapan', UTAMA: 'Menggerakkan percakapan', MENTOR: 'Koordinasi dan tindakan', PERUMUS: 'Menggerakkan perubahan dan penerus' },
    style: 'Kamu cenderung cepat memulai. Tambahkan jeda untuk memastikan semua ikut.',
    stretch: 'Biarkan orang lain memulai dan memimpin satu percakapan hari ini, lalu kamu hanya mendukung.',
  },
};

export const EQ_DIMENSIONS: Record<EqDimensionId, { name: string; essence: string; boost: string }> = {
  self_awareness: {
    name: 'Self-awareness', essence: 'Mengenali emosi sendiri',
    boost: 'Tuliskan tiga kata yang menggambarkan perasaanmu hari ini dan apa pemicunya.',
  },
  self_regulation: {
    name: 'Self-regulation', essence: 'Mengelola respons',
    boost: 'Sebelum merespons hal yang memancing emosi, tarik napas tiga kali lalu jawab.',
  },
  intrinsic_motivation: {
    name: 'Intrinsic motivation', essence: 'Dorongan dari dalam',
    boost: 'Tulis alasan pribadimu berlatih komunikasi dan satu kemajuan kecil yang kamu banggakan.',
  },
  empathy: {
    name: 'Empathy', essence: 'Memahami orang lain',
    boost: 'Tanyakan ke satu orang "Bagaimana kabarmu sebenarnya?" lalu simak tanpa menasihati.',
  },
  social_skills: {
    name: 'Social skills', essence: 'Membangun interaksi',
    boost: 'Mulai atau tutup satu interaksi dengan ucapan terima kasih yang spesifik.',
  },
};

export const ARCHETYPE_IDS: ArchetypeId[] = ['observer', 'connector', 'expressor', 'structurer', 'initiator'];
export const EQ_IDS: EqDimensionId[] = ['self_awareness', 'self_regulation', 'intrinsic_motivation', 'empathy', 'social_skills'];
