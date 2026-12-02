import { useEffect, useRef, useState, type ReactNode } from 'react';
import './LoginPanelShell.css';

interface LoginPanelShellProps {
  children: ReactNode;
  /** Kelas Tailwind untuk tata letak, mis. "mx-auto w-full max-w-[390px]" */
  className?: string;
}

/**
 * Pembungkus tampilan saja (UI Transformation Only).
 * Tidak menyentuh auth, peran, email/password, validasi, maupun routing:
 * panel login yang sekarang dipakai apa adanya sebagai {children}.
 *
 * Terbuka jika: cursor di atas panel (mouse), ATAU ada input yang fokus
 * (supaya panel tidak menutup saat mengetik), ATAU panel diketuk (mobile).
 */
export function LoginPanelShell({ children, className = '' }: LoginPanelShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<number | undefined>(undefined);

  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [tapped, setTapped] = useState(false);
  const open = hover || focus || tapped;

  // Mobile: ketuk di luar panel atau tekan Esc untuk menutup.
  useEffect(() => {
    if (!tapped) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setTapped(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTapped(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [tapped]);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  return (
    <div
      ref={rootRef}
      className={`lps${open ? ' is-open' : ''} ${className}`.trim()}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        window.clearTimeout(leaveTimer.current);
        setHover(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        // jeda singkat agar tidak menutup karena cursor "tergelincir"
        leaveTimer.current = window.setTimeout(() => setHover(false), 180);
      }}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
      }}
    >
      {children}

      {/* Penutup compact: menutupi panel saat kecil, memudar saat panel terbuka */}
      <button
        type="button"
        className="lps__label"
        tabIndex={-1}
        aria-expanded={open}
        onClick={() => setTapped(true)}
      >
        MASUK EKOSISTEM LEVEL UP - MA·CAN
      </button>
    </div>
  );
}
