import { useState } from 'react';
import { BookOpen, ExternalLink, RotateCcw } from 'lucide-react';
import { displayLevelName } from '../../content/levelDisplay';
import type { LevelCode } from '../../types/levelup';
import { LEVEL_STYLE, Panel } from './ui';

const BOOKS: Record<LevelCode, { title: string; subtitle: string; src: string }> = {
  PEMULA: {
    title: 'Flipbook Interaktif · Level Pemula',
    subtitle: 'Eksplorasi awal kesadaran diri, menyimak aktif, dan kejelasan komunikasi.',
    src: '/assets/flipbooks/kelas-pemula.html',
  },
  MANDIRI: {
    title: 'Flipbook Interaktif · Level Mandiri',
    subtitle: 'Latihan inisiatif percakapan, penyampaian gagasan, dan kepercayaan diri praktis.',
    src: '/assets/flipbooks/kelas-mandiri.html',
  },
  UTAMA: {
    title: 'Flipbook Interaktif · Level Utama',
    subtitle: 'Membangun koneksi sosial, alur dialog yang hangat, dan adaptabilitas.',
    src: '/assets/flipbooks/kelas-utama.html',
  },
  MENTOR: {
    title: 'Flipbook Interaktif · Level Mentor',
    subtitle: 'Persuasi etis, pengelolaan konflik, dan komunikasi tim strategis.',
    src: '/assets/flipbooks/kelas-mentor.html',
  },
  PERUMUS: {
    title: 'Flipbook Interaktif · Level Perumus',
    subtitle: 'Komunikasi publik, pendampingan, dan kepemimpinan komunikasi.',
    src: '/assets/flipbooks/kelas-perumus.html',
  },
};

export function LevelFlipbook({ level }: { level: LevelCode }) {
  const book = BOOKS[level] ?? BOOKS.PEMULA;
  const st = LEVEL_STYLE[level] ?? LEVEL_STYLE.PEMULA;
  const [reloadKey, setReloadKey] = useState(0);
  const [expanded, setExpanded] = useState(false);

  return (
    <Panel className={`${st.border} ${st.bg} space-y-3`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <BookOpen className={`h-4 w-4 shrink-0 ${st.text}`} aria-hidden="true" />
            <h3 className="font-display text-sm font-semibold text-white">
              {book.title}
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-300">{book.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex min-h-[32px] items-center rounded-lg border border-slate-700 bg-[#091122] px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-slate-500 hover:text-white"
          >
            {expanded ? 'Ukuran normal' : 'Perbesar'}
          </button>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label={`Muat ulang flipbook ${displayLevelName(level)}`}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-700 bg-[#091122] px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-slate-500 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Muat ulang</span>
          </button>
          <a
            href={book.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-slate-700 bg-[#091122] px-2.5 py-1 text-[11px] font-medium text-sky-300 hover:border-sky-400/60 hover:text-sky-200"
          >
            <span>Tab baru</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#070D1A]">
        <iframe
          key={`${level}-${reloadKey}`}
          src={book.src}
          title={book.title}
          loading="lazy"
          className={`w-full border-0 transition-all ${expanded ? 'h-[620px]' : 'h-[420px]'}`}
        />
      </div>
    </Panel>
  );
}