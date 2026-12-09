-- LevelUp: fungsi bantu dan pemicu.
-- Fungsi bantu memakai SECURITY DEFINER agar bisa membaca tabel profil tanpa memicu rekursi RLS.

revoke all on schema app from public;
grant usage on schema app to authenticated, service_role;

-- ---------------------------------------------------------------- bantu akses
create or replace function app.peran_saya() returns public.peran_pengguna
language sql stable security definer set search_path = ''
as $$ select p.peran from public.profil p where p.id = (select auth.uid()) $$;

create or replace function app.cabang_saya() returns uuid
language sql stable security definer set search_path = ''
as $$ select p.cabang_id from public.profil p where p.id = (select auth.uid()) $$;

create or replace function app.adalah_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce((select app.peran_saya()) = 'ADMIN', false) $$;

revoke all on function app.peran_saya(), app.cabang_saya(), app.adalah_admin() from public;
grant execute on function app.peran_saya(), app.cabang_saya(), app.adalah_admin() to authenticated;

-- ---------------------------------------------------------------- profil dibuat otomatis saat daftar
-- Peran selalu PLAYER. Metadata dari klien tidak pernah dipakai untuk menentukan peran.
create or replace function app.buat_profil_baru() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profil (id, nama_tampil)
  values (
    new.id,
    left(coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'nama_tampil'), ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'Peserta'
    ), 60)
  );
  insert into public.pengaturan (pengguna_id) values (new.id);
  return new;
end;
$$;
revoke all on function app.buat_profil_baru() from public;

create trigger setelah_pengguna_baru
  after insert on auth.users
  for each row execute function app.buat_profil_baru();

-- ---------------------------------------------------------------- penjaga kolom sensitif di profil
-- RLS bekerja per baris, bukan per kolom. Tanpa pemicu ini, peserta yang boleh mengubah profilnya
-- sendiri juga bisa mengubah `peran`, `status_pelatih`, dan `cabang_id`.
create or replace function app.jaga_profil() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  new.diubah_pada := now();
  -- Tanpa JWT (service role, editor SQL, migrasi): diizinkan.
  if (select auth.uid()) is null then
    return new;
  end if;
  if new.id is distinct from old.id then
    raise exception 'id profil tidak boleh diubah' using errcode = '42501';
  end if;
  if not (select app.adalah_admin()) then
    if new.peran is distinct from old.peran
       or new.status_pelatih is distinct from old.status_pelatih
       or new.cabang_id is distinct from old.cabang_id then
      raise exception 'peran, status_pelatih, dan cabang_id hanya dapat diubah oleh admin atau server'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;
revoke all on function app.jaga_profil() from public;

create trigger jaga_profil
  before update on public.profil
  for each row execute function app.jaga_profil();

-- ---------------------------------------------------------------- poin kebiasaan dihitung server
create or replace function app.hitung_poin_tugas() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.poin := case new.status when 'SELESAI' then 2 when 'SEBAGIAN' then 1 else 0 end;
  return new;
end;
$$;
create trigger hitung_poin_tugas
  before insert or update on public.tugas_harian
  for each row execute function app.hitung_poin_tugas();

-- ---------------------------------------------------------------- Hari Istirahat: 1 per minggu (Senin-Minggu)
create or replace function app.batasi_hari_istirahat() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if exists (
    select 1 from public.hari_istirahat h
    where h.pengguna_id = new.pengguna_id
      and h.tanggal <> new.tanggal
      and date_trunc('week', h.tanggal::timestamp) = date_trunc('week', new.tanggal::timestamp)
  ) then
    raise exception 'Hari Istirahat hanya 1 kali per minggu' using errcode = '23514';
  end if;
  return new;
end;
$$;
revoke all on function app.batasi_hari_istirahat() from public;
create trigger batasi_hari_istirahat
  before insert on public.hari_istirahat
  for each row execute function app.batasi_hari_istirahat();

-- ---------------------------------------------------------------- maksimal 3 kebiasaan pilihan per kelas
create or replace function app.batasi_pilihan_kebiasaan() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.pilihan_kebiasaan p
      where p.pengguna_id = new.pengguna_id and p.kelas_id = new.kelas_id) >= 3 then
    raise exception 'Maksimal 3 kebiasaan pilihan per kelas' using errcode = '23514';
  end if;
  return new;
end;
$$;
revoke all on function app.batasi_pilihan_kebiasaan() from public;
create trigger batasi_pilihan_kebiasaan
  before insert on public.pilihan_kebiasaan
  for each row execute function app.batasi_pilihan_kebiasaan();

-- ---------------------------------------------------------------- pelatih harus berstatus pelatih
create or replace function app.jaga_pendampingan() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (select 1 from public.profil p where p.id = new.pelatih_id and p.status_pelatih is not null) then
    raise exception 'pelatih_id harus berstatus pelatih (MENTOR atau PAKAR)' using errcode = '23514';
  end if;
  return new;
end;
$$;
revoke all on function app.jaga_pendampingan() from public;
create trigger jaga_pendampingan
  before insert or update on public.pendampingan
  for each row execute function app.jaga_pendampingan();
