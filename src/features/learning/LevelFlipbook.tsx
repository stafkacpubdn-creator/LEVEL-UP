import { useMemo, useState } from 'react';
import { BookOpen, Maximize2, Minimize2, X } from 'lucide-react';
import type { LevelCode } from '../../types/levelup';
import { Panel, PrimaryButton, GhostButton } from './ui';

const BOOKS: Record<LevelCode, { title: string; subtitle: string; src: string }> = {
  BASIC: { title: 'Communicator Bible · Kelas Pemula', subtitle: 'THE KNOW HOW', src: `${import.meta.env.BASE_URL}assets/flipbooks/kelas-pemula.html` },
  ABLE: { title: 'Communicator Bible · Kelas Mandiri', subtitle: 'THE DO HOW', src: `${import.meta.env.BASE_URL}assets/flipbooks/kelas-mandiri.html` },
  FUN: { title: 'Communicator Bible · Kelas Utama', subtitle: 'THE SHOW HOW', src: `${import.meta.env.BASE_URL}assets/flipbooks/kelas-utama.html` },
  RUN: { title: 'Profiling dalam Komunikasi Persuasif', subtitle: 'KELAS MENTOR', src: `${import.meta.env.BASE_URL}assets/flipbooks/kelas-mentor.html` },
  EXPERT: { title: 'Lompatan 30 Detik · Kuasai Elevator Pitch', subtitle: 'KELAS PAKAR', src: `${import.meta.env.BASE_URL}assets/flipbooks/kelas-pakar.html` },
};

function getPresenterImage() {
  try {
    const keys = Object.keys(localStorage).filter((key) => key.startsWith('levelup_demo_profile_'));
    const profiles = keys.map((key) => {
      try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch { return {}; }
    });
    const profile = profiles[profiles.length - 1];
    const female = ['nova', 'aura', 'creator-female', 'female'].includes(String(profile?.characterId || '').toLowerCase());
    const male = ['atlas', 'kai', 'creator-male', 'male'].includes(String(profile?.characterId || '').toLowerCase());
    if (female) return { src: `${import.meta.env.BASE_URL}assets/characters/creator-male.webp`, label: 'Creator pria · presenter pendamping' };
    if (male) return { src: `${import.meta.env.BASE_URL}assets/characters/creator-female.webp`, label: 'Creator wanita · presenter pendamping' };
  } catch { /* local storage may be unavailable */ }
  return { src: `${import.meta.env.BASE_URL}assets/characters/creator-male.webp`, label: 'Creator pria · presenter demo' };
}

export function LevelFlipbook({ level }: { level: LevelCode }) {
  const book = BOOKS[level];
  const [open, setOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const presenter = useMemo(() => getPresenterImage(), []);

  return <Panel className="overflow-hidden border-sky-500/30">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300"><BookOpen className="h-5 w-5" /></div>
        <div><p className="text-sm font-semibold text-white">Presentasi Buku Kelas</p><p className="text-xs text-slate-400">{book.title} · {book.subtitle}</p></div>
      </div>
      <PrimaryButton level={level} onClick={() => setOpen((v) => !v)}>{open ? 'Tutup Flipbook' : 'Buka Flipbook Kelas'}</PrimaryButton>
    </div>
    {open && <div className="mt-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-500/25 bg-violet-950/20 p-3">
        <div className="flex items-center gap-3">
          <img src={presenter.src} alt="Karakter Creator presenter virtual" className="h-16 w-14 rounded-lg border border-violet-400/30 object-cover object-top" />
          <div><p className="text-xs font-semibold text-violet-200">Presenter Virtual Creator</p><p className="text-[11px] text-slate-300">{presenter.label}</p><p className="mt-1 text-[10px] text-slate-500">Pasangan gender berlawanan dari arketipe Creator. Avatar visual pendamping; audio/narasi otomatis belum diaktifkan.</p></div>
        </div>
        <div className="flex gap-2">
          <GhostButton onClick={() => setFullscreen((v) => !v)}>{fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}{fullscreen ? 'Kecilkan' : 'Perbesar'}</GhostButton>
          <GhostButton onClick={() => setOpen(false)}><X className="h-4 w-4"/>Tutup</GhostButton>
        </div>
      </div>
      <div className={`overflow-hidden rounded-xl border border-slate-700 bg-black ${fullscreen ? 'fixed inset-3 z-[80]' : ''}`}>
        {fullscreen && <div className="flex h-10 items-center justify-between bg-[#0D182E] px-3"><span className="text-xs text-slate-300">{book.title}</span><button type="button" onClick={() => setFullscreen(false)} className="text-xs text-white">Kembali</button></div>}
        <iframe title={book.title} src={book.src} className={`w-full bg-black ${fullscreen ? 'h-[calc(100%-40px)]' : 'h-[72vh] min-h-[520px]'}`} allow="fullscreen" />
      </div>
      <p className="text-[11px] text-slate-500">Flipbook menggunakan file HTML asli yang diberikan. Materi kelas, latihan, asesmen, refleksi, progres, dan gate LEVEL UP tetap terpisah dan tidak diganti.</p>
    </div>}
  </Panel>;
}
