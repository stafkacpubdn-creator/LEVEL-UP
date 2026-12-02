# LEVEL UP — Realistic Avatar & Peta Integrasi Kurikulum

**Dokumen kerja:** 30 November 2026  
**Basis kode:** `LEVEL_UP_Avatar_WelcomeVideo_Implementation.zip` dan sumber `LEVEL_UP_Curriculum_Engine 03 301126.zip`  
**Status:** Blueprint integrasi; bukan klaim bahwa seluruh rancangan sudah diterapkan.

---

## 1. Tujuan

Menghubungkan empat bagian pengalaman LEVEL UP tanpa mengganti atau menduplikasi logika mesin yang sudah ada:

1. Materi pelatihan lima level (30 modul).
2. Instrumen asesmen dan analisis hasil.
3. Habit Quest 21 Hari.
4. Player World sebagai antarmuka perjalanan peserta.

Avatar Studio dan Welcome Video menjadi lapisan identitas/pengalaman awal. Keduanya tidak boleh memengaruhi skor asesmen, rekomendasi kompetensi, atau kelulusan.

## 2. Prinsip pengamanan

- Pertahankan ID, isi, urutan, dan struktur data modul serta butir asesmen.
- Pertahankan rumus scoring, analisis, pembentukan Habit Quest, XP, reducer, penyimpanan, dan Progression Gate.
- Jangan membuat mesin asesmen, habit, atau progres kedua di komponen UI.
- UI membaca data melalui state/selectors dan mengirim tindakan ke API/reducer yang sudah tersedia.
- Jangan mengubah data lama atau format localStorage tanpa migrasi versi yang eksplisit.
- XP, streak, atau pilihan avatar tidak boleh menjadi jalan pintas untuk membuka level.
- Penyesuaian intensitas Habit Quest adalah saran yang dapat dipilih peserta, bukan perubahan otomatis.
- Asesmen dan ambang gate tetap berstatus rancangan/pilot sampai divalidasi.
- Mode demo harus tetap diberi label demo; bukan autentikasi produksi.

## 3. Arsitektur hubungan

```text
PLAYER WORLD (UI / navigasi / identitas)
          |
          +--> LEARNING ENGINE
          |      5 level · 30 modul · materi · praktik · refleksi
          |
          +--> ASSESSMENT ENGINE
          |      knowledge · self-assessment · EQ · archetype · performance
          |      scoring.ts -> analysis.ts -> hasil & prioritas
          |
          +--> HABIT ENGINE
          |      rencana 21 hari · snapshot · check-in · review · adaptasi
          |
          +--> PROGRESSION ENGINE
                 gate.ts · bukti kompetensi · syarat level berikutnya

Hasil yang disajikan kepada peserta:
MY LEARNING JOURNEY / GROWTH PROFILE / PORTFOLIO
```

Aliran data yang dipertahankan:

```text
Content -> Engine -> Reducer / State -> Selectors -> UI
```

Player World adalah presentasi dan navigasi. Sumber kebenaran tetap berada pada content, engine, state, dan storage.

## 4. Peta perjalanan peserta

| Area pengalaman | Fungsi | Sumber kode/mesin |
|---|---|---|
| My Journey | Ringkasan level aktif, progres, dan langkah berikutnya | `state/selectors.ts`, `state/useLearningProgress.ts` |
| Learning Campus | Materi enam modul pada level aktif | `content/modules/*.ts`, `features/learning/ModulesTab.tsx` |
| Assessment Center | Pengisian instrumen dan status kelengkapan | `content/questions/*.ts`, `AssessmentTab.tsx`, `engine/scoring.ts` |
| Growth Report | Skor, gap, kekuatan, dan prioritas pengembangan | `ResultsTab.tsx`, `engine/analysis.ts` |
| Habit Quest Arena | Program latihan 21 hari dan check-in | `content/habits.ts`, `HabitTab.tsx`, `engine/habit.ts` |
| Practice Studio | Bukti praktik dan rubrik penilaian | modul, tipe data learning, reducer |
| Level Up Gate | Persyaratan dan status kelayakan level | `GateTab.tsx`, `engine/gate.ts` |
| My Portfolio | Rekam jejak hasil, refleksi, dan bukti | state, selectors, storage |

Catatan: nama area adalah rancangan navigasi. Area dapat berupa tab, panel, drawer, atau halaman; tidak harus dibuat sebagai delapan halaman terpisah.

## 5. Integrasi materi

Sumber materi yang ada:

- `src/content/modules/basic.ts`
- `src/content/modules/able.ts`
- `src/content/modules/fun.ts`
- `src/content/modules/run.ts`
- `src/content/modules/expert.ts`

Satu modul menjadi satu pengalaman belajar yang menampilkan struktur yang sudah disediakan sumbernya, seperti hook/pembuka, poin inti, contoh, instruksi praktik, petunjuk bukti, dan refleksi/micro-habit bila tersedia.

Alur tampilan yang direkomendasikan:

1. Discover — konteks dan tujuan modul.
2. Understand — materi inti dan contoh.
3. Practice — instruksi latihan.
4. Evidence — bukti praktik yang relevan.
5. Reflect — refleksi peserta.

Tahapan di atas adalah pembungkus UX; tidak mengganti konten atau urutan sumber modul.

## 6. Integrasi asesmen

Instrumen per level dalam spesifikasi sumber:

| Komponen | Butir per level | Fungsi |
|---|---:|---|
| Knowledge | 6 | Pemahaman konsep |
| Self-assessment | 12 | Persepsi/perilaku diri |
| EQ | 25 | Dimensi kecerdasan emosional |
| Archetype | 25 | Kecenderungan komunikasi |
| Total kuesioner | 68 | Tidak termasuk rubrik performa |

Penilaian performa menggunakan rubrik empat tingkat yang ada pada sumber: Belum Tampak, Dengan Arahan, Mandiri, Adaptif. Komponen tambahan EXPERT (misalnya mentoring/impact) mengikuti definisi dan konfigurasi sumber.

Tampilan hasil yang direkomendasikan:

- Status kelengkapan instrumen.
- Skor komponen dan skor gabungan sesuai konfigurasi.
- Hasil per modul dan kesenjangan.
- Prioritas pengembangan.
- Ringkasan EQ dan kecenderungan archetype.
- Perbandingan baseline dengan asesmen ulang bila data tersedia.
- Keterangan keterbatasan dan status pilot.

**Larangan:** jangan menghitung ulang bobot di komponen UI; gunakan `engine/scoring.ts`, `engine/analysis.ts`, `engine/config.ts`, dan tipe yang sudah ada.

### Pemisahan avatar dan archetype asesmen

Avatar Studio memakai lima pilihan resmi:

- EXPLORER — The Discoverer — Observe · Discover · Explore
- SCHOLAR — The Thinker — Learn · Understand · Analyze
- COMMUNICATOR — The Connector — Connect · Express · Influence
- CREATOR — The Maker — Imagine · Create · Produce
- STRATEGIST — The Planner — Plan · Decide · Execute

ID archetype yang digunakan bank asesmen saat ini berbeda. Jangan mengganti ID, label, atau rumus asesmen berdasarkan nama avatar. Simpan sebagai dua konsep terpisah:

- `Avatar Identity`: karakter yang dipilih peserta.
- `Assessment Archetype`: hasil yang dihitung dari jawaban asesmen.

Pilihan avatar tidak mengubah skor, prioritas, atau gate.

## 7. Integrasi Habit Quest 21 Hari

Sumber habit:

- `src/content/habits.ts`
- `src/engine/habit.ts`
- `src/features/learning/HabitTab.tsx`
- `src/state/progressReducer.ts`

Rangkaian integrasi:

1. Asesmen diselesaikan dan dianalisis.
2. Engine menghasilkan prioritas modul dari hasil asesmen.
3. Habit engine membentuk rencana sesuai level dan konfigurasi sumber.
4. Rencana aktif menggunakan snapshot agar stabil selama satu siklus.
5. Peserta melakukan check-in dan refleksi.
6. Review fase dan saran adaptasi ditampilkan.
7. Asesmen ulang digunakan untuk siklus berikutnya sesuai perilaku mesin yang ada.

Struktur kalender 21 hari pada UX:

| Fase | Hari | Pola |
|---|---|---|
| Fase 1 | 1–7 | Enam aktivitas dan satu review hari ke-7 |
| Fase 2 | 8–14 | Enam aktivitas dan satu review hari ke-14 |
| Fase 3 | 15–21 | Enam aktivitas dan review akhir hari ke-21 |

Label dan isi tiap fase/quest harus mengikuti data untuk level terkait; jangan mengganti teks sumber dengan tema generik.

Aturan perilaku yang harus diuji terhadap kode sumber:

- Check-in hanya untuk tanggal yang diizinkan oleh engine.
- Status selesai/sebagian memakai nilai yang ditentukan engine.
- Hari terlewat tidak mengurangi XP.
- Adaptasi intensitas merupakan rekomendasi, bukan mutasi diam-diam.
- Snapshot rencana aktif tidak berubah akibat asesmen ulang di tengah siklus.
- Riwayat check-in dan refleksi tidak hilang saat berpindah tab atau reload.

## 8. Progression Gate

`src/engine/gate.ts` adalah sumber aturan kelayakan level. UI hanya menyajikan hasil evaluasi dan bukti yang belum terpenuhi.

- Jangan membuka level hanya karena XP, streak, atau durasi penggunaan.
- Jangan menyederhanakan syarat performa, bukti, refleksi, atau aktivitas.
- Jangan mengubah status rekomendasi menjadi syarat wajib tanpa keputusan eksplisit.
- Tampilkan status gate secara transparan: terpenuhi, belum terpenuhi, atau menunggu penilaian/bukti.
- Ambang dan bobot yang masih berstatus pilot tidak boleh disebut standar tervalidasi.

## 9. Player World: rancangan navigasi

Player World mempertahankan tiga lingkungan visual MA·CAN yang sudah ada: lounge, discussion, dan reflection. Hotspot dan menu menjadi pintu ke area belajar.

Pemetaan yang direkomendasikan:

| Elemen dunia | Tindakan |
|---|---|
| Lounge / My Journey | Ringkasan perjalanan dan lanjutkan aktivitas |
| Learning Campus | Buka Learning Hub / modul aktif |
| Assessment Center | Buka asesmen atau hasil |
| Discussion Area | Praktik, role-play, interaksi |
| Reflection Corner | Habit check-in dan refleksi |
| Level Map | Lihat struktur lima level dan status gate |
| Portfolio | Lihat bukti dan riwayat perkembangan |

Integrasi dilakukan dengan memanggil komponen dan API yang ada, bukan menyalin logika pembelajaran ke PlayerWorldView.

## 10. Realistic Avatar Studio

Arah visual yang disepakati adalah **Realistic 3D Human**:

- Proporsi manusia natural dan konsisten.
- Detail wajah, kulit, mata, rambut, dan ekspresi realistis.
- Pencahayaan sinematik premium.
- Konsistensi wajah dan proporsi tubuh ketika outfit/aksesori berubah.
- Variasi presentasi karakter male/female.
- Personalisasi modular: rambut, kumis, jenggot, stubble/goatee, kacamata, anting, penutup kepala, outfit, ekspresi.
- Kategori outfit: Starter Casual, Urban, Smart Casual, Active, Creative, Professional.
- Aksesori dan outfit tidak berpengaruh terhadap asesmen.

**Status aset:** source saat ini menyiapkan identitas dan pilihan personalisasi, tetapi belum menyertakan model 3D manusia realistis yang siap produksi. Jangan mengklaim Avatar Studio 3D realistis sudah selesai sebelum model, rig, material, dan pipeline rendering diintegrasikan dan diuji.

## 11. Welcome Video Library

Sistem menyiapkan sepuluh slot video tetap:

`5 archetype x 2 character presentations (male/female) = 10 video slots`.

Metadata berada di `src/features/welcome/welcomeVideoData.ts`; tampilan pemutar berada di `WelcomeVideoStage.tsx`.

Path MP4 lokal yang disiapkan:

```text
public/assets/welcome/explorer-male.mp4
public/assets/welcome/explorer-female.mp4
public/assets/welcome/scholar-male.mp4
public/assets/welcome/scholar-female.mp4
public/assets/welcome/communicator-male.mp4
public/assets/welcome/communicator-female.mp4
public/assets/welcome/creator-male.mp4
public/assets/welcome/creator-female.mp4
public/assets/welcome/strategist-male.mp4
public/assets/welcome/strategist-female.mp4
```

Poster berada di `public/assets/welcome/posters/`. Video belum diproduksi; status awal `coming_soon`. Pemutaran tidak autoplay. Nickname ditampilkan melalui UI, bukan dengan membuat render video personal per peserta. Aksesori/outfit tidak membuat varian video tambahan.

## 12. Peta file kode

| Bagian | File utama |
|---|---|
| App flow | `src/App.tsx` |
| Auth dan identitas | `src/features/auth/AuthView.tsx` |
| Welcome video | `src/features/welcome/WelcomeVideoStage.tsx`, `welcomeVideoData.ts` |
| Player World | `src/features/player/PlayerWorldView.tsx` |
| Learning Hub | `src/features/learning/LearningHub.tsx` |
| Materi | `src/content/modules/*.ts` |
| Instrumen | `src/content/questions/*.ts` |
| Habit content | `src/content/habits.ts` |
| Scoring | `src/engine/scoring.ts`, `config.ts` |
| Analysis | `src/engine/analysis.ts` |
| Habit engine | `src/engine/habit.ts` |
| Gate | `src/engine/gate.ts` |
| State | `src/state/progressReducer.ts`, `useLearningProgress.ts` |
| Selectors | `src/state/selectors.ts` |
| Storage | `src/storage/progressStore.ts` |
| Types | `src/types/learning.ts`, `src/types/levelup.ts` |

## 13. Tahapan implementasi

### Tahap 1 — Navigasi Player World

Hubungkan hotspot/menu ke Learning Hub dan ringkasan progres yang sudah ada. Tidak membuat state progres baru.

### Tahap 2 — Pengalaman materi dan praktik

Rapikan pengalaman modul dari materi ke praktik, bukti, dan refleksi. Pertahankan data sumber.

### Tahap 3 — Assessment Center dan Growth Report

Hubungkan pengisian instrumen, hasil analisis, dan prioritas latihan melalui engine yang sudah ada.

### Tahap 4 — Habit Quest Arena

Hubungkan rencana 21 hari, check-in, review, dan rekomendasi adaptasi tanpa mengubah snapshot atau XP rules.

### Tahap 5 — Gate dan Portfolio

Tampilkan bukti, status persyaratan, dan riwayat perkembangan. Uji perjalanan BASIC secara menyeluruh sebelum memperluas ke level berikutnya.

## 14. Kriteria penerimaan

- [ ] Enam modul level aktif dapat dibuka.
- [ ] Konten modul sesuai file sumber.
- [ ] Asesmen dapat diselesaikan dan skornya dihitung oleh engine.
- [ ] Hasil analisis dan prioritas sesuai hasil asesmen.
- [ ] Habit Quest terbentuk sesuai level dan snapshot.
- [ ] Check-in dan refleksi tersimpan setelah reload.
- [ ] Hari terlewat tidak mengurangi XP.
- [ ] Rekomendasi adaptasi tidak diterapkan otomatis.
- [ ] Asesmen ulang tidak mengubah siklus aktif.
- [ ] Gate memakai persyaratan dari `gate.ts`.
- [ ] XP/streak/avatar tidak dapat melewati gate.
- [ ] Export/import/reset tidak merusak data.
- [ ] Mode demo tidak disajikan sebagai autentikasi produksi.
- [ ] Avatar 3D dan video hanya dinyatakan tersedia setelah aset aktual diuji.

## 15. Status paket ini

Paket ini menggabungkan source aplikasi dari paket Avatar + Welcome Video dengan mesin kurikulum yang sudah termasuk di dalam source tersebut, lalu menambahkan dokumen peta integrasi ini.

**Yang tersedia di kode:** alur avatar identity, lima archetype avatar, pilihan presentasi karakter, metadata sepuluh slot video, Player World, Learning Hub, materi, instrumen, engine scoring/analysis/habit/gate, state, dan storage.

**Yang masih berupa tahap berikutnya:** model 3D manusia realistis, aset video final, serta integrasi navigasi Player World yang lebih lengkap sesuai tahapan 1–5 di atas.

Dokumen ini tidak menyatakan bahwa semua tahap integrasi telah diterapkan. Implementasi dilakukan bertahap dan harus diuji terhadap mesin sumber.
