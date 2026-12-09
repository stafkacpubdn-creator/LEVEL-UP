-- LevelUp: Row Level Security dan hak akses.
-- Prinsip: tulisan dan jawaban pribadi hanya bisa dibaca pemiliknya dan mesin (service role).
-- Fasilitator dan admin TIDAK punya policy ke tabel pribadi; mereka hanya lewat fungsi
-- public.ringkasan_capaian() yang mengembalikan angka, bukan isi.

alter table public.cabang            enable row level security;
alter table public.profil            enable row level security;
alter table public.pengaturan        enable row level security;
alter table public.pendampingan      enable row level security;
alter table public.kelas             enable row level security;
alter table public.modul             enable row level security;
alter table public.soal              enable row level security;
alter table public.kunci_soal        enable row level security;   -- tanpa policy = tertutup untuk semua kecuali service role
alter table public.kebiasaan         enable row level security;
alter table public.blok_narasi       enable row level security;
alter table public.lencana           enable row level security;
alter table public.sesi_asesmen      enable row level security;
alter table public.jawaban_asesmen   enable row level security;
alter table public.hasil_asesmen     enable row level security;
alter table public.laporan_pribadi   enable row level security;
alter table public.tugas_harian      enable row level security;
alter table public.hari_istirahat    enable row level security;
alter table public.pilihan_kebiasaan enable row level security;
alter table public.kemajuan_modul    enable row level security;
alter table public.kemajuan_kelas    enable row level security;
alter table public.percobaan_kuis    enable row level security;
alter table public.lencana_pengguna  enable row level security;

-- ---------------------------------------------------------------- profil
create policy profil_baca on public.profil for select to authenticated
  using (id = (select auth.uid()) or (select app.adalah_admin()));
-- Kolom peran, status_pelatih, cabang_id dilindungi pemicu app.jaga_profil.
create policy profil_ubah on public.profil for update to authenticated
  using (id = (select auth.uid()) or (select app.adalah_admin()))
  with check (id = (select auth.uid()) or (select app.adalah_admin()));

create policy pengaturan_baca  on public.pengaturan for select to authenticated using (pengguna_id = (select auth.uid()));
create policy pengaturan_buat  on public.pengaturan for insert to authenticated with check (pengguna_id = (select auth.uid()));
create policy pengaturan_ubah  on public.pengaturan for update to authenticated
  using (pengguna_id = (select auth.uid())) with check (pengguna_id = (select auth.uid()));

create policy pendampingan_baca  on public.pendampingan for select to authenticated
  using (pelatih_id = (select auth.uid()) or peserta_id = (select auth.uid()) or (select app.adalah_admin()));
create policy pendampingan_admin on public.pendampingan for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

-- ---------------------------------------------------------------- konten: semua yang login boleh baca, admin mengelola
create policy cabang_baca on public.cabang for select to authenticated using (true);
create policy cabang_admin on public.cabang for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

create policy kelas_baca on public.kelas for select to authenticated using (true);
create policy kelas_admin on public.kelas for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

create policy modul_baca on public.modul for select to authenticated using (true);
create policy modul_admin on public.modul for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

create policy soal_baca on public.soal for select to authenticated using (aktif);
create policy soal_admin on public.soal for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

create policy kebiasaan_baca on public.kebiasaan for select to authenticated using (true);
create policy kebiasaan_admin on public.kebiasaan for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

create policy lencana_baca on public.lencana for select to authenticated using (true);
create policy lencana_admin on public.lencana for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

-- blok_narasi hanya dipakai mesin di server; admin boleh mengelola, peserta tidak perlu membaca.
create policy blok_narasi_admin on public.blok_narasi for all to authenticated
  using ((select app.adalah_admin())) with check ((select app.adalah_admin()));

-- ---------------------------------------------------------------- asesmen (privat)
create policy sesi_baca on public.sesi_asesmen for select to authenticated
  using (pengguna_id = (select auth.uid()));
create policy sesi_buat on public.sesi_asesmen for insert to authenticated
  with check (pengguna_id = (select auth.uid()) and status = 'BERJALAN' and selesai is null);
-- Tidak ada policy update: sesi hanya diselesaikan oleh mesin (service role).

create policy jawaban_baca on public.jawaban_asesmen for select to authenticated
  using (exists (select 1 from public.sesi_asesmen s
                 where s.id = jawaban_asesmen.sesi_id and s.pengguna_id = (select auth.uid())));
create policy jawaban_buat on public.jawaban_asesmen for insert to authenticated
  with check (exists (select 1 from public.sesi_asesmen s
                      where s.id = jawaban_asesmen.sesi_id and s.pengguna_id = (select auth.uid()) and s.status = 'BERJALAN'));
create policy jawaban_ubah on public.jawaban_asesmen for update to authenticated
  using (exists (select 1 from public.sesi_asesmen s
                 where s.id = jawaban_asesmen.sesi_id and s.pengguna_id = (select auth.uid()) and s.status = 'BERJALAN'))
  with check (exists (select 1 from public.sesi_asesmen s
                      where s.id = jawaban_asesmen.sesi_id and s.pengguna_id = (select auth.uid()) and s.status = 'BERJALAN'));

create policy hasil_baca on public.hasil_asesmen for select to authenticated
  using (pengguna_id = (select auth.uid()));

-- ---------------------------------------------------------------- laporan dan capaian harian
create policy laporan_baca  on public.laporan_pribadi for select to authenticated using (pengguna_id = (select auth.uid()));
create policy laporan_buat  on public.laporan_pribadi for insert to authenticated with check (pengguna_id = (select auth.uid()));
create policy laporan_ubah  on public.laporan_pribadi for update to authenticated
  using (pengguna_id = (select auth.uid())) with check (pengguna_id = (select auth.uid()));
create policy laporan_hapus on public.laporan_pribadi for delete to authenticated using (pengguna_id = (select auth.uid()));

create policy tugas_baca on public.tugas_harian for select to authenticated using (pengguna_id = (select auth.uid()));
create policy tugas_buat on public.tugas_harian for insert to authenticated with check (pengguna_id = (select auth.uid()));
create policy tugas_ubah on public.tugas_harian for update to authenticated
  using (pengguna_id = (select auth.uid())) with check (pengguna_id = (select auth.uid()));

create policy istirahat_baca on public.hari_istirahat for select to authenticated using (pengguna_id = (select auth.uid()));
create policy istirahat_buat on public.hari_istirahat for insert to authenticated with check (pengguna_id = (select auth.uid()));

create policy pilihan_kebiasaan_baca  on public.pilihan_kebiasaan for select to authenticated using (pengguna_id = (select auth.uid()));
create policy pilihan_kebiasaan_buat  on public.pilihan_kebiasaan for insert to authenticated with check (pengguna_id = (select auth.uid()));
create policy pilihan_kebiasaan_hapus on public.pilihan_kebiasaan for delete to authenticated using (pengguna_id = (select auth.uid()));

create policy modul_kemajuan_baca on public.kemajuan_modul for select to authenticated using (pengguna_id = (select auth.uid()));
create policy modul_kemajuan_buat on public.kemajuan_modul for insert to authenticated with check (pengguna_id = (select auth.uid()));
create policy modul_kemajuan_ubah on public.kemajuan_modul for update to authenticated
  using (pengguna_id = (select auth.uid())) with check (pengguna_id = (select auth.uid()));

-- Hanya baca (ditulis server): kelulusan kelas, percobaan kuis, lencana.
create policy kelas_kemajuan_baca on public.kemajuan_kelas   for select to authenticated using (pengguna_id = (select auth.uid()));
create policy kuis_baca           on public.percobaan_kuis   for select to authenticated using (pengguna_id = (select auth.uid()));
create policy lencana_milik_baca  on public.lencana_pengguna for select to authenticated using (pengguna_id = (select auth.uid()));

-- ---------------------------------------------------------------- hak akses tingkat tabel
-- Pertahanan berlapis: selain RLS, cabut hak yang tidak dibutuhkan.
revoke all on all tables in schema public from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
revoke insert, update, delete on public.hasil_asesmen, public.kemajuan_kelas, public.percobaan_kuis, public.lencana_pengguna from authenticated;
revoke all on public.kunci_soal from authenticated;
-- Tabel yang dibuat nanti tidak otomatis terbuka untuk anon.
alter default privileges for role postgres in schema public revoke all on tables from anon;
