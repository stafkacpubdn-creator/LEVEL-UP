import { displayLevelName } from '../../content/levelDisplay';
import { Lock, Sparkles, X } from 'lucide-react';
import { GAME_LEVELS } from '../../data/demoData';

interface LevelMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBasicPreview: () => void;
  onOpenLearning?: () => void;
}

export function LevelMapModal({ isOpen, onClose, onOpenBasicPreview, onOpenLearning }: LevelMapModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-map-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0A1324] text-slate-100 shadow-2xl animate-lu-enter">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-medium text-sky-300">
              Peta Progresi Resmi MA·CAN · LEVEL UP
            </p>
            <h2 id="level-map-title" className="mt-1 font-display text-xl font-semibold text-white">
              Lima Level Pengembangan Komunikasi
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup peta level"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[calc(90vh-88px)] space-y-3 overflow-y-auto p-5 sm:p-6">
          {GAME_LEVELS.map((level) => {
            const isActive = level.status === 'active_preview';
            return (
              <div
                key={level.code}
                className={`rounded-xl border p-4 transition-colors ${
                  isActive
                    ? 'border-sky-400/50 bg-[#0F1D36]'
                    : 'border-slate-800 bg-[#0D182E]/70 opacity-85'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs font-semibold text-slate-400">
                      0{level.order}
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {displayLevelName(level.code)} — {level.title}
                    </h3>
                  </div>

                  {isActive ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pratinjau Aktif Fase 1</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Materi draf tersedia · terkunci oleh gate</span>
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs font-medium text-amber-200/90">{level.subtitleId}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{level.summaryId}</p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3">
                  <div className="text-[11px] text-slate-400">
                    Fokus: {level.focusTopicsId.slice(0, 3).join(' · ')}
                  </div>

                  {onOpenLearning && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenLearning();
                      }}
                      className="min-h-[36px] rounded-lg border border-slate-600 bg-[#0D182E] px-3.5 py-1.5 text-xs font-medium text-slate-100 hover:border-sky-400/60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-300"
                    >
                      Buka di Pusat Belajar
                    </button>
                  )}

                  {isActive && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenBasicPreview();
                      }}
                      className="min-h-[36px] rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-300"
                    >
                      Buka Pratinjau PEMULA
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
