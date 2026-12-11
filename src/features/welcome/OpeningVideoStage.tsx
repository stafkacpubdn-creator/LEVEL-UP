import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, Volume2 } from 'lucide-react';
import { OPENING_VIDEO_URL } from './welcomeVideoData';

interface OpeningVideoStageProps {
  onComplete: () => void;
}

/**
 * Full-screen opening movie shown right after a player signs in.
 * Browsers block autoplay with sound, so the video starts muted and the
 * player can unmute it; if autoplay is refused entirely, a play button is shown.
 */
export function OpeningVideoStage({ onComplete }: OpeningVideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => setNeedsTap(true));
  }, []);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setMuted(false);
    video.play().then(() => setNeedsTap(false)).catch(() => setNeedsTap(true));
  };

  const handleUnmute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setMuted(false);
  };

  return (
    <main className="fixed inset-0 z-50 flex items-center justify-center bg-black text-slate-100">
      {failed ? (
        <div className="max-w-sm px-6 text-center">
          <p className="text-sm text-slate-300">Video pembuka tidak dapat diputar di perangkat ini.</p>
        </div>
      ) : (
        <video
          ref={videoRef}
          className="h-full w-full object-contain"
          src={OPENING_VIDEO_URL}
          playsInline
          muted={muted}
          controls={!needsTap}
          preload="auto"
          onEnded={onComplete}
          onError={() => setFailed(true)}
        />
      )}

      {needsTap && !failed && (
        <button
          type="button"
          onClick={handlePlay}
          className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-2xl"
          aria-label="Putar video pembuka"
        >
          <Play size={32} />
        </button>
      )}

      <div className="absolute right-4 top-4 flex gap-2">
        {muted && !needsTap && !failed && (
          <button
            type="button"
            onClick={handleUnmute}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-500 bg-black/60 px-4 text-xs font-semibold text-slate-100"
          >
            <Volume2 size={15} /> Nyalakan suara
          </button>
        )}
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 text-xs font-bold text-slate-950"
        >
          {failed ? 'Lanjut' : 'Lewati'} <ArrowRight size={15} />
        </button>
      </div>
    </main>
  );
}
