# LevelUp Backend

Skema Supabase (dengan RLS), data soal dalam JSON, dan mesin pembaca diri TypeScript beserta tesnya.
Semua isi berasal dari 8 dokumen proyek LevelUp (PDF).

## Mulai cepat
```bash
npm install            # hanya typescript + @types/node (untuk VS Code)
npm test               # 89 tes, tanpa dependensi tambahan (Node 22.6+)
npm run typecheck
npm run seed           # membuat ulang supabase/seed.sql dari folder data/
supabase init          # bila belum ada config.toml
supabase db reset      # menjalankan migrasi lalu seed.sql
supabase functions deploy proses-asesmen
```

## Struktur
| Folder | Isi |
|---|---|
| `supabase/migrations/` | 4 migrasi: skema, fungsi dan pemicu, RLS, RPC |
| `supabase/seed.sql` | dihasilkan dari `data/` (soal, kunci, narasi, kelas, kebiasaan, lencana) |
| `supabase/functions/_shared/engine/` | mesin murni TypeScript (tanpa I/O) |
| `supabase/functions/proses-asesmen/` | Edge Function pemanggil mesin |
| `data/` | `soal.json` (publik) dan `kunci.json` (rahasia, hanya server) dipisah sengaja |
| `tests/` | tes `node:test` |

## Status verifikasi
- **Teruji (89 tes lulus, typecheck lolos, uji mutasi):** seluruh mesin, integritas data, pembuat seed.
- **Belum dijalankan:** 4 migrasi SQL dan Edge Function (tidak ada Postgres/Supabase di lingkungan pembuatan).
  Jalankan `supabase db reset` dan perbaiki bila ada galat sintaks. Tes RLS (pgTAP) belum ditulis.

## Koreksi dari tinjauan dokumen
Penjaga kolom `peran/status_pelatih/cabang_id` di profil (pemicu); `ringkasan_capaian` sebagai fungsi
(RLS tidak membatasi kolom); poin tugas dihitung server; posisi tampil jawaban disimpan; tabel
`pilihan_kebiasaan`, `hari_istirahat`, `pendampingan`, `gambar`/`gambar_alt` ditambahkan; hasil kuis
dan kelulusan hanya bisa ditulis server; `hapus_data_pribadi()`.

## Keputusan USULAN yang perlu dikonfirmasi pemilik
1. Aturan seri untuk pendamping dan area tumbuh (dokumen hanya mengatur seri utama).
2. Ambang kualitas jawaban (`konfigurasi.ts`): posisi sama >= 80%, median waktu < 2 detik.
3. Ambang perubahan bermakna pada asesmen ulang.
4. Teks bertanda `"asal": "usulan"` di `data/narasi.json` (tipe ganda, Serbaguna, saran kualitas, perbandingan).
5. Syarat hari terisi: Mandiri 30/42 (dokumen: 26/36), Utama 40/56 (dokumen: 39/56 = 69,6%).
6. Sapaan hasil memakai versi tanpa "Damai sejahtera" (salam dipakai sekali per hari).

## Belum dikerjakan
Tabel `modul` kosong (12 modul Pemula belum diimpor); tes pgTAP untuk RLS; Edge Function penilai kuis;
streak di `ringkasan_capaian`; tabel ayat; keputusan pertanyaan 2 (apakah pelatih chat langsung).
