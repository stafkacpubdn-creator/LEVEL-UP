-- LevelUp: fungsi yang dipanggil aplikasi (RPC).

-- ---------------------------------------------------------------- ringkasan capaian untuk fasilitator dan admin
-- Fungsi, bukan view: RLS tidak bisa membatasi kolom, dan view biasa melewati RLS.
-- Hanya mengembalikan angka capaian. Peserta (PLAYER) mendapat hasil kosong.
-- Fasilitator dipaksa ke cabangnya sendiri; admin boleh melihat semua cabang atau memilih satu.
-- Belum termasuk streak (dihitung aplikasi/mesin lewat hitungStreak) dan laporan per minggu.
create or replace function public.ringkasan_capaian(p_cabang uuid default null)
returns table (
  pengguna_id  uuid,
  nama_tampil  text,
  cabang_id    uuid,
  hari_terisi  integer,
  persen_tugas numeric,
  modul_selesai integer,
  poin         integer
)
language sql stable security definer set search_path = ''
as $$
  select
    pr.id,
    pr.nama_tampil,
    pr.cabang_id,
    coalesce(lp.hari_terisi, 0)::integer,
    case when coalesce(th.total, 0) = 0 then 0 else round(100.0 * th.selesai / th.total, 1) end,
    coalesce(km.modul_selesai, 0)::integer,
    (coalesce(th.poin, 0) + coalesce(lp.bonus, 0) + coalesce(km.modul_selesai, 0) * 10 + coalesce(kq.poin_kuis, 0))::integer
  from public.profil pr
  left join (
    select l.pengguna_id,
           count(*) as hari_terisi,
           2 * count(*) filter (where l.suasana_hati is not null
                                  and nullif(btrim(l.momen), '') is not null
                                  and nullif(btrim(l.syukur), '') is not null
                                  and nullif(btrim(l.perbaikan), '') is not null) as bonus
    from public.laporan_pribadi l
    group by l.pengguna_id
  ) lp on lp.pengguna_id = pr.id
  left join (
    select t.pengguna_id,
           count(*) as total,
           count(*) filter (where t.status = 'SELESAI') as selesai,
           sum(t.poin) as poin
    from public.tugas_harian t
    group by t.pengguna_id
  ) th on th.pengguna_id = pr.id
  left join (
    select m.pengguna_id, count(*) as modul_selesai
    from public.kemajuan_modul m
    where m.status = 'SELESAI'
    group by m.pengguna_id
  ) km on km.pengguna_id = pr.id
  left join (
    select x.pengguna_id, sum(x.poin) as poin_kuis
    from (select q.pengguna_id, q.kuis_kode, max(q.poin) as poin
          from public.percobaan_kuis q
          group by q.pengguna_id, q.kuis_kode) x
    group by x.pengguna_id
  ) kq on kq.pengguna_id = pr.id
  where pr.peran = 'PLAYER'
    and (
      ((select app.adalah_admin()) and (p_cabang is null or pr.cabang_id = p_cabang))
      or ((select app.peran_saya()) = 'FACILITATOR'
          and pr.cabang_id is not null
          and pr.cabang_id = (select app.cabang_saya()))
    )
$$;
revoke all on function public.ringkasan_capaian(uuid) from public, anon;
grant execute on function public.ringkasan_capaian(uuid) to authenticated;

-- ---------------------------------------------------------------- hapus data pribadi
-- Dari Profil dan Pengaturan: peserta menghapus semua data pribadinya. Akun login tetap ada
-- (penghapusan akun penuh memakai Auth Admin API dari server).
create or replace function public.hapus_data_pribadi() returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v uuid := (select auth.uid());
begin
  if v is null then
    raise exception 'harus login' using errcode = '42501';
  end if;
  delete from public.sesi_asesmen      where pengguna_id = v;   -- jawaban dan hasil ikut terhapus
  delete from public.laporan_pribadi   where pengguna_id = v;
  delete from public.tugas_harian      where pengguna_id = v;
  delete from public.hari_istirahat    where pengguna_id = v;
  delete from public.pilihan_kebiasaan where pengguna_id = v;
  delete from public.kemajuan_modul    where pengguna_id = v;
  delete from public.kemajuan_kelas    where pengguna_id = v;
  delete from public.percobaan_kuis    where pengguna_id = v;
  delete from public.lencana_pengguna  where pengguna_id = v;
end;
$$;
revoke all on function public.hapus_data_pribadi() from public, anon;
grant execute on function public.hapus_data_pribadi() to authenticated;
