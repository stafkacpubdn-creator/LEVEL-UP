import type { LearningModule } from '../../types/learning';

export const RUN_MODULES: LearningModule[] = [
  {
    id: 'R01', level: 'MENTOR', order: 1,
    title: 'Strategic Communication',
    hook: 'Komunikasi strategis dimulai dari pertanyaan: siapa audiensku, apa tujuanku, dan apa risikonya?',
    keyPoints: [
      'Rumuskan tujuan: audiens harus tahu, merasa, atau melakukan apa setelah mendengarmu.',
      'Analisis audiens: kebutuhan, kekhawatiran, dan bahasa yang mereka pakai.',
      'Antisipasi risiko: salah paham, penolakan, atau waktu yang tidak tepat.',
    ],
    example: {
      setting: 'Mengusulkan perubahan jadwal latihan ke ketua organisasi dan anggota.',
      lessEffective: 'Pesan yang sama dikirim ke semua orang tanpa mempertimbangkan kepentingannya.',
      moreEffective: 'Ketua: dampak ke target acara. Anggota: dampak ke jadwal kuliah. Satu inti, dua sudut penyampaian.',
    },
    practice: {
      title: 'Strategic Message Design',
      steps: [
        'Pilih satu pesan penting untuk dua audiens berbeda.',
        'Tulis tujuan, kebutuhan audiens, risiko, dan pesan inti untuk masing-masing.',
        'Sampaikan atau simulasikan, lalu catat penyesuaianmu.',
      ],
      evidenceHint: 'Dua versi pesan beserta analisis tujuan, audiens, dan risiko.',
    },
    reflectionPrompt: 'Dalam situasi apa kamu sering menyampaikan pesan yang sama kepada semua orang, dan apa dampaknya?',
    microHabit: 'Sebelum mengirim pesan penting hari ini, tulis tujuan dan audiensnya dalam satu kalimat.',
  },
  {
    id: 'R02', level: 'MENTOR', order: 2,
    title: 'Persuasive Communication',
    hook: 'Persuasi yang etis meyakinkan lewat alasan dan bukti, bukan tekanan atau manipulasi.',
    keyPoints: [
      'Struktur: klaim, alasan, bukti, lalu ajakan bertindak yang jelas.',
      'Antisipasi keberatan dan tanggapi dengan alasan dan bukti, bukan defensif.',
      'Batas etis: jangan menyesatkan, menekan emosi, atau mengeksploitasi rasa takut.',
    ],
    example: {
      setting: 'Meyakinkan tim untuk memakai satu platform kerja.',
      lessEffective: '"Pokoknya ini yang terbaik, semua orang pakai."',
      moreEffective: '"Platform ini menghemat sekitar dua jam rapat per minggu. Kekhawatiran soal biaya: ada paket gratis untuk tim kecil."',
    },
    practice: {
      title: 'Persuasive Presentation',
      steps: [
        'Susun presentasi 3 menit: klaim, tiga alasan, bukti, ajakan bertindak.',
        'Minta partner memberi dua keberatan dan tanggapi dengan alasan dan bukti.',
        'Evaluasi: apa yang paling meyakinkan, dan apakah ada bagian yang tidak etis?',
      ],
      evidenceHint: 'Kerangka presentasi, rekaman, dan catatan penanganan keberatan.',
    },
    reflectionPrompt: 'Di mana batas antara meyakinkan dan memanipulasi menurutmu? Bagaimana kamu menjaganya?',
    microHabit: 'Saat mengusulkan sesuatu hari ini, sertakan satu alasan dan satu bukti.',
  },
  {
    id: 'R03', level: 'MENTOR', order: 3,
    title: 'Facilitation & Group Dynamics',
    hook: 'Fasilitator tidak harus paling banyak bicara. Tugasnya membuat diskusi berjalan, adil, dan sampai pada hasil.',
    keyPoints: [
      'Tetapkan tujuan, aturan main, dan waktu di awal.',
      'Kelola dinamika: beri ruang bagi yang pasif, atur yang dominan, ringkas berkala.',
      'Tutup dengan keputusan, penanggung jawab, dan tindak lanjut.',
    ],
    example: {
      setting: 'Memimpin diskusi kelompok 6 orang.',
      lessEffective: 'Dua orang mendominasi, tiga diam, tidak ada kesimpulan.',
      moreEffective: 'Putaran singkat tiap orang, ringkasan setiap 10 menit, penutupan dengan tiga keputusan dan penanggung jawabnya.',
    },
    practice: {
      title: 'Lead the Discussion',
      steps: [
        'Pandu diskusi 20–30 menit dengan agenda dan tujuan yang jelas.',
        'Gunakan setidaknya dua teknik: putaran bergiliran, ringkasan, atau pertanyaan pemantik.',
        'Tutup dengan keputusan dan tindak lanjut, lalu minta umpan balik peserta.',
      ],
      evidenceHint: 'Agenda, catatan hasil diskusi, dan umpan balik peserta.',
    },
    reflectionPrompt: 'Saat memimpin diskusi, dinamika mana yang paling sulit kamu kelola dan mengapa?',
    microHabit: 'Dalam rapat atau diskusi hari ini, undang satu suara yang belum terdengar.',
  },
  {
    id: 'R04', level: 'MENTOR', order: 4,
    title: 'Conflict Resolution & Negotiation',
    hook: 'Konflik tidak harus dihindari. Dikelola dengan baik, ia bisa menghasilkan kesepakatan yang lebih kuat.',
    keyPoints: [
      'Pisahkan orang dari masalah. Fokus pada kepentingan, bukan posisi.',
      'Buat beberapa opsi sebelum memilih. Cari kesepakatan yang adil bagi semua.',
      'Catat kesepakatan dan langkah tindak lanjut supaya tidak muncul salah paham baru.',
    ],
    example: {
      setting: 'Negosiasi tenggat dengan rekan tim yang bebannya sedang berat.',
      lessEffective: '"Pokoknya Jumat, titik."',
      moreEffective: '"Aku butuh hasil Jumat agar bisa diolah. Kalau kamu butuh waktu, bagian mana yang bisa kukerjakan dulu supaya Jumat tetap aman?"',
    },
    practice: {
      title: 'Conflict & Negotiation Lab',
      steps: [
        'Simulasikan negosiasi dengan kepentingan yang berbeda.',
        'Ikuti urutan: dengarkan kepentingan, ajukan opsi, sepakati, catat.',
        'Evaluasi: apakah kedua pihak merasa hasilnya adil?',
      ],
      evidenceHint: 'Catatan simulasi, daftar opsi, dan kesepakatan akhir.',
    },
    reflectionPrompt: 'Saat konflik memanas, apa tanda awal di tubuh atau pikiranmu, dan apa yang membantumu tetap tenang?',
    microHabit: 'Saat berbeda kepentingan hari ini, sebutkan dulu kepentingan lawan bicara sebelum milikmu.',
  },
  {
    id: 'R05', level: 'MENTOR', order: 5,
    title: 'Feedback, Coaching & Mentoring',
    hook: 'Feedback yang baik membantu orang tumbuh. Coaching membantu mereka menemukan jawabannya sendiri.',
    keyPoints: [
      'Feedback spesifik: situasi, perilaku, dampak, dan saran yang bisa dilakukan.',
      'Coaching: lebih banyak bertanya daripada memberi tahu.',
      'Pastikan ada rencana tindak lanjut yang disepakati bersama.',
    ],
    example: {
      setting: 'Memberi masukan kepada adik tingkat tentang presentasinya.',
      lessEffective: '"Presentasimu kurang bagus, perbaiki ya."',
      moreEffective: '"Pembukamu kuat. Di bagian data, slide terlalu padat sehingga aku sulit fokus. Bagaimana kalau satu grafik per slide?"',
    },
    practice: {
      title: 'Coaching Conversation',
      steps: [
        'Lakukan percakapan coaching 15 menit dengan seseorang yang ingin berkembang.',
        'Gunakan pertanyaan terbuka dan satu feedback spesifik.',
        'Sepakati satu langkah tindak lanjut dan jadwal pengecekannya.',
      ],
      evidenceHint: 'Catatan percakapan, feedback yang diberikan, dan rencana tindak lanjut.',
    },
    reflectionPrompt: 'Kapan terakhir kali kamu menerima feedback yang benar-benar membantu, dan apa yang membuatnya efektif?',
    microHabit: 'Berikan satu feedback spesifik yang positif hari ini dengan format situasi-perilaku-dampak.',
  },
  {
    id: 'R06', level: 'MENTOR', order: 6,
    title: 'Adaptive Communication & Leadership',
    hook: 'Pemimpin komunikasi membaca situasi, lalu menyesuaikan gaya: kapan mengarahkan, mendengarkan, atau memberi ruang.',
    keyPoints: [
      'Baca konteks: urgensi, kesiapan tim, dan emosi yang ada.',
      'Ganti gaya sesuai kebutuhan: mengarahkan, melatih, mendukung, atau mendelegasikan.',
      'Evaluasi setelah bertindak dan belajar dari perubahan situasi.',
    ],
    example: {
      setting: 'Rencana acara berubah mendadak sehari sebelum hari H.',
      lessEffective: 'Panik dan meneruskan instruksi yang saling bertentangan.',
      moreEffective: 'Tenang, kumpulkan tim 10 menit, jelaskan perubahan, bagi ulang tugas, tetapkan titik cek berikutnya.',
    },
    practice: {
      title: 'Adaptive Leadership Simulation',
      steps: [
        'Jalankan simulasi dengan skenario yang berubah di tengah jalan.',
        'Sesuaikan gaya komunikasimu dan jelaskan alasannya.',
        'Evaluasi keputusan, koordinasi, dan action plan yang tersusun.',
      ],
      evidenceHint: 'Catatan keputusan, penyesuaian gaya, dan action plan.',
    },
    reflectionPrompt: 'Gaya komunikasi apa yang paling sering kamu pakai di bawah tekanan, dan kapan gaya itu tidak cocok?',
    microHabit: 'Saat rencana berubah hari ini, ringkas perubahan dan langkah berikutnya dalam tiga kalimat.',
  },
];
