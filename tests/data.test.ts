import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { URUTAN_ARCHETYPE, kalimatTerlaluPanjang } from '../supabase/functions/_shared/engine/index.ts';
import { KEBIASAAN_JSON, KELAS_JSON, KUNCI, LENCANA_JSON, NARASI, NARASI_JSON, SOAL_JSON } from './helpers.ts';

const hitung = (j: string) => SOAL_JSON.filter((s) => s.jenis === j).length;

describe('data soal', () => {
  it('jumlah soal sesuai dokumen: 43 asesmen + 20 kuis Pemula', () => {
    assert.equal(hitung('PETA_DIRI'), 25);
    assert.equal(hitung('NALAR'), 6);
    assert.equal(hitung('EMOSI'), 6);
    assert.equal(hitung('MAKNA'), 6);
    assert.equal(hitung('KUIS'), 20);
  });

  it('id unik, nomor asesmen 1..43 tanpa celah, dan tiap soal punya kunci', () => {
    const ids = SOAL_JSON.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length);
    const nomor = SOAL_JSON.filter((s) => s.jenis !== 'KUIS').map((s) => s.nomor).sort((a, b) => a - b);
    assert.deepEqual(nomor, Array.from({ length: 43 }, (_, i) => i + 1));
    for (const id of ids) assert.ok(KUNCI[id], `kunci ${id} hilang`);
    for (const id of Object.keys(KUNCI)) assert.ok(ids.includes(id), `kunci yatim ${id}`);
  });

  it('Peta Diri: 5 pilihan, tiap archetype tepat satu kali per soal', () => {
    for (const s of SOAL_JSON.filter((x) => x.jenis === 'PETA_DIRI')) {
      assert.equal(s.pilihan.length, 5, s.id);
      const k = KUNCI[s.id];
      assert.equal(k.tipe, 'ARCHETYPE');
      if (k.tipe !== 'ARCHETYPE') continue;
      assert.deepEqual(Object.keys(k.bobot).sort(), s.pilihan.map((p) => p.id).sort(), s.id);
      assert.deepEqual(Object.values(k.bobot).sort(), [...URUTAN_ARCHETYPE].sort(), s.id);
    }
  });

  it('Nalar: tepat satu jawaban benar dan ada di pilihan', () => {
    for (const s of SOAL_JSON.filter((x) => x.jenis === 'NALAR')) {
      const k = KUNCI[s.id];
      assert.equal(s.pilihan.length, 4);
      assert.ok(k.tipe === 'BENAR' && s.pilihan.some((p) => p.id === k.benar), s.id);
    }
  });

  it('Emosi: 4 pilihan dengan poin 0,1,2,3 masing-masing sekali', () => {
    for (const s of SOAL_JSON.filter((x) => x.jenis === 'EMOSI')) {
      const k = KUNCI[s.id];
      assert.ok(k.tipe === 'POIN');
      if (k.tipe === 'POIN') assert.deepEqual(Object.values(k.poin).sort(), [0, 1, 2, 3], s.id);
    }
  });

  it('Makna & Nilai: skala 1..5, urutan tetap (tidak diacak)', () => {
    for (const s of SOAL_JSON.filter((x) => x.jenis === 'MAKNA')) {
      assert.deepEqual(s.pilihan.map((p) => p.id), ['1', '2', '3', '4', '5']);
      assert.equal(s.acak, false);
    }
  });

  it('Kuis Pemula: 3 soal per minggu dan 8 soal kelulusan, 4 pilihan, satu benar', () => {
    const per = new Map<string, number>();
    for (const s of SOAL_JSON.filter((x) => x.jenis === 'KUIS')) {
      per.set(s.kelompok, (per.get(s.kelompok) ?? 0) + 1);
      assert.equal(s.pilihan.length, 4);
      const k = KUNCI[s.id];
      assert.ok(k.tipe === 'BENAR' && s.pilihan.some((p) => p.id === k.benar), s.id);
    }
    assert.deepEqual(Object.fromEntries(per), { 'PEMULA-W1': 3, 'PEMULA-W2': 3, 'PEMULA-W3': 3, 'PEMULA-W4': 3, 'PEMULA-LULUS': 8 });
  });

  it('tidak ada kebocoran kunci di data soal publik', () => {
    const teks = JSON.stringify(SOAL_JSON);
    assert.doesNotMatch(teks, /\[(PJ|PM|PH|PC|PR)\]/);
    assert.doesNotMatch(teks, /\(benar\)/);
    assert.doesNotMatch(teks, /"(kunci|bobot|benar|poin)"/);
    for (const s of SOAL_JSON) {
      for (const p of s.pilihan) assert.doesNotMatch(p.teks, /\[\d\]/, `${s.id}: sisa penanda poin`);
    }
  });

  it('31 gambar adegan (soal 1-25 dan 32-37) + 1 latar Makna, semua punya teks alt', () => {
    const adegan = SOAL_JSON.filter((s) => s.gambar && !s.gambar.includes('latar'));
    assert.equal(adegan.length, 31);
    assert.equal(new Set(adegan.map((s) => s.gambar)).size, 31);
    for (const s of adegan) {
      assert.match(s.gambar!, /^sc-(peta|emosi)-\d{2}\.webp$/);
      assert.ok(s.gambar_alt && s.gambar_alt.length > 10, s.id);
    }
    assert.ok(SOAL_JSON.filter((s) => s.jenis === 'NALAR').every((s) => s.gambar === null));
    assert.ok(SOAL_JSON.filter((s) => s.jenis === 'MAKNA').every((s) => s.gambar === 'sc-makna-latar.webp'));
  });
});

describe('data kelas, kebiasaan, lencana', () => {
  it('lima kelas; syarat hari terisi = 70% (dibulatkan ke atas)', () => {
    assert.equal(KELAS_JSON.length, 5);
    for (const k of KELAS_JSON.filter((x) => ['PEMULA', 'MANDIRI', 'UTAMA'].includes(x.kode))) {
      const s = k.syarat_lulus as { hari_terisi_min: number; hari_total: number };
      assert.equal(s.hari_total, k.durasi_minggu * 7, k.kode);
      assert.equal(s.hari_terisi_min, Math.ceil(0.7 * s.hari_total), k.kode);
    }
  });

  it('kebiasaan: 4 inti (minggu 1-4) + penguat/pertumbuhan/penyeimbang untuk 5 archetype', () => {
    assert.equal(KEBIASAAN_JSON.filter((k) => k.jenis === 'INTI').length, 4);
    for (const jenis of ['PENGUAT', 'PERTUMBUHAN', 'PENYEIMBANG']) {
      const a = KEBIASAAN_JSON.filter((k) => k.jenis === jenis).map((k) => k.archetype).sort();
      assert.deepEqual(a, [...URUTAN_ARCHETYPE].sort(), jenis);
    }
    assert.equal(new Set(KEBIASAAN_JSON.map((k) => k.kode)).size, KEBIASAAN_JSON.length);
  });

  it('kode lencana unik', () => {
    const kode = LENCANA_JSON.map((l) => l.kode);
    assert.equal(new Set(kode).size, kode.length);
  });
});

describe('data narasi', () => {
  const ada = (jenis: string, kode: string, archetype: string | null = null, tingkat: string | null = null) =>
    NARASI.some((b) => b.jenis === jenis && b.kode === kode && b.archetype === archetype && b.tingkat === tingkat);

  it('lengkap untuk 5 archetype, 3 barometer x 3 tingkat, dan kerangka', () => {
    for (const a of URUTAN_ARCHETYPE) {
      for (const kode of ['nama', 'julukan', 'kekuatan', 'sisi_bayangan', 'area_tumbuh', 'tantangan']) {
        assert.ok(ada('ARCHETYPE', kode, a), `ARCHETYPE ${kode} ${a}`);
      }
    }
    for (const k of ['NALAR', 'EMOSI', 'MAKNA']) {
      assert.ok(ada('BAROMETER_NAMA', k) && ada('LATIHAN', k), k);
      for (const t of ['BERKEMBANG', 'KUAT', 'SANGAT_KUAT']) assert.ok(ada('BAROMETER', k, null, t), `${k} ${t}`);
    }
    for (const kode of ['sapaan', 'tipe', 'tipe_ganda', 'serbaguna', 'selaras', 'berbeda', 'jembatan_kekuatan',
      'masuk_bayangan', 'masuk_area_tumbuh', 'kaitan_habit', 'penutup', 'disclaimer']) {
      assert.ok(ada('KERANGKA', kode), `KERANGKA ${kode}`);
    }
    for (const kode of ['posisi_seragam', 'terlalu_cepat', 'makna_tertinggi']) assert.ok(ada('KUALITAS', kode), kode);
    for (const kode of ['naik', 'turun', 'archetype_naik', 'jeda_ulang']) assert.ok(ada('PERBANDINGAN', kode), kode);
  });

  it('varian bernomor berurutan mulai dari 1 untuk tiap kunci', () => {
    const per = new Map<string, number[]>();
    for (const b of NARASI) {
      const k = `${b.jenis}|${b.kode}|${b.archetype}|${b.tingkat}`;
      per.set(k, [...(per.get(k) ?? []), b.varian]);
    }
    for (const [k, v] of per) assert.deepEqual([...v].sort((a, b) => a - b), v.map((_, i) => i + 1), k);
  });

  it('tidak memakai kata "gagal", "buruk", atau "lemah" di teks hasil', () => {
    for (const b of NARASI) assert.doesNotMatch(b.teks, /\b(gagal|buruk|lemah)\b/i, b.teks);
  });

  it('hanya memakai placeholder yang dikenal', () => {
    const boleh = new Set(['nama', 'Utama', 'Pendamping', 'Julukan', 'Pilihan', 'Dilatih', 'A', 'B', 'barometer', 'dari', 'ke', 'archetype', 'selisih', 'hari']);
    for (const b of NARASI) for (const m of b.teks.matchAll(/\{(\w+)\}/g)) assert.ok(boleh.has(m[1]), `${m[1]} di "${b.teks}"`);
  });

  it('kalimat yang dibacakan TTS maksimal 20 kata', () => {
    const panjang = NARASI.flatMap((b) => kalimatTerlaluPanjang(b.teks));
    assert.deepEqual(panjang, []);
  });

  it('teks bertanda "usulan" terdaftar agar mudah ditinjau', () => {
    const usulan = NARASI_JSON.blok.filter((b) => b.asal === 'usulan').map((b) => `${b.jenis}/${b.kode}`);
    assert.ok(usulan.length >= 8);
  });
});
