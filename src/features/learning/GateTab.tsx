import { displayLevelName } from '../../content/levelDisplay';
import { CheckCircle2, Circle, Lock } from 'lucide-react';
import { getLevel } from '../../content/levels';
import { evaluateGate } from '../../engine/gate';
import { analysisFor } from '../../state/selectors';
import type { LearningApi } from '../../state/useLearningProgress';
import type { LevelCode } from '../../types/levelup';
import { LEVEL_STYLE, Notice, Panel, PrimaryButton, nowIso } from './ui';

export function GateTab({ level, api }: { level: LevelCode; api: LearningApi }) {
  const lp = api.progress.levels[level];
  const gate = evaluateGate(level, lp, analysisFor(api.progress, level));
  const st = LEVEL_STYLE[level];
  const claimed = !!lp.gateClaimedAt;

  return (
    <div className="space-y-4">
      <Panel className={`${st.border} ${st.bg}`}>
        <div className="flex items-center gap-2">
          <Lock className={`h-4 w-4 ${st.text}`} aria-hidden="true" />
          <h3 className="font-display text-base font-semibold text-white">
            Progression Gate: {gate.to ? `${displayLevelName(level)} → ${displayLevelName(gate.to)}` : `${displayLevelName(level)} selesai`}
          </h3>
        </div>
        <p className="mt-2 text-sm text-slate-300">
          {gate.metCount} dari {gate.blockingCount} syarat utama terpenuhi. Naik level karena bukti nyata, bukan karena poin, XP, atau streak.
        </p>
      </Panel>

      <ul className="space-y-2.5">
        {gate.requirements.map((r) => (
          <li key={r.id} className={`rounded-xl border p-3.5 ${r.met ? 'border-emerald-400/30 bg-emerald-500/5' : 'border-slate-800 bg-[#0D182E]'}`}>
            <div className="flex items-start gap-2.5">
              {r.met ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-label="Terpenuhi" /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" aria-label="Belum terpenuhi" />}
              <div className="min-w-0">
                <p className="text-sm font-medium text-white">{r.label}{r.advisory && <span className="ml-2 rounded bg-slate-700/60 px-1.5 py-0.5 text-[10px] font-normal text-slate-300">disarankan</span>}</p>
                <p className="mt-0.5 text-xs text-slate-400">{r.detail}</p>
                {!r.met && <p className="mt-1.5 text-xs text-sky-200">Langkah penguatan: {r.reinforcement}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {claimed ? (
        <Notice>{gate.to ? `Gate sudah kamu lewati. Level ${gate.to} terbuka.` : 'Selamat, kamu menyelesaikan seluruh perjalanan LEVEL UP.'}</Notice>
      ) : gate.met ? (
        <Panel className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-white">Semua syarat utama terpenuhi.</p>
          <PrimaryButton level={level} onClick={() => api.send({ type: 'gate/claim', level, now: nowIso() })}>
            {gate.to ? `Buka level ${gate.to}` : 'Selesaikan program'}
          </PrimaryButton>
        </Panel>
      ) : (
        <Notice>Belum memenuhi gate? Tidak apa-apa. Lakukan langkah penguatan di atas tanpa kehilangan XP dan tanpa hukuman, lalu kembali ke sini.</Notice>
      )}
      <Notice tone="warn">
        Pemeriksaan gate berjalan di perangkat ini dan bukan keamanan produksi. Ambang batas adalah default pilot yang perlu ditinjau ({displayLevelName(level)}).
      </Notice>
    </div>
  );
}
