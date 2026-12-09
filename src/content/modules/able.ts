import type { LearningModule } from '../../types/learning';

export const ABLE_MODULES: LearningModule[] = [
  {
    id: 'A01', level: 'MANDIRI', order: 1,
    title: 'Initiating Communication',
    hook: 'Tahu caranya belum cukup. Level ini tentang berani memulai, bahkan saat belum merasa siap.',
    keyPoints: [
      'Mulai dengan kalimat pembuka sederhana yang sudah kamu siapkan (komentar situasi, pertanyaan ringan).',
      'Keraguan itu normal. Langkah kecil yang konsisten lebih efektif daripada menunggu percaya diri.',
      'Baca sinyal: apakah lawan bicara terbuka untuk ngobrol sekarang?',
    ],
    example: {
      setting: 'Duduk di sebelah orang yang belum kamu kenal di workshop.',
      lessEffective: 'Menatap ponsel dan berharap dia yang menyapa duluan.',
      moreEffective: '"Hai, aku Rani. Kamu sudah pernah ikut workshop kayak gini sebelumnya?"',
    },
    practice: {
      title: 'Memulai percakapan dengan orang baru',
      steps: [
        'Siapkan dua kalimat pembuka sesuai situasi.',
        'Mulai percakapan dengan satu orang baru dalam suasana aman (kelas, komunitas, acara).',
        'Catat: bagaimana kamu membuka, bagaimana responsnya, apa yang akan kamu ubah.',
      ],
      evidenceHint: 'Catatan percakapan pembuka atau umpan balik dari lawan bicara.',
    },
    reflectionPrompt: 'Apa yang paling kamu khawatirkan saat memulai percakapan, dan apa yang sebenarnya terjadi?',
    microHabit: 'Sapa satu orang yang belum akrab dengan satu kalimat pembuka hari ini.',
  },
  {
    id: 'A02', level: 'MANDIRI', order: 2,
    title: 'Active Listening in Action',
    hook: 'Di BASIC kamu belajar konsepnya. Di sini kamu membuktikan pemahamanmu dengan paraphrase dan cek akurasi.',
    keyPoints: [
      'Paraphrase: ulang inti pesan dengan kata sendiri, bukan membeo.',
      'Cek akurasi: "Apakah aku menangkapnya dengan benar?"',
      'Dengarkan juga yang tidak diucapkan: nada, jeda, dan perasaan di balik kata.',
    ],
    example: {
      setting: 'Dosen menjelaskan revisi tugasmu.',
      lessEffective: '"Oke, paham." (padahal belum yakin).',
      moreEffective: '"Berarti bagian metode perlu dipersingkat dan data ditambah dua contoh, benar begitu, Bu?"',
    },
    practice: {
      title: 'Listening/paraphrase dan cek akurasi',
      steps: [
        'Dengarkan penjelasan atau cerita seseorang tanpa menyela.',
        'Paraphrase inti dan perasaan yang kamu tangkap.',
        'Tanyakan cek akurasi dan catat apakah perlu koreksi.',
      ],
      evidenceHint: 'Catatan paraphrase dan respons lawan bicara.',
    },
    reflectionPrompt: 'Seberapa sering paraphrase-mu langsung tepat? Apa yang membuatmu meleset?',
    microHabit: 'Gunakan kalimat "Jadi maksudmu ... ya?" sekali dalam obrolan hari ini.',
  },
  {
    id: 'A03', level: 'MANDIRI', order: 3,
    title: 'Clear & Effective Speaking',
    hook: 'Menjelaskan ide atau instruksi dengan jelas menghemat waktu semua orang.',
    keyPoints: [
      'Kenali pendengar: sesuaikan istilah dan contoh dengan yang mereka pahami.',
      'Susun langkah atau poin berurutan, lalu cek apakah ada yang belum jelas.',
      'Gunakan contoh konkret. Satu contoh baik lebih kuat dari tiga definisi.',
    ],
    example: {
      setting: 'Mengajari teman memakai aplikasi tugas.',
      lessEffective: '"Ya tinggal klik-klik aja, gampang kok."',
      moreEffective: '"Tiga langkah: buka tab Tugas, tekan Tambah, isi judul. Coba sekarang, aku lihat."',
    },
    practice: {
      title: 'Menjelaskan ide/instruksi',
      steps: [
        'Pilih satu ide atau instruksi yang bisa dijelaskan dalam 2 menit.',
        'Jelaskan kepada seseorang yang belum paham topiknya.',
        'Minta ia menjelaskan ulang. Itu ujian kejelasanmu.',
      ],
      evidenceHint: 'Rekaman atau catatan hasil teach-back lawan bicara.',
    },
    reflectionPrompt: 'Bagian penjelasan mana yang membuat lawan bicara bingung, dan bagaimana kamu memperbaikinya?',
    microHabit: 'Jelaskan satu hal kecil hari ini dalam tiga langkah berurutan.',
  },
  {
    id: 'A04', level: 'MANDIRI', order: 4,
    title: 'Asking & Responding',
    hook: 'Pertanyaan yang baik membuka cerita. Respons yang baik membuat orang mau bercerita lagi.',
    keyPoints: [
      'Pertanyaan terbuka (apa, bagaimana, ceritakan) menggali lebih dalam dibanding ya/tidak.',
      'Pertanyaan lanjutan menunjukkan kamu mendengar.',
      'Jawab pertanyaan dengan jujur, ringkas, dan relevan. Tidak tahu itu boleh dikatakan.',
    ],
    example: {
      setting: 'Mewawancarai kakak tingkat tentang organisasi.',
      lessEffective: '"Organisasinya bagus ya?" ("Iya.")',
      moreEffective: '"Apa pengalaman paling berkesan di organisasi itu, dan apa yang kamu pelajari?"',
    },
    practice: {
      title: 'Wawancara mini 5 pertanyaan',
      steps: [
        'Siapkan 5 pertanyaan (minimal 3 terbuka) untuk satu narasumber.',
        'Lakukan wawancara 10 menit, sisipkan satu pertanyaan lanjutan.',
        'Catat pertanyaan yang paling menggali dan satu yang ingin kamu perbaiki.',
      ],
      evidenceHint: 'Daftar pertanyaan dan catatan hasil wawancara.',
    },
    reflectionPrompt: 'Pertanyaan mana yang paling membuat lawan bicaramu bercerita panjang? Kenapa menurutmu?',
    microHabit: 'Ajukan satu pertanyaan lanjutan ("Terus gimana?") dalam obrolan hari ini.',
  },
  {
    id: 'A05', level: 'MANDIRI', order: 5,
    title: 'Emotional Communication',
    hook: 'Mengungkapkan perasaan dan menerima kritik adalah dua sisi dari komunikasi emosional yang sehat.',
    keyPoints: [
      'Gunakan pernyataan "aku": "Aku merasa ... ketika ... karena ...".',
      'Saat dikritik, tarik napas, pahami isinya, pisahkan dari harga dirimu.',
      'Berbeda pendapat tidak sama dengan bermusuhan. Fokus pada isu, bukan pribadi.',
    ],
    example: {
      setting: 'Temanmu bilang presentasimu terlalu cepat.',
      lessEffective: '"Ya kan waktunya cuma sedikit! Kamu juga nggak lebih bagus."',
      moreEffective: '"Makasih masukannya. Bagian mana yang terasa paling cepat? Nanti aku coba perlambat."',
    },
    practice: {
      title: 'Role-play kritik/perbedaan',
      steps: [
        'Latihan peran dengan teman: satu memberi kritik atau pendapat berbeda, satu merespons.',
        'Respons dengan: apresiasi, klarifikasi, lalu tanggapan.',
        'Tukar peran, lalu diskusikan mana yang terasa paling sulit.',
      ],
      evidenceHint: 'Catatan role-play dan umpan balik partner.',
    },
    reflectionPrompt: 'Saat dikritik, apa reaksi pertamamu, dan apa yang bisa kamu lakukan agar responsmu lebih tenang?',
    microHabit: 'Ungkapkan satu perasaan hari ini dengan format "Aku merasa ... karena ...".',
  },
  {
    id: 'A06', level: 'MANDIRI', order: 6,
    title: 'Constructive Interaction',
    hook: 'Diskusi dan kerja bersama membutuhkan keterampilan menyumbang ide sekaligus memberi ruang bagi orang lain.',
    keyPoints: [
      'Sumbang ide dengan ringkas, lalu undang tanggapan.',
      'Bangun di atas ide orang lain: "Aku suka itu, dan bisa ditambah ...".',
      'Sepakati pembagian tugas dan tenggat sebelum bubar.',
    ],
    example: {
      setting: 'Rapat kelompok memilih topik proyek.',
      lessEffective: 'Diam lalu mengeluh setelah rapat selesai.',
      moreEffective: '"Aku condong ke topik B karena datanya mudah. Ada pertimbangan lain? Kita putuskan sebelum jam 4."',
    },
    practice: {
      title: 'Diskusi dan tugas bersama',
      steps: [
        'Ikuti atau ajak satu diskusi kecil dengan tugas bersama.',
        'Sumbang minimal satu ide dan bangun satu ide orang lain.',
        'Catat kesepakatan dan peranmu di akhir.',
      ],
      evidenceHint: 'Catatan diskusi dan kesepakatan akhir.',
    },
    reflectionPrompt: 'Dalam kerja kelompok, kamu lebih sering terlalu dominan, terlalu diam, atau seimbang? Apa buktinya?',
    microHabit: 'Dalam diskusi hari ini, bangun satu ide orang lain dengan "Aku suka itu, dan ...".',
  },
];
