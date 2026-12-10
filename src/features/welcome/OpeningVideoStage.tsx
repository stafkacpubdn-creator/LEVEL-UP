import { ArrowRight, RotateCcw } from 'lucide-react';
import { OPENING_VIDEO_URL } from './welcomeVideoData';

interface OpeningVideoStageProps {
  onContinue: () => void;
}

export function OpeningVideoStage({ onContinue }: OpeningVideoStageProps) {
  return (
    <main className="min-h-screen bg-[#070D1A] px-5 py-10 text-slate-100 sm:px-8">
      <div className="mx-auto flex min-h-[80vh] max-w-5xl flex-col justify-center">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">MA·CAN · LEVEL UP</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Selamat datang di perjalanan Anda</h1>
          <p className="mt-3 text-sm text-slate-400">Tonton video pembuka sebelum memilih karakter.</p>
        </div>

        <section className="overflow-hidden rounded-3xl border border-amber-400/25 bg-[#0D182E] shadow-2xl shadow-black/30">
          <div className="relative aspect-video overflow-hidden bg-black">
            <video
              key={OPENING_VIDEO_URL}
              className="h-full w-full"
              src={OPENING_VIDEO_URL}
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
              onEnded={onContinue}
            >
              Browser Anda tidak mendukung pemutaran video.
            </video>
          </div>

          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <button
              type="button"
              onClick={(event) => {
                const video = event.currentTarget.closest('section')?.querySelector('video');
                if (video) {
                  video.currentTime = 0;
                  void video.play();
                }
              }}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-slate-600 px-4 text-xs font-semibold text-slate-300 transition hover:border-amber-300/60 hover:text-amber-200"
            >
              <RotateCcw size={15} /> Putar Ulang
            </button>
            <button
              type="button"
              onClick={onContinue}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-5 text-xs font-bold text-slate-950"
            >
              Lanjut Pilih Karakter <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
