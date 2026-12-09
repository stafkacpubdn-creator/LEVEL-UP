import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buatPencari, hashFnv1a, isiTemplate, kalimatTerlaluPanjang, prosesAsesmen, saranJedaUlang } from '../supabase/functions/_shared/engine/index.ts';
import type { Archetype, InputProses, RingkasanHasil } from '../supabase/functions/_shared/engine/index.ts';
import { KUNCI, NARASI, NARASI_JSON, SOAL_ASESMEN, buatJawaban, polaDariSkor } from './helpers.ts';

const SEKARANG = new Date('2026-12-05T00:00:00.000Z');

function input(sebagian: Partial<InputProses> & { skor?: Record<Archetype, number> } = {}): InputProses {
  const { skor, ...sisa } = sebagian;
  return {
    sesiId: 'sesi-1',
    namaTampil: 'Dewi',
    avatar: 'PH',
    soal: SOAL_ASESMEN,
    kunci: KUNCI,
    jawaban: buatJawaban({
      peta: polaDariSkor(skor ?? { PH: 10, PC: 6, PJ: 4, PM: 3, PR: 2 }),
      nalarBenar: 5,
      emosi: [3, 3, 2, 2, 2, 1],
      makna: [5, 5, 5, 5, 5, 4],
    }),
    narasi: NARASI,
    versiNarasi: NARASI_JSON.versi,
    sekarang: SEKARANG,
    ...sisa,
  };
}

function jalankan(i: InputProses) {
  const r = prosesAsesmen(i);
  assert.ok(r.ok, r.ok ? '' : r.galat.join('; '));
  return r.hasil;
}

describe('prosesAsesmen: alur lengkap', () => {
  it('menghasilkan tipe, tingkat, rekomendasi, dan narasi yang konsisten', () => {
    const h = jalankan(input());
    assert.deepEqual(h.skor.petaDiri, { PJ: 4, PM: 3, PH: 10, PC: 6, PR: 2 });
    assert.equal(h.tipe.utama, 'PH');
    assert.equal(h.tipe.pendamping, 'PC');
    assert.equal(h.tipe.areaTumbuh, 'PR');
    assert.equal(h.pilihanVsHasil, 'SELARAS');
    assert.deepEqual(h.tingkatArchetype, { PJ: 'RENDAH', PM: 'RENDAH', PH: 'TINGGI', PC: 'SEDANG', PR: 'RENDAH' });
    assert.deepEqual(h.tingkatBarometer, { NALAR: 'SANGAT_KUAT', EMOSI: 'KUAT', MAKNA: 'SANGAT_KUAT' });
    assert.deepEqual(h.rekomendasi, { kebiasaanPenguat: 'PH', kebiasaanPertumbuhan: 'PR', tantanganPenyeimbang: 'PH', latihanBarometer: 'EMOSI' });
    assert.equal(h.perbandingan, null);
    assert.deepEqual(h.bendera, []);
  });

  it('narasi memakai archetype yang tepat dan nama peserta', () => {
    const h = jalankan(input());
    const n = h.narasi.halaman;
    assert.match(n.sapaan, /^Dewi, hasilmu sudah siap/);
    assert.equal(n.tipe, 'Kamu seorang Penghubung-Pencipta, dengan julukan Perajut Hubungan.');
    assert.match(n.kekuatan, /menyimak dengan tulus/);
    assert.match(n.sisiBayangan, /terlalu ingin disukai/);
    assert.match(n.areaTumbuh, /lebih terarah/); // area tumbuh = Perencana
    assert.match(n.tantangan7Hari, /tanyakan kabar dengan tulus/); // tantangan = archetype utama
    assert.ok(n.pilihanVsHasil && /selaras/.test(n.pilihanVsHasil));
    assert.deepEqual(n.barometer.map((b) => [b.kode, b.tingkatLabel]), [['NALAR', 'Sangat Kuat'], ['EMOSI', 'Kuat'], ['MAKNA', 'Sangat Kuat']]);
  });

  it('disclaimer selalu ada, juga dalam naskah suara', () => {
    const h = jalankan(input());
    assert.match(h.narasi.halaman.disclaimer, /bukan penilaian atau diagnosis/);
    assert.ok(h.narasi.segmen.some((s) => s.id === 'disclaimer'));
  });

  it('naskah suara: urutan, jeda 2 detik setelah kekuatan, tanpa placeholder tersisa', () => {
    const h = jalankan(input());
    const ids = h.narasi.segmen.map((s) => s.id);
    assert.deepEqual(ids, ['sapaan', 'tipe', 'kekuatan', 'jembatan_kekuatan', 'sisi_bayangan', 'area_tumbuh', 'tantangan',
      'barometer_nalar', 'barometer_emosi', 'barometer_makna', 'pilihan_vs_hasil', 'kaitan_habit', 'disclaimer', 'penutup']);
    assert.equal(h.narasi.segmen.find((s) => s.id === 'kekuatan')?.jedaSetelahMs, 2000);
    for (const s of h.narasi.segmen) {
      assert.doesNotMatch(s.teks, /[{}]/, s.id);
      assert.doesNotMatch(s.teks, /&/, `${s.id}: simbol & dibacakan sebagai "dan"`);
      assert.deepEqual(kalimatTerlaluPanjang(s.teks), [], s.id);
    }
    assert.match(h.narasi.segmen.at(-1)!.teks, /Puji Tuan Semesta Alam/);
  });

  it('tidak ada kata terlarang di seluruh keluaran', () => {
    for (const avatar of ['PH', 'PJ', null] as const) {
      const h = jalankan(input({ avatar }));
      assert.doesNotMatch(JSON.stringify(h.narasi), /\b(gagal|buruk|lemah)\b/i);
    }
  });

  it('deterministik: input sama memberi hasil identik', () => {
    assert.deepEqual(jalankan(input()), jalankan(input()));
  });

  it('pilihan avatar berbeda dari hasil: narasi penemuan menyebut keduanya', () => {
    const h = jalankan(input({ avatar: 'PJ' }));
    assert.equal(h.pilihanVsHasil, 'BERBEDA');
    assert.match(h.narasi.halaman.pilihanVsHasil!, /Penjelajah/);
    assert.match(h.narasi.halaman.pilihanVsHasil!, /Penghubung/);
  });

  it('tanpa avatar: bagian pilihan vs hasil dilewati', () => {
    const h = jalankan(input({ avatar: null }));
    assert.equal(h.pilihanVsHasil, 'TANPA_PILIHAN');
    assert.equal(h.narasi.halaman.pilihanVsHasil, null);
    assert.ok(!h.narasi.segmen.some((s) => s.id === 'pilihan_vs_hasil'));
  });

  it('Serbaguna: narasi menyebut archetype yang dilatih lebih dulu', () => {
    const h = jalankan(input({ avatar: 'PH', skor: { PJ: 6, PM: 5, PH: 5, PC: 5, PR: 4 } }));
    assert.equal(h.tipe.serbaguna, true);
    assert.equal(h.tipe.dilatihDulu, 'PR');
    assert.match(h.narasi.halaman.tipe, /Serbaguna/);
    assert.match(h.narasi.halaman.tipe, /Perencana/);
  });

  it('tipe ganda: narasi menyebut kedua archetype', () => {
    // total PJ 9, PM 9, PH 3, PC 2, PR 2; skor soal 16-25: PJ 4, PM 4 (seri tak terpecahkan)
    const pola: Archetype[] = [
      ...Array<Archetype>(5).fill('PJ'), ...Array<Archetype>(5).fill('PM'), 'PH', 'PH', 'PC', 'PR', 'PR',
      'PJ', 'PJ', 'PJ', 'PJ', 'PM', 'PM', 'PM', 'PM', 'PH', 'PC',
    ];
    assert.equal(pola.length, 25);
    const r = prosesAsesmen({ ...input({ avatar: null }), jawaban: buatJawaban({ peta: pola }) });
    assert.ok(r.ok);
    if (!r.ok) return;
    assert.deepEqual(r.hasil.tipe.ganda, ['PJ', 'PM']);
    assert.match(r.hasil.narasi.halaman.tipe, /dua tipe yang sama kuat: Penjelajah dan Pemikir/);
  });

  it('bendera kualitas menghasilkan saran lembut, bukan penolakan', () => {
    const h = jalankan(input({ jawaban: buatJawaban({ peta: polaDariSkor({ PH: 10, PC: 6, PJ: 4, PM: 3, PR: 2 }), posisi: () => 2 }) }));
    assert.ok(h.bendera.includes('POSISI_SERAGAM'));
    assert.ok(h.narasi.halaman.saran.some((s) => /sangat seragam/.test(s)));
    assert.equal(h.tipe.utama, 'PH'); // skor tidak berubah karena bendera
  });

  it('jawaban tidak lengkap: ditolak dengan daftar galat', () => {
    const i = input();
    const r = prosesAsesmen({ ...i, jawaban: i.jawaban.slice(0, 30) });
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.galat.length, 13);
  });
});

describe('asesmen ulang: sebelum dan sesudah', () => {
  const sebelum = (selesaiPada: string, nalar = 2): RingkasanHasil => ({
    skorPetaDiri: { PJ: 5, PM: 4, PH: 7, PC: 6, PR: 3 },
    nalar, emosi: 8, makna: 17,
    tingkatBarometer: { NALAR: nalar >= 5 ? 'SANGAT_KUAT' : 'BERKEMBANG', EMOSI: 'BERKEMBANG', MAKNA: 'BERKEMBANG' },
    selesaiPada,
  });

  it('menyorot perubahan nyata dan archetype yang naik', () => {
    const h = jalankan(input({ sebelumnya: sebelum('2026-11-01T00:00:00.000Z') }));
    const p = h.perbandingan!;
    assert.equal(p.hariAntara, 34);
    assert.equal(p.terlaluCepat, false);
    assert.equal(p.selisihArchetype.PH, 3);
    assert.deepEqual(p.archetypeBermakna, ['PH']);
    const teks = h.narasi.halaman.perubahan.join(' ');
    assert.match(teks, /Ketajaman Nalar naik dari Berkembang ke Sangat Kuat\./);
    assert.match(teks, /Kecerdasan Emosi naik dari Berkembang ke Kuat\./);
    assert.match(teks, /Skor Penghubung bertambah 3 poin/);
    assert.deepEqual(h.narasi.halaman.saran, []);
    assert.ok(h.narasi.segmen.some((s) => s.id === 'perubahan'));
  });

  it('mengulang kurang dari 14 hari: hanya saran menunggu', () => {
    const h = jalankan(input({ sebelumnya: sebelum('2026-11-28T00:00:00.000Z') }));
    assert.equal(h.perbandingan!.terlaluCepat, true);
    assert.ok(h.narasi.halaman.saran.some((s) => /baru 7 hari lalu/.test(s)));
  });

  it('penurunan dibahasakan netral, tanpa kata negatif', () => {
    const h = jalankan(input({ sebelumnya: sebelum('2026-11-01T00:00:00.000Z', 6) }));
    // nalar sebelumnya 6 (Sangat Kuat), sekarang 5 (Sangat Kuat): tetap; ubah ke 1 untuk menurun
    const turun = jalankan(input({
      sebelumnya: sebelum('2026-11-01T00:00:00.000Z', 6),
      jawaban: buatJawaban({ peta: polaDariSkor({ PH: 10, PC: 6, PJ: 4, PM: 3, PR: 2 }), nalarBenar: 1, emosi: [3, 3, 2, 2, 2, 1], makna: [5, 5, 5, 5, 5, 4] }),
    }));
    assert.equal(h.perbandingan!.barometer.NALAR.arah, 'TETAP');
    assert.equal(turun.perbandingan!.barometer.NALAR.arah, 'TURUN');
    const teks = turun.narasi.halaman.perubahan.join(' ');
    assert.match(teks, /Ketajaman Nalar kini di level Berkembang, sebelumnya Sangat Kuat\. Itu wajar\./);
    assert.doesNotMatch(teks, /\b(gagal|buruk|lemah|turun)\b/i);
  });

  it('saranJedaUlang menghitung sisa hari', () => {
    const r = saranJedaUlang('2026-11-28T00:00:00.000Z', SEKARANG);
    assert.deepEqual(r, { terlaluCepat: true, hariBerlalu: 7, hariTersisa: 7 });
    assert.equal(saranJedaUlang('2026-11-21T00:00:00.000Z', SEKARANG).terlaluCepat, false);
  });
});

describe('pemilih narasi', () => {
  it('varian dipilih deterministik dari seed dan tersebar di antara varian', () => {
    const p = buatPencari(NARASI);
    assert.equal(p.pilih('x', 'KERANGKA', 'selaras'), p.pilih('x', 'KERANGKA', 'selaras'));
    const dipakai = new Set(Array.from({ length: 40 }, (_, i) => p.pilih(`sesi-${i}`, 'KERANGKA', 'selaras')));
    assert.equal(dipakai.size, 2);
  });

  it('blok yang tidak ada menimbulkan galat jelas, placeholder kosong juga', () => {
    assert.throws(() => buatPencari(NARASI).pilih('x', 'KERANGKA', 'tidak-ada'), /tidak ditemukan/);
    assert.throws(() => isiTemplate('Halo {nama} {x}', { nama: 'A' }), /\{x\}/);
    assert.equal(isiTemplate('Halo {nama}', { nama: 'A' }), 'Halo A');
  });

  it('hash stabil', () => {
    assert.equal(hashFnv1a('levelup'), hashFnv1a('levelup'));
    assert.notEqual(hashFnv1a('a'), hashFnv1a('b'));
  });
});
