import { useEffect, useState } from 'react';
import { BANK_SOAL } from '../../content/bankSoal';
import { ARKETIPE, BAROMETER, DISCLAIMER } from '../../content/narasiPetaDiri';
import { KODE, belumDijawab, hitungHasil, type Barometer, type Hasil, type Jawaban, type Kode } from '../../engine/petaDiri';
import { GhostButton, Notice, Panel } from './ui';

interface Simpan {
  avatar: Kode | null;
  jawaban: Jawaban;
  posisi: number;
  /** urutan acak pilihan per soal */
  urutan: Record<number, number[]>;
  riwayat: { tanggal: string; hasil: Hasil }[];
}

const KUNCI = 'levelup_petadiri_v1';
const KOSONG: Simpan = { avatar: null, jawaban: {}, posisi: 0, urutan: {}, riwayat: [] };

function muat(): Simpan {
  try {
    return { ...KOSONG, ...JSON.parse(localStorage.getItem(KUNCI) ?? '{}') };
  } catch {
    return KOSONG;
  }
}

/** Acak pilihan, kecuali skala 1-5 yang harus tetap berurutan. */
function acak() {
  const hasil: Record<number, number[]> = {};
  for (const s of BANK_SOAL) {
    const a = s.pilihan.map((_, i) => i);
    if (s.jenis !== 'MAKNA') {
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
    }
    hasil[s.id] = a;
  }
  return hasil;
}

export function PetaDiriTab() {
  const [data, setData] = useState<Simpan>(muat);
  const [mengisi, setMengisi] = useState(false);
  const [pengantar, setPengantar] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(KUNCI, JSON.stringify(data));
    } catch {
      /* penyimpanan tidak tersedia */
    }
  }, [data]);

  const terakhir = data.riwayat[data.riwayat.length - 1];
  const terjawab = Object.keys(data.jawaban).length;

  if (mengisi && data.avatar) {
    const soal = BANK_SOAL[data.posisi];
    const sesi2 = soal.id > 25;
    if (pengantar) {
      return (
        <Panel className="space-y-3">
          <p className="text-sm text-white">
            {sesi2
              ? 'Sekarang tiga barometer. Bagian terakhir tentang nilai-nilai pribadi. Jawab dengan jujur. Kejujuran lebih berharga daripada angka yang tinggi.'
              : 'Ada 25 situasi. Pilih jawaban yang paling mirip dirimu, bukan yang kamu pikir paling baik. Tidak ada jawaban benar atau salah.'}
          </p>
          <button type="button" onClick={() => setPengantar(false)} className={TOMBOL}>Mulai</button>
        </Panel>
      );
    }
    const pilih = (i: number) => {
      const jawaban = { ...data.jawaban, [soal.id]: i };
      if (data.posisi < BANK_SOAL.length - 1) {
        setData({ ...data, jawaban, posisi: data.posisi + 1 });
        if (soal.id === 25) setPengantar(true);
        return;
      }
      const sisa = belumDijawab(jawaban);
      if (sisa.length) {
        setData({ ...data, jawaban, posisi: sisa[0] - 1 });
        return;
      }
      const hasil = hitungHasil(jawaban, data.avatar!);
      setData({ ...data, jawaban: {}, posisi: 0, urutan: {}, riwayat: [...data.riwayat, { tanggal: new Date().toISOString(), hasil }] });
      setMengisi(false);
    };
    return (
      <Panel className="space-y-3">
        <div className="flex justify-between text-xs text-slate-400">
          <span>{sesi2 ? 'Sesi 2 · Barometer' : 'Sesi 1 · Peta Diri'}</span>
          <span>Soal {soal.id} dari {BANK_SOAL.length}</span>
        </div>
        <progress className="h-1.5 w-full" value={terjawab} max={BANK_SOAL.length} aria-label="Kemajuan asesmen" />
        <p className="text-base font-semibold text-white">{soal.teks}</p>
        <div className="space-y-2">
          {(data.urutan[soal.id] ?? soal.pilihan.map((_, i) => i)).map((i) => (
            <button
              key={`${soal.id}-${i}`}
              type="button"
              aria-pressed={data.jawaban[soal.id] === i}
              onClick={() => pilih(i)}
              className={`block min-h-[44px] w-full rounded-xl border px-3 py-2 text-left text-sm text-slate-100 hover:border-sky-400 ${data.jawaban[soal.id] === i ? 'border-sky-400 bg-sky-500/15' : 'border-slate-700'}`}
            >
              {soal.pilihan[i].t}
            </button>
          ))}
        </div>
        <div className="flex justify-between">
          <GhostButton onClick={() => data.posisi > 0 && setData({ ...data, posisi: data.posisi - 1 })}>Sebelumnya</GhostButton>
          <GhostButton onClick={() => setMengisi(false)}>Simpan &amp; lanjut nanti</GhostButton>
        </div>
      </Panel>
    );
  }

  const terlaluCepat = terakhir && Date.now() - Date.parse(terakhir.tanggal) < 14 * 864e5;
  return (
    <div className="space-y-4">
      <Panel className="space-y-3">
        <h3 className="font-display text-base font-semibold text-white">Asesmen Peta Diri &amp; Barometer</h3>
        <p className="text-sm text-slate-300">43 soal dalam 2 sesi. Jawabanmu tersimpan di perangkat ini dan bisa dilanjutkan kapan saja.</p>
        <label className="block text-xs text-slate-300">
          Archetype avatar pilihanmu
          <select
            value={data.avatar ?? ''}
            disabled={terjawab > 0}
            onChange={(e) => setData({ ...data, avatar: (e.target.value || null) as Kode | null })}
            className="mt-1 block min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white"
          >
            <option value="">Pilih archetype</option>
            {KODE.map((k) => <option key={k} value={k}>{ARKETIPE[k].nama}</option>)}
          </select>
        </label>
        {terlaluCepat && <Notice>Asesmen terakhirmu belum 14 hari. Menunggu sedikit lagi membuat perubahan lebih bermakna.</Notice>}
        <button
          type="button"
          disabled={!data.avatar}
          className={TOMBOL}
          onClick={() => {
            if (!terjawab) setData({ ...data, posisi: 0, urutan: acak() });
            setPengantar(!terjawab);
            setMengisi(true);
          }}
        >
          {terjawab ? `Lanjutkan (${terjawab}/43)` : terakhir ? 'Ulangi asesmen' : 'Mulai asesmen'}
        </button>
      </Panel>
      {terakhir && <HalamanHasil hasil={terakhir.hasil} avatar={data.avatar} sebelum={data.riwayat[data.riwayat.length - 2]?.hasil} />}
    </div>
  );
}

const TOMBOL = 'min-h-[44px] rounded-xl bg-amber-400 px-4 text-sm font-semibold text-slate-950 hover:bg-amber-300 disabled:opacity-50';

function Bagian({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <Panel>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">{judul}</h4>
      <div className="mt-1.5 space-y-2 text-sm text-slate-100">{children}</div>
    </Panel>
  );
}

function HalamanHasil({ hasil: h, avatar, sebelum }: { hasil: Hasil; avatar: Kode | null; sebelum?: Hasil }) {
  const u = ARKETIPE[h.utama];
  const g = ARKETIPE[h.areaTumbuh];
  return (
    <div className="space-y-3">
      <Bagian judul="Hasil Bacaan">
        <p>Damai sejahtera. Aku sudah membaca peta dirimu, dan ada banyak hal baik di dalamnya.</p>
        <p className="text-lg font-semibold text-white">
          {h.serbaguna
            ? `Kamu seorang Serbaguna. Yang dilatih lebih dulu: ${u.nama}.`
            : h.utamaGanda
              ? `Kamu bertipe ganda ${u.nama} dan ${ARKETIPE[h.utamaGanda].nama}.`
              : `Kamu seorang ${u.nama}-${ARKETIPE[h.pendamping].nama}, dengan julukan ${u.julukan}.`}
        </p>
        {KODE.map((k) => (
          <p key={k} className="text-xs text-slate-300">
            {ARKETIPE[k].nama}: {h.tingkatArchetype[k]}
            {sebelum && ` (sebelumnya ${sebelum.tingkatArchetype[k]})`}
            <progress className="block h-1.5 w-full" value={h.skor[k]} max={25} aria-label={ARKETIPE[k].nama} />
          </p>
        ))}
      </Bagian>
      <Bagian judul="Kekuatan utama"><p>{u.kekuatan}</p></Bagian>
      <Bagian judul="Sisi bayangan"><p>{u.bayangan}</p></Bagian>
      <Bagian judul={`Area tumbuh · ${g.nama}`}><p>{g.tumbuh}</p></Bagian>
      <Bagian judul="Tantangan 7 hari"><p>{u.tantangan}</p></Bagian>
      {avatar && (
        <Bagian judul="Pilihan vs hasil">
          <p>
            {h.selaras
              ? 'Pilihanmu selaras dengan dirimu. Kamu sudah cukup mengenal dirimu sendiri.'
              : `Kamu memilih ${ARKETIPE[avatar].nama}, tetapi jawabanmu paling dekat dengan ${u.nama}. Ini bukan kesalahan. Bisa jadi ${ARKETIPE[avatar].nama} adalah sosok yang ingin kamu tuju, dan ${u.nama} adalah kekuatan yang sudah kamu bawa. Keduanya jadi bahan latihanmu.`}
          </p>
        </Bagian>
      )}
      <Bagian judul="Barometer">
        {(Object.keys(BAROMETER) as Barometer[]).map((b) => {
          const x = h.barometer[b];
          const lv = x.tingkat === 'Sangat Kuat' ? 3 : x.tingkat === 'Kuat' ? 2 : 1;
          return (
            <div key={b}>
              <p className="font-semibold text-white">{BAROMETER[b].nama}: {x.tingkat}</p>
              <progress className="block h-1.5 w-full" value={lv} max={3} aria-label={BAROMETER[b].nama} />
              <p className="text-slate-300">{BAROMETER[b].narasi[x.tingkat]}</p>
              <p className="text-xs text-slate-400">Latihan harian: {BAROMETER[b].latihan}</p>
            </div>
          );
        })}
        {h.maknaSeragamTinggi && <Notice>Jawaban bagian nilai terlihat sangat seragam. Kamu boleh mengulang agar hasilnya lebih tepat.</Notice>}
      </Bagian>
      <Bagian judul="Tiga kebiasaan harian untukmu">
        <p>Tiga kebiasaan harian berikut kupilih khusus untukmu. Mari mulai dari yang paling kecil.</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Jeda 2 menit: tulis satu kekuatan komunikasi yang kamu pakai hari ini.</li>
          <li>{u.penguat}</li>
          <li>{g.pertumbuhan}</li>
        </ol>
      </Bagian>
      <Notice>{DISCLAIMER}</Notice>
    </div>
  );
}
