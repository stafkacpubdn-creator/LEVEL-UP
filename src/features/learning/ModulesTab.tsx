import { displayLevelName } from '../../content/levelDisplay';
import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { RUBRIC_ANCHORS, RUBRIC_GENERAL, getLevel } from '../../content/levels';
import { MIN_REFLECTION_CHARS } from '../../engine/config';
import type { LearningApi } from '../../state/useLearningProgress';
import type { LevelCode } from '../../types/levelup';
import type { LearningModule, RatedBy, RubricLevel } from '../../types/learning';
import { GhostButton, LEVEL_STYLE, Notice, Panel, PrimaryButton, SectionTitle, nowIso } from './ui';
import { LevelFlipbook } from './LevelFlipbook';

export function ModulesTab({ level, api }: { level: LevelCode; api: LearningApi }) {
  const def = getLevel(level);
  const lp = api.progress.levels[level];
  const [openId, setOpenId] = useState<string | null>(null);
  const st = LEVEL_STYLE[level];
  const open = def.modules.find((m) => m.id === openId) ?? null;

  useEffect(() => setOpenId(null), [level]);

  if (open) return <ModuleDetail key={open.id} module={open} level={level} api={api} onBack={() => setOpenId(null)} />;

  return (
    <div className="space-y-4">
      <LevelFlipbook level={level} />
      <p className="text-xs text-slate-400">
        Siklus belajar: Temukan, Pahami, Latih, Simulasikan, Terapkan, Refleksikan, Bertumbuh. Buka satu modul, coba praktiknya, lalu tulis refleksi.
      </p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {def.modules.map((m) => {
          const prog = lp.modules[m.id];
          const rated = lp.practice[m.id];
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setOpenId(m.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-sky-400 ${prog?.done ? `${st.border} ${st.bg}` : 'border-slate-800 bg-[#0D182E]'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-mono-tabular text-xs font-semibold ${st.text}`}>{m.id}</span>
                {prog?.done ? <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-label="Selesai" /> : <Circle className="h-4 w-4 text-slate-600" aria-label="Belum selesai" />}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{m.title}</div>
              <div className="mt-1 text-[11px] text-slate-400">
                Praktik: {m.practice.title}
              </div>
              <div className="mt-2 text-[11px] text-slate-500">
                {rated ? `Dinilai: ${RUBRIC_GENERAL[rated.rating].name}` : 'Praktik belum dinilai'}
              </div>
            </button>
          );
        })}
      </div>
      <Panel>
        <SectionTitle sub={def.finalChallenge.note}>{def.finalChallenge.title}</SectionTitle>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {def.finalChallenge.evidence.map((e) => (
            <li key={e} className="rounded-lg border border-slate-700 bg-[#091122] px-2.5 py-1 text-[11px] text-slate-300">{e}</li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

function ModuleDetail({ module: m, level, api, onBack }: { module: LearningModule; level: LevelCode; api: LearningApi; onBack: () => void }) {
  const def = getLevel(level);
  const lp = api.progress.levels[level];
  const prog = lp.modules[m.id] ?? { done: false, reflection: '' };
  const rated = lp.practice[m.id];
  const anchors = RUBRIC_ANCHORS[def.rubricGroup];
  const [rating, setRating] = useState<RubricLevel | null>(rated?.rating ?? null);
  const [note, setNote] = useState(rated?.note ?? '');
  const [ratedBy, setRatedBy] = useState<RatedBy>(rated?.ratedBy ?? 'self');
  const [reflection, setReflection] = useState(prog.reflection);
  const [saved, setSaved] = useState<'' | 'rating' | 'reflection'>('');
  const st = LEVEL_STYLE[level];

  return (
    <div className="space-y-5">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Semua modul {displayLevelName(level)}
      </button>

      <div>
        <p className={`font-mono-tabular text-xs font-semibold ${st.text}`}>{m.id}</p>
        <h3 className="font-display text-xl font-semibold text-white">{m.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.hook}</p>
      </div>

      <Panel>
        <SectionTitle>Pahami</SectionTitle>
        <ul className="mt-2.5 space-y-2 text-sm text-slate-200">
          {m.keyPoints.map((k) => (<li key={k} className="flex gap-2"><span className={st.text} aria-hidden="true">•</span><span>{k}</span></li>))}
        </ul>
      </Panel>

      <Panel>
        <SectionTitle sub={m.example.setting}>Contoh situasi</SectionTitle>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-[#091122] p-3 text-xs"><div className="font-semibold text-amber-300">Kurang efektif</div><p className="mt-1 italic text-slate-300">{m.example.lessEffective}</p></div>
          <div className="rounded-lg bg-[#091122] p-3 text-xs"><div className="font-semibold text-emerald-300">Lebih efektif</div><p className="mt-1 italic text-slate-300">{m.example.moreEffective}</p></div>
        </div>
      </Panel>

      <Panel>
        <SectionTitle sub={`Bukti yang disarankan: ${m.practice.evidenceHint}`}>Latih: {m.practice.title}</SectionTitle>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-200">
          {m.practice.steps.map((s) => (<li key={s}>{s}</li>))}
        </ol>

        <fieldset className="mt-5">
          <legend className="text-xs font-medium text-slate-200">Nilai praktikmu (rubrik 4 anchor)</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {([1, 2, 3, 4] as RubricLevel[]).map((r) => (
              <label key={r} className={`cursor-pointer rounded-xl border p-3 text-xs transition-colors ${rating === r ? `${st.border} ${st.bg}` : 'border-slate-800 bg-[#091122] hover:border-slate-600'}`}>
                <input type="radio" name={`rate-${m.id}`} className="sr-only" checked={rating === r} onChange={() => { setRating(r); setSaved(''); }} />
                <div className="font-semibold text-white">L{r} · {RUBRIC_GENERAL[r].name}</div>
                <div className="mt-1 text-slate-400">{anchors[r]}</div>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor={`note-${m.id}`} className="text-xs font-medium text-slate-200">Catatan bukti</label>
            <textarea id={`note-${m.id}`} rows={3} value={note} onChange={(e) => { setNote(e.target.value); setSaved(''); }} placeholder="Apa yang kamu lakukan dan apa hasilnya? (tanpa data sensitif orang lain)" className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#091122] p-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none" />
          </div>
          <div>
            <label htmlFor={`by-${m.id}`} className="text-xs font-medium text-slate-200">Dinilai oleh</label>
            <select id={`by-${m.id}`} value={ratedBy} onChange={(e) => { setRatedBy(e.target.value as RatedBy); setSaved(''); }} className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#091122] p-2.5 text-sm text-white focus:border-sky-400 focus:outline-none">
              <option value="self">Diri sendiri</option>
              <option value="peer">Teman (peer)</option>
              <option value="facilitator">Fasilitator</option>
            </select>
            <p className="mt-1.5 text-[11px] text-slate-500">Penilaian oleh orang lain membuat bukti lebih kuat.</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <PrimaryButton level={level} disabled={!rating} onClick={() => { if (rating) { api.send({ type: 'practice/rate', level, moduleId: m.id, rating, note, ratedBy, now: nowIso() }); setSaved('rating'); } }}>Simpan penilaian</PrimaryButton>
          {saved === 'rating' && <span className="text-xs text-emerald-300">Tersimpan di perangkat ini.</span>}
        </div>
      </Panel>

      <Panel>
        <label htmlFor={`ref-${m.id}`} className="text-sm font-semibold text-white">Refleksi</label>
        <p className="mt-1 text-xs text-slate-300">{m.reflectionPrompt}</p>
        <textarea id={`ref-${m.id}`} rows={4} value={reflection} onChange={(e) => { setReflection(e.target.value); setSaved(''); }} placeholder="Tulis dengan jujur. Catatan ini privat dan tersimpan hanya di browser ini." className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#091122] p-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none" />
        <div className="mt-2.5 flex flex-wrap items-center gap-3">
          <GhostButton onClick={() => { api.send({ type: 'module/reflect', level, moduleId: m.id, text: reflection }); setSaved('reflection'); }}>Simpan refleksi</GhostButton>
          <span className="text-[11px] text-slate-500">{reflection.trim().length}/{MIN_REFLECTION_CHARS} karakter minimal untuk dihitung di gate</span>
          {saved === 'reflection' && <span className="text-xs text-emerald-300">Tersimpan.</span>}
        </div>
      </Panel>

      <Panel className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{prog.done ? 'Modul ditandai selesai' : 'Sudah mencoba praktiknya?'}</p>
          <p className="text-xs text-slate-400">Menandai selesai tidak mengunci apa pun. Kamu bisa kembali kapan saja.</p>
        </div>
        <PrimaryButton level={level} onClick={() => api.send({ type: 'module/done', level, moduleId: m.id, done: !prog.done, now: nowIso() })}>
          {prog.done ? 'Batalkan tanda selesai' : 'Tandai selesai'}
        </PrimaryButton>
      </Panel>
      <Notice>Konten modul ini adalah draf untuk ditinjau trainer atau ahli materi sebelum dipakai peserta sungguhan.</Notice>
    </div>
  );
}

