import type { LevelCode } from '../../types/levelup';
import type { ArchetypeId, ArchetypeItem, ItemTier } from '../../types/learning';

/**
 * 5 archetypes x 5 items per tier (PDF slides 4, 10, 15). Tier wording follows "Archetype tumbuh seiring level":
 * tier 1 = BASIC, tier 2 = RUN, tier 3 = EXPERT. DRAFT items: need content review before real use.
 */
const raw: Record<ItemTier, Record<ArchetypeId, string[]>> = {
  1: {
    observer: [
      'Saya memperhatikan detail kecil dalam percakapan atau situasi.',
      'Saya mengamati suasana sebelum ikut bicara.',
      'Saya menyadari perubahan ekspresi atau nada lawan bicara.',
      'Saya mengingat konteks dan latar dari sebuah pembicaraan.',
      'Saya lebih suka memahami situasi dulu sebelum menyampaikan pendapat.',
    ],
    connector: [
      'Saya memperhatikan perasaan orang di sekitar saya.',
      'Saya menjaga agar hubungan tetap hangat saat berbeda pendapat.',
      'Saya menyadari siapa yang merasa tidak nyaman di dalam kelompok.',
      'Saya meluangkan waktu menanyakan kabar orang lain.',
      'Saya mudah membuat orang merasa diterima.',
    ],
    expressor: [
      'Saya mudah menyampaikan gagasan secara lisan.',
      'Saya antusias berbagi ide dalam diskusi.',
      'Saya menyampaikan pendapat meski belum diminta.',
      'Saya memakai cerita atau contoh agar gagasan lebih hidup.',
      'Saya nyaman menjadi pusat perhatian saat berbicara.',
    ],
    structurer: [
      'Saya menyusun poin sebelum berbicara.',
      'Saya menyukai alur dan urutan yang jelas.',
      'Saya membuat catatan atau daftar untuk merapikan pembicaraan.',
      'Saya menjaga pembicaraan tetap pada topik.',
      'Saya merapikan informasi supaya mudah dipahami.',
    ],
    initiator: [
      'Saya biasanya yang memulai percakapan.',
      'Saya mengajak orang lain bergerak ketika diskusi buntu.',
      'Saya mengusulkan langkah berikutnya tanpa menunggu.',
      'Saya menghidupkan suasana saat percakapan sepi.',
      'Saya lebih menyukai tindakan nyata dibanding diskusi panjang.',
    ],
  },
  2: {
    observer: [
      'Saya menganalisis konteks dan waktu yang tepat sebelum menyampaikan pesan.',
      'Saya mengidentifikasi risiko komunikasi sebelum bertindak.',
      'Saya membaca dinamika kelompok sebelum mengambil posisi.',
      'Saya memeriksa asumsi saya dengan fakta sebelum menyimpulkan.',
      'Saya memperhatikan sinyal halus yang menandakan keberatan.',
    ],
    connector: [
      'Saya menjembatani kepentingan pihak yang berbeda.',
      'Saya membantu pihak yang berselisih memahami sudut pandang satu sama lain.',
      'Saya menjaga relasi saat harus menyampaikan hal yang tidak populer.',
      'Saya mengenali kepentingan tersembunyi di balik sikap seseorang.',
      'Saya menghubungkan orang yang membutuhkan dukungan satu sama lain.',
    ],
    expressor: [
      'Saya menyampaikan argumen dengan alasan dan bukti.',
      'Saya menyesuaikan gaya bicara dengan audiens yang berbeda.',
      'Saya menangani keberatan dengan tenang dan terstruktur.',
      'Saya merancang pesan agar mudah diingat dan ditindaklanjuti.',
      'Saya mengajak orang bertindak tanpa menekan.',
    ],
    structurer: [
      'Saya mengelola alur diskusi sampai ada keputusan.',
      'Saya mencatat keputusan, penanggung jawab, dan tenggat.',
      'Saya merancang proses rapat atau kerja kelompok yang jelas.',
      'Saya membandingkan opsi dengan kriteria yang disepakati.',
      'Saya merangkum posisi semua pihak secara adil.',
    ],
    initiator: [
      'Saya mengoordinasikan orang untuk bertindak setelah diskusi.',
      'Saya memastikan tindak lanjut benar-benar dijalankan.',
      'Saya mengambil inisiatif saat situasi tidak jelas.',
      'Saya mendorong keputusan tepat waktu.',
      'Saya mengajak orang lain mengambil peran, bukan mengerjakan sendiri.',
    ],
  },
  3: {
    observer: [
      'Saya menganalisis situasi dari banyak sisi sebelum merancang strategi.',
      'Saya memetakan risiko komunikasi jangka panjang.',
      'Saya mengenali pola berulang dalam dinamika kelompok.',
      'Saya mengevaluasi dampak komunikasi dengan data atau bukti.',
      'Saya menyadari bias saya sendiri saat mengamati.',
    ],
    connector: [
      'Saya membangun kepercayaan jangka panjang dengan banyak pihak.',
      'Saya mengembangkan jaringan yang saling mendukung.',
      'Saya merawat hubungan dengan mentee atau rekan secara berkelanjutan.',
      'Saya menyatukan kelompok yang beragam menuju tujuan bersama.',
      'Saya menjadi tempat orang merasa aman untuk jujur.',
    ],
    expressor: [
      'Saya menyampaikan visi yang menggerakkan orang.',
      'Saya mengadaptasi pesan inti ke berbagai format dan audiens.',
      'Saya berbicara di depan publik dengan percaya diri dan terstruktur.',
      'Saya menyampaikan hal sulit dengan jujur dan empatik.',
      'Saya menginspirasi orang lain melalui cerita dan bukti.',
    ],
    structurer: [
      'Saya membangun sistem atau standar komunikasi yang dipakai orang lain.',
      'Saya mendokumentasikan metode agar bisa diulang.',
      'Saya merancang indikator untuk mengukur komunikasi.',
      'Saya meninjau dan memperbaiki proses komunikasi secara berkala.',
      'Saya menyederhanakan proses yang rumit menjadi langkah yang jelas.',
    ],
    initiator: [
      'Saya menggerakkan perubahan komunikasi dalam kelompok.',
      'Saya menyiapkan penerus yang mampu melanjutkan.',
      'Saya memulai inisiatif yang bermanfaat bagi banyak orang.',
      'Saya mendorong budaya umpan balik dan belajar bersama.',
      'Saya menggerakkan orang lain untuk memimpin.',
    ],
  },
};

export const ARCHETYPE_ITEMS: ArchetypeItem[] = ([1, 2, 3] as ItemTier[]).flatMap((tier) =>
  (Object.keys(raw[tier]) as ArchetypeId[]).flatMap((archetype) =>
    raw[tier][archetype].map((text, i) => ({ id: `AR${tier}-${archetype}-${i + 1}`, archetype, tier, text })),
  ),
);

/** PEMULA/MANDIRI/UTAMA use tier 1 so growth is comparable across baseline levels; MENTOR tier 2; PERUMUS tier 3. */
export function archetypeTierForLevel(level: LevelCode): ItemTier {
  return level === 'MENTOR' ? 2 : level === 'PERUMUS' ? 3 : 1;
}

export function archetypeForLevel(level: LevelCode): ArchetypeItem[] {
  const tier = archetypeTierForLevel(level);
  return interleave(ARCHETYPE_ITEMS.filter((a) => a.tier === tier));
}

/** Interleave archetypes so adjacent items are not from the same archetype (reduces response patterns). */
function interleave(items: ArchetypeItem[]): ArchetypeItem[] {
  const groups = new Map<ArchetypeId, ArchetypeItem[]>();
  items.forEach((i) => groups.set(i.archetype, [...(groups.get(i.archetype) ?? []), i]));
  const lists = [...groups.values()];
  const out: ArchetypeItem[] = [];
  const max = Math.max(...lists.map((l) => l.length));
  for (let i = 0; i < max; i += 1) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
}
