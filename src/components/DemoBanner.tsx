import { LogOut } from 'lucide-react';
import type { DemoSession, UserRole } from '../types/levelup';

interface DemoBannerProps {
  session: DemoSession;
  onSwitchRole: (role: UserRole) => void;
  onLogout: () => void;
}

const ROLES: UserRole[] = ['PLAYER', 'FACILITATOR', 'ADMIN'];

export function DemoBanner({ session, onSwitchRole, onLogout }: DemoBannerProps) {
  return (
    <div
      role="region"
      aria-label="Kontrol Mode Demo Fase 1"
      className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#070D1A]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 text-xs text-slate-300">
          <span className="font-semibold tracking-wide text-amber-300 whitespace-nowrap">
            Mode Demo Fase 1
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="truncate text-slate-400">
            Simulasi peran lokal (bukan keamanan produksi)
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Ganti tampilan peran demo"
            className="flex items-center gap-1 rounded-lg bg-[#0D182E] p-1 border border-slate-800"
          >
            {ROLES.map((role) => {
              const active = session.role === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => onSwitchRole(role)}
                  className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    active
                      ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                      : 'text-slate-400 hover:text-slate-100 border border-transparent'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <LogOut className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
