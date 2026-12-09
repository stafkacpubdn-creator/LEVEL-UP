-- LevelUp: tipe dan tabel.
-- Jalankan: supabase db reset   (lokal)   atau   supabase db push   (proyek di cloud)

create schema if not exists app;   -- fungsi bantu; tidak diekspos lewat API

-- ---------------------------------------------------------------- tipe
create type public.peran_pengguna  as enum ('PLAYER', 'FACILITATOR', 'ADMIN');
create type public.status_pelatih  as enum ('MENTOR', 'PAKAR');
create type public.archetype_kode  as enum ('PJ', 'PM', 'PH', 'PC', 'PR');  -- Penjelajah, Pemikir, Penghubung, Pencipta, Perencana
create type public.gender_avatar   as enum ('PRIA', 'WANITA');
create type public.kode_kelas      as enum ('PEMULA', 'MANDIRI', 'UTAMA', 'PELATIH_MENTOR', 'PELATIH_PAKAR');
create type public.jenis_soal      as enum ('PETA_DIRI', 'NALAR', 'EMOSI', 'MAKNA', 'KUIS');
create type public.jenis_kebiasaan as enum ('INTI', 'PENGUAT', 'PERTUMBUHAN', 'PENYEIMBANG');
create type public.status_tugas    as enum ('SELESAI', 'SEBAGIAN', 'BELUM');
create type public.jenis_sesi      as enum ('AWAL', 'ULANG');
create type public.status_sesi     as enum ('BERJALAN', 'SELESAI');
create type public.status_kelas    as enum ('TERKUNCI', 'BERJALAN', 'LULUS');
create type public.status_modul    as enum ('BERJALAN', 'SELESAI');

-- ---------------------------------------------------------------- organisasi dan pengguna
create table public.cabang (
  id      uuid primary key default gen_random_uuid(),
  nama    text not null,
  kode    text not null unique,
  wilayah text,
  aktif   boolean not null default true
);

create table public.profil (
  id                uuid primary key references auth.users (id) on delete cascade,
  nama_tampil       text not null check (char_length(nama_tampil) between 1 and 60),
  peran             public.peran_pengguna not null default 'PLAYER',
  cabang_id         uuid references public.cabang (id) on delete set null,
  archetype_pilihan public.archetype_kode,
  gender            public.gender_avatar,
  avatar            jsonb not null default '{}'::jsonb,   -- outfit, aksesori
  status_pelatih    public.status_pelatih,                -- null = bukan pelatih
  dibuat_pada       timestamptz not null default now(),
  diubah_pada       timestamptz not null default now()
);

create table public.pengaturan (
  pengguna_id          uuid primary key references public.profil (id) on delete cascade,
  jam_pagi             time not null default '07:00',
  jam_siang            time not null default '12:30',
  jam_malam            time not null default '20:00',
  jam_ulang_malam      time not null default '21:30',
  notif_pagi           boolean not null default true,
  notif_siang          boolean not null default false,   -- opsional
  notif_malam          boolean not null default true,
  notif_ulang_malam    boolean not null default true,
  jam_tenang_mulai     time not null default '22:00',
  jam_tenang_selesai   time not null default '06:00'
);

-- Hubungan pelatih dan peserta. Menunggu keputusan "apakah pelatih berinteraksi langsung di aplikasi".
-- Untuk sekarang hanya mencatat hubungan; belum ada akses ke data peserta.
create table public.pendampingan (
  id          uuid primary key default gen_random_uuid(),
  pelatih_id  uuid not null references public.profil (id) on delete cascade,
  peserta_id  uuid not null references public.profil (id) on delete cascade,
  mulai       date not null default current_date,
  selesai     date,
  check (pelatih_id <> peserta_id)
);

-- ---------------------------------------------------------------- konten (dikelola Admin)
create table public.kelas (
  id            uuid primary key default gen_random_uuid(),
  kode          public.kode_kelas not null unique,
  nama          text not null,
  urutan        integer not null,
  durasi_minggu integer not null check (durasi_minggu > 0),
  syarat_lulus  jsonb not null default '{}'::jsonb
);

create table public.modul (
  id           uuid primary key default gen_random_uuid(),
  kelas_id     uuid not null references public.kelas (id) on delete cascade,
  minggu       integer not null,
  nomor        integer not null,
  judul        text not null,
  isi          jsonb not null default '{}'::jsonb,
  durasi_menit integer,
  unique (kelas_id, nomor)
);

create table public.soal (
  id         text primary key,                 -- contoh: peta-01, nalar-26, kuis-pemula-w1-01
  nomor      integer not null,
  jenis      public.jenis_soal not null,
  kelompok   text not null,                    -- PETA_DIRI, NALAR, EMOSI, MAKNA, atau kode kuis (PEMULA-W1)
  kelas_id   uuid references public.kelas (id),
  sesi       smallint check (sesi in (1, 2)),  -- sesi asesmen; null untuk kuis
  teks       text not null,
  pilihan    jsonb not null default '[]'::jsonb,  -- [{id, teks}] TANPA kunci
  acak       boolean not null default true,    -- false untuk skala Makna & Nilai
  gambar     text,                             -- nama berkas, contoh sc-peta-01.webp
  gambar_alt text,
  aktif      boolean not null default true,
  unique (kelompok, nomor)
);

-- Kunci dan bobot. Hanya bisa dibaca server (service role). Tidak pernah dikirim ke browser.
create table public.kunci_soal (
  soal_id text primary key references public.soal (id) on delete cascade,
  kunci   jsonb not null
);

create table public.kebiasaan (
  id            uuid primary key default gen_random_uuid(),
  kode          text not null unique,
  kelas_id      uuid references public.kelas (id),
  minggu        smallint,
  jenis         public.jenis_kebiasaan not null,
  archetype     public.archetype_kode,
  teks          text not null,
  cara_menandai text,
  check ((jenis = 'INTI') = (archetype is null))   -- inti untuk semua; lainnya per archetype
);

create table public.blok_narasi (
  id        bigint generated always as identity primary key,
  jenis     text not null check (jenis in ('ARCHETYPE', 'BAROMETER', 'BAROMETER_NAMA', 'LATIHAN', 'KERANGKA', 'KUALITAS', 'PERBANDINGAN')),
  kode      text not null,
  archetype text check (archetype in ('PJ', 'PM', 'PH', 'PC', 'PR')),
  tingkat   text,
  varian    smallint not null default 1 check (varian >= 1),
  teks      text not null,
  versi     text not null,
  asal      text not null default 'dokumen' check (asal in ('dokumen', 'usulan'))
);

create table public.lencana (
  id     uuid primary key default gen_random_uuid(),
  kode   text not null unique,
  nama   text not null,
  syarat jsonb not null default '{}'::jsonb
);

-- ---------------------------------------------------------------- data peserta (privat)
create table public.sesi_asesmen (
  id          uuid primary key default gen_random_uuid(),
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  kelas_id    uuid not null references public.kelas (id),
  jenis       public.jenis_sesi not null default 'AWAL',
  status      public.status_sesi not null default 'BERJALAN',
  mulai       timestamptz not null default now(),
  selesai     timestamptz,
  constraint sesi_selesai_konsisten check ((status = 'SELESAI') = (selesai is not null))
);
-- Satu sesi berjalan per peserta, kelas, dan jenis.
create unique index sesi_berjalan_unik on public.sesi_asesmen (pengguna_id, kelas_id, jenis) where status = 'BERJALAN';

create table public.jawaban_asesmen (
  sesi_id        uuid not null references public.sesi_asesmen (id) on delete cascade,
  soal_id        text not null references public.soal (id),
  pilihan        text not null check (char_length(pilihan) between 1 and 10),
  posisi         smallint check (posisi between 1 and 5),   -- posisi pilihan saat tampil (untuk deteksi pola)
  waktu_jawab_ms integer check (waktu_jawab_ms >= 0),
  dijawab_pada   timestamptz not null default now(),
  primary key (sesi_id, soal_id)
);

create table public.hasil_asesmen (
  sesi_id           uuid primary key references public.sesi_asesmen (id) on delete cascade,
  pengguna_id       uuid not null references public.profil (id) on delete cascade,
  skor              jsonb not null,            -- skor per archetype dan barometer
  utama             public.archetype_kode not null,
  pendamping        public.archetype_kode not null,
  area_tumbuh       public.archetype_kode not null,
  tingkat_barometer jsonb not null,
  narasi            jsonb not null,            -- halaman hasil + naskah asisten
  hasil             jsonb not null,            -- keluaran lengkap mesin (jejak keputusan)
  ringkasan         jsonb not null,            -- bahan perbandingan pada asesmen ulang
  bendera_kualitas  text[] not null default '{}',
  versi_mesin       text not null,
  versi_narasi      text not null,
  dibuat_pada       timestamptz not null default now()
);

create table public.laporan_pribadi (
  id           uuid primary key default gen_random_uuid(),
  pengguna_id  uuid not null references public.profil (id) on delete cascade,
  tanggal      date not null,                  -- tanggal lokal peserta (WIB), ditentukan aplikasi
  suasana_hati smallint check (suasana_hati between 1 and 5),
  momen        text check (char_length(momen) <= 500),
  syukur       text check (char_length(syukur) <= 500),
  perbaikan    text check (char_length(perbaikan) <= 500),
  dibuat_pada  timestamptz not null default now(),
  unique (pengguna_id, tanggal)                -- satu laporan per hari
);

-- ---------------------------------------------------------------- data capaian
create table public.tugas_harian (
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  tanggal     date not null,
  kebiasaan_id uuid not null references public.kebiasaan (id),
  status      public.status_tugas not null,
  poin        smallint not null default 0,     -- dihitung pemicu, nilai kiriman klien diabaikan
  primary key (pengguna_id, tanggal, kebiasaan_id)
);

create table public.hari_istirahat (
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  tanggal     date not null,
  primary key (pengguna_id, tanggal)
);

create table public.pilihan_kebiasaan (       -- 3 kebiasaan pilihan sendiri di kelas Mandiri dan Utama
  pengguna_id  uuid not null references public.profil (id) on delete cascade,
  kelas_id     uuid not null references public.kelas (id),
  kebiasaan_id uuid not null references public.kebiasaan (id),
  primary key (pengguna_id, kelas_id, kebiasaan_id)
);

create table public.kemajuan_modul (
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  modul_id    uuid not null references public.modul (id) on delete cascade,
  status      public.status_modul not null default 'BERJALAN',
  selesai_pada timestamptz,
  primary key (pengguna_id, modul_id)
);

create table public.kemajuan_kelas (          -- ditulis server saat syarat lulus terpenuhi
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  kelas_id    uuid not null references public.kelas (id),
  status      public.status_kelas not null default 'TERKUNCI',
  mulai       timestamptz,
  lulus_pada  timestamptz,
  primary key (pengguna_id, kelas_id)
);

create table public.percobaan_kuis (          -- dinilai server (kunci tidak ada di browser)
  id          uuid primary key default gen_random_uuid(),
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  kuis_kode   text not null,                  -- contoh PEMULA-W1, PEMULA-LULUS
  skor        smallint not null,
  total       smallint not null,
  lulus       boolean not null,
  poin        smallint not null default 0,
  dibuat_pada timestamptz not null default now()
);

create table public.lencana_pengguna (
  pengguna_id uuid not null references public.profil (id) on delete cascade,
  lencana_id  uuid not null references public.lencana (id),
  tanggal     timestamptz not null default now(),
  primary key (pengguna_id, lencana_id)
);

-- ---------------------------------------------------------------- indeks untuk kunci asing dan aturan akses
create index profil_cabang_idx           on public.profil (cabang_id);
create index sesi_pengguna_idx           on public.sesi_asesmen (pengguna_id);
create index jawaban_soal_idx            on public.jawaban_asesmen (soal_id);
create index hasil_pengguna_idx          on public.hasil_asesmen (pengguna_id, dibuat_pada desc);
create index tugas_pengguna_tanggal_idx  on public.tugas_harian (pengguna_id, tanggal);
create index tugas_kebiasaan_idx         on public.tugas_harian (kebiasaan_id);
create index kemajuan_modul_modul_idx    on public.kemajuan_modul (modul_id);
create index percobaan_pengguna_idx      on public.percobaan_kuis (pengguna_id, kuis_kode);
create index pendampingan_pelatih_idx    on public.pendampingan (pelatih_id);
create index pendampingan_peserta_idx    on public.pendampingan (peserta_id);
create index soal_kelas_idx              on public.soal (kelas_id);
create index kebiasaan_kelas_idx         on public.kebiasaan (kelas_id);
create index blok_narasi_cari_idx        on public.blok_narasi (versi, jenis, kode);
