import type { LevelCode } from '../../types/levelup';
import type { EqDimensionId, EqItem, ItemTier } from '../../types/learning';

/**
 * 5 EQ dimensions x 5 items per tier (PDF slides 4, 10, 16). Tier wording follows "EQ tumbuh seiring level":
 * tier 1 = ABLE wording, tier 2 = RUN, tier 3 = EXPERT. DRAFT items: need content review before real use.
 * This is a development framework, not a clinical or validated psychometric instrument (PDF slide 8).
 */
const raw: Record<ItemTier, Record<EqDimensionId, string[]>> = {
  1: {
    self_awareness: [
      'Saya menyadari emosi yang muncul saat berinteraksi.',
      'Saya tahu situasi yang biasanya memicu emosi kuat saya.',
      'Saya bisa menyebutkan perasaan saya dengan kata yang tepat.',
      'Saya menyadari bagaimana suasana hati saya memengaruhi cara bicara.',
      'Saya tahu kekuatan dan kelemahan komunikasi saya.',
    ],
    self_regulation: [
      'Saya menenangkan diri sebelum merespons saat emosi.',
      'Saya menahan diri dari kata-kata yang nanti saya sesali.',
      'Saya tetap sopan saat tidak setuju.',
      'Saya bisa menunda respons ketika merasa terpancing.',
      'Saya pulih dengan cepat setelah situasi yang kurang nyaman.',
    ],
    intrinsic_motivation: [
      'Saya berlatih komunikasi karena ingin berkembang, bukan karena disuruh.',
      'Saya tetap berlatih walau tidak ada yang menilai.',
      'Saya melihat kesalahan sebagai bahan belajar.',
      'Saya menetapkan tujuan kecil untuk komunikasi saya.',
      'Saya merayakan kemajuan kecil dalam berkomunikasi.',
    ],
    empathy: [
      'Saya merespons kebutuhan lawan bicara, bukan hanya kebutuhan saya.',
      'Saya mencoba memahami sudut pandang orang yang berbeda dari saya.',
      'Saya menyadari ketika seseorang butuh didengar.',
      'Saya menahan penilaian sampai memahami ceritanya.',
      'Saya menunjukkan kepedulian lewat kata dan tindakan.',
    ],
    social_skills: [
      'Saya mudah memulai dan menutup interaksi dengan baik.',
      'Saya bekerja sama dengan orang yang gayanya berbeda.',
      'Saya menyampaikan ketidaksetujuan dengan santun.',
      'Saya memberi dan menerima umpan balik sederhana.',
      'Saya membuat orang lain nyaman berbicara dengan saya.',
    ],
  },
  2: {
    self_awareness: [
      'Saya menyadari dampak keputusan komunikasi saya pada orang lain.',
      'Saya mengenali pola respons saya di bawah tekanan.',
      'Saya menyadari kapan emosi saya memengaruhi penilaian saya.',
      'Saya meminta masukan tentang cara saya memengaruhi orang.',
      'Saya mengevaluasi keputusan komunikasi setelah kejadian.',
    ],
    self_regulation: [
      'Saya tetap tenang dan jelas saat situasi memanas.',
      'Saya mengendalikan nada dan pilihan kata saat tertekan.',
      'Saya menjeda diskusi bila emosi terlalu tinggi.',
      'Saya tetap fokus pada tujuan walau diprovokasi.',
      'Saya mengelola stres agar tidak memengaruhi tim.',
    ],
    intrinsic_motivation: [
      'Saya mengambil tanggung jawab komunikasi tanpa menunggu diminta.',
      'Saya terdorong menyelesaikan masalah komunikasi yang sulit.',
      'Saya bertahan menghadapi penolakan dengan belajar darinya.',
      'Saya menetapkan standar tinggi untuk pekerjaan komunikasi saya.',
      'Saya mencari tantangan baru untuk mengasah kemampuan.',
    ],
    empathy: [
      'Saya memahami kepentingan pihak yang berbeda dari saya.',
      'Saya menimbang perasaan orang saat mengambil keputusan.',
      'Saya menyesuaikan pendekatan dengan kebutuhan masing-masing orang.',
      'Saya mendengar keberatan sebagai informasi, bukan serangan.',
      'Saya menghargai pihak yang tidak mendapat hasil yang diinginkan dalam negosiasi.',
    ],
    social_skills: [
      'Saya memfasilitasi diskusi agar semua terlibat.',
      'Saya bernegosiasi sampai tercapai kesepakatan yang adil.',
      'Saya memberi feedback yang jelas dan menghargai.',
      'Saya membangun dukungan untuk gagasan yang saya usulkan.',
      'Saya menyelesaikan konflik tanpa merusak hubungan.',
    ],
  },
  3: {
    self_awareness: [
      'Saya menyadari dampak dan bias saya terhadap orang yang saya pimpin.',
      'Saya rutin meminta dan merenungkan masukan tentang kepemimpinan saya.',
      'Saya mengenali kapan posisi saya membuat orang segan berbicara.',
      'Saya mengakui kesalahan saya secara terbuka.',
      'Saya menyadari nilai yang memandu keputusan komunikasi saya.',
    ],
    self_regulation: [
      'Saya menjaga ketenangan dan tanggung jawab di bawah tekanan besar.',
      'Saya menahan diri dari reaksi yang merugikan tim.',
      'Saya mengambil keputusan jernih saat situasi krisis.',
      'Saya mengelola emosi saya agar tidak menular ke kelompok.',
      'Saya bertanggung jawab atas dampak ucapan saya.',
    ],
    intrinsic_motivation: [
      'Saya terdorong mengembangkan orang lain.',
      'Saya merasa bermakna ketika orang lain tumbuh karena pendampingan saya.',
      'Saya menjaga semangat belajar walau sudah berpengalaman.',
      'Saya bertahan pada tujuan jangka panjang bagi komunitas.',
      'Saya berbagi pengetahuan tanpa menunggu imbalan.',
    ],
    empathy: [
      'Saya memahami kebutuhan dan kesiapan mentee saya.',
      'Saya menyesuaikan dukungan dengan tahap perkembangan setiap orang.',
      'Saya peka terhadap beragam latar belakang dalam kelompok.',
      'Saya mendengarkan kekhawatiran di balik perubahan yang saya usulkan.',
      'Saya menghormati batas dan kerahasiaan orang yang saya dampingi.',
    ],
    social_skills: [
      'Saya mendampingi, memfasilitasi, dan memimpin dengan gaya yang sesuai konteks.',
      'Saya membangun kolaborasi lintas kelompok.',
      'Saya memberi feedback yang membangun kepada mentee dan rekan.',
      'Saya menyatukan perbedaan menjadi tindakan bersama.',
      'Saya menumbuhkan norma komunikasi yang sehat dalam kelompok.',
    ],
  },
};

export const EQ_ITEMS: EqItem[] = ([1, 2, 3] as ItemTier[]).flatMap((tier) =>
  (Object.keys(raw[tier]) as EqDimensionId[]).flatMap((dimension) =>
    raw[tier][dimension].map((text, i) => ({ id: `EQ${tier}-${dimension}-${i + 1}`, dimension, tier, text })),
  ),
);

export function eqTierForLevel(level: LevelCode): ItemTier {
  return level === 'MENTOR' ? 2 : level === 'PERUMUS' ? 3 : 1;
}

export function eqForLevel(level: LevelCode): EqItem[] {
  const tier = eqTierForLevel(level);
  const items = EQ_ITEMS.filter((e) => e.tier === tier);
  const groups = new Map<EqDimensionId, EqItem[]>();
  items.forEach((i) => groups.set(i.dimension, [...(groups.get(i.dimension) ?? []), i]));
  const lists = [...groups.values()];
  const out: EqItem[] = [];
  for (let i = 0; i < 5; i += 1) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
}
