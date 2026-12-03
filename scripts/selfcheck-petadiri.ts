import assert from 'node:assert/strict';
import { BANK_SOAL } from '../src/content/bankSoal';
import { hitungHasil, KODE, type Jawaban, type Kode } from '../src/engine/petaDiri';

const isi = (peta: (id: number) => Kode, nilai: 'maks' | 'min' = 'maks'): Jawaban =>
  Object.fromEntries(BANK_SOAL.map((s) => {
    if (s.jenis === 'PETA_DIRI') return [s.id, s.pilihan.findIndex((p) => p.k === peta(s.id))];
    const v = s.pilihan.map((p) => Number(p.k));
    return [s.id, v.indexOf(nilai === 'maks' ? Math.max(...v) : Math.min(...v))];
  }));

assert.equal(BANK_SOAL.length, 43);
let h = hitungHasil(isi(() => 'PJ'), 'PR');
assert.deepEqual([h.utama, h.skor.PJ, h.serbaguna, h.selaras], ['PJ', 25, false, false]);
assert.deepEqual([h.barometer.NALAR.skor, h.barometer.EMOSI.skor, h.barometer.MAKNA.skor], [6, 18, 30]);
assert.equal(h.maknaSeragamTinggi, true);
h = hitungHasil(isi(() => 'PJ', 'min'), 'PJ');
assert.deepEqual([h.barometer.NALAR.skor, h.barometer.EMOSI.skor, h.barometer.MAKNA.skor], [0, 0, 6]);
assert.equal(h.barometer.MAKNA.tingkat, 'Berkembang');
// skor merata
h = hitungHasil(isi((i) => KODE[(i - 1) % 5]), 'PC');
assert.deepEqual([h.serbaguna, h.utama], [true, 'PC']);
// seri PJ/PM 12-12: avatar menang; tanpa avatar, soal 16-25 menentukan
const seri = isi((i) => (i === 25 ? 'PH' : i <= 12 ? 'PJ' : 'PM'));
assert.equal(hitungHasil(seri, 'PJ').utama, 'PJ');
assert.equal(hitungHasil(seri, 'PR').utama, 'PM');
assert.throws(() => hitungHasil({}, 'PJ'));
console.log('selfcheck peta diri: lolos');

import { lencana, poin, streak, type Laporan } from '../src/engine/kebiasaan';
const L: Laporan = { status: ['SELESAI', 'SEBAGIAN', 'BELUM'], momen: 'a', suasana: 3, syukur: 'b', perbaikan: 'c' };
assert.equal(poin(L), 5);
assert.equal(poin({ ...L, momen: '' }), 3);
const c = { '2026-01-01': L, '2026-01-02': L, '2026-01-04': L };
assert.equal(streak(c, '2026-01-01', '2026-01-04'), 3);
assert.equal(streak({ '2026-01-01': L, '2026-01-04': L }, '2026-01-01', '2026-01-04'), 1);
assert.ok(lencana(c, '2026-01-01', '2026-01-04').includes('Streak 3 hari'));
console.log('selfcheck kebiasaan: lolos');
