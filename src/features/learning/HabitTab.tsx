import { displayLevelName } from '../../content/levelDisplay';
import { useMemo, useState } from 'react';
import { getLevel } from '../../content/levels';
import { HABIT_DAYS } from '../../engine/config';
import { INTENSITY_META, EMPTY_SNAPSHOT, evaluateAdaptation, generatePlan, habitSummary, snapshotFromAnalysis, suggestIntensity, todayIso } from '../../engine/habit';
import { analysisFor, completedAttempts } from '../../state/selectors';
import type { LearningApi } from '../../state/useLearningProgress';
import type { LevelCode } from '../../types/levelup';
import type { CheckinDifficulty, CheckinStatus, HabitIntensity } from '../../types/learning';
import { GhostButton, LEVEL_STYLE, Notice, Panel, PrimaryButton, SectionTitle, nowIso } from './ui';

const INTENSITIES: HabitIntensity[] = ['ringan', 'standar', 'tantangan'];

export function HabitTab({ level, api, onGoAssessment }: { level: LevelCode; api: LearningApi; onGoAssessment: () => void }) {
  const lp = api.progress.levels[level];
  const habit = lp.habit;
  const analysis = useMemo(() => analysisFor(api.progress, level), [api.progress, level]);
  const hasAssessment = completedAttempts(lp).length > 0;
  const suggested = suggestIntensity(hasAssessment ? analysis.composite.score : null);
  const [chosen, setChosen] = useState<HabitIntensity>(suggested);

  if (!habit) {
    const snap = hasAssessment ? snapshotFromAnalysis(analysis) : EMPTY_SNAPSHOT;
    const preview = generatePlan(level, snap, chosen);
    return (
      <div className="space-y-4">
        <Panel>
          <h3 className="font-display text-base font-semibold text-white">Habit Quest 21 Hari · {displayLevelName(level)}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Tiga minggu latihan kecil yang disusun dari hasil asesmenmu. Tidak ada hukuman: hari yang terlewat bisa dikejar, dan XP tidak pernah berkurang.
          </p>
          {!hasAssessment && (
            <div className="mt-3"><Notice tone="warn">Kamu belum mengisi asesmen, jadi rencana memakai urutan standar. Dengan asesmen, fokus latihan akan menyesuaikan dirimu.
              <div className="mt-2"><GhostButton onClick={onGoAssessment}>Isi asesmen dulu</GhostButton></div></Notice></div>
          )}
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-200">Pilih intensitas{hasAssessment && ` (saran: ${INTENSITY_META[suggested].label})`}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Intensitas Habit Quest">
              {INTENSITIES.map((i) => (
                <button key={i} type="button" role="radio" aria-checked={chosen === i} onClick={() => setChosen(i)}
                  className={`rounded-xl border p-3 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${chosen === i ? `${LEVEL_STYLE[level].border} ${LEVEL_STYLE[level].bg}` : 'border-slate-800 bg-[#091122] hover:border-slate-600'}`}>
                  <div className="font-semibold text-white">{INTENSITY_META[i].label} · ±{INTENSITY_META[i].minutes} menit</div>
                  <div className="mt-1 text-slate-400">{INTENSITY_META[i].description}</div>
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-4 space-y-1 text-xs text-slate-400">{preview.rationale.map((t) => <li key={t}>• {t}</li>)}</ul>
          <div className="mt-4">
            <PrimaryButton level={level} onClick={() => api.send({ type: 'habit/start', level, today: todayIso(), intensity: chosen, manual: chosen !== suggested, snapshot: snap, attemptId: hasAssessment ? analysis.attemptId : null })}>
              Mulai hari ini
            </PrimaryButton>
          </div>
        </Panel>
      </div>
    );
  }

  return <ActivePlan level={level} api={api} onGoAssessment={onGoAssessment} />;
}

function ActivePlan({ level, api, onGoAssessment }: { level: LevelCode; api: LearningApi; onGoAssessment: () => void }) {
  const habit = api.progress.levels[level].habit!;
  const today = todayIso();
  const summary = habitSummary(habit, today);
  const plan = useMemo(() => generatePlan(level, habit.snapshot, habit.intensity), [level, habit.snapshot, habit.intensity]);
  const adapt = evaluateAdaptation(habit, today);
  const [selected, setSelected] = useState(summary.currentDay);
  const [showWhy, setShowWhy] = useState(false);
  const st = LEVEL_STYLE[level];
  const day = plan.days[selected - 1];
  const existing = habit.checkins[selected];
  const [status, setStatus] = useState<CheckinStatus>(existing?.status ?? 'done');
  const [difficulty, setDifficulty] = useState<CheckinDifficulty>(existing?.difficulty ?? 'right');
  const [note, setNote] = useState(existing?.note ?? '');
  const [savedDay, setSavedDay] = useState<number | null>(null);
  const [confirmRestart, setConfirmRestart] = useState(false);

  const pick = (d: number) => {
    const c = habit.checkins[d];
    setSelected(d); setStatus(c?.status ?? 'done'); setDifficulty(c?.difficulty ?? 'right'); setNote(c?.note ?? ''); setSavedDay(null);
  };

  return (
    <div className="space-y-4">
      <Panel className={`${st.border} ${st.bg}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-300">Habit Quest {displayLevelName(level)} · Hari ke-{summary.currentDay} dari {HABIT_DAYS}</p>
            <p className="mt-0.5 text-sm text-white"><strong>{summary.logged}</strong> hari tercatat ({summary.done} selesai, {summary.partial} sebagian)</p>
          </div>
          <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Ubah intensitas">
            {INTENSITIES.map((i) => (
              <button key={i} type="button" role="radio" aria-checked={habit.intensity === i} onClick={() => api.send({ type: 'habit/intensity', level, intensity: i })}
                className={`min-h-[34px] rounded-lg border px-2.5 text-[11px] font-medium ${habit.intensity === i ? st.solid : 'border-slate-700 text-slate-300 hover:border-slate-500'}`}>
                {INTENSITY_META[i].label}
              </button>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => setShowWhy((v) => !v)} className="mt-2 text-[11px] text-slate-400 underline">{showWhy ? 'Sembunyikan' : 'Mengapa rencana ini?'}</button>
        {showWhy && <ul className="mt-1.5 space-y-1 text-xs text-slate-300">{plan.rationale.map((t) => <li key={t}>• {t}</li>)}</ul>}
      </Panel>

      {adapt.enoughData && adapt.recommendation !== 'tetap' && (
        <Notice>
          {adapt.message}
          <div className="mt-2 flex gap-2">
            <GhostButton onClick={() => api.send({ type: 'habit/intensity', level, intensity: adapt.suggested })}>Terapkan saran</GhostButton>
          </div>
        </Notice>
      )}
      {adapt.enoughData && adapt.recommendation === 'tetap' && <p className="text-xs text-slate-400">{adapt.message}</p>}

      {summary.cycleOver && (
        <Notice>
          Tiga minggu sudah berlalu. Langkah berikutnya: asesmen ulang untuk melihat perubahanmu, lalu mulai siklus baru yang disesuaikan.
          <div className="mt-2 flex flex-wrap gap-2">
            <GhostButton onClick={onGoAssessment}>Asesmen ulang</GhostButton>
            <GhostButton onClick={() => setConfirmRestart(true)}>Mulai siklus baru</GhostButton>
          </div>
        </Notice>
      )}

      <div>
        <p className="mb-2 text-xs font-medium text-slate-200">Peta 21 hari</p>
        <div className="grid grid-cols-7 gap-1.5">
          {plan.days.map((d) => {
            const c = habit.checkins[d.day];
            const future = d.day > summary.currentDay;
            const isSel = d.day === selected;
            const label = `Hari ${d.day}${c ? (c.status === 'done' ? ', selesai' : ', sebagian') : future ? ', belum tiba' : ', belum dicatat'}`;
            return (
              <button key={d.day} type="button" disabled={future} aria-label={label} aria-pressed={isSel} onClick={() => pick(d.day)}
                className={`flex min-h-[44px] flex-col items-center justify-center rounded-lg border text-xs transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 disabled:opacity-35 ${
                  isSel ? 'border-white' : 'border-slate-800'} ${c?.status === 'done' ? `${st.bar} text-slate-950` : c ? 'bg-slate-600/50 text-white' : 'bg-[#0D182E] text-slate-300'}`}>
                <span className="font-mono-tabular font-semibold">{d.day}</span>
                <span className="text-[9px]">{c ? (c.status === 'done' ? '✓' : '½') : d.day === summary.currentDay ? 'hari ini' : d.kind === 'review' ? 'tinjau' : ''}</span>
              </button>
            );
          })}
        </div>
        {summary.catchUpDays.length > 0 && (
          <p className="mt-2 text-[11px] text-slate-400">Hari yang bisa dikejar kapan saja tanpa penalti: {summary.catchUpDays.join(', ')}.</p>
        )}
      </div>

      {day && (
        <Panel>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={`text-xs font-semibold ${st.text}`}>Hari {day.day} · {day.phaseName}</p>
            <p className="text-[11px] text-slate-400">{day.phaseSummary}</p>
          </div>
          <h3 className="mt-1 font-display text-base font-semibold text-white">{day.headline}</h3>

          {day.mode === 'mini' && day.micro ? (
            <>
              <p className="mt-2 text-[11px] font-medium text-emerald-300">Misi mini · ±{day.minutes} menit</p>
              <p className="text-sm leading-relaxed text-slate-100">{day.micro}</p>
              <p className="mt-2 text-[11px] text-slate-400">Jika ada waktu: {day.core}</p>
            </>
          ) : (
            <>
              <p className="mt-2 text-[11px] font-medium text-emerald-300">Misi utama · ±{day.minutes} menit</p>
              <p className="text-sm leading-relaxed text-slate-100">{day.core}</p>
              {day.micro && <p className="mt-2 text-xs text-slate-300"><strong className="text-sky-300">Micro-habit (2 menit):</strong> {day.micro}</p>}
            </>
          )}
          {day.stretch && <p className="mt-2 text-xs text-slate-300"><strong className="text-amber-300">Tantangan keluar zona nyaman:</strong> {day.stretch}</p>}
          {day.eqBoost && <p className="mt-2 text-xs text-slate-300"><strong className="text-violet-300">Booster EQ:</strong> {day.eqBoost}</p>}
          {day.styleTip && <p className="mt-2 text-xs text-slate-400">Gaya latihan untukmu: {day.styleTip}</p>}

          <div className="mt-4 border-t border-slate-800 pt-4">
            <p className="text-xs font-medium text-slate-200">Check-in hari {day.day}{summary.catchUpDays.includes(day.day) ? ' (mengejar)' : ''}</p>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Status">
              {([['done', 'Selesai'], ['partial', 'Sebagian']] as const).map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={status === v} onClick={() => setStatus(v)} className={`min-h-[38px] rounded-xl border px-3.5 text-xs font-medium ${status === v ? `${st.border} ${st.bg} text-white` : 'border-slate-700 text-slate-300'}`}>{l}</button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Tingkat kesulitan">
              {([['easy', 'Terasa mudah'], ['right', 'Pas'], ['hard', 'Berat']] as const).map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={difficulty === v} onClick={() => setDifficulty(v)} className={`min-h-[38px] rounded-xl border px-3.5 text-xs font-medium ${difficulty === v ? `${st.border} ${st.bg} text-white` : 'border-slate-700 text-slate-300'}`}>{l}</button>
              ))}
            </div>
            <label htmlFor="habit-note" className="sr-only">Catatan singkat</label>
            <textarea id="habit-note" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Catatan singkat (opsional, privat)" className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#091122] p-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none" />
            <div className="mt-2.5 flex items-center gap-3">
              <PrimaryButton level={level} onClick={() => { api.send({ type: 'habit/checkin', level, day: selected, status, difficulty, note, today, now: nowIso() }); setSavedDay(selected); }}>
                {existing ? 'Perbarui check-in' : 'Simpan check-in'}
              </PrimaryButton>
              {savedDay === selected && <span className="text-xs text-emerald-300">Tercatat. Terima kasih sudah berlatih.</span>}
            </div>
          </div>
        </Panel>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 pt-3">
        {!confirmRestart ? (
          <button type="button" onClick={() => setConfirmRestart(true)} className="text-[11px] text-slate-500 underline hover:text-slate-300">Mulai siklus baru</button>
        ) : (
          <>
            <span className="text-xs text-slate-300">Siklus ini akan ditutup. XP yang sudah diraih tetap ada.</span>
            <GhostButton onClick={() => { api.send({ type: 'habit/end', level }); setConfirmRestart(false); }}>Ya, mulai baru</GhostButton>
            <GhostButton onClick={() => setConfirmRestart(false)}>Batal</GhostButton>
          </>
        )}
      </div>
      <p className="text-[11px] text-slate-500">Rencana {displayLevelName(level)} disusun dari hasil asesmen saat siklus dimulai. Catatan dan check-in hanya tersimpan di browser ini.</p>
    </div>
  );
}
