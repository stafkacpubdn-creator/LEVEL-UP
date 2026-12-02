import { displayLevelName } from '../../content/levelDisplay';
import { useMemo, useState } from 'react';
import { archetypeForLevel } from '../../content/questions/archetype';
import { eqForLevel } from '../../content/questions/eq';
import { knowledgeForLevel } from '../../content/questions/knowledge';
import { selfForLevel } from '../../content/questions/self';
import { LIKERT_LABELS } from '../../engine/config';
import { completedAttempts, openAttempt } from '../../state/selectors';
import type { LearningApi } from '../../state/useLearningProgress';
import type { LevelCode } from '../../types/levelup';
import type { AssessmentSectionId } from '../../types/learning';
import { LEVEL_STYLE, Notice, Panel, PrimaryButton, GhostButton, newId, nowIso } from './ui';

const SECTION_META: Record<AssessmentSectionId, { title: string; help: string }> = {
  self: { title: 'Self-Assessment', help: 'Seberapa sering perilaku ini muncul pada dirimu? Jawab sesuai kenyataan, bukan sesuai harapan.' },
  eq: { title: 'EQ Development Profile', help: 'Lima dimensi EQ. Ini kerangka pengembangan, bukan diagnosis.' },
  archetype: { title: 'Communication Archetype', help: 'Kecenderungan komunikasi saat ini. Bukan label permanen dan tidak ada tipe yang lebih baik.' },
  knowledge: { title: 'Knowledge Assessment', help: 'Pilih jawaban yang paling tepat. Penjelasan muncul di halaman hasil.' },
};
const PAGE = 5;

export function AssessmentTab({ level, api, onShowResults }: { level: LevelCode; api: LearningApi; onShowResults: () => void }) {
  const lp = api.progress.levels[level];
  const open = openAttempt(lp);
  const done = completedAttempts(lp);

  if (open) return <Runner level={level} api={api} attemptId={open.id} onFinished={onShowResults} />;

  return (
    <div className="space-y-4">
      <Panel>
        <h3 className="font-display text-base font-semibold text-white">
          {done.length === 0 ? `Asesmen baseline ${displayLevelName(level)}` : `Asesmen ulang ${displayLevelName(level)}`}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Empat bagian: Knowledge ({knowledgeForLevel(level).length} soal), Self-Assessment ({selfForLevel(level).length} butir), EQ ({eqForLevel(level).length} butir),
          dan Archetype ({archetypeForLevel(level).length} butir). Perkiraan 10–15 menit. Kamu bisa berhenti dan melanjutkan kapan saja.
        </p>
        <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
          <li>• Hasilnya dipakai untuk menyusun rencana Habit Quest yang menyesuaikan dirimu.</li>
          <li>• Tidak ada nilai lulus atau gagal. Ini peta untuk berkembang, bukan penilaian harga diri.</li>
          <li>• Jawabanmu privat dan tersimpan hanya di browser ini.</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <PrimaryButton level={level} onClick={() => api.send({ type: 'attempt/start', level, kind: done.length === 0 ? 'baseline' : 'reassessment', id: newId(), now: nowIso() })}>
            {done.length === 0 ? 'Mulai asesmen' : 'Mulai asesmen ulang'}
          </PrimaryButton>
          {done.length > 0 && <GhostButton onClick={onShowResults}>Lihat hasil terakhir</GhostButton>}
        </div>
      </Panel>
      <Notice tone="warn">Butir dan soal di sini adalah draf yang belum divalidasi. Skor bersifat indikatif untuk pilot dan bukan norma baku.</Notice>
    </div>
  );
}

function Runner({ level, api, attemptId, onFinished }: { level: LevelCode; api: LearningApi; attemptId: string; onFinished: () => void }) {
  const attempt = api.progress.levels[level].attempts.find((a) => a.id === attemptId)!;
  const st = LEVEL_STYLE[level];

  const flat = useMemo(() => {
    const out: Array<{ section: AssessmentSectionId; id: string }> = [];
    selfForLevel(level).forEach((i) => out.push({ section: 'self', id: i.id }));
    eqForLevel(level).forEach((i) => out.push({ section: 'eq', id: i.id }));
    archetypeForLevel(level).forEach((i) => out.push({ section: 'archetype', id: i.id }));
    knowledgeForLevel(level).forEach((i) => out.push({ section: 'knowledge', id: i.id }));
    return out;
  }, [level]);

  const answered = (e: { section: AssessmentSectionId; id: string }) => e.id in attempt.answers[e.section];
  const answeredCount = flat.filter(answered).length;
  const firstOpen = Math.max(0, flat.findIndex((e) => !answered(e)));
  const [page, setPage] = useState(Math.floor(firstOpen / PAGE));
  const pages = Math.ceil(flat.length / PAGE);
  const slice = flat.slice(page * PAGE, page * PAGE + PAGE);
  const pageDone = slice.every(answered);
  const allDone = answeredCount === flat.length;

  const lookup = useMemo(() => {
    const m = new Map<string, { text: string; options?: string[] }>();
    selfForLevel(level).forEach((i) => m.set(i.id, { text: i.text }));
    eqForLevel(level).forEach((i) => m.set(i.id, { text: i.text }));
    archetypeForLevel(level).forEach((i) => m.set(i.id, { text: i.text }));
    knowledgeForLevel(level).forEach((i) => m.set(i.id, { text: i.question, options: i.options }));
    return m;
  }, [level]);

  const answer = (section: AssessmentSectionId, itemId: string, value: number) => api.send({ type: 'attempt/answer', level, attemptId, section, itemId, value });
  let lastSection: AssessmentSectionId | null = null;

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>{answeredCount}/{flat.length} terjawab</span>
          <span>Halaman {page + 1} dari {pages}</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800" role="progressbar" aria-valuemin={0} aria-valuemax={flat.length} aria-valuenow={answeredCount} aria-label="Kemajuan asesmen">
          <div className={`h-full ${st.bar}`} style={{ width: `${(answeredCount / flat.length) * 100}%` }} />
        </div>
      </div>

      {slice.map((entry) => {
        const meta = SECTION_META[entry.section];
        const header = lastSection !== entry.section;
        lastSection = entry.section;
        const item = lookup.get(entry.id)!;
        const current = attempt.answers[entry.section][entry.id];
        return (
          <div key={entry.id}>
            {header && (
              <div className="mb-2">
                <p className={`text-xs font-semibold ${st.text}`}>{meta.title}</p>
                <p className="text-[11px] text-slate-400">{meta.help}</p>
              </div>
            )}
            <Panel>
              <p className="text-sm text-white">{item.text}</p>
              {entry.section === 'knowledge' ? (
                <div role="radiogroup" aria-label={item.text} className="mt-3 space-y-2">
                  {item.options!.map((opt, idx) => (
                    <button key={opt} type="button" role="radio" aria-checked={current === idx} onClick={() => answer('knowledge', entry.id, idx)}
                      className={`w-full rounded-xl border p-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${current === idx ? `${st.border} ${st.bg} text-white` : 'border-slate-800 bg-[#091122] text-slate-200 hover:border-slate-600'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              ) : (
                <div role="radiogroup" aria-label={item.text} className="mt-3 grid grid-cols-5 gap-1.5">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button key={v} type="button" role="radio" aria-checked={current === v} aria-label={`${v} - ${LIKERT_LABELS[v - 1]}`} onClick={() => answer(entry.section, entry.id, v)}
                      className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-1 py-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${current === v ? `${st.border} ${st.bg} text-white` : 'border-slate-800 bg-[#091122] text-slate-300 hover:border-slate-600'}`}>
                      <span className="font-mono-tabular text-sm font-semibold">{v}</span>
                      <span className="mt-0.5 text-[9px] leading-tight text-slate-400">{LIKERT_LABELS[v - 1]}</span>
                    </button>
                  ))}
                </div>
              )}
            </Panel>
          </div>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <GhostButton disabled={page === 0} onClick={() => { setPage(page - 1); window.scrollTo?.({ top: 0 }); }}>Sebelumnya</GhostButton>
        {page < pages - 1 ? (
          <PrimaryButton level={level} disabled={!pageDone} onClick={() => setPage(page + 1)}>Lanjut</PrimaryButton>
        ) : (
          <PrimaryButton level={level} disabled={!allDone} onClick={() => { api.send({ type: 'attempt/complete', level, attemptId, now: nowIso() }); onFinished(); }}>
            Selesai dan lihat hasil
          </PrimaryButton>
        )}
      </div>
      {!pageDone && <p className="text-[11px] text-slate-500">Jawab semua butir di halaman ini untuk melanjutkan. Jawabanmu tersimpan otomatis.</p>}
    </div>
  );
}
