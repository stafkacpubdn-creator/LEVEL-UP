import type { LevelCode } from '../../types/levelup';
import type { SelfItem } from '../../types/learning';

/** Two frequency items per module. Items marked (PDF) come verbatim from the Master Instrumen slides 5 & 14. */
const raw: Record<LevelCode, Array<[string, string, string]>> = {
  PEMULA: [
    ['B01', 'Saya menyadari kebiasaan bicara saya (tempo, jeda, kata pengisi).', 'Saya tahu kekuatan dan area pengembangan komunikasi saya.'],
    ['B02', 'Saya merangkum pesan sebelum merespons.', 'Saya menyimak tanpa memotong sampai lawan bicara selesai.'], // (PDF) item 1
    ['B03', 'Saya menyampaikan gagasan dengan inti yang jelas dan ringkas.', 'Saya mengatur tempo dan jeda saat berbicara.'],
    ['B04', 'Saya memperhatikan bahasa tubuh dan ekspresi saya saat berbicara.', 'Saya memperhatikan isyarat nonverbal lawan bicara.'],
    ['B05', 'Saya mengenali pemicu emosi saat berkomunikasi.', 'Saya bertanya tentang perasaan orang lain sebelum menilai.'], // (PDF) item 1
    ['B06', 'Saya membuka percakapan dengan sapaan atau pertanyaan terbuka.', 'Saya menutup percakapan dengan ramah dan jelas.'],
  ],
  MANDIRI: [
    ['A01', 'Saya memulai percakapan dengan orang yang belum akrab.', 'Saya tetap memulai percakapan walau merasa ragu.'],
    ['A02', 'Saya paraphrase untuk memastikan pemahaman.', 'Saya mengecek ketepatan pemahaman saya dengan bertanya.'], // (PDF) item 1
    ['A03', 'Saya menjelaskan ide atau instruksi secara berurutan dan jelas.', 'Saya menyesuaikan penjelasan dengan pemahaman pendengar.'],
    ['A04', 'Saya mengajukan pertanyaan terbuka dan pertanyaan lanjutan.', 'Saya menjawab pertanyaan dengan ringkas dan relevan.'],
    ['A05', 'Saya mengungkapkan perasaan dengan cara yang tidak menyalahkan.', 'Saya merespons kritik dengan tenang dan mencari isinya.'],
    ['A06', 'Saya menyumbang ide dan membangun ide orang lain dalam diskusi.', 'Saya menyepakati pembagian tugas dan tenggat dalam kerja bersama.'],
  ],
  UTAMA: [
    ['F01', 'Saya mencari kesamaan atau minat untuk membangun obrolan.', 'Saya mengingat detail kecil dari obrolan sebelumnya.'],
    ['F02', 'Saya mengajak anggota pasif berpartisipasi.', 'Saya memvalidasi perasaan orang lain sebelum memberi solusi.'], // (PDF) item 1
    ['F03', 'Saya memberi apresiasi spesifik kepada orang lain.', 'Saya memakai humor yang tidak merendahkan siapa pun.'],
    ['F04', 'Saya menepati janji dan komitmen kecil.', 'Saya mengabari lebih awal ketika tidak bisa memenuhi komitmen.'],
    ['F05', 'Saya mencari kepentingan di balik perbedaan pendapat.', 'Saya menyampaikan perbedaan pendapat tanpa menyerang pribadi.'],
    ['F06', 'Saya menghargai kontribusi beragam dalam kelompok.', 'Saya mengajak evaluasi bersama setelah kegiatan kelompok.'],
  ],
  MENTOR: [
    ['R01', 'Saya merumuskan tujuan dan audiens sebelum menyampaikan pesan penting.', 'Saya mengantisipasi risiko salah paham atau penolakan.'],
    ['R02', 'Saya merespons keberatan dengan alasan dan bukti.', 'Saya menjaga persuasi tetap etis, tanpa menyesatkan atau menekan.'], // (PDF) item 1
    ['R03', 'Saya menetapkan tujuan dan aturan main saat memimpin diskusi.', 'Saya memberi ruang bagi yang pasif dan menata yang dominan.'],
    ['R04', 'Saya menggali kepentingan di balik posisi saat bernegosiasi.', 'Saya mencatat kesepakatan dan tindak lanjut setelah konflik.'],
    ['R05', 'Saya memberi feedback dengan format situasi, perilaku, dan dampak.', 'Saya memakai pertanyaan coaching sebelum memberi saran.'],
    ['R06', 'Saya menyesuaikan gaya komunikasi dengan situasi dan kesiapan tim.', 'Saya tetap tenang dan terstruktur saat rencana berubah.'],
  ],
  PERUMUS: [
    ['E01', 'Saya mengaudit komunikasi dengan bukti sebelum menyusun strategi.', 'Saya menganalisis audiens, konteks, dan risiko secara menyeluruh.'],
    ['E02', 'Saya mendampingi orang lain berdasarkan kebutuhan mereka.', 'Saya mendokumentasikan kemajuan orang yang saya dampingi.'],
    ['E03', 'Saya merancang fasilitasi dengan tujuan, alur, dan rencana cadangan.', 'Saya mengadaptasi proses saat dinamika kelompok berubah.'],
    ['E04', 'Saya menyampaikan visi yang jelas dan relevan bagi orang yang saya pimpin.', 'Saya bertanggung jawab dan transparan saat menyampaikan hal sulit.'],
    ['E05', 'Saya membangun standar atau kebiasaan yang memperbaiki komunikasi tim.', 'Saya meninjau dan memperbaiki sistem komunikasi secara berkala.'],
    ['E06', 'Saya mengukur dampak dan dokumentasi transfer.', 'Saya merefleksikan pembelajaran dan membagikannya kepada orang lain.'], // (PDF) item 1
  ],
};

export const SELF_ITEMS: SelfItem[] = (Object.keys(raw) as LevelCode[]).flatMap((level) =>
  raw[level].flatMap(([moduleId, a, b]) => [
    { id: `S-${moduleId}-1`, level, moduleId, text: a },
    { id: `S-${moduleId}-2`, level, moduleId, text: b },
  ]),
);

export function selfForLevel(level: LevelCode): SelfItem[] {
  return SELF_ITEMS.filter((s) => s.level === level);
}
