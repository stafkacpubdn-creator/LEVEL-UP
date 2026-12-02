import { displayLevelName } from '../../content/levelDisplay';
import { ARCHETYPES, EQ_DIMENSIONS, MODULE_BY_ID } from '../../content/levels';
import { knowledgeForLevel } from '../../content/questions/knowledge';
import { analysisForAttempt, baselineAttempt, completedAttempts } from '../../state/selectors';
import { compareAnalyses } from '../../engine/analysis';
import { ASSESSMENT_WEIGHTS } from '../../engine/config';
import type { WeightKey } from '../../engine/config';
import type { LearningApi } from '../../state/useLearningProgress';
import type { LevelCode } from '../../types/levelup';
import { LEVEL_STYLE, Notice, Panel, PrimaryButton, ScoreBar, SectionTitle } from './ui';

const SECTION_LABEL: Record<WeightKey, string> = {
  knowledge: 'Knowledge', self: 'Self-Assessment', eq: 'EQ', archetype: 'Archetype',
  performance: 'Performa praktik', mentoring: 'Mentoring', impact: 'Impact',
};

export function ResultsTab({ level, api, onGoAssessment, onGoHabit }: { level: LevelCode; api: LearningApi; onGoAssessment: () => void; onGoHabit: () => void }) {
  const lp = api.progress.levels[level];
  const done = completedAttempts(lp);
  const st = LEVEL_STYLE[level];

  if (done.length === 0) {
    return (
      <Panel>
        <p className="text-sm text-slate-300">Hasil analisa muncul setelah kamu menyelesaikan asesmen level {displayLevelName(level)}.</p>
        <div className="mt-3"><PrimaryButton level={level} onClick={onGoAssessment}>Ke asesmen</PrimaryButton></div>
      </Panel>
    );
  }

  const latest = done[done.length - 1];
  const r = analysisForAttempt(lp, level, latest);
  const base = baselineAttempt(lp);
  const deltas = done.length > 1 && base ? compareAnalyses(analysisForAttempt(lp, level, base), r) : [];
  const weights = ASSESSMENT_WEIGHTS[level];
  const wrong = knowledgeForLevel(level).filter((k) => latest.answers.knowledge[k.id] !== k.correctIndex);

  return (
    <div className="space-y-5">
      <Panel className={`${st.border} ${st.bg}`}>
        <p className="text-xs text-slate-300">Skor indikatif pilot (bukan nilai kelulusan)</p>
        <div className="mt-1 flex items-end gap-3">
          <span className="font-display text-4xl font-semibold text-white">{r.composite.score === null ? '–' : Math.round(r.composite.score)}</span>
          <span className="pb-1 text-xs text-slate-400">dari 100 · cakupan data {r.composite.coverage}%</span>
        </div>
        <p className="mt-2 text-[11px] text-slate-400">Naik level ditentukan oleh bukti di tab Gate, bukan oleh skor ini. Bobot dan ambang adalah usulan pilot yang perlu ditinjau.</p>
      </Panel>

      {r.insights.length > 0 && (
        <Panel>
          <SectionTitle>Temuan utama</SectionTitle>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-200">
            {r.insights.map((t) => (<li key={t} className="flex gap-2"><span className={st.text} aria-hidden="true">•</span><span>{t}</span></li>))}
          </ul>
        </Panel>
      )}
      {r.cautions.length > 0 && (
        <Notice tone="warn"><ul className="space-y-1.5">{r.cautions.map((c) => <li key={c}>{c}</li>)}</ul></Notice>
      )}

      <Panel>
        <SectionTitle sub="Garis putih = target (perilaku muncul Sering sampai Hampir selalu).">Skor per komponen</SectionTitle>
        <div className="mt-3 space-y-3.5">
          {(Object.keys(weights) as WeightKey[]).map((k) => (
            <ScoreBar key={k} label={`${SECTION_LABEL[k]} (bobot ${weights[k]}%)`} value={r.sections[k]?.score ?? null} className={st.bar}
              hint={k === 'performance' && !r.sections.performance ? 'Nilai praktikmu di tab Materi.' : undefined} />
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionTitle sub="Gabungan kuis, self-assessment, dan penilaian praktik per modul.">Peta kesenjangan per modul</SectionTitle>
        <div className="mt-3 space-y-3.5">
          {r.modules.map((m) => (
            <ScoreBar key={m.moduleId} label={`${m.moduleId} ${MODULE_BY_ID[m.moduleId].title}`} value={m.score} className={st.bar} />
          ))}
        </div>
        {r.priorityModules.length > 0 && <p className="mt-3 text-xs text-slate-400">Fokus Habit Quest: {r.priorityModules.join(', ')}.</p>}
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <SectionTitle sub="Potret kecenderungan saat ini, bukan label permanen.">Archetype komunikasi</SectionTitle>
          <div className="mt-3 space-y-3.5">
            {r.archetypes.map((a) => (<ScoreBar key={a.id} label={ARCHETYPES[a.id].name} value={a.answered ? a.score : null} className={st.bar} hint={ARCHETYPES[a.id].essence} />))}
          </div>
        </Panel>
        <Panel>
          <SectionTitle sub="Kerangka pengembangan, bukan diagnosis klinis.">Dimensi EQ</SectionTitle>
          <div className="mt-3 space-y-3.5">
            {r.eq.map((e) => (<ScoreBar key={e.id} label={EQ_DIMENSIONS[e.id].name} value={e.answered ? e.score : null} className={st.bar} hint={EQ_DIMENSIONS[e.id].essence} />))}
          </div>
        </Panel>
      </div>

      {deltas.length > 0 && (
        <Panel>
          <SectionTitle sub="Perbandingan asesmen pertama dengan yang terbaru.">Perubahan sejak baseline</SectionTitle>
          <ul className="mt-3 space-y-2 text-sm">
            {deltas.map((d) => (
              <li key={d.section} className="flex items-center justify-between gap-3 text-slate-200">
                <span>{SECTION_LABEL[d.section]}</span>
                <span className="font-mono-tabular text-xs text-slate-300">
                  {Math.round(d.before)} → {Math.round(d.after)} <strong className={d.delta >= 0 ? 'text-emerald-300' : 'text-amber-300'}>({d.delta >= 0 ? '+' : ''}{Math.round(d.delta)})</strong>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-slate-500">Penurunan tidak berarti gagal. Sering kali tanda kamu menilai diri lebih jujur.</p>
        </Panel>
      )}

      {wrong.length > 0 && (
        <Panel>
          <SectionTitle sub="Penjelasan untuk soal yang belum tepat.">Tinjau soal Knowledge</SectionTitle>
          <ul className="mt-3 space-y-3">
            {wrong.map((k) => (
              <li key={k.id} className="rounded-lg bg-[#091122] p-3 text-xs">
                <p className="text-slate-200">{k.question}</p>
                <p className="mt-1.5 text-emerald-300">Jawaban tepat: {k.options[k.correctIndex]}</p>
                <p className="mt-1 text-slate-400">{k.explanation}</p>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <div className="flex flex-wrap gap-2.5">
        <PrimaryButton level={level} onClick={onGoHabit}>Susun Habit Quest dari hasil ini</PrimaryButton>
      </div>
    </div>
  );
}
