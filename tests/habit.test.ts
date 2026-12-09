import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  cekKelulusan, hitungStreak, kategoriKuisMingguan, laporanLengkap, lulusKuisKelulusan, milestoneBaru,
  nilaiKuis, poinHarian, poinKuis, tambahHari,
} from '../supabase/functions/_shared/engine/index.ts';
import type { Capaian, SyaratLulus } from '../supabase/functions/_shared/engine/index.ts';
import { KELAS_JSON, KUNCI, SOAL_JSON, mesin } from './helpers.ts';

describe('poin harian dan laporan', () => {
  it('maksimal 6 poin + bonus 2 bila laporan lengkap', () => {
    assert.equal(poinHarian(['SELESAI', 'SELESAI', 'SELESAI'], true), 8);
    assert.equal(poinHarian(['SELESAI', 'SEBAGIAN', 'BELUM'], false), 3);
    assert.equal(poinHarian(['BELUM', 'BELUM', 'BELUM'], true), 2);
  });

  it('laporan lengkap bila pertanyaan 2 sampai 5 terisi', () => {
    const penuh = { suasanaHati: 4, momen: 'a', syukur: 'b', perbaikan: 'c' };
    assert.equal(laporanLengkap(penuh), true);
    assert.equal(laporanLengkap({ ...penuh, syukur: '   ' }), false);
    assert.equal(laporanLengkap({ ...penuh, momen: null }), false);
    assert.equal(laporanLengkap({ ...penuh, suasanaHati: null }), false);
  });
});

describe('streak', () => {
  const hariIni = '2026-12-05';
  it('hari berturut-turut sampai hari ini', () => {
    assert.equal(hitungStreak(['2026-12-05', '2026-12-04', '2026-12-03'], [], hariIni), 3);
  });
  it('hari ini belum terisi tidak memutus streak', () => {
    assert.equal(hitungStreak(['2026-12-04', '2026-12-03'], [], hariIni), 2);
  });
  it('kemarin dan hari ini kosong: streak 0', () => {
    assert.equal(hitungStreak(['2026-12-02'], [], hariIni), 0);
    assert.equal(hitungStreak([], [], hariIni), 0);
  });
  it('hari kosong tanpa istirahat memutus streak', () => {
    assert.equal(hitungStreak(['2026-12-05', '2026-12-03'], [], hariIni), 1);
  });
  it('Hari Istirahat menjaga streak utuh tanpa menambah hitungan', () => {
    assert.equal(hitungStreak(['2026-12-05', '2026-12-03', '2026-12-02'], ['2026-12-04'], hariIni), 3);
  });
  it('lintas bulan dan tahun kabisat', () => {
    assert.equal(hitungStreak(['2026-12-01', '2026-11-30', '2026-11-29'], [], '2026-12-01'), 3);
    assert.equal(tambahHari('2024-02-28', 1), '2024-02-29');
    assert.equal(tambahHari('2026-12-31', 1), '2027-01-01');
  });
  it('lencana streak 3, 7, 14, 21, 28', () => {
    assert.deepEqual(milestoneBaru(2, 3), [3]);
    assert.deepEqual(milestoneBaru(6, 14), [7, 14]);
    assert.deepEqual(milestoneBaru(3, 3), []);
    assert.deepEqual(milestoneBaru(27, 28), [28]);
  });
});

describe('kuis', () => {
  const soalW1 = SOAL_JSON.filter((s) => s.kelompok === 'PEMULA-W1').map(mesin);
  const benarSemua = soalW1.map((s) => {
    const k = KUNCI[s.id];
    return { soalId: s.id, pilihan: k.tipe === 'BENAR' ? k.benar : 'a' };
  });

  it('menilai jawaban benar, salah, dan yang belum dijawab', () => {
    assert.equal(nilaiKuis(soalW1, KUNCI, benarSemua).benar, 3);
    const campur = [benarSemua[0], { soalId: benarSemua[1].soalId, pilihan: 'z' }];
    const r = nilaiKuis(soalW1, KUNCI, campur);
    assert.equal(r.benar, 1);
    assert.equal(r.total, 3);
    assert.equal(Math.round(r.persen), 33);
    assert.deepEqual(r.detail.map((d) => d.benar), [true, false, false]);
  });

  it('kategori kuis mingguan dan kelulusan', () => {
    assert.equal(kategoriKuisMingguan(3), 'BAIK');
    assert.equal(kategoriKuisMingguan(2), 'BAIK');
    assert.equal(kategoriKuisMingguan(1), 'ULAS');
    assert.equal(lulusKuisKelulusan(6, 6), true);
    assert.equal(lulusKuisKelulusan(5, 6), false);
  });

  it('poin: mingguan 10, kelulusan 30, hanya bila lulus', () => {
    assert.equal(poinKuis('MINGGUAN', true), 10);
    assert.equal(poinKuis('KELULUSAN', true), 30);
    assert.equal(poinKuis('KELULUSAN', false), 0);
  });

  it('kunci bertipe salah ditolak', () => {
    const soal = SOAL_JSON.filter((s) => s.id === 'peta-01').map(mesin);
    assert.throws(() => nilaiKuis(soal, KUNCI, []), /BENAR/);
  });
});

describe('syarat lulus kelas', () => {
  const syarat = KELAS_JSON.find((k) => k.kode === 'PEMULA')!.syarat_lulus as SyaratLulus;
  const penuh: Capaian = {
    modulSelesai: 12, persenKuisMingguan: [100, 67, 100, 67], kuisKelulusanBenarTerbaik: 6,
    hariTerisi: 20, asesmenUlangSelesai: true, proyekTerkirim: false,
  };

  it('Pemula terpenuhi: 12 modul, rata-rata kuis >= 70%, 6 dari 8, 20 hari, asesmen ulang', () => {
    assert.deepEqual(cekKelulusan(syarat, penuh), { lulus: true, belumTerpenuhi: [] });
  });

  it('tiap syarat yang belum terpenuhi dilaporkan dengan bahasa positif', () => {
    const r = cekKelulusan(syarat, { ...penuh, modulSelesai: 11, persenKuisMingguan: [67, 67], kuisKelulusanBenarTerbaik: 5, hariTerisi: 19, asesmenUlangSelesai: false });
    assert.equal(r.lulus, false);
    assert.equal(r.belumTerpenuhi.length, 5);
    assert.doesNotMatch(r.belumTerpenuhi.join(' '), /\b(gagal|buruk|lemah)\b/i);
  });

  it('kuis kelulusan belum dicoba dihitung belum terpenuhi', () => {
    assert.equal(cekKelulusan(syarat, { ...penuh, kuisKelulusanBenarTerbaik: null }).lulus, false);
  });

  it('Mandiri dan Utama juga mensyaratkan proyek', () => {
    const mandiri = KELAS_JSON.find((k) => k.kode === 'MANDIRI')!.syarat_lulus as SyaratLulus;
    const c: Capaian = { ...penuh, modulSelesai: 18, hariTerisi: 30, kuisKelulusanBenarTerbaik: 7, proyekTerkirim: false };
    assert.equal(cekKelulusan(mandiri, c).lulus, false);
    assert.equal(cekKelulusan(mandiri, { ...c, proyekTerkirim: true }).lulus, true);
  });
});
