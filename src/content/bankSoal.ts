// Dibuat otomatis dari dokumen "LevelUp: Bank Soal & Template Asesmen" (43 soal).
// Catatan: kunci skor ikut terkirim ke browser. Pindahkan ke server sebelum rilis.
export type JenisSoal = 'PETA_DIRI' | 'NALAR' | 'EMOSI' | 'MAKNA';
export interface Soal { id: number; jenis: JenisSoal; teks: string; pilihan: { t: string; k: string | number }[] }

export const BANK_SOAL: Soal[] = [
 {
  "id": 1,
  "jenis": "PETA_DIRI",
  "teks": "Kamu bergabung dengan kelompok baru yang penuh orang asing. Apa yang paling mungkin kamu lakukan?",
  "pilihan": [
   {
    "t": "Berkeliling menyapa siapa saja yang tampak menarik",
    "k": "PJ"
   },
   {
    "t": "Mengamati dinamika kelompok dulu sebelum bicara",
    "k": "PM"
   },
   {
    "t": "Mencari orang yang tampak canggung lalu mengajaknya ngobrol",
    "k": "PH"
   },
   {
    "t": "Mencairkan suasana dengan candaan atau permainan kecil",
    "k": "PC"
   },
   {
    "t": "Menanyakan tujuan acara dan peran yang bisa kuambil",
    "k": "PR"
   }
  ]
 },
 {
  "id": 2,
  "jenis": "PETA_DIRI",
  "teks": "Kamu harus menjelaskan topik rumit kepada orang awam.",
  "pilihan": [
   {
    "t": "Mengajak mereka langsung mencoba agar paham lewat pengalaman",
    "k": "PJ"
   },
   {
    "t": "Menjelaskan runtut dari dasar dengan istilah yang tepat",
    "k": "PM"
   },
   {
    "t": "Menanyakan dulu apa yang sudah mereka pahami, lalu menyesuaikan",
    "k": "PH"
   },
   {
    "t": "Memakai perumpamaan atau cerita yang mudah diingat",
    "k": "PC"
   },
   {
    "t": "Membagi penjelasan jadi beberapa langkah dengan ringkasan tiap akhir",
    "k": "PR"
   }
  ]
 },
 {
  "id": 3,
  "jenis": "PETA_DIRI",
  "teks": "Rencana presentasimu berubah mendadak beberapa menit sebelum tampil.",
  "pilihan": [
   {
    "t": "Menganggapnya tantangan dan menyesuaikan sambil jalan",
    "k": "PJ"
   },
   {
    "t": "Menyusun ulang argumen utama supaya tetap logis",
    "k": "PM"
   },
   {
    "t": "Menenangkan diri dan audiens agar suasana tetap nyaman",
    "k": "PH"
   },
   {
    "t": "Mengubah gaya penyampaian agar terasa lebih segar",
    "k": "PC"
   },
   {
    "t": "Memangkas materi dan menetapkan poin yang paling penting",
    "k": "PR"
   }
  ]
 },
 {
  "id": 4,
  "jenis": "PETA_DIRI",
  "teks": "Seorang teman salah paham terhadapmu.",
  "pilihan": [
   {
    "t": "Menemuinya langsung dan membicarakannya secara terbuka",
    "k": "PJ"
   },
   {
    "t": "Menyusun kronologi kejadian agar bisa dijelaskan dengan jernih",
    "k": "PM"
   },
   {
    "t": "Mendengarkan perasaannya dulu sebelum menjelaskan",
    "k": "PH"
   },
   {
    "t": "Mengajaknya ke suasana santai agar ketegangan mencair",
    "k": "PC"
   },
   {
    "t": "Menentukan waktu dan cara bicara yang tepat agar tidak memperburuk",
    "k": "PR"
   }
  ]
 },
 {
  "id": 5,
  "jenis": "PETA_DIRI",
  "teks": "Diskusi kelompok buntu dan belum ada kesepakatan.",
  "pilihan": [
   {
    "t": "Mengusulkan mencoba satu opsi dulu lalu melihat hasilnya",
    "k": "PJ"
   },
   {
    "t": "Menimbang kelebihan dan kekurangan tiap opsi dengan data",
    "k": "PM"
   },
   {
    "t": "Memastikan setiap orang sempat menyampaikan pendapatnya",
    "k": "PH"
   },
   {
    "t": "Menawarkan opsi baru yang memadukan ide-ide yang ada",
    "k": "PC"
   },
   {
    "t": "Menyusun kriteria keputusan lalu menilai tiap opsi",
    "k": "PR"
   }
  ]
 },
 {
  "id": 6,
  "jenis": "PETA_DIRI",
  "teks": "Kamu mendapat kesempatan berbicara di depan 100 orang minggu depan.",
  "pilihan": [
   {
    "t": "Menerimanya dan membayangkan peluang yang akan terbuka",
    "k": "PJ"
   },
   {
    "t": "Mendalami materi sampai benar-benar kukuasai",
    "k": "PM"
   },
   {
    "t": "Memikirkan siapa audiensnya dan apa yang mereka butuhkan",
    "k": "PH"
   },
   {
    "t": "Memikirkan pembuka yang unik dan berkesan",
    "k": "PC"
   },
   {
    "t": "Membuat jadwal latihan dan daftar persiapan harian",
    "k": "PR"
   }
  ]
 },
 {
  "id": 7,
  "jenis": "PETA_DIRI",
  "teks": "Kamu sedang belajar keterampilan komunikasi baru. Caramu belajar?",
  "pilihan": [
   {
    "t": "Langsung praktik lalu belajar dari kesalahan",
    "k": "PJ"
   },
   {
    "t": "Membaca dan memahami teorinya secara mendalam",
    "k": "PM"
   },
   {
    "t": "Belajar bersama teman dan saling memberi masukan",
    "k": "PH"
   },
   {
    "t": "Mengolahnya menjadi catatan visual atau versi buatan sendiri",
    "k": "PC"
   },
   {
    "t": "Menyusun target mingguan dan mencatat kemajuan",
    "k": "PR"
   }
  ]
 },
 {
  "id": 8,
  "jenis": "PETA_DIRI",
  "teks": "Seseorang mengkritik gagasanmu di depan umum.",
  "pilihan": [
   {
    "t": "Menjadikannya kesempatan untuk menguji ide lebih jauh",
    "k": "PJ"
   },
   {
    "t": "Menanyakan dasar kritiknya dan menimbang kebenarannya",
    "k": "PM"
   },
   {
    "t": "Tetap tenang dan menghargai sudut pandangnya",
    "k": "PH"
   },
   {
    "t": "Mengolah kritik itu menjadi versi ide yang lebih baik",
    "k": "PC"
   },
   {
    "t": "Mencatatnya dan menyiapkan tanggapan terukur setelah acara",
    "k": "PR"
   }
  ]
 },
 {
  "id": 9,
  "jenis": "PETA_DIRI",
  "teks": "Kamu ingin menyampaikan pesan penting lewat tulisan.",
  "pilihan": [
   {
    "t": "Menulis cepat apa adanya, lalu memperbaikinya sambil jalan",
    "k": "PJ"
   },
   {
    "t": "Memeriksa ketepatan fakta dan struktur argumen",
    "k": "PM"
   },
   {
    "t": "Membayangkan perasaan pembaca saat membacanya",
    "k": "PH"
   },
   {
    "t": "Mencari gaya bahasa dan kalimat pembuka yang memikat",
    "k": "PC"
   },
   {
    "t": "Menyusun kerangka dan menetapkan tujuan pesan lebih dulu",
    "k": "PR"
   }
  ]
 },
 {
  "id": 10,
  "jenis": "PETA_DIRI",
  "teks": "Dalam diskusi ada satu orang yang pendiam.",
  "pilihan": [
   {
    "t": "Mengajaknya mencoba kegiatan atau suasana baru",
    "k": "PJ"
   },
   {
    "t": "Mengajukan pertanyaan terarah yang mudah dijawab",
    "k": "PM"
   },
   {
    "t": "Memberi ruang aman dan menunjukkan pendapatnya dihargai",
    "k": "PH"
   },
   {
    "t": "Mengubah format diskusi jadi lebih ringan (kartu, gambar, permainan)",
    "k": "PC"
   },
   {
    "t": "Mengatur giliran bicara agar semua mendapat bagian",
    "k": "PR"
   }
  ]
 },
 {
  "id": 11,
  "jenis": "PETA_DIRI",
  "teks": "Kamu menemukan peluang kerja sama, tapi belum tahu cara mendekati pihak terkait.",
  "pilihan": [
   {
    "t": "Mengirim pesan saja dulu, tanpa menunggu siap sempurna",
    "k": "PJ"
   },
   {
    "t": "Meneliti latar belakang dan kebutuhan mereka lebih dulu",
    "k": "PM"
   },
   {
    "t": "Mencari kenalan bersama yang bisa memperkenalkan",
    "k": "PH"
   },
   {
    "t": "Menyiapkan cara perkenalan yang menarik dan tidak biasa",
    "k": "PC"
   },
   {
    "t": "Menyusun langkah pendekatan dan jadwal tindak lanjut",
    "k": "PR"
   }
  ]
 },
 {
  "id": 12,
  "jenis": "PETA_DIRI",
  "teks": "Kamu diminta memimpin rapat singkat.",
  "pilihan": [
   {
    "t": "Membuka dengan energi dan mengajak semua langsung bergerak",
    "k": "PJ"
   },
   {
    "t": "Menjaga pembahasan tetap pada inti dan berbasis fakta",
    "k": "PM"
   },
   {
    "t": "Memastikan suasana nyaman dan semua ikut terlibat",
    "k": "PH"
   },
   {
    "t": "Memakai format rapat yang tidak membosankan",
    "k": "PC"
   },
   {
    "t": "Menyiapkan agenda dengan waktu per topik dan daftar keputusan",
    "k": "PR"
   }
  ]
 },
 {
  "id": 13,
  "jenis": "PETA_DIRI",
  "teks": "Seorang teman mencurahkan masalah yang berat kepadamu.",
  "pilihan": [
   {
    "t": "Mengajaknya keluar sejenak agar pikirannya segar",
    "k": "PJ"
   },
   {
    "t": "Membantu menguraikan masalahnya menjadi bagian-bagian yang jelas",
    "k": "PM"
   },
   {
    "t": "Menyimak penuh tanpa memotong dan menenangkannya",
    "k": "PH"
   },
   {
    "t": "Menghiburnya dengan cara hangat hingga ia bisa tersenyum",
    "k": "PC"
   },
   {
    "t": "Membantu menyusun langkah yang bisa ia lakukan",
    "k": "PR"
   }
  ]
 },
 {
  "id": 14,
  "jenis": "PETA_DIRI",
  "teks": "Kamu harus meyakinkan orang yang menolak idemu.",
  "pilihan": [
   {
    "t": "Mengajaknya mencoba dulu sebagai percobaan kecil",
    "k": "PJ"
   },
   {
    "t": "Menyajikan bukti dan alasan yang kuat",
    "k": "PM"
   },
   {
    "t": "Memahami kekhawatirannya lalu menjawab dengan empati",
    "k": "PH"
   },
   {
    "t": "Menyampaikan ide lewat cerita atau gambaran yang hidup",
    "k": "PC"
   },
   {
    "t": "Menyusun tahapan agar ide diterima sedikit demi sedikit",
    "k": "PR"
   }
  ]
 },
 {
  "id": 15,
  "jenis": "PETA_DIRI",
  "teks": "Acara yang kamu urus mengalami kendala di tengah jalan.",
  "pilihan": [
   {
    "t": "Mengambil keputusan cepat dan mencari jalan lain",
    "k": "PJ"
   },
   {
    "t": "Mencari akar masalahnya lebih dulu",
    "k": "PM"
   },
   {
    "t": "Menenangkan tim dan memastikan semua tetap tenang",
    "k": "PH"
   },
   {
    "t": "Mencari solusi tak terduga yang justru membuat acara lebih menarik",
    "k": "PC"
   },
   {
    "t": "Menjalankan rencana cadangan yang sudah disiapkan",
    "k": "PR"
   }
  ]
 },
 {
  "id": 16,
  "jenis": "PETA_DIRI",
  "teks": "Kamu ingin dikenal sebagai komunikator seperti apa?",
  "pilihan": [
   {
    "t": "Yang berani menjelajah dan membuka peluang baru",
    "k": "PJ"
   },
   {
    "t": "Yang dipercaya karena isi dan ketepatannya",
    "k": "PM"
   },
   {
    "t": "Yang dicintai karena ketulusan dan kehangatannya",
    "k": "PH"
   },
   {
    "t": "Yang dikenang karena gagasan dan gayanya",
    "k": "PC"
   },
   {
    "t": "Yang diandalkan karena arah dan ketegasannya",
    "k": "PR"
   }
  ]
 },
 {
  "id": 17,
  "jenis": "PETA_DIRI",
  "teks": "Kamu diberi satu hari bebas untuk belajar hal baru.",
  "pilihan": [
   {
    "t": "Mengunjungi tempat atau komunitas yang belum pernah kudatangi",
    "k": "PJ"
   },
   {
    "t": "Mendalami satu topik lewat buku atau kursus daring",
    "k": "PM"
   },
   {
    "t": "Mengobrol dengan orang yang berpengalaman di bidang itu",
    "k": "PH"
   },
   {
    "t": "Membuat sesuatu: tulisan, video, atau gambar",
    "k": "PC"
   },
   {
    "t": "Menyusun peta belajar untuk sebulan ke depan",
    "k": "PR"
   }
  ]
 },
 {
  "id": 18,
  "jenis": "PETA_DIRI",
  "teks": "Apa yang paling sering orang katakan tentang caramu berkomunikasi?",
  "pilihan": [
   {
    "t": "\"Kamu berani mencoba hal baru.\"",
    "k": "PJ"
   },
   {
    "t": "\"Penjelasanmu masuk akal.\"",
    "k": "PM"
   },
   {
    "t": "\"Kamu enak diajak bicara.\"",
    "k": "PH"
   },
   {
    "t": "\"Idemu selalu segar.\"",
    "k": "PC"
   },
   {
    "t": "\"Kamu selalu punya rencana.\"",
    "k": "PR"
   }
  ]
 },
 {
  "id": 19,
  "jenis": "PETA_DIRI",
  "teks": "Seseorang bertanya sesuatu yang tidak kamu ketahui jawabannya.",
  "pilihan": [
   {
    "t": "Mengakuinya dan mengajak mencari jawabannya bersama",
    "k": "PJ"
   },
   {
    "t": "Mengakuinya, lalu mencari sumber terpercaya sebelum menjawab",
    "k": "PM"
   },
   {
    "t": "Mengakuinya dan menanyakan apa yang sebenarnya ia butuhkan",
    "k": "PH"
   },
   {
    "t": "Mengakuinya dengan ringan dan menjadikannya bahan diskusi menarik",
    "k": "PC"
   },
   {
    "t": "Mencatatnya dan menetapkan waktu untuk memberi jawaban",
    "k": "PR"
   }
  ]
 },
 {
  "id": 20,
  "jenis": "PETA_DIRI",
  "teks": "Kamu harus menyampaikan kabar kurang menyenangkan kepada tim.",
  "pilihan": [
   {
    "t": "Menyampaikannya langsung dan terbuka, lalu mengajak mencari jalan keluar",
    "k": "PJ"
   },
   {
    "t": "Menyampaikan fakta secara runtut tanpa melebih-lebihkan",
    "k": "PM"
   },
   {
    "t": "Memilih kata yang lembut dan memperhatikan perasaan mereka",
    "k": "PH"
   },
   {
    "t": "Membingkainya dengan cara yang tetap menumbuhkan semangat",
    "k": "PC"
   },
   {
    "t": "Menyertakan rencana tindak lanjut yang jelas",
    "k": "PR"
   }
  ]
 },
 {
  "id": 21,
  "jenis": "PETA_DIRI",
  "teks": "Kamu menunggu giliran tampil dan merasa gugup.",
  "pilihan": [
   {
    "t": "Mengubah gugup menjadi tantangan dan bergerak aktif",
    "k": "PJ"
   },
   {
    "t": "Mengingat kembali poin utama dan alurnya",
    "k": "PM"
   },
   {
    "t": "Menyapa orang di sekitar untuk menenangkan diri",
    "k": "PH"
   },
   {
    "t": "Membayangkan pembukaan favoritku dan penampilan terbaik",
    "k": "PC"
   },
   {
    "t": "Mengikuti rutinitas persiapan yang sudah kutetapkan",
    "k": "PR"
   }
  ]
 },
 {
  "id": 22,
  "jenis": "PETA_DIRI",
  "teks": "Kamu bergabung dengan tim yang gaya bicaranya berbeda darimu.",
  "pilihan": [
   {
    "t": "Mencoba cara mereka dan melihat mana yang cocok",
    "k": "PJ"
   },
   {
    "t": "Mengamati pola komunikasi mereka lalu menyesuaikan diri",
    "k": "PM"
   },
   {
    "t": "Menanyakan cara bicara apa yang paling nyaman bagi mereka",
    "k": "PH"
   },
   {
    "t": "Mencari titik temu dengan memadukan gaya masing-masing",
    "k": "PC"
   },
   {
    "t": "Menyepakati aturan komunikasi bersama sejak awal",
    "k": "PR"
   }
  ]
 },
 {
  "id": 23,
  "jenis": "PETA_DIRI",
  "teks": "Saat menceritakan pengalaman, kamu cenderung menceritakan...",
  "pilihan": [
   {
    "t": "Petualangan dan hal baru yang kutemui",
    "k": "PJ"
   },
   {
    "t": "Pelajaran dan kesimpulan yang bisa diambil",
    "k": "PM"
   },
   {
    "t": "Orang-orang dan perasaan yang terlibat",
    "k": "PH"
   },
   {
    "t": "Detail dan gambaran yang hidup",
    "k": "PC"
   },
   {
    "t": "Urutan kejadian dan hasil akhirnya",
    "k": "PR"
   }
  ]
 },
 {
  "id": 24,
  "jenis": "PETA_DIRI",
  "teks": "Kamu menerima umpan balik bahwa komunikasimu perlu ditingkatkan.",
  "pilihan": [
   {
    "t": "Mencari kesempatan praktik sebanyak mungkin",
    "k": "PJ"
   },
   {
    "t": "Meminta contoh konkret agar memahami kekurangannya",
    "k": "PM"
   },
   {
    "t": "Berterima kasih dan menanyakan bagaimana perasaan mereka saat itu",
    "k": "PH"
   },
   {
    "t": "Mencoba gaya komunikasi baru yang berbeda dari biasanya",
    "k": "PC"
   },
   {
    "t": "Menetapkan target perbaikan dan memantau perkembangannya",
    "k": "PR"
   }
  ]
 },
 {
  "id": 25,
  "jenis": "PETA_DIRI",
  "teks": "Menurutmu komunikasi yang baik pada akhirnya adalah...",
  "pilihan": [
   {
    "t": "Berani memulai dan terus mencoba",
    "k": "PJ"
   },
   {
    "t": "Menyampaikan kebenaran dengan jelas",
    "k": "PM"
   },
   {
    "t": "Menghubungkan hati dengan hati",
    "k": "PH"
   },
   {
    "t": "Menghadirkan gagasan yang menggerakkan",
    "k": "PC"
   },
   {
    "t": "Menyusun pesan yang terarah dan tepat sasaran",
    "k": "PR"
   }
  ]
 },
 {
  "id": 26,
  "jenis": "NALAR",
  "teks": "Pola 2, 4, 8, 16, ... Angka berikutnya?",
  "pilihan": [
   {
    "t": "24",
    "k": 0
   },
   {
    "t": "32",
    "k": 1
   },
   {
    "t": "30",
    "k": 0
   },
   {
    "t": "20",
    "k": 0
   }
  ]
 },
 {
  "id": 27,
  "jenis": "NALAR",
  "teks": "Semua komunikator yang baik adalah pendengar yang baik. Rina pendengar yang baik. Simpulan mana yang pasti benar?",
  "pilihan": [
   {
    "t": "Rina pasti komunikator yang baik",
    "k": 0
   },
   {
    "t": "Rina belum tentu komunikator yang baik",
    "k": 1
   },
   {
    "t": "Rina bukan komunikator yang baik",
    "k": 0
   },
   {
    "t": "Semua pendengar yang baik adalah komunikator yang baik",
    "k": 0
   }
  ]
 },
 {
  "id": 28,
  "jenis": "NALAR",
  "teks": "Urutan 3, 6, 5, 10, 9, 18, ... Angka berikutnya?",
  "pilihan": [
   {
    "t": "17",
    "k": 1
   },
   {
    "t": "19",
    "k": 0
   },
   {
    "t": "27",
    "k": 0
   },
   {
    "t": "36",
    "k": 0
   }
  ]
 },
 {
  "id": 29,
  "jenis": "NALAR",
  "teks": "Dika berlatih berbicara setiap hari. Hari pertama 3 menit, dan tiap hari berikutnya ditambah 2 menit dari hari sebelumnya. Berapa menit latihannya di hari kelima?",
  "pilihan": [
   {
    "t": "9",
    "k": 0
   },
   {
    "t": "10",
    "k": 0
   },
   {
    "t": "11",
    "k": 1
   },
   {
    "t": "13",
    "k": 0
   }
  ]
 },
 {
  "id": 30,
  "jenis": "NALAR",
  "teks": "Jika 4 mesin membuat 4 produk dalam 4 menit, berapa menit yang dibutuhkan 8 mesin untuk membuat 8 produk?",
  "pilihan": [
   {
    "t": "2",
    "k": 0
   },
   {
    "t": "4",
    "k": 1
   },
   {
    "t": "8",
    "k": 0
   },
   {
    "t": "16",
    "k": 0
   }
  ]
 },
 {
  "id": 31,
  "jenis": "NALAR",
  "teks": "Tim A mengirim dua kali lebih banyak pesan daripada Tim B. Tim B mengirim tiga kali lebih banyak daripada Tim C. Tim C mengirim 10 pesan. Berapa pesan yang dikirim Tim A?",
  "pilihan": [
   {
    "t": "20",
    "k": 0
   },
   {
    "t": "40",
    "k": 0
   },
   {
    "t": "60",
    "k": 1
   },
   {
    "t": "90",
    "k": 0
   }
  ]
 },
 {
  "id": 32,
  "jenis": "EMOSI",
  "teks": "Kamu sangat kesal karena rekan terlambat lagi. Apa yang kamu lakukan?",
  "pilihan": [
   {
    "t": "Menegurnya keras di depan semua orang",
    "k": 0
   },
   {
    "t": "Diam dan menyimpan kesal",
    "k": 1
   },
   {
    "t": "Menenangkan diri sebentar, lalu bicara berdua dengan jelas dan sopan",
    "k": 3
   },
   {
    "t": "Menunda sampai emosi reda, lalu menimbang apakah perlu dibahas",
    "k": 2
   }
  ]
 },
 {
  "id": 33,
  "jenis": "EMOSI",
  "teks": "Temanmu menangis setelah gagal dalam ujian. Respons terbaikmu?",
  "pilihan": [
   {
    "t": "\"Sudah, jangan sedih, masih banyak yang lebih parah.\"",
    "k": 0
   },
   {
    "t": "Langsung menyarankan agar ia belajar lebih giat",
    "k": 1
   },
   {
    "t": "Menemaninya, mengakui kekecewaannya, lalu bertanya apa yang ia butuhkan",
    "k": 3
   },
   {
    "t": "Mengajaknya makan agar ia lupa sejenak",
    "k": 2
   }
  ]
 },
 {
  "id": 34,
  "jenis": "EMOSI",
  "teks": "Kamu sadar ucapanmu tadi menyakiti seseorang.",
  "pilihan": [
   {
    "t": "Berharap ia lupa dengan sendirinya",
    "k": 1
   },
   {
    "t": "Mengatakan ia terlalu sensitif",
    "k": 0
   },
   {
    "t": "Meminta maaf dengan tulus dan menyebut apa yang kamu sesali",
    "k": 3
   },
   {
    "t": "Mengirim pesan \"maaf ya\" singkat tanpa penjelasan",
    "k": 2
   }
  ]
 },
 {
  "id": 35,
  "jenis": "EMOSI",
  "teks": "Kamu cemas menjelang wawancara penting.",
  "pilihan": [
   {
    "t": "Mengabaikannya dan berharap hilang sendiri",
    "k": 1
   },
   {
    "t": "Mengakui rasa cemas, menarik napas, lalu mengingat persiapan yang sudah dilakukan",
    "k": 3
   },
   {
    "t": "Membatalkan wawancara",
    "k": 0
   },
   {
    "t": "Menyibukkan diri dengan hal lain sampai waktunya tiba",
    "k": 2
   }
  ]
 },
 {
  "id": 36,
  "jenis": "EMOSI",
  "teks": "Rekan menerima pujian atas hasil kerja yang sebenarnya kamu ikut kerjakan.",
  "pilihan": [
   {
    "t": "Menyindirnya di grup",
    "k": 0
   },
   {
    "t": "Memendam kecewa dan menjauhinya",
    "k": 1
   },
   {
    "t": "Menyampaikan secara pribadi bahwa kontribusimu ingin diakui",
    "k": 3
   },
   {
    "t": "Menganggapnya tidak penting dan berlalu",
    "k": 2
   }
  ]
 },
 {
  "id": 37,
  "jenis": "EMOSI",
  "teks": "Dua temanmu berselisih, dan masing-masing mencurahkan isi hatinya kepadamu.",
  "pilihan": [
   {
    "t": "Memihak yang paling dekat denganmu",
    "k": 0
   },
   {
    "t": "Menyampaikan isi curhat masing-masing agar mereka saling tahu",
    "k": 1
   },
   {
    "t": "Mendengarkan keduanya dan mendorong mereka berbicara langsung dengan adil",
    "k": 3
   },
   {
    "t": "Tidak ikut campur dan menunggu keadaan membaik",
    "k": 2
   }
  ]
 },
 {
  "id": 38,
  "jenis": "MAKNA",
  "teks": "Aku menepati janji kecil, walaupun tidak ada yang mengawasi.",
  "pilihan": [
   {
    "t": "Hampir tidak pernah",
    "k": 1
   },
   {
    "t": "Jarang",
    "k": 2
   },
   {
    "t": "Kadang-kadang",
    "k": 3
   },
   {
    "t": "Sering",
    "k": 4
   },
   {
    "t": "Hampir selalu",
    "k": 5
   }
  ]
 },
 {
  "id": 39,
  "jenis": "MAKNA",
  "teks": "Aku menyampaikan hal yang benar dengan cara yang baik, meskipun tidak enak didengar.",
  "pilihan": [
   {
    "t": "Hampir tidak pernah",
    "k": 1
   },
   {
    "t": "Jarang",
    "k": 2
   },
   {
    "t": "Kadang-kadang",
    "k": 3
   },
   {
    "t": "Sering",
    "k": 4
   },
   {
    "t": "Hampir selalu",
    "k": 5
   }
  ]
 },
 {
  "id": 40,
  "jenis": "MAKNA",
  "teks": "Aku meluangkan waktu untuk mensyukuri hal-hal yang kuterima setiap hari.",
  "pilihan": [
   {
    "t": "Hampir tidak pernah",
    "k": 1
   },
   {
    "t": "Jarang",
    "k": 2
   },
   {
    "t": "Kadang-kadang",
    "k": 3
   },
   {
    "t": "Sering",
    "k": 4
   },
   {
    "t": "Hampir selalu",
    "k": 5
   }
  ]
 },
 {
  "id": 41,
  "jenis": "MAKNA",
  "teks": "Aku memikirkan dampak ucapanku pada orang lain sebelum mengatakannya.",
  "pilihan": [
   {
    "t": "Hampir tidak pernah",
    "k": 1
   },
   {
    "t": "Jarang",
    "k": 2
   },
   {
    "t": "Kadang-kadang",
    "k": 3
   },
   {
    "t": "Sering",
    "k": 4
   },
   {
    "t": "Hampir selalu",
    "k": 5
   }
  ]
 },
 {
  "id": 42,
  "jenis": "MAKNA",
  "teks": "Aku merasa kegiatanku punya tujuan yang lebih besar daripada kepentingan diriku sendiri.",
  "pilihan": [
   {
    "t": "Hampir tidak pernah",
    "k": 1
   },
   {
    "t": "Jarang",
    "k": 2
   },
   {
    "t": "Kadang-kadang",
    "k": 3
   },
   {
    "t": "Sering",
    "k": 4
   },
   {
    "t": "Hampir selalu",
    "k": 5
   }
  ]
 },
 {
  "id": 43,
  "jenis": "MAKNA",
  "teks": "Aku mau membantu orang lain tanpa mengharapkan balasan.",
  "pilihan": [
   {
    "t": "Hampir tidak pernah",
    "k": 1
   },
   {
    "t": "Jarang",
    "k": 2
   },
   {
    "t": "Kadang-kadang",
    "k": 3
   },
   {
    "t": "Sering",
    "k": 4
   },
   {
    "t": "Hampir selalu",
    "k": 5
   }
  ]
 }
];
