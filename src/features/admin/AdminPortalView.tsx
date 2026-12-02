import { displayLevelName } from '../../content/levelDisplay';
import { useState } from 'react';
import {
  BookOpen,
  Layers,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  BRAND_INFO,
  DEMO_ADMIN_MODULES,
  DEMO_ADMIN_USERS,
  GAME_LEVELS,
} from '../../data/demoData';
import type { DemoSession, UserRole } from '../../types/levelup';

interface AdminPortalViewProps {
  session: DemoSession;
}

type AdminSection = 'overview' | 'users' | 'levels' | 'config';

export function AdminPortalView({ session }: AdminPortalViewProps) {
  const [section, setSection] = useState<AdminSection>('overview');
  const [roleFilter, setRoleFilter] = useState<'ALL' | UserRole>('ALL');

  const filteredUsers = DEMO_ADMIN_USERS.filter(
    (u) => roleFilter === 'ALL' || u.role === roleFilter
  );

  const navItems: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Ikhtisar Sistem', icon: LayoutDashboard },
    { id: 'users', label: 'Pengguna & Peran', icon: Users },
    { id: 'levels', label: 'Level & Modul Contoh', icon: BookOpen },
    { id: 'config', label: 'Status & Konfigurasi', icon: Settings },
  ];

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#070D1A] text-slate-100">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[calc(100vh-52px)] lg:grid-cols-12">
        {/* Distinct Admin Sidebar */}
        <aside className="border-b border-slate-800 bg-[#0A1324] p-4 lg:col-span-3 lg:border-b-0 lg:border-r lg:p-6 xl:col-span-2">
          <div className="mb-5">
            <div className="text-xs font-semibold text-indigo-300">
              {BRAND_INFO.parentName} · Portal Admin
            </div>
            <div className="mt-1 text-sm font-semibold text-white">{session.displayName}</div>
            <div className="text-xs text-slate-400">Mode Demo · Tanpa Backend</div>
          </div>

          <nav aria-label="Menu Portal Admin" className="flex flex-wrap gap-1.5 lg:flex-col">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex min-h-[40px] items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    active
                      ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/30'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Admin Workspace */}
        <main className="p-4 sm:p-6 lg:col-span-9 lg:p-8 xl:col-span-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="text-xs text-slate-400">
                Portal Admin /{' '}
                <span className="text-slate-200">
                  {navItems.find((i) => i.id === section)?.label}
                </span>
              </div>
              <h1 className="mt-1 font-display text-2xl font-semibold text-white">
                Manajemen Ekosistem {BRAND_INFO.productName} (Pratinjau)
              </h1>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-100">
              DEMO KONSEP · Otorisasi nyata belum aktif pada Fase 1
            </div>
          </div>

          {/* Key Prototype Summary Cards */}
          <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Akun Sampel (Demo)</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-white">4</div>
              <div className="mt-1 text-[11px] text-slate-400">PLAYER · FACILITATOR · ADMIN</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Struktur Level Tetap</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-white">5</div>
              <div className="mt-1 text-[11px] text-slate-400">PEMULA hingga PAKAR</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Pratinjau Kurikulum Aktif</div>
              <div className="mt-1 font-display text-2xl font-semibold text-sky-300">PEMULA</div>
              <div className="mt-1 text-[11px] text-slate-400">Level 2–5: Segera Hadir</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Status Backend & AI</div>
              <div className="mt-1 font-display text-lg font-semibold text-amber-300">
                Lokal / Nonaktif
              </div>
              <div className="mt-1 text-[11px] text-slate-400">Tanpa DB & tanpa panggilan API</div>
            </div>
          </div>

          {/* Section: Overview or Users */}
          {(section === 'overview' || section === 'users') && (
            <div className="mb-6 overflow-hidden rounded-xl border border-slate-800 bg-[#0D182E]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
                <h2 className="text-xs font-semibold text-slate-200">
                  Direktori Peran & Pengguna Contoh (Read-Only Demo)
                </h2>
                <div className="flex flex-wrap gap-1 rounded-lg border border-slate-800 bg-[#0A1324] p-1">
                  {(['ALL', 'PLAYER', 'FACILITATOR', 'ADMIN'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRoleFilter(r)}
                      className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                        roleFilter === r
                          ? 'bg-indigo-500 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {r === 'ALL' ? 'Semua' : r}
                    </button>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 bg-[#0A1324] text-slate-400">
                    <tr>
                      <th className="px-4 py-3 font-medium">Nama Tampilan</th>
                      <th className="px-4 py-3 font-medium">Email Contoh</th>
                      <th className="px-4 py-3 font-medium">Peran</th>
                      <th className="px-4 py-3 font-medium">Unit / Kohort</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-800/30">
                        <td className="px-4 py-3 font-medium text-white">{u.displayName}</td>
                        <td className="px-4 py-3 font-mono-tabular text-slate-300">{u.email}</td>
                        <td className="px-4 py-3 font-semibold text-sky-300">{u.role}</td>
                        <td className="px-4 py-3 text-slate-300">{u.cohortOrUnit}</td>
                        <td className="px-4 py-3 text-slate-400">{u.accountState}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Section: Overview or Levels */}
          {(section === 'overview' || section === 'levels') && (
            <div className="mb-6 grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-5 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Layers className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Struktur 5 Level Resmi (Terkunci Tata Kelola)</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {GAME_LEVELS.map((lvl) => (
                    <li
                      key={lvl.code}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#091122] px-3 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-mono-tabular text-slate-500">0{lvl.order} </span>
                        <span className="font-semibold text-white">{displayLevelName(lvl.code)}</span>
                        <span className="text-slate-400"> · {lvl.title}</span>
                      </div>
                      <span
                        className={
                          lvl.status === 'active_preview'
                            ? 'text-[11px] font-medium text-sky-300'
                            : 'text-[11px] text-slate-500'
                        }
                      >
                        {lvl.status === 'active_preview' ? 'Pratinjau Fase 1' : 'Segera Hadir'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0D182E] lg:col-span-7">
                <div className="border-b border-slate-800 px-4 py-3 text-xs font-semibold text-slate-200">
                  Registri Modul & Misi Contoh (Data Ilustrasi)
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-800 bg-[#0A1324] text-slate-400">
                      <tr>
                        <th className="px-4 py-3 font-medium">Level</th>
                        <th className="px-4 py-3 font-medium">Judul Konsep</th>
                        <th className="px-4 py-3 font-medium">Tahap Siklus</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {DEMO_ADMIN_MODULES.map((m) => (
                        <tr key={m.id}>
                          <td className="px-4 py-3 font-semibold text-sky-300">{displayLevelName(m.level)}</td>
                          <td className="px-4 py-3 text-white">{m.title}</td>
                          <td className="px-4 py-3 text-slate-400">{m.learningCycleStage}</td>
                          <td className="px-4 py-3 text-amber-200">{m.approvalStatus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Section: Config & Governance Status */}
          {(section === 'overview' || section === 'config') && (
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
                <div className="space-y-1.5 text-xs leading-relaxed text-slate-300">
                  <h2 className="font-display text-sm font-semibold text-white">
                    Ringkasan Batasan Teknis & Privasi Fase 1
                  </h2>
                  <p>
                    · <strong>Autentikasi & Otorisasi:</strong> Routing antar peran (PLAYER,
                    FACILITATOR, ADMIN) hanya disimulasikan di sisi klien untuk review desain dan
                    bukan pengamanan backend.
                  </p>
                  <p>
                    · <strong>Independensi AI & Backend:</strong> Tidak ada panggilan Gemini API,
                    database eksternal, maupun pelacakan pihak ketiga yang aktif pada Fase 1.
                  </p>
                  <p>
                    · <strong>Privasi Peserta:</strong> Jurnal dan refleksi peserta dirancang privat
                    secara default; seluruh angka dan nama di portal ini adalah data ilustrasi
                    fiktif.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
