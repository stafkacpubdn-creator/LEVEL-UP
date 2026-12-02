import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Compass, RotateCcw, X } from 'lucide-react';
import {
  BASIC_HABIT_ARC_ILLUSTRATION,
  GAME_LEVELS,
  LEARNING_CYCLE_STEPS,
  SAMPLE_BASIC_QUEST,
} from '../../data/demoData';
import type { PlayerDrawerTab } from '../../types/levelup';

interface BasicPreviewDrawerProps {
  isOpen: boolean;
  activeTab: PlayerDrawerTab;
  onTabChange: (tab: PlayerDrawerTab) => void;
  onClose: () => void;
}

export function BasicPreviewDrawer({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
}: BasicPreviewDrawerProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [reflectionNote, setReflectionNote] = useState('');
  const [reflectionSavedLocal, setReflectionSavedLocal] = useState(false);

  if (!isOpen) return null;

  const basicLevel = GAME_LEVELS[0];
  const chosenOption =
    SAMPLE_BASIC_QUEST.options.find((opt) => opt.id === selectedOptionId) ?? null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="basic-preview-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
    >
      <div className="flex h-full w-full max-w-2xl flex-col border-l border-slate-800 bg-[#0A1324] text-slate-100 shadow-2xl animate-lu-enter">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-amber-300">
              Pratinjau Level 1 · Data Ilustrasi Fase 1
            </p>
            <h2 id="basic-preview-title" className="mt-1 font-display text-xl font-semibold text-white">
              {basicLevel.code} — {basicLevel.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">{basicLevel.subtitleId}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau PEMULA"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Tabs */}
        <div className="border-b border-slate-800 px-5 py-2.5 sm:px-6">
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#0D182E] p-1 border border-slate-800">
            {(
              [
                { id: 'overview', label: 'Ringkasan PEMULA' },
                { id: 'habit', label: 'Perjalanan 21 Hari (Contoh)' },
                { id: 'quest', label: 'Contoh Quest & Refleksi' },
              ] as { id: PlayerDrawerTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`min-h-[36px] flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-white">Tujuan Level PEMULA</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {basicLevel.summaryId} Kurikulum lengkap akan dikembangkan secara bertahap pada
                  fase berikutnya setelah peninjauan prototipe ini.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Fokus Kompetensi Dasar (Konsep Awal)
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {basicLevel.focusTopicsId.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-xl border border-slate-800 bg-[#0D182E] px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  Siklus Pembelajaran LEVEL UP
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Setiap aktivitas dirancang mengarah pada penerapan nyata dan refleksi—bukan
                  sekadar pengumpulan poin.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {LEARNING_CYCLE_STEPS.map((step, idx) => (
                    <div key={step.code} className="flex items-center gap-2">
                      <div className="rounded-lg border border-slate-700/80 bg-[#0F1C35] px-2.5 py-1.5">
                        <div className="text-[11px] font-semibold text-sky-300">{step.code}</div>
                        <div className="text-[11px] text-slate-300">{step.labelId}</div>
                      </div>
                      {idx < LEARNING_CYCLE_STEPS.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onTabChange('quest')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-sky-300"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Coba Contoh Quest Interaktif</span>
                </button>
                <button
                  type="button"
                  onClick={() => onTabChange('habit')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-700 bg-[#0D182E] px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <BookOpen className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span>Lihat Ilustrasi 21 Hari</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'habit' && (
            <div className="space-y-5">
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
                <strong className="font-semibold text-amber-200">DATA ILUSTRASI:</strong> Struktur
                21 hari di bawah ini adalah kerangka contoh konsep PEMULA. Tidak ada hukuman streak
                atau pengurangan XP jika peserta melewati hari tertentu—pemain selalu didukung untuk
                melanjutkan kembali.
              </div>

              <div className="space-y-4">
                {BASIC_HABIT_ARC_ILLUSTRATION.map((phase) => (
                  <div
                    key={phase.id}
                    className="rounded-xl border border-slate-800 bg-[#0D182E] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-white">
                        {phase.phaseTitle}
                      </h3>
                      <span className="font-mono-tabular text-xs text-sky-300">
                        {phase.dayRange}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300">{phase.focusSummary}</p>
                    <ul className="mt-3 space-y-1.5 border-t border-slate-800/80 pt-3">
                      {phase.sampleTopics.map((item) => (
                        <li key={item} className="text-xs text-slate-400">
                          · {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'quest' && (
            <div className="space-y-5">
              <div className="text-xs text-amber-300">
                CONTOH INTERAKSI FASE 1 · {SAMPLE_BASIC_QUEST.locationLabel}
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {SAMPLE_BASIC_QUEST.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {SAMPLE_BASIC_QUEST.context}
                </p>
              </div>

              {/* Fictional NPC Speech */}
              <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
                <div className="text-xs font-semibold text-sky-300">
                  {SAMPLE_BASIC_QUEST.npcName} · {SAMPLE_BASIC_QUEST.npcRole}
                </div>
                <p className="mt-2 text-sm italic leading-relaxed text-slate-100">
                  {SAMPLE_BASIC_QUEST.npcLine}
                </p>
              </div>

              {/* Choices */}
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-slate-300">
                  Pilih respons komunikasimu untuk melihat umpan balik simulasi fiktif:
                </p>
                {SAMPLE_BASIC_QUEST.options.map((opt) => {
                  const isChosen = selectedOptionId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                        isChosen
                          ? 'border-sky-400 bg-sky-500/15 text-white'
                          : 'border-slate-800 bg-[#0D182E] text-slate-200 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-[11px] font-medium text-sky-300">
                        {opt.approachLabel}
                      </div>
                      <div className="mt-1 text-sm leading-snug">{opt.choiceText}</div>
                    </button>
                  );
                })}
              </div>

              {/* Constructive Feedback */}
              {chosenOption && (
                <div className="space-y-3 rounded-xl border border-sky-400/30 bg-[#0F1C35] p-4 animate-lu-enter">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold text-sky-200">
                      {chosenOption.feedbackTitle}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSelectedOptionId(null)}
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Coba opsi lain</span>
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-200">
                    {chosenOption.interpretationNote}
                  </p>
                  <div className="grid gap-2 pt-1 sm:grid-cols-2">
                    <div className="rounded-lg bg-[#091122] p-3 text-xs">
                      <div className="font-semibold text-emerald-300">Yang Sudah Baik</div>
                      <p className="mt-1 text-slate-300">{chosenOption.whatWorked}</p>
                    </div>
                    <div className="rounded-lg bg-[#091122] p-3 text-xs">
                      <div className="font-semibold text-amber-300">Alternatif Pengembangan</div>
                      <p className="mt-1 text-slate-300">{chosenOption.alternativeTip}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Catatan: Respons ini merupakan simulasi fiktif untuk bahan refleksi, bukan
                    prediksi pasti perilaku orang nyata.
                  </p>
                </div>
              )}

              {/* Private Demo Reflection */}
              <div className="border-t border-slate-800 pt-4">
                <label
                  htmlFor="lu-sample-reflection"
                  className="block text-xs font-medium text-slate-200"
                >
                  {SAMPLE_BASIC_QUEST.reflectionPrompt}
                </label>
                <textarea
                  id="lu-sample-reflection"
                  rows={3}
                  value={reflectionNote}
                  onChange={(e) => {
                    setReflectionNote(e.target.value);
                    setReflectionSavedLocal(false);
                  }}
                  placeholder="Tulis catatan refleksi singkat (opsional, tidak dikirim ke server)..."
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#0D182E] p-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={!reflectionNote.trim()}
                    onClick={() => setReflectionSavedLocal(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-800 px-3.5 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span>Simpan di Sesi Lokal</span>
                  </button>
                  {reflectionSavedLocal && (
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tersimpan sementara di sesi browser ini (privat)</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
