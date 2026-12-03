import { useState } from 'react';
import { ARKETIPE } from '../../content/narasiPetaDiri';
import { INTI, LAMA_HARI, TARGET_HARI, hariKe, lencana, mingguKe, poin, streak, tanggalLokal, type Catatan, type Laporan, type Status } from '../../engine/kebiasaan';
import type { Hasil } from '../../engine/petaDiri';
import { GhostButton, Notice, Panel } from './ui';

const KUNCI = 'levelup_kebiasaan_v1';
interface Simpan { mulai: string; catatan: Catatan }

function baca<T>(kunci: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(kunci) ?? 'null') as T | null;
  } catch {
    return null;
  }
}

const KOSONG: Laporan = { status: ['BELUM', 'BELUM', 'BELUM'], momen: '', suasana: 0, syukur: '', perbaikan: '' };
const ISIAN = 'mt-1 block min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white';

export function KebiasaanTab({ onAsesmen }: { onAsesmen: () => void }) {
  const hasil = baca<{ riwayat?: { hasil: Hasil }[] }>('levelup_petadiri_v1')?.riwayat?.at(-1)?.hasil;
  const hariIni = tanggalLokal();
  const [data, setData] = useState<Simpan | null>(() => baca<Simpan>(KUNCI));
  const [form, setForm] = useState<Laporan>(() => data?.catatan[hariIni] ?? KOSONG);
  const [pesan, setPesan] = useState('');

  const simpan = (d: Simpan) => {
    setData(d);
    try {
      localStorage.setItem(KUNCI, JSON.stringify(d));
    } catch {
      /* penyimpanan tidak tersedia */
    }
  };

  if (!hasil) {
    return (
      <Panel className="space-y-3">
        <p className="text-sm text-slate-200">Selesaikan asesmen dulu agar tiga kebiasaanmu bisa dipilihkan.</p>
        <GhostButton onClick={onAsesmen}>Ke asesmen</GhostButton>
      </Panel>
    );
  }
  if (!data) {
    return (
      <Panel className="space-y-3">
        <p className="text-sm text-slate-200">Tiga kebiasaan kecil per hari selama {LAMA_HARI} hari, dengan laporan malam sekitar 1 menit.</p>
        <GhostButton onClick={() => simpan({ mulai: hariIni, catatan: {} })}>Mulai hari ini</GhostButton>
      </Panel>
    );
  }

  const hari = hariKe(data.mulai, hariIni);
  const minggu = mingguKe(hari);
  const daftar = Object.values(data.catatan);
  const kebiasaan = [INTI[minggu - 1].teks, ARKETIPE[hasil.utama].penguat, ARKETIPE[hasil.areaTumbuh].pertumbuhan];
  const badge = lencana(data.catatan, data.mulai, hariIni);
  if (daftar.length >= TARGET_HARI) badge.push('Syarat hari terisi terpenuhi');

  return (
    <div className="space-y-4">
      <Panel className="space-y-1 text-sm text-slate-200">
        <p className="font-semibold text-white">Hari ke-{Math.min(hari, LAMA_HARI)} dari {LAMA_HARI} · Minggu {minggu}: {INTI[minggu - 1].tema}</p>
        <p>Hari terisi {daftar.length}/{TARGET_HARI} · Streak {streak(data.catatan, data.mulai, hariIni)} · Poin {daftar.reduce((n, l) => n + poin(l), 0)}</p>
        <p className="text-xs text-amber-300">{badge.length ? `Lencana: ${badge.join(', ')}` : 'Belum ada lencana. Satu laporan sudah cukup untuk yang pertama.'}</p>
      </Panel>
      {hari > LAMA_HARI ? (
        <Notice>Masa 28 hari sudah selesai. Lanjutkan dengan asesmen ulang.</Notice>
      ) : (
        <Panel className="space-y-3 text-sm text-slate-200">
          <h3 className="font-semibold text-white">Laporan Malam</h3>
          {kebiasaan.map((k, i) => (
            <label key={i} className="block">
              {['Inti', 'Penguat', 'Pertumbuhan'][i]}: {k}
              <select
                className={ISIAN}
                value={form.status[i]}
                onChange={(e) => {
                  const status = [...form.status] as Laporan['status'];
                  status[i] = e.target.value as Status;
                  setForm({ ...form, status });
                }}
              >
                <option value="SELESAI">Selesai</option>
                <option value="SEBAGIAN">Sebagian</option>
                <option value="BELUM">Belum</option>
              </select>
            </label>
          ))}
          <label className="block">Momen komunikasi paling berkesan (boleh dilewati)
            <input className={ISIAN} value={form.momen} onChange={(e) => setForm({ ...form, momen: e.target.value })} />
          </label>
          <fieldset>
            <legend>Suasana hati</legend>
            <div className="mt-1 flex gap-2">
              {['😞', '🙁', '😐', '🙂', '😄'].map((ikon, i) => (
                <button key={ikon} type="button" aria-label={`Suasana ${i + 1} dari 5`} aria-pressed={form.suasana === i + 1} onClick={() => setForm({ ...form, suasana: i + 1 })}
                  className={`h-11 w-11 rounded-lg border text-xl ${form.suasana === i + 1 ? 'border-amber-400 bg-amber-400/20' : 'border-slate-700'}`}>{ikon}</button>
              ))}
            </div>
          </fieldset>
          <label className="block">Satu hal yang kamu syukuri hari ini
            <input className={ISIAN} value={form.syukur} onChange={(e) => setForm({ ...form, syukur: e.target.value })} />
          </label>
          <label className="block">Satu hal yang ingin kamu perbaiki besok
            <input className={ISIAN} value={form.perbaikan} onChange={(e) => setForm({ ...form, perbaikan: e.target.value })} />
          </label>
          <GhostButton
            onClick={() => {
              if (!form.suasana) return setPesan('Pilih suasana hatimu dulu.');
              simpan({ ...data, catatan: { ...data.catatan, [hariIni]: form } });
              setPesan(`Terima kasih sudah jujur hari ini. Puji Tuan Semesta Alam, sampai jumpa besok. (+${poin(form)} poin)`);
            }}
          >
            Simpan laporan
          </GhostButton>
          {pesan && <p role="status" className="text-amber-200">{pesan}</p>}
        </Panel>
      )}
    </div>
  );
}
