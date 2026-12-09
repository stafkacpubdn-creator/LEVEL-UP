import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buatSeedSql, muatData, sqlStr } from '../scripts/buat-seed.ts';

describe('pembuat seed.sql', () => {
  const sql = buatSeedSql(muatData());

  it('mengganda apostrof dan membungkus dalam transaksi', () => {
    assert.equal(sqlStr("a'b"), "'a''b'");
    assert.match(sql, /^-- Dihasilkan/);
    assert.match(sql, /\nbegin;\n/);
    assert.match(sql, /\ncommit;\n$/);
  });

  it('kunci hanya ditulis ke kunci_soal, tidak ke tabel soal', () => {
    const awalSoal = sql.indexOf('insert into public.soal');
    const awalKunci = sql.indexOf('insert into public.kunci_soal');
    assert.ok(awalSoal > 0 && awalKunci > awalSoal);
    const blokSoal = sql.slice(awalSoal, awalKunci);
    assert.doesNotMatch(blokSoal, /"bobot"|"benar"|"poin"/);
    assert.match(sql.slice(awalKunci), /"bobot"/);
  });

  it('memuat semua baris: 63 soal, 63 kunci, 5 kelas', () => {
    assert.equal((sql.match(/^  \('(peta|nalar|emosi|makna|kuis)-/gm) ?? []).length, 126);
    assert.equal((sql.match(/^  \('(PEMULA|MANDIRI|UTAMA|PELATIH_MENTOR|PELATIH_PAKAR)',/gm) ?? []).length, 5);
  });

  it('seed idempoten: memakai on conflict atau delete sebelum insert', () => {
    assert.match(sql, /on conflict \(id\) do update/);
    assert.match(sql, /on conflict \(soal_id\) do update/);
    assert.match(sql, /delete from public\.blok_narasi where versi = '1\.0\.0'/);
  });
});
