import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  KONFIG, latihanBarometerDisarankan, nolArchetype, periksaKualitas, skorBarometer, skorPetaDiri,
  tentukanTipe, tingkatArchetype, tingkatBarometer, validasiJawaban, bandingkanDenganAvatar,
} from '../supabase/functions/_shared/engine/index.ts';
import type { Archetype, SkorArchetype } from '../supabase/functions/_shared/engine/index.ts';
import { KUNCI, SOAL_ASESMEN, buatJawaban, polaDariSkor } from './helpers.ts';

const skor = (PJ: number, PM: number, PH: number, PC: number, PR: number): SkorArchetype => ({ PJ, PM, PH, PC, PR });
const nol = nolArchetype;

describe('Peta Diri: skor dan tingkat', () => {
  it('semua jawaban satu archetype menghasilkan 25 poin untuk archetype itu', () => {
    const j = buatJawaban({ peta: new Array<Archetype>(25).fill('PH') });
    const r = skorPetaDiri(SOAL_ASESMEN, KUNCI, j);
    assert.deepEqual(r.total, skor(0, 0, 25, 0, 0));
    assert.deepEqual(r.subskor, skor(0, 0, 10, 0, 0));
  });

  it('jumlah semua skor selalu 25 dan subskor 10 (soal 16 sampai 25)', () => {
    const j = buatJawaban({ peta: polaDariSkor(skor(7, 6, 5, 4, 3)) });
    const r = skorPetaDiri(SOAL_ASESMEN, KUNCI, j);
    assert.equal(Object.values(r.total).reduce((a, b) => a + b, 0), 25);
    assert.equal(Object.values(r.subskor).reduce((a, b) => a + b, 0), 10);
    assert.deepEqual(r.total, skor(7, 6, 5, 4, 3));
  });

  it('batas tingkat: 8 Tinggi, 5 sampai 7 Sedang, 4 atau kurang Rendah', () => {
    assert.equal(tingkatArchetype(25), 'TINGGI');
    assert.equal(tingkatArchetype(8), 'TINGGI');
    assert.equal(tingkatArchetype(7), 'SEDANG');
    assert.equal(tingkatArchetype(5), 'SEDANG');
    assert.equal(tingkatArchetype(4), 'RENDAH');
    assert.equal(tingkatArchetype(0), 'RENDAH');
  });
});

describe('Barometer', () => {
  it('skor minimum dan maksimum', () => {
    const maks = skorBarometer(SOAL_ASESMEN, KUNCI, buatJawaban({ nalarBenar: 6, emosi: [3, 3, 3, 3, 3, 3], makna: [5, 5, 5, 5, 5, 5] }));
    assert.deepEqual(maks, { NALAR: 6, EMOSI: 18, MAKNA: 30 });
    const min = skorBarometer(SOAL_ASESMEN, KUNCI, buatJawaban({ nalarBenar: 0, emosi: [0, 0, 0, 0, 0, 0], makna: [1, 1, 1, 1, 1, 1] }));
    assert.deepEqual(min, { NALAR: 0, EMOSI: 0, MAKNA: 6 });
  });

  it('batas tingkat Nalar: 0-2 / 3-4 / 5-6', () => {
    const t = (n: number) => tingkatBarometer('NALAR', n);
    assert.deepEqual([0, 2, 3, 4, 5, 6].map(t), ['BERKEMBANG', 'BERKEMBANG', 'KUAT', 'KUAT', 'SANGAT_KUAT', 'SANGAT_KUAT']);
  });

  it('batas tingkat Emosi: 0-8 / 9-13 / 14-18', () => {
    const t = (n: number) => tingkatBarometer('EMOSI', n);
    assert.deepEqual([0, 8, 9, 13, 14, 18].map(t), ['BERKEMBANG', 'BERKEMBANG', 'KUAT', 'KUAT', 'SANGAT_KUAT', 'SANGAT_KUAT']);
  });

  it('batas tingkat Makna & Nilai: 6-17 / 18-24 / 25-30', () => {
    const t = (n: number) => tingkatBarometer('MAKNA', n);
    assert.deepEqual([6, 17, 18, 24, 25, 30].map(t), ['BERKEMBANG', 'BERKEMBANG', 'KUAT', 'KUAT', 'SANGAT_KUAT', 'SANGAT_KUAT']);
  });

  it('latihan harian disarankan: barometer ternormalisasi terendah; seri menurut urutan', () => {
    assert.equal(latihanBarometerDisarankan({ NALAR: 6, EMOSI: 0, MAKNA: 30 }), 'EMOSI');
    assert.equal(latihanBarometerDisarankan({ NALAR: 0, EMOSI: 0, MAKNA: 6 }), 'NALAR');
    // Makna minimum 6 (bukan 0), jadi 6 setara 0%
    assert.equal(latihanBarometerDisarankan({ NALAR: 3, EMOSI: 9, MAKNA: 6 }), 'MAKNA');
  });
});

describe('Penentuan tipe', () => {
  it('kasus normal tanpa seri', () => {
    const t = tentukanTipe(skor(10, 6, 4, 3, 2), nol(), null);
    assert.equal(t.utama, 'PJ');
    assert.equal(t.pendamping, 'PM');
    assert.equal(t.areaTumbuh, 'PR');
    assert.equal(t.ganda, null);
    assert.equal(t.serbaguna, false);
    assert.deepEqual(t.catatan, []);
  });

  it('seri utama: dimenangkan archetype yang sama dengan avatar', () => {
    const t = tentukanTipe(skor(9, 9, 3, 2, 2), nol(), 'PM');
    assert.equal(t.utama, 'PM');
    assert.equal(t.pendamping, 'PJ');
    assert.ok(t.catatan.includes('UTAMA:AVATAR'));
  });

  it('seri utama tanpa avatar yang cocok: skor soal 16-25 yang lebih tinggi menang', () => {
    const t = tentukanTipe(skor(9, 9, 3, 2, 2), skor(2, 5, 1, 1, 1), 'PC');
    assert.equal(t.utama, 'PM');
    assert.equal(t.pendamping, 'PJ');
    assert.ok(t.catatan.includes('UTAMA:SUBSKOR'));
    assert.equal(t.ganda, null);
  });

  it('seri utama yang masih seri: tipe ganda (dua archetype)', () => {
    const t = tentukanTipe(skor(9, 9, 3, 2, 2), skor(4, 4, 1, 1, 0), 'PC');
    assert.deepEqual(t.ganda, ['PJ', 'PM']);
    assert.equal(t.utama, 'PJ');
    assert.equal(t.pendamping, 'PM');
    assert.ok(t.catatan.includes('UTAMA:GANDA'));
    assert.equal(bandingkanDenganAvatar(t, 'PM'), 'SELARAS');
    assert.equal(bandingkanDenganAvatar(t, 'PC'), 'BERBEDA');
  });

  it('seri area tumbuh: avatar yang ikut seri terendah dipilih (sosok yang ingin dituju)', () => {
    const t = tentukanTipe(skor(10, 8, 3, 2, 2), nol(), 'PR');
    assert.equal(t.areaTumbuh, 'PR');
    assert.ok(t.catatan.includes('AREA_TUMBUH:AVATAR'));
  });

  it('area tumbuh tidak pernah sama dengan utama atau pendamping', () => {
    const t = tentukanTipe(skor(5, 5, 5, 5, 5), nol(), 'PJ');
    assert.notEqual(t.areaTumbuh, t.utama);
    assert.notEqual(t.areaTumbuh, t.pendamping);
  });

  it('seri tiga archetype di posisi teratas: hanya dua ditampilkan, dengan catatan', () => {
    const t = tentukanTipe(skor(8, 8, 8, 1, 0), nol(), null);
    assert.deepEqual(t.ganda, ['PJ', 'PM']);
    assert.ok(t.catatan.includes('UTAMA:SERI_LEBIH_DARI_DUA'));
  });

  it('Serbaguna bila selisih tertinggi-terendah 3 poin atau kurang', () => {
    assert.equal(tentukanTipe(skor(6, 6, 5, 5, 3), nol(), null).serbaguna, true); // selisih 3
    assert.equal(tentukanTipe(skor(7, 5, 5, 5, 3), nol(), null).serbaguna, false); // selisih 4
    const t = tentukanTipe(skor(6, 5, 5, 5, 4), nol(), 'PH');
    assert.equal(t.serbaguna, true);
    assert.equal(t.dilatihDulu, t.areaTumbuh);
  });

  it('bukan Serbaguna: dilatihDulu kosong', () => {
    assert.equal(tentukanTipe(skor(10, 6, 4, 3, 2), nol(), null).dilatihDulu, null);
  });

  it('deterministik: input sama selalu menghasilkan tipe sama', () => {
    const a = tentukanTipe(skor(9, 9, 3, 2, 2), skor(4, 4, 1, 1, 0), null);
    const b = tentukanTipe(skor(9, 9, 3, 2, 2), skor(4, 4, 1, 1, 0), null);
    assert.deepEqual(a, b);
  });

  it('tanpa avatar: TANPA_PILIHAN', () => {
    const t = tentukanTipe(skor(10, 6, 4, 3, 2), nol(), null);
    assert.equal(bandingkanDenganAvatar(t, null), 'TANPA_PILIHAN');
    assert.equal(bandingkanDenganAvatar(t, 'PM'), 'SELARAS'); // pendamping
    assert.equal(bandingkanDenganAvatar(t, 'PR'), 'BERBEDA');
  });
});

describe('Kualitas jawaban', () => {
  it('jawaban normal tidak diberi bendera', () => {
    assert.deepEqual(periksaKualitas(SOAL_ASESMEN, KUNCI, buatJawaban()), []);
  });

  it('posisi tampil yang sama dipilih terus-menerus: POSISI_SERAGAM', () => {
    const j = buatJawaban({ posisi: () => 3 });
    assert.ok(periksaKualitas(SOAL_ASESMEN, KUNCI, j).includes('POSISI_SERAGAM'));
  });

  it('semua jawaban Makna & Nilai skor tertinggi: MAKNA_SEMUA_TERTINGGI', () => {
    const j = buatJawaban({ makna: [5, 5, 5, 5, 5, 5] });
    assert.ok(periksaKualitas(SOAL_ASESMEN, KUNCI, j).includes('MAKNA_SEMUA_TERTINGGI'));
    assert.ok(!periksaKualitas(SOAL_ASESMEN, KUNCI, buatJawaban({ makna: [5, 5, 5, 5, 5, 4] })).includes('MAKNA_SEMUA_TERTINGGI'));
  });

  it('waktu jawab terlalu singkat: TERLALU_CEPAT', () => {
    assert.ok(periksaKualitas(SOAL_ASESMEN, KUNCI, buatJawaban({ waktuMs: 500 })).includes('TERLALU_CEPAT'));
  });

  it('sebagian kecil jawaban cepat tidak ditandai', () => {
    const j = buatJawaban({ waktuMs: 5000 });
    for (let i = 0; i < 5; i++) j[i].waktuJawabMs = 400; // 5 dari 43 (~12%)
    assert.ok(!periksaKualitas(SOAL_ASESMEN, KUNCI, j).includes('TERLALU_CEPAT'));
  });

  it('tanpa data waktu atau posisi, pemeriksaan dilewati', () => {
    const j = buatJawaban().map((x) => ({ soalId: x.soalId, pilihan: x.pilihan }));
    assert.deepEqual(periksaKualitas(SOAL_ASESMEN, KUNCI, j), []);
  });

  it('ambang konfigurasi tersedia untuk dikalibrasi', () => {
    assert.ok(KONFIG.kualitas.posisiSeragamMinRasio > 0.5);
  });
});

describe('Validasi', () => {
  it('jawaban lengkap dinyatakan valid', () => {
    assert.deepEqual(validasiJawaban(SOAL_ASESMEN, KUNCI, buatJawaban()), { valid: true, galat: [] });
  });

  it('soal yang belum dijawab dilaporkan', () => {
    const r = validasiJawaban(SOAL_ASESMEN, KUNCI, buatJawaban().slice(0, 40));
    assert.equal(r.valid, false);
    assert.equal(r.galat.filter((g) => g.includes('belum dijawab')).length, 3);
  });

  it('soal asing, jawaban ganda, pilihan tidak sah, dan posisi di luar rentang ditolak', () => {
    const j = buatJawaban();
    j.push({ soalId: 'tidak-ada', pilihan: 'a' });
    j.push({ ...j[0] });
    j[1] = { ...j[1], pilihan: 'z' };
    j[2] = { ...j[2], posisi: 9 };
    const r = validasiJawaban(SOAL_ASESMEN, KUNCI, j);
    assert.equal(r.valid, false);
    assert.ok(r.galat.some((g) => g.includes('tidak dikenal')));
    assert.ok(r.galat.some((g) => g.includes('lebih dari sekali')));
    assert.ok(r.galat.some((g) => g.includes('tidak sah')));
  });

  it('kunci yang hilang dilaporkan', () => {
    const { ['peta-01']: _dibuang, ...tanpa } = KUNCI;
    const r = validasiJawaban(SOAL_ASESMEN, tanpa, buatJawaban());
    assert.ok(r.galat.some((g) => g.includes('Kunci')));
  });

  it('kuis tidak ikut divalidasi sebagai bagian asesmen', () => {
    const r = validasiJawaban([...SOAL_ASESMEN, { id: 'kuis-x', nomor: 1, jenis: 'KUIS', pilihan: [{ id: 'a', teks: 'x' }] }], KUNCI, buatJawaban());
    assert.equal(r.valid, true);
  });
});
