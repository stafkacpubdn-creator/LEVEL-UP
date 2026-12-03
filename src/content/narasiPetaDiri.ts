// Sumber: Bank Soal & Template Asesmen, dan Rancangan Habit Tracking.
import type { Barometer, Kode, Tingkat } from '../engine/petaDiri';

export const ARKETIPE: Record<Kode, { nama: string; julukan: string; kekuatan: string; bayangan: string; tumbuh: string; tantangan: string; penguat: string; pertumbuhan: string }> = {
  PJ: { nama: 'Penjelajah', julukan: 'Pembuka Jalan',
    kekuatan: 'Berani memulai percakapan, cepat beradaptasi, peka terhadap peluang, dan membuat orang merasa ada gerak maju.',
    bayangan: 'Bisa terlalu cepat sehingga melewatkan detail, kurang menyimak, dan mudah bosan jika harus mengulang.',
    tumbuh: 'Kamu punya potensi untuk lebih berani mencoba. Mulai dari langkah kecil dan tidak perlu menunggu siap sempurna.',
    tantangan: 'Setiap hari mulai satu percakapan dengan orang yang belum akrab. Sebagai penyeimbang, sebelum menjawab, ulangi inti ucapan lawan bicaramu dengan kata-katamu sendiri.',
    penguat: 'Mulai satu percakapan dengan orang yang belum akrab.',
    pertumbuhan: 'Lakukan satu hal kecil yang baru, misalnya menyapa lebih dulu, tanpa menunggu siap.' },
  PM: { nama: 'Pemikir', julukan: 'Penjaga Ketepatan',
    kekuatan: 'Isi pesan jelas dan runtut, dipercaya karena dasar yang kuat, dan mampu menyederhanakan hal rumit.',
    bayangan: 'Bisa terkesan kaku atau menggurui, terlalu lama menimbang, dan melupakan sisi perasaan lawan bicara.',
    tumbuh: 'Kamu punya potensi untuk menata isi pesan dengan lebih rapi. Latih menimbang alasan sebelum bicara.',
    tantangan: 'Setiap hari ringkas satu gagasan dalam tiga kalimat. Sebagai penyeimbang, tanyakan "apa yang kamu rasakan?" kepada satu orang.',
    penguat: 'Ringkas satu gagasan dalam tiga kalimat.',
    pertumbuhan: 'Sebelum menyampaikan pendapat, tulis dua alasan di baliknya.' },
  PH: { nama: 'Penghubung', julukan: 'Perajut Hubungan',
    kekuatan: 'Menyimak dengan tulus, berempati, dan membangun kepercayaan sehingga orang nyaman terbuka.',
    bayangan: 'Sulit menyampaikan hal yang tidak enak, terlalu ingin disukai, dan mudah lelah secara emosional.',
    tumbuh: 'Kamu punya potensi untuk lebih hangat dalam berhubungan. Latih menyimak aktif dan bertanya tentang perasaan.',
    tantangan: 'Setiap hari tanyakan kabar dengan tulus kepada satu orang. Sebagai penyeimbang, sampaikan satu hal jujur dengan sopan.',
    penguat: 'Tanyakan kabar dengan tulus kepada satu orang dan simak jawabannya.',
    pertumbuhan: 'Ulangi ucapan lawan bicara dengan kata-katamu, lalu tanyakan perasaannya.' },
  PC: { nama: 'Pencipta', julukan: 'Penyalur Gagasan',
    kekuatan: 'Gagasan segar, cara menyampaikan yang menarik, dan kemampuan mencairkan suasana.',
    bayangan: 'Terlalu fokus pada gaya, kurang menindaklanjuti, dan kadang melenceng dari inti pesan.',
    tumbuh: 'Kamu punya potensi untuk lebih kreatif dalam menyampaikan pesan. Latih memakai cerita atau perumpamaan sederhana.',
    tantangan: 'Setiap hari sampaikan satu pesan dalam bentuk cerita atau perumpamaan. Sebagai penyeimbang, tulis satu kalimat inti sebelum mulai berkreasi.',
    penguat: 'Sampaikan satu pesan dalam bentuk cerita atau perumpamaan.',
    pertumbuhan: 'Ubah satu penjelasan menjadi perumpamaan sederhana.' },
  PR: { nama: 'Perencana', julukan: 'Penyusun Arah',
    kekuatan: 'Terarah, tegas, rapi, dan selalu menyiapkan langkah sehingga orang merasa aman mengikuti.',
    bayangan: 'Terlalu terikat pada rencana, kurang spontan, dan membuat orang lain merasa diatur.',
    tumbuh: 'Kamu punya potensi untuk lebih terarah. Latih menyusun tujuan dan langkah sebelum berbicara.',
    tantangan: 'Setiap hari tulis tujuan satu percakapan penting sebelum memulainya. Sebagai penyeimbang, biarkan satu percakapan mengalir tanpa agenda.',
    penguat: 'Tulis tujuan satu percakapan penting sebelum memulainya.',
    pertumbuhan: 'Tulis tiga langkah yang akan kamu ambil sebelum percakapan penting.' },
};

export const BAROMETER: Record<Barometer, { nama: string; narasi: Record<Tingkat, string>; latihan: string }> = {
  NALAR: { nama: 'Ketajaman Nalar', narasi: {
    Berkembang: 'Nalarmu masih bisa diasah. Latihan kecil tiap hari akan membuatnya makin tajam.',
    Kuat: 'Nalarmu sudah baik. Tantang dirimu dengan soal yang sedikit lebih sulit.',
    'Sangat Kuat': 'Nalarmu sangat tajam. Gunakan untuk membantu orang lain memahami hal yang rumit.' },
    latihan: 'Kerjakan satu soal logika atau teka-teki singkat, lalu jelaskan jawabanmu dengan satu kalimat.' },
  EMOSI: { nama: 'Kecerdasan Emosi', narasi: {
    Berkembang: 'Mengenali dan mengelola emosi adalah otot yang bisa dilatih. Kamu sedang memulainya.',
    Kuat: 'Kamu cukup peka terhadap emosi diri dan orang lain. Tingkatkan dengan lebih sering bertanya dan menyimak.',
    'Sangat Kuat': 'Kamu sangat peka dan tenang saat emosi naik. Jaga keseimbangan agar tidak menanggung beban orang lain terlalu banyak.' },
    latihan: 'Sebelum tidur, tulis satu emosi yang kamu rasakan hari ini dan apa pemicunya.' },
  MAKNA: { nama: 'Kecerdasan Makna & Nilai', narasi: {
    Berkembang: 'Kamu sedang mencari pegangan nilai. Itu awal yang baik; mulailah dari janji-janji kecil.',
    Kuat: 'Nilai-nilai kebaikan sudah tampak dalam sikapmu. Teruskan dengan konsisten dan terus bertanya untuk apa kamu melakukannya.',
    'Sangat Kuat': 'Nilai dan tujuanmu terasa kuat. Bagikan kepada orang lain lewat teladan, bukan sekadar ucapan.' },
    latihan: 'Tulis satu hal yang kamu syukuri dan satu janji kecil yang berhasil kamu tepati.' },
};

export const DISCLAIMER = 'Hasil ini adalah cermin untuk mengenali diri, bukan penilaian atau diagnosis. Gunakan sebagai awal perjalanan, bukan sebagai label.';
