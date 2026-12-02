import { useRef, useState } from 'react';
import { Download, Eye, EyeOff, Lock, RotateCcw, Upload, X } from 'lucide-react';
import { MISSION_MATERIALS } from '../../data/missionMaterials';
import { LEVELS, getLevel } from '../../content/levels';
import { displayLevelName } from '../../content/levelDisplay';
import { isLevelAccessible, modulesDoneCount, totalXp } from '../../state/selectors';
import { useLearningProgress, type LearningApi } from '../../state/useLearningProgress';
import type { LevelCode } from '../../types/levelup';
import { AssessmentTab } from './AssessmentTab';
import { GateTab } from './GateTab';
import { HabitTab } from './HabitTab';
import { ModulesTab } from './ModulesTab';
import { ResultsTab } from './ResultsTab';
import { GhostButton, LEVEL_STYLE, Notice, Panel, SectionTitle } from './ui';

type Tab = 'modules' | 'assessment' | 'results' | 'habit' | 'gate' | 'mission';

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'modules', label: 'Materi' },
  { id: 'assessment', label: 'Asesmen' },
  { id: 'results', label: 'Hasil' },
  { id: 'habit', label: 'Habit Quest' },
  { id: 'gate', label: 'Gate' },
  { id: 'mission', label: 'Materi Misi Pekabaran' },
];

interface LearningHubProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LearningHub({ isOpen, onClose }: LearningHubProps) {
  if (!isOpen) return null;
  return <HubInner onClose={onClose} />;
}

function HubInner({ onClose }: { onClose: () => void }) {
  const api = useLearningProgress();
  const [level, setLevel] = useState<LevelCode>('BASIC');
  const [tab, setTab] = useState<Tab>('modules');
  const [dataMsg, setDataMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const def = getLevel(level);
  const st = LEVEL_STYLE[level];
  const accessible = isLevelAccessible(api.progress, level);

  const download = () => {
    const blob = new Blob([api.exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'levelup-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    setDataMsg('Data diunduh. Simpan file ini dengan aman karena memuat catatan pribadimu.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="hub-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
    >
      <div className="flex h-full w-full max-w-4xl flex-col border-l border-slate-800 bg-[#0A1324] text-slate-100 shadow-2xl animate-lu-enter">

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-amber-300">
              Pusat Belajar · Kurikulum, Asesmen & Habit Quest
            </p>

            <h2 id="hub-title" className="mt-1 font-display text-xl font-semibold text-white">
              LEVEL UP · Lima Level
            </h2>

            <p className="mt-0.5 text-xs text-slate-400">
              XP: <span className="font-mono-tabular text-slate-200">
                {totalXp(api.progress)}
              </span> (hanya bertambah, tidak pernah berkurang)
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Pusat Belajar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Level selector */}
        <div className="border-b border-slate-800 px-4 py-2.5 sm:px-6">
          <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Pilih level">
            {LEVELS.map((l) => {
              const ok = isLevelAccessible(api.progress, l.code);
              const active = l.code === level;

              return (
                <button
                  key={l.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setLevel(l.code);
                    setTab('modules');
                  }}
                  className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    active
                      ? `${LEVEL_STYLE[l.code].border} ${LEVEL_STYLE[l.code].bg} text-white`
                      : 'border-slate-800 bg-[#0D182E] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {!ok && <Lock className="h-3.5 w-3.5 text-slate-500" aria-label="Terkunci" />}
                  <span className="font-semibold">{l.order}. {displayLevelName(l.code)}</span>
                  <span className="hidden text-slate-400 sm:inline">
                    {modulesDoneCount(api.progress.levels[l.code], l.code)}/6
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="mb-4">
            <p className={`text-xs font-semibold ${st.text}`}>
              {def.order > 3 ? 'KELAS KHUSUS PENGAJAR' : `KELAS ${def.order}`} · {def.stageEn.toUpperCase()}
            </p>

            <h3 className="font-display text-lg font-semibold text-white">
              {displayLevelName(def.code)} · {def.stage}
            </h3>

            <p className="mt-1 text-sm text-slate-300">{def.tagline}</p>

            <p className="mt-1 text-xs italic text-slate-400">
              "{def.guidingQuestion}" · Fokus: {def.focus} · Bukti utama: {def.mainEvidence}
            </p>
          </div>

          {!accessible ? (
            <LockedLevel level={level} api={api} />
          ) : (
            <>
              {/* Shortcuts */}
              <div className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
                {[
                  { label: 'Materi Kelas', icon: '📘', target: 'modules' as Tab },
                  { label: 'Asesmen & Hasil', icon: '📝', target: 'assessment' as Tab },
                  { label: 'Habit Tracker', icon: '🔁', target: 'habit' as Tab },
                  { label: 'Materi Misi Pekabaran', icon: '📚', target: 'mission' as Tab },
                ].map((s) => (
                  <button
                    key={s.target}
                    type="button"
                    onClick={() => setTab(s.target)}
                    className="min-h-[72px] rounded-xl border border-slate-700 bg-gradient-to-br from-[#12213b] to-[#0D182E] p-3 text-left text-sm font-semibold text-white hover:border-sky-400 focus-visible:outline-2 focus-visible:outline-sky-400"
                  >
                    <span className="block text-xl">{s.icon}</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              {/* Tabs */}
              <div
                className="mb-4 flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#0D182E] p-1"
                role="tablist"
                aria-label="Bagian level"
              >
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={`min-h-[36px] flex-1 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400 ${
                      tab === t.id
                        ? 'bg-sky-500 font-semibold text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              {tab === 'modules' && <ModulesTab level={level} api={api} />}

              {tab === 'assessment' && (
                <AssessmentTab
                  level={level}
                  api={api}
                  onShowResults={() => setTab('results')}
                />
              )}

              {tab === 'results' && (
                <ResultsTab
                  level={level}
                  api={api}
                  onGoAssessment={() => setTab('assessment')}
                  onGoHabit={() => setTab('habit')}
                />
              )}

              {tab === 'habit' && (
                <HabitTab
                  level={level}
                  api={api}
                  onGoAssessment={() => setTab('assessment')}
                />
              )}

              {tab === 'gate' && <GateTab level={level} api={api} />}

              {tab === 'mission' && (
                <MissionMaterials onBackToClass={() => setTab('modules')} />
              )}
            </>
          )}
        </div>

        {/* Data & preview controls */}
        <div className="border-t border-slate-800 px-5 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <GhostButton
              onClick={() =>
                api.send({
                  type: 'preview/set',
                  value: !api.progress.previewAllLevels,
                })
              }
            >
              {api.progress.previewAllLevels ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}

              {api.progress.previewAllLevels
                ? 'Matikan mode pratinjau level'
                : 'Mode pratinjau: buka semua level'}
            </GhostButton>

            <GhostButton onClick={download}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Ekspor
            </GhostButton>

            <GhostButton onClick={() => fileRef.current?.click()}>
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Impor
            </GhostButton>

            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="sr-only"
              aria-label="Impor data progres"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;

                setDataMsg(
                  api.importJson(await f.text())
                    ? 'Data berhasil diimpor.'
                    : 'File tidak valid, data tidak diubah.'
                );

                e.target.value = '';
              }}
            />

            {!confirmReset ? (
              <GhostButton onClick={() => setConfirmReset(true)}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset data
              </GhostButton>
            ) : (
              <>
                <span className="text-xs text-slate-300">
                  Hapus semua progres di perangkat ini?
                </span>

                <GhostButton
                  onClick={() => {
                    api.send({ type: 'reset' });
                    setConfirmReset(false);
                    setDataMsg('Data direset.');
                  }}
                >
                  Ya, hapus
                </GhostButton>

                <GhostButton onClick={() => setConfirmReset(false)}>
                  Batal
                </GhostButton>
              </>
            )}
          </div>

          <p className="mt-2 text-[11px] text-slate-500">
            {dataMsg ||
              'Data disimpan hanya di browser ini (demo, bukan penyimpanan aman). Mode pratinjau hanya membuka tampilan level, tidak mengubah gate.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MISSION MATERIALS LIBRARY & INTERNAL IMAGE VIEWER
========================================================= */

function MissionMaterials({
  onBackToClass,
}: {
  onBackToClass: () => void;
}) {
  const [selected, setSelected] = useState<(typeof MISSION_MATERIALS)[number] | null>(null);
  const [topic, setTopic] = useState<string | null>(null);

  const topics = Array.from(new Set(MISSION_MATERIALS.map((m) => m.topic)));

  return (
    <Panel>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <SectionTitle sub="Pilih topik untuk membuka materi asli.">
          Perpustakaan Materi Misi Pekabaran
        </SectionTitle>

        <GhostButton onClick={onBackToClass}>
          ← Kembali ke Materi Kelas
        </GhostButton>
      </div>

      {/* Internal viewer */}
      {selected ? (
        <div className="mt-4 space-y-3 rounded-xl border border-violet-500/30 bg-[#091122] p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-semibold text-white">{selected.file}</h3>

            <GhostButton onClick={() => setSelected(null)}>
              ← Kembali ke daftar materi
            </GhostButton>
          </div>

          <div className="overflow-hidden rounded-lg bg-black">
            <img
              src={`${import.meta.env.BASE_URL}${selected.path.slice(1)}`}
              alt={selected.file}
              className="mx-auto block h-auto max-h-[80vh] w-full object-contain"
            />
          </div>

          <p className="text-xs text-slate-400">{selected.topic}</p>
        </div>
      ) : (
        <>
          {/* Topic list */}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(topic === t ? null : t)}
                className="rounded-lg border border-slate-700 bg-[#091122] p-3 text-left text-sm text-white hover:border-violet-400"
              >
                {t}

                <span className="block text-xs text-slate-400">
                  {MISSION_MATERIALS.filter((m) => m.topic === t).length}
                  {' '}materi · klik untuk membuka
                </span>
              </button>
            ))}
          </div>

          {/* Selected topic materials */}
          {topic && (
            <div className="mt-4 space-y-3 rounded-xl border border-violet-500/30 bg-[#091122] p-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold text-white">{topic}</h3>

                <GhostButton onClick={() => setTopic(null)}>
                  ← Kembali ke topik
                </GhostButton>
              </div>

              {MISSION_MATERIALS.filter((m) => m.topic === topic).map((m, i) => (
                <button
                  key={`${m.path}-${i}`}
                  type="button"
                  onClick={() => setSelected(m)}
                  className="block w-full rounded-lg border border-slate-700 p-3 text-left text-sm text-sky-300 hover:border-violet-400 hover:bg-slate-800"
                >
                  📄 {m.file}

                  <span className="block text-xs text-slate-400">
                    Klik untuk menampilkan materi
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </Panel>
  );
}

/* =========================================================
   LOCKED LEVEL
========================================================= */

function LockedLevel({
  level,
  api,
}: {
  level: LevelCode;
  api: LearningApi;
}) {
  const prev = LEVELS.find((l) => l.order === getLevel(level).order - 1)!;

  return (
    <div className="space-y-3">
      <Notice>
        Level {displayLevelName(level)} terbuka setelah kamu melewati Progression Gate {displayLevelName(prev.code)} → {displayLevelName(level)} dengan bukti nyata. Sementara itu kamu bisa melihat isinya lewat mode pratinjau di bagian bawah.
      </Notice>

      <ul className="grid gap-2 sm:grid-cols-2">
        {getLevel(level).modules.map((m) => (
          <li
            key={m.id}
            className="rounded-xl border border-slate-800 bg-[#0D182E] p-3 text-xs text-slate-300"
          >
            <span className="font-mono-tabular font-semibold text-slate-400">
              {m.id}
            </span>{' '}
            {m.title}
          </li>
        ))}
      </ul>

      <p className="text-[11px] text-slate-500">
        XP saat ini {totalXp(api.progress)}. XP tidak membuka level.
      </p>
    </div>
  );
}