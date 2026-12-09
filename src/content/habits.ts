import type { LevelCode } from '../types/levelup';

export interface HabitPhaseTemplate {
  key: string;
  name: string;
  summary: string;
  /** Six authored quests per phase: [moduleId, action]. Day 7 of each week is a generated review day. */
  quests: Array<[string, string]>;
}

/** Phase themes from "Habit Quest 21 Hari" (PDF slide 18). Daily quest texts are DRAFT content. */
export const HABIT_PHASES: Record<LevelCode, HabitPhaseTemplate[]> = {
  PEMULA: [
    { key: 'awareness', name: 'Awareness', summary: 'Pola, kebiasaan, emosi.', quests: [
      ['B01', 'Catat 3 kebiasaan komunikasimu hari ini (cara menyapa, menjawab, menutup).'],
      ['B04', 'Amati ekspresi dan postur dirimu di cermin atau kamera selama satu percakapan singkat.'],
      ['B02', 'Perhatikan kapan kamu menyela orang lain hari ini dan catat berapa kali.'],
      ['B05', 'Catat satu momen emosi kuat: pemicu, perasaan, dan responsmu.'],
      ['B03', 'Rekam 1 menit tentang hari ini, lalu hitung kata pengisi yang muncul.'],
      ['B06', 'Amati bagaimana kamu membuka dan menutup satu percakapan hari ini.'],
    ] },
    { key: 'practice', name: 'Practice', summary: 'Habit prioritas, listening, questioning, regulasi.', quests: [
      ['B02', 'Latih listening 3 menit: simak seseorang tanpa menyela lalu rangkum.'],
      ['B06', 'Ajukan dua pertanyaan terbuka dalam satu obrolan.'],
      ['B05', 'Praktikkan jeda tiga napas sebelum merespons saat merasa terpancing.'],
      ['B03', 'Sampaikan satu gagasan dalam 60 detik dengan pola inti, alasan, contoh.'],
      ['B04', 'Latih satu isyarat nonverbal (kontak mata atau senyum) di dua percakapan.'],
      ['B01', 'Pilih satu habit prioritas dari hasil asesmenmu dan lakukan versi kecilnya.'],
    ] },
    { key: 'integration', name: 'Integration', summary: '3 habit, interaksi nyata, refleksi akhir.', quests: [
      ['B06', 'Buka, jaga, dan tutup satu percakapan nyata dengan sengaja.'],
      ['B02', 'Rangkum ucapan lawan bicara di tiga momen berbeda hari ini.'],
      ['B05', 'Gabungkan tiga habit pilihanmu dalam satu interaksi nyata.'],
      ['B03', 'Sampaikan pendapat singkat di kelompok dengan inti yang jelas.'],
      ['B04', 'Minta satu orang memberi umpan balik singkat tentang bahasa tubuhmu.'],
      ['B01', 'Tulis refleksi: apa yang berubah dari pola komunikasimu dalam tiga minggu ini?'],
    ] },
  ],
  MANDIRI: [
    { key: 'baseline', name: 'Baseline', summary: 'Baseline skill dan situasi.', quests: [
      ['A01', 'Catat tiga situasi saat kamu ragu memulai percakapan dan apa yang kamu lakukan.'],
      ['A02', 'Uji dirimu: paraphrase satu kali dalam obrolan hari ini dan catat apakah tepat.'],
      ['A03', 'Jelaskan satu hal sederhana kepada seseorang dan catat bagian yang membingungkan.'],
      ['A04', 'Hitung berapa pertanyaan terbuka dan tertutup yang kamu ajukan hari ini.'],
      ['A05', 'Catat satu momen dikritik atau berbeda pendapat dan respons pertamamu.'],
      ['A06', 'Amati perananmu dalam satu diskusi atau tugas bersama: bicara, diam, atau seimbang.'],
    ] },
    { key: 'latihan', name: 'Latihan', summary: 'Latihan skill dasar dan role-play.', quests: [
      ['A01', 'Mulai percakapan dengan satu orang baru memakai kalimat pembuka yang sudah disiapkan.'],
      ['A02', 'Latih paraphrase dan cek akurasi dalam dua obrolan.'],
      ['A03', 'Jelaskan satu instruksi dalam tiga langkah lalu minta teach-back.'],
      ['A04', 'Lakukan wawancara mini 5 pertanyaan dengan satu orang.'],
      ['A05', 'Role-play merespons kritik dengan teman: apresiasi, klarifikasi, tanggapan.'],
      ['A06', 'Sumbang satu ide dan bangun satu ide orang lain dalam diskusi.'],
    ] },
    { key: 'transfer', name: 'Transfer', summary: 'Transfer praktik, integrasi skill, evaluasi.', quests: [
      ['A04', 'Terapkan pertanyaan terbuka dan lanjutan dalam percakapan nyata yang penting.'],
      ['A01', 'Mulai satu percakapan di situasi baru yang sedikit lebih menantang dari biasanya.'],
      ['A02', 'Gunakan listening aktif saat membahas hal yang kamu tidak sepakati.'],
      ['A05', 'Ungkapkan satu perasaan dengan format "aku merasa ... karena ...".'],
      ['A06', 'Selesaikan satu tugas bersama dengan kesepakatan peran dan tenggat tertulis.'],
      ['A03', 'Evaluasi: bandingkan kemampuan menjelaskanmu hari ini dengan minggu pertama.'],
    ] },
  ],
  UTAMA: [
    { key: 'awareness', name: 'Awareness', summary: 'Koneksi, konteks, empati.', quests: [
      ['F01', 'Catat tiga orang di sekitarmu dan satu hal yang kamu ketahui tentang tiap orang.'],
      ['F02', 'Perhatikan siapa yang paling jarang bicara di kelompokmu hari ini.'],
      ['F05', 'Amati satu perbedaan pandangan dan apa kepentingan di baliknya.'],
      ['F03', 'Catat tiga momen saat energi kelompok naik atau turun dan penyebabnya.'],
      ['F04', 'Tulis dua komitmen kecil yang sudah kamu tepati dan satu yang belum.'],
      ['F06', 'Amati peran informal yang dimainkan anggota kelompokmu.'],
    ] },
    { key: 'relationship', name: 'Relationship', summary: 'Trust, positive energy, navigasi perbedaan.', quests: [
      ['F01', 'Kenalan dengan satu orang baru dan temukan satu kesamaan.'],
      ['F04', 'Buat satu janji kecil kepada seseorang dan tepati hari itu juga.'],
      ['F03', 'Berikan tiga apresiasi spesifik kepada tiga orang berbeda.'],
      ['F05', 'Saat berbeda pendapat, tanyakan "Apa yang paling penting buatmu di sini?".'],
      ['F02', 'Ajak satu orang yang pasif berpartisipasi dengan cara yang nyaman baginya.'],
      ['F06', 'Tawarkan bantuan konkret kepada satu rekan kelompok.'],
    ] },
    { key: 'kolaborasi', name: 'Kolaborasi', summary: 'Kolaborasi dan Community Connection Project.', quests: [
      ['F06', 'Rancang bersama kelompok satu aktivitas koneksi: tujuan, peran, waktu.'],
      ['F02', 'Pastikan semua anggota punya peran dalam aktivitas yang direncanakan.'],
      ['F01', 'Undang satu orang baru untuk ikut bergabung dalam aktivitas.'],
      ['F06', 'Jalankan aktivitas atau uji coba kecilnya bersama kelompok.'],
      ['F05', 'Selesaikan satu perbedaan pendapat dalam persiapan dengan mencari titik temu.'],
      ['F04', 'Kumpulkan umpan balik peserta dan catat tiga pembelajaran.'],
    ] },
  ],
  MENTOR: [
    { key: 'strategize', name: 'STRATEGIZE', summary: 'Tujuan, audiens, pesan, risiko.', quests: [
      ['R01', 'Tulis tujuan, audiens, dan risiko untuk satu pesan penting minggu ini.'],
      ['R01', 'Rancang dua versi pesan yang sama untuk dua audiens berbeda.'],
      ['R04', 'Identifikasi kepentingan pihak-pihak dalam satu situasi yang sedang kamu hadapi.'],
      ['R03', 'Petakan peserta diskusi mendatang: siapa dominan, pasif, dan netral.'],
      ['R02', 'Susun kerangka klaim, alasan, dan bukti untuk satu gagasan.'],
      ['R06', 'Tulis tiga kemungkinan perubahan pada rencanamu dan respons masing-masing.'],
    ] },
    { key: 'influence', name: 'INFLUENCE', summary: 'Fasilitasi, persuasi, feedback, konflik.', quests: [
      ['R03', 'Pandu satu diskusi singkat dengan agenda dan tujuan yang jelas.'],
      ['R02', 'Sampaikan satu gagasan persuasif dan tanggapi dua keberatan dengan alasan dan bukti.'],
      ['R05', 'Berikan satu feedback situasi, perilaku, dampak kepada seseorang.'],
      ['R04', 'Latih negosiasi berbasis kepentingan dalam satu situasi nyata atau simulasi.'],
      ['R05', 'Lakukan percakapan coaching 10 menit dengan banyak pertanyaan terbuka.'],
      ['R01', 'Sesuaikan satu pesan berdasarkan umpan balik audiens dan kirim versi perbaikannya.'],
    ] },
    { key: 'adapt', name: 'ADAPT', summary: 'Perubahan, koordinasi, evaluasi.', quests: [
      ['R06', 'Saat ada perubahan rencana, jelaskan perubahan dan langkah baru dalam tiga kalimat.'],
      ['R03', 'Koordinasikan satu tugas bersama dengan titik cek dan penanggung jawab.'],
      ['R04', 'Catat kesepakatan dan tindak lanjut dari satu negosiasi atau konflik.'],
      ['R02', 'Evaluasi satu upaya persuasi: apa yang berhasil dan apa yang tidak?'],
      ['R05', 'Tindak lanjuti rencana coaching atau feedback dengan pengecekan kemajuan.'],
      ['R06', 'Tulis evaluasi: kapan kamu perlu mengganti gaya komunikasi dan bagaimana caranya?'],
    ] },
  ],
  PERUMUS: [
    { key: 'master', name: 'MASTER', summary: 'Audit, analisis, strategi.', quests: [
      ['E01', 'Audit satu komunikasi pentingmu: tujuan, hasil, bukti, dan pelajaran.'],
      ['E01', 'Analisis satu masalah komunikasi dari sisi audiens, konteks, dan risiko.'],
      ['E04', 'Tulis visi singkat satu paragraf untuk kelompok yang kamu pimpin.'],
      ['E03', 'Rancang agenda fasilitasi satu pertemuan mendatang beserta rencana cadangan.'],
      ['E01', 'Susun strategi komunikasi dengan tiga indikator keberhasilan.'],
      ['E02', 'Identifikasi seseorang yang bisa kamu dampingi dan tujuan awal pendampingan.'],
    ] },
    { key: 'mentor', name: 'MENTOR', summary: 'Coaching, feedback, habit mentee.', quests: [
      ['E02', 'Lakukan sesi mentoring 20 menit: pertanyaan, praktik, feedback.'],
      ['E02', 'Bantu mentee menetapkan satu habit kecil dan cara mencatatnya.'],
      ['E03', 'Fasilitasi satu sesi kecil dan kumpulkan umpan balik peserta.'],
      ['E04', 'Sampaikan satu pesan sulit dengan jujur, empatik, dan bertanggung jawab.'],
      ['E02', 'Tinjau kemajuan mentee berdasarkan bukti, bukan kesan.'],
      ['E06', 'Catat apa yang kamu pelajari dari mentee.'],
    ] },
    { key: 'impact', name: 'IMPACT', summary: 'Sistem, budaya, intervensi, transfer.', quests: [
      ['E05', 'Petakan pola komunikasi berulang dalam satu tim dan penyebabnya.'],
      ['E05', 'Rancang satu standar atau kebiasaan komunikasi baru untuk tim.'],
      ['E05', 'Uji satu intervensi kecil dan ukur hasilnya.'],
      ['E06', 'Kumpulkan bukti dampak dari intervensi atau proyekmu.'],
      ['E06', 'Dokumentasikan langkah-langkahnya agar orang lain dapat mengulang.'],
      ['E04', 'Siapkan satu penerus atau rekan yang bisa melanjutkan inisiatifmu.'],
    ] },
  ],
};

export const REVIEW_DAY_TEXT = [
  'Tinjau minggu ini: apa yang paling berhasil, apa yang paling menantang, dan satu penyesuaian untuk minggu depan.',
  'Tinjau minggu ini: kebiasaan mana yang mulai terasa natural, dan mana yang masih butuh dukungan?',
  'Refleksi akhir: bandingkan dirimu hari ini dengan hari pertama, lalu lakukan asesmen ulang untuk melihat perubahannya.',
];
