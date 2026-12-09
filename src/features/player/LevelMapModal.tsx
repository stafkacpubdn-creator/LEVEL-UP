import { useState } from 'react';
import { CheckCircle2, Compass, Layers, Lock, Sparkles, X } from 'lucide-react';
import { displayLevelName } from '../../content/levelDisplay';
import { GAME_LEVELS, LEARNING_CYCLE_STEPS } from '../../data/demoData';
import type { GameLevelDefinition, LevelCode } from '../../types/levelup';

interface LevelMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBasicPreview: () => void;
  onOpenLearning?: (levelCode?: LevelCode) => void;
}

export function LevelMapModal({
  isOpen,
  onClose,
  onOpenBasicPreview,
  onOpenLearning,
}: LevelMapModalProps) {
  const [selectedLevel, setSelectedLevel] = useState<GameLevelDefinition>(
    GAME_LEVELS[0]
  );

  if (!isOpen) return null;

  const selectedLabel = displayLevelName(selectedLevel.code);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-map-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0A1324] text-slate-100 shadow-2xl animate-lu-enter">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-sky-300">
              Arsitektur Progresi 5 Level · MA·CAN LEVEL UP
            </p>
            <h2
              id="level-map-title"
              className="mt-1 font-display text-lg font-semibold text-white sm:text-xl"
            >
              Peta Perjalanan Kompetensi Komunikasi
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup peta level"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="grid flex-1 gap-5 overflow-y-auto p-5 sm:grid-cols-12 sm:p-6">
          {/* 5-Level List */}
          <div className="space-y-2.5 sm:col-span-6">
            {GAME_LEVELS.map((lvl) => {
              const isSelected = selectedLevel.code === lvl.code;
              const isFirst = lvl.code === 'PEMULA';
              const levelLabel = displayLevelName(lvl.code);
              return (
                <button
                  key={lvl.code}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    isSelected
                      ? 'border-sky-400/70 bg-sky-500/12'
                      : 'border-slate-800 bg-[#0D182E] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-sky-300">
                        LEVEL 0{lvl.order} · {levelLabel.toUpperCase()}
                      </span>
                      <span className="text-xs font-semibold text-white">
                        — {lvl.title}
                      </span>
                    </div>
                    {isFirst ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Pratinjau Aktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        Tahap Lanjutan
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{lvl.subtitleId}</p>
                </button>
              );
            })}

            {/* 7-Stage Learning Cycle Summary */}
            <div className="rounded-xl border border-slate-800 bg-[#091122] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Siklus Belajar 7 Tahap (Platform-Wide)</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {LEARNING_CYCLE_STEPS.map((step, index) => (
                  <span
                    key={step.code}
                    className="rounded-lg border border-slate-700/80 bg-[#0D182E] px-2.5 py-1 text-[11px] text-slate-200"
                  >
                    {index + 1}. {step.labelId} ({step.code})
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Level Detail */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0D182E] p-4 sm:col-span-6 sm:p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tabular text-xs font-semibold text-sky-300">
                  LEVEL 0{selectedLevel.order} · {selectedLabel.toUpperCase()}
                </span>
                <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] text-slate-300">
                  {selectedLevel.code === 'PEMULA'
                    ? 'Tersedia di Pratinjau Fase 1'
                    : 'Kerangka Level Lanjutan'}
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-semibold text-white">
                {selectedLevel.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-amber-300">
                {selectedLevel.subtitleId}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {selectedLevel.summaryId}
              </p>

              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Topik Fokus Utama
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {selectedLevel.focusTopicsId.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#091122] px-3 py-2 text-xs text-slate-200"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4">
              {selectedLevel.code === 'PEMULA' ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenBasicPreview();
                    }}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                  >
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>Buka Pratinjau {selectedLabel.toUpperCase()}</span>
                  </button>
                  {onOpenLearning && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenLearning(selectedLevel.code);
                      }}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-sky-400/50 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-100 transition-colors hover:bg-sky-500/20"
                    >
                      <span>Buka di Pusat Belajar</span>
                    </button>
                  )}
                  <span className="text-[11px] text-slate-400">
                    Buka ringkasan &amp; misi contoh level {selectedLabel}
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100">
                    Level <strong>{selectedLabel}</strong> ({selectedLevel.title}) sudah dipetakan dalam
                    arsitektur 5 level MA·CAN LEVEL UP. Pada Fase 1, pratinjau interaktif
                    difokuskan pada level <strong>{displayLevelName('PEMULA')}</strong> agar fondasi inti matang terlebih dahulu.
                  </div>
                  {onOpenLearning && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenLearning(selectedLevel.code);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-700 bg-[#091122] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
                    >
                      <span>Lihat di Pusat Belajar ({selectedLabel})</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}