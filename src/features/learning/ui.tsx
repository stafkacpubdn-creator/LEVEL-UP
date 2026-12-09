import type { ReactNode } from 'react';
import type { LevelCode } from '../../types/levelup';
import { DEVELOPING_SCORE, TARGET_SCORE } from '../../engine/config';

export const LEVEL_STYLE: Record<LevelCode, { text: string; border: string; bg: string; solid: string; bar: string }> = {
  PEMULA: { text: 'text-sky-300', border: 'border-sky-400/50', bg: 'bg-sky-500/10', solid: 'bg-sky-500 text-slate-950', bar: 'bg-sky-400' },
  MANDIRI: { text: 'text-emerald-300', border: 'border-emerald-400/50', bg: 'bg-emerald-500/10', solid: 'bg-emerald-500 text-slate-950', bar: 'bg-emerald-400' },
  UTAMA: { text: 'text-orange-300', border: 'border-orange-400/50', bg: 'bg-orange-500/10', solid: 'bg-orange-400 text-slate-950', bar: 'bg-orange-400' },
  MENTOR: { text: 'text-violet-300', border: 'border-violet-400/50', bg: 'bg-violet-500/10', solid: 'bg-violet-400 text-slate-950', bar: 'bg-violet-400' },
  PERUMUS: { text: 'text-amber-300', border: 'border-amber-400/50', bg: 'bg-amber-500/10', solid: 'bg-amber-400 text-slate-950', bar: 'bg-amber-400' },
};

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-slate-800 bg-[#0D182E] p-4 ${className}`}>{children}</div>;
}

export function Notice({ tone = 'info', children }: { tone?: 'info' | 'warn'; children: ReactNode }) {
  const cls = tone === 'warn' ? 'border-amber-400/25 bg-amber-500/10 text-amber-100' : 'border-sky-400/25 bg-sky-500/10 text-sky-100';
  return <div className={`rounded-xl border p-3.5 text-xs leading-relaxed ${cls}`}>{children}</div>;
}

export function PrimaryButton({ children, onClick, disabled, level }: { children: ReactNode; onClick?: () => void; disabled?: boolean; level?: LevelCode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-300 disabled:cursor-not-allowed disabled:opacity-45 ${
        level ? LEVEL_STYLE[level].solid : 'bg-sky-500 text-slate-950'
      } hover:brightness-110`}
    >
      {children}
    </button>
  );
}

export function GhostButton({ children, onClick, disabled }: { children: ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-[#0D182E] px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-sky-400 disabled:cursor-not-allowed disabled:opacity-45"
    >
      {children}
    </button>
  );
}

/** Score bar with a marker at the target (75 = "Sering" to "Hampir selalu"). Never relies on colour alone: shows the number. */
export function ScoreBar({ label, value, className = 'bg-sky-400', hint }: { label: string; value: number | null; className?: string; hint?: string }) {
  const v = value ?? 0;
  const band = value === null ? 'Belum ada data' : value >= TARGET_SCORE ? 'Sesuai target' : value >= DEVELOPING_SCORE ? 'Berkembang' : 'Prioritas latihan';
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-slate-200">{label}</span>
        <span className="font-mono-tabular text-slate-300">
          {value === null ? '–' : Math.round(value)} <span className="text-[10px] text-slate-500">· {band}</span>
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v)}
        className="relative mt-1 h-2 overflow-hidden rounded-full bg-slate-800"
      >
        <div className={`h-full rounded-full ${className}`} style={{ width: `${v}%` }} />
        <div className="absolute inset-y-0 w-px bg-white/60" style={{ left: `${TARGET_SCORE}%` }} aria-hidden="true" />
      </div>
      {hint && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
    </div>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold text-white">{children}</h3>
      {sub && <p className="mt-0.5 text-xs text-slate-400">{sub}</p>}
    </div>
  );
}

export const nowIso = () => new Date().toISOString();
export const newId = () => `att-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
