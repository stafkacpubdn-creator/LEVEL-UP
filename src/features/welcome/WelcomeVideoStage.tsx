import { ArrowRight, Play, Sparkles, Video } from 'lucide-react';
import type { PlayerIdentity } from '../../types/levelup';
import { ARCHETYPES } from '../../content/levels';
import { ARCHETYPE_LABELS, getWelcomeVideo } from './welcomeVideoData';

interface WelcomeVideoStageProps {
  identity: PlayerIdentity;
  nickname: string;
  onContinue: () => void;
}

export function WelcomeVideoStage({ identity, nickname, onContinue }: WelcomeVideoStageProps) {
  const asset = getWelcomeVideo(identity);
  // The avatar picker uses the curriculum archetype ids (observer, connector, ...),
  // so fall back to those labels instead of crashing when the id is not in ARCHETYPE_LABELS.
  const curriculumArchetype = (ARCHETYPES as Record<string, { name: string; essence: string } | undefined>)[identity.archetypeId];
  const archetype = ARCHETYPE_LABELS[identity.archetypeId]
    ?? (curriculumArchetype
      ? { name: curriculumArchetype.name.toUpperCase(), title: curriculumArchetype.essence, motto: '' }
      : ARCHETYPE_LABELS.explorer);

  return (
    <main className="min-h-screen bg-[#070D1A] px-5 py-10 text-slate-100 sm:px-8">
      <div className="mx-auto flex min-h-[80vh] max-w-4xl flex-col justify-center">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-300">MA·CAN · LEVEL UP</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Selamat datang, {nickname}!</h1>
          <p className="mt-3 text-sm text-slate-400">Perjalanan Anda dimulai sebagai {archetype.name} — {archetype.title}.</p>
          <p className="mt-1 text-xs text-sky-200">{archetype.motto}</p>
        </div>

        <section className="overflow-hidden rounded-3xl border border-amber-400/25 bg-[#0D182E] shadow-2xl shadow-black/30">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#263d60_0%,#111f38_48%,#070d1a_100%)]">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(135deg, transparent 48%, rgba(245,190,80,.18) 49%, transparent 50%)', backgroundSize: '28px 28px' }} />
            {(asset.status as string) === 'ready' ? (
              <video key={asset.src} className="absolute inset-0 h-full w-full object-contain" controls playsInline preload="metadata" poster={asset.poster}>
                <source src={asset.src} type="video/mp4" />
                Browser Anda tidak mendukung pemutaran video.
              </video>
            ) : <div className="relative z-10 max-w-md px-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-300/10 text-amber-200">
                <Video size={28} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">{archetype.name}</p>
              <h2 className="mt-2 text-xl font-bold text-white">Video Sambutan Karakter</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {(asset.status as string) === 'ready'
                  ? 'Video sambutan siap diputar.'
                  : 'Slot video sudah disiapkan. Video karakter akan ditambahkan setelah proses produksi selesai.'}
              </p>
              <span className="mt-4 inline-flex rounded-full border border-slate-600 bg-slate-900/60 px-3 py-1 text-[11px] text-slate-300">{asset.durationLabel} · {identity.presentation === 'male' ? 'Male presentation' : 'Female presentation'}</span>
            </div>}
          </div>
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-2 text-xs text-slate-400"><Sparkles size={15} className="text-amber-300" /> Pilihan karakter Anda tersimpan sementara pada sesi ini.</div>
            <div className="flex flex-wrap gap-2">
              {(asset.status as string) === 'ready' && <span className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-600 px-4 text-xs font-semibold text-slate-300"><Play size={14}/>Gunakan tombol video untuk memutar ulang</span>}
              <button type="button" onClick={onContinue} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 text-xs font-bold text-slate-950">Masuk ke AWAL <ArrowRight size={15}/></button>
            </div>
          </div>
        </section>
        <p className="mt-5 text-center text-xs text-slate-500">Video tidak dibuat secara otomatis. Aplikasi akan memilih satu video lokal berdasarkan tipe dan tampilan karakter.</p>
      </div>
    </main>
  );
}
