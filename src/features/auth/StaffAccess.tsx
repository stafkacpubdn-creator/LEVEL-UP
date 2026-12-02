import { useState, type FormEvent } from 'react';
import { Accessibility, X } from 'lucide-react';
import type { UserRole } from '../../types/levelup';

// Hash SHA-256 dari kata sandi khusus. Untuk mengganti sandi, ganti hash di sini.
// Catatan: ini gerbang sisi browser untuk demo, bukan keamanan produksi.
const STAFF_HASHES: Record<string, UserRole> = {
  '46161f48ce57016fdad8bebdaa8188331536efd7220943c83c919d8bd19b0d37': 'FACILITATOR',
  'f23e83aa3f0d1a391e7a05e49f1feeb816d7874a35786b2bb45489c4bc374525': 'ADMIN',
};

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function StaffAccess({ onGranted }: { onGranted: (role: UserRole) => void }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const role = STAFF_HASHES[await sha256(password.trim())];
    if (role) onGranted(role);
    else setError('Kata sandi khusus tidak dikenali.');
  };

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2 lg:bottom-16"
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {open && (
        <form
          onSubmit={submit}
          className="w-[270px] rounded-2xl border border-amber-300/50 bg-[#061326]/95 p-4 shadow-2xl backdrop-blur-md"
        >
          <p className="text-sm font-semibold text-white">Akses Pendamping &amp; Administrator</p>
          <p className="mt-1 text-xs text-slate-300">
            Masukkan kata sandi khusus. Peran dikenali otomatis.
          </p>
          <input
            type="password"
            autoFocus
            aria-label="Kata sandi khusus"
            placeholder="Kata sandi khusus"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            className="mt-3 min-h-[40px] w-full rounded-lg border border-white/30 bg-slate-950/50 px-3 text-sm text-white focus:border-amber-400 focus:outline-none"
          />
          {error && <p role="alert" className="mt-2 text-xs text-rose-300">{error}</p>}
          <button
            type="submit"
            className="mt-3 min-h-[40px] w-full rounded-lg bg-amber-400 text-sm font-semibold text-slate-950 hover:bg-amber-300"
          >
            Buka Akses
          </button>
        </form>
      )}
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setPassword('');
          setError('');
        }}
        aria-expanded={open}
        aria-label="Akses Pendamping dan Administrator"
        title="Akses Pendamping dan Administrator"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-300/70 bg-[#061326]/85 text-amber-300 shadow-xl hover:bg-[#0d2350]"
      >
        {open ? <X size={20} /> : <Accessibility size={22} />}
      </button>
    </div>
  );
}
