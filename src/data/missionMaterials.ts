export interface MissionMaterialTopic {
  id: number;
  title: string;
  image: string;
  summary: string;
}

const BASE_PATH = '/materi-misi';

export const MISSION_MATERIALS: MissionMaterialTopic[] = [
  {
    id: 1,
    title: 'ADAM BUKAN MANUSIA PERTAMA',
    image: `${BASE_PATH}/01-ADAM-BUKAN-MANUSIA-PERTAMA.webp`,
    summary: 'Memahami peran komunikator pembawa pesan kebaikan dan peradaban secara sadar dan terarah.',
  },
  {
    id: 2,
    title: 'Al-QURAN SEBAGAI “KITAB SEJARAH”',
    image: `${BASE_PATH}/02-Al-QURAN-SEBAGAI-KITAB-SEJARAH.webp`,
    summary: 'Kesadaran nilai, emosi, dan niat pribadi menjadi fondasi sebelum memengaruhi orang lain.',
  },
  {
    id: 3,
    title: 'Al-QURAN SEBAGAI PETUNJUK BAGI MANUSIA',
    image: `${BASE_PATH}/03-Al-QURAN-SEBAGAI-PETUNJUK.webp`,
    summary: 'Mendengarkan maksud, perasaan, dan konteks lawan bicara tanpa buru-buru menghakimi.',
  },
  {
    id: 4,
    title: 'ANTARA ISLAM DAN KHILAFAH',
    image: `${BASE_PATH}/04-ANTARA-ISLAM-DAN-KHILAFAH.webp`,
    summary: 'Menyusun kalimat yang lugas, runtut, dan mudah ditangkap oleh pendengar.',
  },
  {
    id: 5,
    title: 'APAKAH ANDA MUSLIM',
    image: `${BASE_PATH}/05-APAKAH-ANDA-MUSLIM.webp`,
    summary: 'Menyelaraskan ekspresi wajah, postur, dan intonasi agar pesan terasa tulus dan meyakinkan.',
  },
  {
    id: 6,
    title: 'HAMBA ALLAH YANG SEJATI',
    image: `${BASE_PATH}/06-HAMBA-ALLAH-YANG-SEJATI.webp`,
    summary: 'Langkah wajar memulai sapaan dan menciptakan suasana nyaman pada pertemuan pertama.',
  },
  {
    id: 7,
    title: 'ISLAM BUKAN AGAMA',
    image: `${BASE_PATH}/07-ISLAM-BUKAN-AGAMA.webp`,
    summary: 'Mengarahkan dialog melalui pertanyaan reflektif yang membantu lawan bicara berpikir jernih.',
  },
  {
    id: 8,
    title: 'KEMUSYRIKAN',
    image: `${BASE_PATH}/08-KEMUSYRIKAN.webp`,
    summary: 'Mengenali dan mengelola reaksi emosional diri sendiri serta merespons emosi orang lain.',
  },
  {
    id: 9,
    title: 'MEMBACA AYAT-AYAT MAKKIYAH DAN MADANIYAH',
    image: `${BASE_PATH}/09-MEMBACA-AYAT-MAKKIYAH-MADANIYAH.webp`,
    summary: 'Menyampaikan koreksi dan apresiasi secara objektif, hormat, dan mendorong pertumbuhan.',
  },
  {
    id: 10,
    title: 'MENJADI SAKSI-SAKSI ALLAH',
    image: `${BASE_PATH}/10-MENJADI-SAKSI-SAKSI-ALLAH.webp`,
    summary: 'Menyesuaikan pendekatan pesan sesuai karakter, latar belakang, dan kebutuhan audiens.',
  },
  {
    id: 11,
    title: 'PRASANGKA ITU PINTU DOSA',
    image: `${BASE_PATH}/11-PRASANGKA-ITU-PINTU-DOSA.webp`,
    summary: 'Merangkai alasan, contoh nyata, dan manfaat bersama agar ide mudah diterima.',
  },
  {
    id: 12,
    title: 'SEPUTAR AL-QURAN DAN PENAFSIRAN',
    image: `${BASE_PATH}/12-SEPUTAR-AL-QURAN-PENAFSIRAN.webp`,
    summary: 'Tetap tenang dan fokus pada solusi saat terjadi sudut pandang yang bertentangan.',
  },
  {
    id: 13,
    title: 'SETAN MAHLUK YANG NYATA',
    image: `${BASE_PATH}/13-SETAN-MAHLUK-YANG-NYATA.webp`,
    summary: 'Menjaga integritas data, kerahasiaan, dan adab dalam setiap pernyataan.',
  },
  {
    id: 14,
    title: 'SETIAP UMMAT MEMILIKI AJAL',
    image: `${BASE_PATH}/14-SETIAP-UMMAT-MEMILIKI-AJAL.webp`,
    summary: 'Menyelaraskan peran, ekspektasi, dan koordinasi agar tim bergerak seirama.',
  },
  {
    id: 15,
    title: 'SHIRATHAL MUSTAQIM',
    image: `${BASE_PATH}/15-SHIRATHAL-MUSTAQIM.webp`,
    summary: 'Menjawab keraguan dengan empati, data relevan, dan sikap terbuka tanpa defensif.',
  },
  {
    id: 16,
    title: 'SIKLUS PERADABAN',
    image: `${BASE_PATH}/16-SIKLUS-PERADABAN.webp`,
    summary: 'Menggunakan kisah nyata atau perumpamaan sederhana agar pesan lebih membekas.',
  },
  {
    id: 17,
    title: 'SURGA DI DUNIA',
    image: `${BASE_PATH}/17-SURGA-DI-DUNIA.webp`,
    summary: 'Mengelola gugup, mengatur tempo bicara, dan menjaga perhatian audiens.',
  },
  {
    id: 18,
    title: 'TIGA MASA KEGELAPAN',
    image: `${BASE_PATH}/18-TIGA-MASA-KEGELAPAN.webp`,
    summary: 'Membantu peserta atau rekan bertumbuh mandiri tanpa mengambil alih proses belajarnya.',
  },
  {
    id: 19,
    title: 'TUJUH YANG BERULANG-ULANG',
    image: `${BASE_PATH}/19-TUJUH-YANG-BERULANG-ULANG.webp`,
    summary: 'Meninjau kemajuan konsistensi harian, hambatan utama, dan langkah perbaikan berikutnya.',
  },
  {
    id: 20,
    title: 'UJIAN SAHABAT ORANG BERIMAN',
    image: `${BASE_PATH}/20-UJIAN-SAHABAT-ORANG-BERIMAN.webp`,
    summary: 'Mengikat seluruh keterampilan komunikasi ke dalam rencana kontribusi nyata jangka panjang.',
  },
];
