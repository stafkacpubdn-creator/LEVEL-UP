import type { LearningModule } from '../../types/learning';

export const FUN_MODULES: LearningModule[] = [
  {
    id: 'F01', level: 'UTAMA', order: 1,
    title: 'The Art of Connection',
    hook: 'Koneksi bukan soal jadi paling populer, tetapi membuat orang merasa dilihat dan nyaman bersamamu.',
    keyPoints: [
      'Cari kesamaan kecil (minat, pengalaman) sebagai pintu masuk percakapan.',
      'Tunjukkan rasa ingin tahu yang tulus, bukan sekadar basa-basi.',
      'Ingat detail kecil dari obrolan sebelumnya. Itu tanda kamu peduli.',
    ],
    example: {
      setting: 'Bertemu peserta baru di kegiatan komunitas.',
      lessEffective: '"Kamu jurusan apa?" lalu langsung ke topik sendiri.',
      moreEffective: '"Kamu tadi bilang suka fotografi, terakhir motret apa?"',
    },
    practice: {
      title: 'Meet someone new',
      steps: [
        'Kenalan dengan satu orang yang belum kamu kenal di lingkungan aman.',
        'Temukan satu kesamaan dan satu hal baru tentangnya.',
        'Tindak lanjuti dengan satu pesan ramah beberapa hari kemudian.',
      ],
      evidenceHint: 'Catatan kenalan, kesamaan yang ditemukan, dan tindak lanjutnya.',
    },
    reflectionPrompt: 'Apa yang membuatmu merasa terhubung dengan seseorang, dan bagaimana kamu bisa menciptakannya untuk orang lain?',
    microHabit: 'Tanyakan satu hal personal yang ringan ke seseorang hari ini, lalu simak jawabannya.',
  },
  {
    id: 'F02', level: 'UTAMA', order: 2,
    title: 'Empathy in Action',
    hook: 'Empati yang tidak diwujudkan hanya perasaan. Di sini kamu belajar menunjukkannya lewat tindakan nyata dan inklusi.',
    keyPoints: [
      'Validasi dulu sebelum memberi solusi: "Wajar kamu merasa begitu."',
      'Perhatikan siapa yang diam atau tersisih di kelompok, lalu ajak dengan cara yang nyaman.',
      'Inklusi berarti menyesuaikan, bukan menyeragamkan: beri beberapa cara berpartisipasi.',
    ],
    example: {
      setting: 'Satu anggota kelompok tidak pernah bicara di rapat.',
      lessEffective: 'Membiarkannya, atau menyorot: "Kamu kok diam aja?"',
      moreEffective: '"Aku penasaran pendapatmu soal bagian desain. Mau sampaikan sekarang atau lewat chat?"',
    },
    practice: {
      title: 'Make everyone feel included',
      steps: [
        'Dalam satu kegiatan kelompok, amati siapa yang belum terlibat.',
        'Ajak mereka dengan cara yang tidak menekan.',
        'Catat respons mereka dan apa yang berhasil.',
      ],
      evidenceHint: 'Catatan observasi inklusi dan respons peserta, atau umpan balik teman.',
    },
    reflectionPrompt: 'Kapan kamu pernah merasa tersisih di kelompok, dan apa yang akan membuatmu merasa diterima?',
    microHabit: 'Ajak satu anggota yang pasif untuk berpendapat dengan cara yang nyaman baginya.',
  },
  {
    id: 'F03', level: 'UTAMA', order: 3,
    title: 'Positive Social Energy',
    hook: 'Energi positif itu menular, tetapi tidak perlu dipaksakan. Humor yang baik menghangatkan, tidak merendahkan.',
    keyPoints: [
      'Energi positif: nada ramah, apresiasi spesifik, dan antusias yang jujur.',
      'Humor etis: tidak menyasar SARA, fisik, atau kelemahan orang. Tertawa bersama, bukan menertawakan.',
      'Baca suasana. Kadang yang dibutuhkan orang adalah tenang, bukan lelucon.',
    ],
    example: {
      setting: 'Rapat tegang karena tenggat mepet.',
      lessEffective: 'Menyindir anggota yang terlambat sebagai bahan lelucon.',
      moreEffective: '"Oke, kita punya tiga hari dan tiga kopi. Mari bagi tugas supaya kopinya cukup!"',
    },
    practice: {
      title: 'Positive energy dan humor etis',
      steps: [
        'Berikan tiga apresiasi spesifik kepada tiga orang berbeda dalam sehari.',
        'Sisipkan satu humor ringan yang aman dalam percakapan.',
        'Amati respons, lalu evaluasi apakah semua orang nyaman.',
      ],
      evidenceHint: 'Catatan apresiasi dan evaluasi respons.',
    },
    reflectionPrompt: 'Humor seperti apa yang membuatmu nyaman, dan apa yang membuatmu merasa tidak dihargai?',
    microHabit: 'Berikan satu apresiasi spesifik ("Aku suka caramu ...") kepada seseorang hari ini.',
  },
  {
    id: 'F04', level: 'UTAMA', order: 4,
    title: 'Trust & Relationship Building',
    hook: 'Kepercayaan dibangun dari hal kecil yang konsisten: menepati janji, jujur, dan menjaga rahasia.',
    keyPoints: [
      'Janji kecil yang ditepati lebih berharga dari janji besar yang gagal.',
      'Jujur dengan kebaikan: sampaikan kebenaran tanpa menyerang.',
      'Jika gagal memenuhi komitmen, kabari lebih awal dan tawarkan solusi.',
    ],
    example: {
      setting: 'Kamu tidak bisa menyelesaikan bagianmu tepat waktu.',
      lessEffective: 'Menghilang lalu muncul di hari H tanpa penjelasan.',
      moreEffective: '"Aku butuh tambahan sehari untuk bagianku. Bisa kukirim besok pagi, atau ada yang mau kubantu tukar?"',
    },
    practice: {
      title: 'Trust/commitment practice',
      steps: [
        'Buat satu komitmen kecil yang jelas kepada seseorang dan tepati.',
        'Catat tantangan yang muncul dan bagaimana kamu mengelolanya.',
        'Minta umpan balik: apakah ia merasa bisa mengandalkanmu?',
      ],
      evidenceHint: 'Catatan komitmen, hasil, dan umpan balik penerima.',
    },
    reflectionPrompt: 'Apa tindakan kecil dari orang lain yang paling membuatmu percaya padanya?',
    microHabit: 'Tepati satu janji kecil hari ini, atau kabari lebih awal jika tidak bisa.',
  },
  {
    id: 'F05', level: 'UTAMA', order: 5,
    title: 'Navigating Differences',
    hook: 'Perbedaan pandangan dan latar adalah hal wajar dalam kelompok. Cara menanganinya menentukan kualitas hubungan.',
    keyPoints: [
      'Pahami dulu kepentingan di balik posisi: apa yang sebenarnya dibutuhkan masing-masing pihak?',
      'Gunakan bahasa netral dan fokus pada isu, bukan menyerang pribadi.',
      'Cari titik temu atau opsi yang menguntungkan semua pihak sebelum memutuskan.',
    ],
    example: {
      setting: 'Dua teman berbeda pendapat soal pembagian tugas.',
      lessEffective: '"Kamu selalu aja gitu, nggak adil!"',
      moreEffective: '"Aku merasa bebanku lebih berat minggu ini. Bisa kita lihat ulang pembagiannya bersama?"',
    },
    practice: {
      title: 'Conflict simulation',
      steps: [
        'Latihan peran konflik ringan (pembagian tugas, jadwal, pendapat berbeda).',
        'Praktikkan: dengarkan, nyatakan kepentingan, ajukan opsi.',
        'Evaluasi: apakah hubungan tetap terjaga dan hasil tercapai?',
      ],
      evidenceHint: 'Catatan simulasi konflik dan hasil kesepakatan.',
    },
    reflectionPrompt: 'Saat berbeda pendapat, apakah kamu cenderung menghindar, melawan, atau mencari titik temu? Apa dampaknya?',
    microHabit: 'Saat tidak sependapat hari ini, ajukan dulu pertanyaan "Apa yang paling penting buatmu di sini?".',
  },
  {
    id: 'F06', level: 'UTAMA', order: 6,
    title: 'Community & Collaboration',
    hook: 'Kolaborasi yang baik membuat hasil kelompok lebih besar dari jumlah kontribusi individu.',
    keyPoints: [
      'Tetapkan tujuan bersama, peran, dan cara berkomunikasi sejak awal.',
      'Hargai kontribusi beragam, termasuk yang tidak terlihat (merapikan, menghubungkan, menenangkan).',
      'Evaluasi bersama di akhir: apa yang berjalan baik, apa yang diubah.',
    ],
    example: {
      setting: 'Menyelenggarakan kegiatan kecil untuk komunitas kampus.',
      lessEffective: 'Semua dikerjakan satu orang, yang lain hanya hadir.',
      moreEffective: 'Peran jelas (acara, konsumsi, dokumentasi), cek-in singkat tiap dua hari, evaluasi usai acara.',
    },
    practice: {
      title: 'Community Connection Project',
      steps: [
        'Dalam kelompok, rancang satu aktivitas yang membangun koneksi (obrolan, permainan, kegiatan bersama).',
        'Jalankan aktivitas dan bagi peran secara adil.',
        'Kumpulkan umpan balik peserta dan catat pembelajaran kelompok.',
      ],
      evidenceHint: 'Rencana aktivitas, dokumentasi, dan umpan balik teman (peer observation).',
    },
    reflectionPrompt: 'Apa kontribusi unikmu dalam kelompok, dan bagaimana kamu memastikan semua orang punya ruang berkontribusi?',
    microHabit: 'Tanyakan ke satu rekan kelompok: "Apa yang bisa kubantu supaya tugasmu lebih ringan?"',
  },
];
