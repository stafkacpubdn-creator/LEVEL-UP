import type { LearningModule } from '../../types/learning';

export const BASIC_MODULES: LearningModule[] = [
  {
    id: 'B01', level: 'PEMULA', order: 1,
    title: 'Mengenal Diri & Pola Komunikasi',
    hook: 'Sebelum memperbaiki cara bicara, kenali dulu cara bicaramu hari ini: apa yang sudah kuat dan apa yang sering luput.',
    keyPoints: [
      'Setiap orang punya pola: cepat atau lambat, banyak bicara atau banyak diam, detail atau garis besar.',
      'Pola bukan label permanen. Ia kebiasaan yang bisa diamati, lalu dilatih.',
      'Rekaman suara adalah cermin paling jujur karena kamu mendengar dirimu seperti didengar orang lain.',
    ],
    example: {
      setting: 'Menjelaskan rencana tugas kelompok lewat voice note.',
      lessEffective: '"Jadi gini, eh maksudku, pokoknya kita bagi dulu aja, ehm, nanti lihat."',
      moreEffective: '"Ada tiga bagian tugas. Aku ambil riset, kamu desain, dia presentasi. Kita cek lagi Kamis."',
    },
    practice: {
      title: 'Rekam berbicara 1–2 menit dan amati pola',
      steps: [
        'Pilih topik bebas (hobi, hari ini, tempat favorit) lalu rekam 1–2 menit.',
        'Dengarkan ulang. Catat 2 hal yang sudah baik dan 2 pola yang ingin kamu ubah (misal: kata pengisi, tempo, jeda).',
        'Tulis satu kalimat: "Pola komunikasiku saat ini cenderung ...".',
      ],
      evidenceHint: 'Rekaman atau catatan audit diri 4 poin.',
    },
    reflectionPrompt: 'Apa satu hal tentang caramu bicara yang baru kamu sadari setelah mendengar rekamanmu?',
    microHabit: 'Rekam 30 detik tentang harimu, dengarkan sekali, catat satu pola.',
  },
  {
    id: 'B02', level: 'PEMULA', order: 2,
    title: 'Seni Mendengarkan',
    hook: 'Mendengar itu bukan menunggu giliran bicara. Mendengar adalah memastikan kamu benar-benar paham.',
    keyPoints: [
      'Fokus penuh: simpan ponsel, tatap lawan bicara, tahan keinginan memotong.',
      'Tangkap isi (apa yang dikatakan) dan perasaan (bagaimana dikatakan).',
      'Merangkum dengan kata sendiri membuktikan kamu menyimak dan memberi kesempatan koreksi.',
    ],
    example: {
      setting: 'Temanmu bercerita tentang tugas yang menumpuk.',
      lessEffective: '"Aku juga banyak tugas kok, bahkan lebih parah."',
      moreEffective: '"Jadi tiga tugas jatuh tempo minggu ini dan kamu bingung mulai dari mana, ya?"',
    },
    practice: {
      title: 'Mendengarkan 3 menit dan merangkum',
      steps: [
        'Minta seseorang bercerita 3 menit (atau putar podcast pendek).',
        'Selama mendengar, jangan menyela. Catat kata kunci saja.',
        'Rangkum dalam 2–3 kalimat dan tanyakan: "Sudah tepat belum?"',
      ],
      evidenceHint: 'Rangkuman tertulis dan jawaban lawan bicara atas cek ketepatan.',
    },
    reflectionPrompt: 'Kapan kamu paling sulit menahan diri untuk tidak memotong pembicaraan, dan apa pemicunya?',
    microHabit: 'Dalam satu obrolan hari ini, rangkum ucapan lawan bicara satu kali sebelum merespons.',
  },
  {
    id: 'B03', level: 'PEMULA', order: 3,
    title: 'Berbicara dengan Jelas',
    hook: 'Gagasan bagus yang disampaikan berputar-putar akan hilang. Jelas dan ringkas adalah bentuk menghargai pendengar.',
    keyPoints: [
      'Satu pesan utama per kesempatan bicara: mulai dari inti, lalu alasan, lalu contoh.',
      'Atur tempo dan jeda. Jeda singkat membuat pesan lebih mudah dicerna.',
      'Hindari kata pengisi berlebihan dengan mengganti keraguan dengan napas dan jeda.',
    ],
    example: {
      setting: 'Mengusulkan tema untuk acara kelas.',
      lessEffective: '"Mungkin kita bisa, gimana ya, sesuatu yang seru gitu."',
      moreEffective: '"Usulku tema film jadul. Alasannya semua bisa ikut dan dekorasinya murah."',
    },
    practice: {
      title: 'Sampaikan satu gagasan dalam 60 detik',
      steps: [
        'Tulis satu gagasan dalam satu kalimat inti.',
        'Susun: inti, satu alasan, satu contoh. Latihan sekali.',
        'Sampaikan 60 detik (direkam atau di depan seseorang) dan nilai kejelasannya.',
      ],
      evidenceHint: 'Rekaman 60 detik atau umpan balik singkat dari pendengar.',
    },
    reflectionPrompt: 'Bagian mana dari penyampaianmu yang paling jelas, dan bagian mana yang masih berputar-putar?',
    microHabit: 'Jawab satu pertanyaan hari ini dengan pola inti, alasan, contoh dalam 3 kalimat.',
  },
  {
    id: 'B04', level: 'PEMULA', order: 4,
    title: 'Bahasa Tubuh & Ekspresi',
    hook: 'Tubuhmu ikut bicara. Kalau kata dan ekspresi tidak sejalan, orang cenderung percaya pada ekspresi.',
    keyPoints: [
      'Perhatikan kontak mata, postur, gerak tangan, dan ekspresi wajah.',
      'Keselarasan verbal dan nonverbal membuat pesan terasa tulus.',
      'Budaya dan kebiasaan pribadi berbeda. Amati pola, jangan langsung menyimpulkan niat orang.',
    ],
    example: {
      setting: 'Mengatakan "aku siap bantu" saat teman meminta tolong.',
      lessEffective: 'Berkata "siap" sambil menunduk, menatap layar, dan menghela napas.',
      moreEffective: 'Berkata "siap, kapan butuhnya?" sambil menatap dan menghadap ke arahnya.',
    },
    practice: {
      title: 'Amati keselarasan verbal/nonverbal',
      steps: [
        'Amati dua percakapan (nyata atau video). Catat kata dan sikap tubuhnya.',
        'Tandai momen saat keduanya selaras dan saat tidak selaras.',
        'Pilih satu isyarat nonverbal dirimu yang ingin kamu latih.',
      ],
      evidenceHint: 'Catatan observasi dua momen: selaras dan tidak selaras.',
    },
    reflectionPrompt: 'Isyarat nonverbal apa yang menurutmu paling sering kamu tampilkan tanpa sadar?',
    microHabit: 'Saat menyapa seseorang hari ini, tatap matanya sebentar dan tersenyum tipis.',
  },
  {
    id: 'B05', level: 'PEMULA', order: 5,
    title: 'Mengenali Emosi & Empati',
    hook: 'Emosi yang tidak dikenali mudah meledak. Emosi yang dikenali bisa dikelola, dan membuatmu lebih peka pada orang lain.',
    keyPoints: [
      'Beri nama pada emosimu: kesal, cemas, kecewa, senang. Nama yang tepat menenangkan.',
      'Kenali pemicu dan responsmu: apa yang terjadi, apa yang kamu rasakan, apa yang kamu lakukan.',
      'Empati dimulai dari bertanya: "Kamu sedang merasa apa?" lalu menyimak tanpa menghakimi.',
    ],
    example: {
      setting: 'Pesanmu dibaca tapi tidak dibalas seharian.',
      lessEffective: 'Langsung mengirim "Kok cuekin sih?!" lalu merajuk.',
      moreEffective: 'Menyadari "aku kecewa", menarik napas, lalu bertanya santai "Sibuk ya? Kabari kalau sudah sempat."',
    },
    practice: {
      title: 'Catat pemicu emosi dan respons',
      steps: [
        'Selama 3 hari, catat 3 momen emosi kuat: pemicu, emosi, respons.',
        'Tandai respons yang membantu dan yang menyulitkan.',
        'Tulis satu cara respons alternatif untuk pemicu yang paling sering muncul.',
      ],
      evidenceHint: 'Jurnal emosi tiga momen beserta respons alternatif.',
    },
    reflectionPrompt: 'Emosi apa yang paling sering memengaruhi caramu berkomunikasi, dan apa pemicu utamanya?',
    microHabit: 'Saat emosi muncul hari ini, beri nama emosinya dalam hati sebelum merespons.',
  },
  {
    id: 'B06', level: 'PEMULA', order: 6,
    title: 'Membangun Interaksi Positif',
    hook: 'Interaksi yang baik punya awal, tengah, dan akhir. Membuka, menjaga, dan menutup percakapan adalah keterampilan yang bisa dilatih.',
    keyPoints: [
      'Buka dengan sapaan hangat dan pertanyaan terbuka yang mudah dijawab.',
      'Jaga dengan menyimak, pertanyaan lanjutan, dan apresiasi tulus.',
      'Tutup dengan ringkas dan ramah: terima kasih, rangkuman singkat, atau rencana lanjutan.',
    ],
    example: {
      setting: 'Berkenalan dengan teman sekelas baru.',
      lessEffective: '"Hai." (lalu diam, lalu pergi tanpa pamit).',
      moreEffective: '"Hai, aku Dika. Kamu ambil kelas ini juga? ... Seru ngobrol, sampai ketemu minggu depan ya."',
    },
    practice: {
      title: 'Buka, jaga dan tutup percakapan',
      steps: [
        'Pilih satu orang yang aman untuk diajak bicara (teman, keluarga, rekan).',
        'Buka dengan sapaan dan satu pertanyaan terbuka, jaga dengan satu pertanyaan lanjutan, tutup dengan kalimat ramah.',
        'Catat apa yang berjalan baik dan apa yang terasa canggung.',
      ],
      evidenceHint: 'Catatan singkat tiga tahap percakapan beserta refleksimu.',
    },
    reflectionPrompt: 'Dari tiga tahap (buka, jaga, tutup), mana yang paling nyaman dan mana yang paling menantang bagimu?',
    microHabit: 'Awali satu percakapan singkat hari ini dengan pertanyaan terbuka.',
  },
];
