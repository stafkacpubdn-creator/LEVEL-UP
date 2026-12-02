import { displayLevelName } from '../../content/levelDisplay';
import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  MessageSquareText,
  Search,
  Users,
} from 'lucide-react';
import { BRAND_INFO, DEMO_FACILITATOR_PARTICIPANTS } from '../../data/demoData';
import type { DemoSession } from '../../types/levelup';

interface FacilitatorPortalViewProps {
  session: DemoSession;
}

type FacilitatorSection = 'overview' | 'participants' | 'habits' | 'feedback';

export function FacilitatorPortalView({ session }: FacilitatorPortalViewProps) {
  const [section, setSection] = useState<FacilitatorSection>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('SEMUA');
  const [selectedParticipantId, setSelectedParticipantId] = useState(
    DEMO_FACILITATOR_PARTICIPANTS[0].id
  );
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  const filteredParticipants = DEMO_FACILITATOR_PARTICIPANTS.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.cohort.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'SEMUA' || p.engagementStatus === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const activeParticipant =
    DEMO_FACILITATOR_PARTICIPANTS.find((p) => p.id === selectedParticipantId) ??
    DEMO_FACILITATOR_PARTICIPANTS[0];

  const navItems: { id: FacilitatorSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Ringkasan Kohort', icon: LayoutDashboard },
    { id: 'participants', label: 'Peserta & Progres', icon: Users },
    { id: 'habits', label: 'Tinjauan Kebiasaan', icon: ClipboardCheck },
    { id: 'feedback', label: 'Umpan Balik Contoh', icon: MessageSquareText },
  ];

  return (
    <div className="min-h-[calc(100vh-52px)] bg-[#080F1E] text-slate-100">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[calc(100vh-52px)] lg:grid-cols-12">
        {/* Distinct Management Sidebar */}
        <aside className="border-b border-slate-800 bg-[#0A1324] p-4 lg:col-span-3 lg:border-b-0 lg:border-r lg:p-6 xl:col-span-2">
          <div className="mb-5">
            <div className="text-xs font-semibold text-amber-300">
              {BRAND_INFO.parentName} · Portal Facilitator
            </div>
            <div className="mt-1 text-sm font-semibold text-white">{session.displayName}</div>
            <div className="text-xs text-slate-400">Mode Demo · Data Ilustrasi</div>
          </div>

          <nav aria-label="Menu Portal Facilitator" className="flex flex-wrap gap-1.5 lg:flex-col">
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
                      ? 'bg-sky-500/15 text-sky-200 border border-sky-400/30'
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

        {/* Main Dashboard Workspace */}
        <main className="p-4 sm:p-6 lg:col-span-9 lg:p-8 xl:col-span-10">
          {/* Top Breadcrumb & Honest Demo Notice */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="text-xs text-slate-400">
                Portal Facilitator /{' '}
                <span className="text-slate-200">
                  {navItems.find((i) => i.id === section)?.label}
                </span>
              </div>
              <h1 className="mt-1 font-display text-2xl font-semibold text-white">
                Pendampingan & Evaluasi Peserta (Contoh)
              </h1>
            </div>
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-100">
              DATA ILUSTRASI FIKTIF · Bukan catatan peserta nyata
            </div>
          </div>

          {/* Summary Strip (Tabular Figures) */}
          <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Peserta Sampel (Demo)</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-white">4</div>
              <div className="mt-1 text-[11px] text-slate-400">Kohort Remaja A & Gen-Z B</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Fokus Level Aktif</div>
              <div className="mt-1 font-display text-2xl font-semibold text-sky-300">PEMULA</div>
              <div className="mt-1 text-[11px] text-slate-400">Know Yourself</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Refleksi Terkumpul (Contoh)</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-white">13</div>
              <div className="mt-1 text-[11px] text-slate-400">Privat secara default</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4">
              <div className="text-xs text-slate-400">Peserta Perlu Dukungan</div>
              <div className="mt-1 font-mono-tabular text-2xl font-semibold text-amber-300">1</div>
              <div className="mt-1 text-[11px] text-slate-400">Pendekatan suportif non-hukuman</div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          {(section === 'overview' || section === 'participants' || section === 'habits') && (
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative max-w-sm flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama atau kohort contoh..."
                  aria-label="Cari peserta demo"
                  className="min-h-[40px] w-full rounded-xl border border-slate-700/80 bg-[#0D182E] py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1 rounded-xl border border-slate-800 bg-[#0D182E] p-1">
                {['SEMUA', 'Aktif Berlatih', 'Perlu Dukungan', 'Baru Bergabung'].map((status) => {
                  const active = statusFilter === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                        active
                          ? 'bg-sky-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Content Grid */}
          <div className="grid gap-6 xl:grid-cols-12">
            {/* Table View */}
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0D182E] xl:col-span-7">
              <div className="border-b border-slate-800 px-4 py-3 text-xs font-semibold text-slate-200">
                Daftar Peserta Contoh (Klik baris untuk meninjau)
              </div>
              {filteredParticipants.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-400">
                  Tidak ada data contoh yang cocok dengan filter pencarian.
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setStatusFilter('SEMUA');
                      }}
                      className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                    >
                      Reset Filter
                    </button>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-800 bg-[#0A1324] text-slate-400">
                      <tr>
                        <th className="px-4 py-3 font-medium">Peserta (Contoh)</th>
                        <th className="px-4 py-3 font-medium">Tahap PEMULA</th>
                        <th className="px-4 py-3 text-right font-medium">Refleksi</th>
                        <th className="px-4 py-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredParticipants.map((p) => {
                        const selected = p.id === activeParticipant.id;
                        return (
                          <tr
                            key={p.id}
                            onClick={() => setSelectedParticipantId(p.id)}
                            className={`cursor-pointer transition-colors ${
                              selected ? 'bg-sky-500/10' : 'hover:bg-slate-800/40'
                            }`}
                          >
                            <td className="px-4 py-3">
                              <div className="font-medium text-white">{p.name}</div>
                              <div className="text-[11px] text-slate-400">{p.cohort}</div>
                            </td>
                            <td className="px-4 py-3 text-slate-300">{p.habitStageLabel}</td>
                            <td className="px-4 py-3 text-right font-mono-tabular text-slate-200">
                              {p.completedReflectionsCount}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`text-[11px] font-medium ${
                                  p.engagementStatus === 'Perlu Dukungan'
                                    ? 'text-amber-300'
                                    : p.engagementStatus === 'Aktif Berlatih'
                                      ? 'text-emerald-300'
                                      : 'text-sky-300'
                                }`}
                              >
                                {p.engagementStatus}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Participant Inspection & Demo Feedback Panel */}
            <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-5 xl:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <div className="text-[11px] font-medium text-amber-300">
                    Detail Tinjauan (Contoh)
                  </div>
                  <h2 className="font-display text-base font-semibold text-white">
                    {activeParticipant.name}
                  </h2>
                </div>
                <span className="font-mono-tabular text-xs text-sky-300">
                  Level {activeParticipant.activeLevel}
                </span>
              </div>

              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <div className="flex items-center gap-1.5 font-medium text-slate-300">
                    <FileText className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>Cuplikan Refleksi Contoh</span>
                  </div>
                  <p className="mt-1.5 rounded-lg border border-slate-800 bg-[#091122] p-3 leading-relaxed text-slate-300">
                    {activeParticipant.latestReflectionSnippet}
                  </p>
                </div>

                <div>
                  <div className="font-medium text-slate-300">
                    Catatan Pendampingan Contoh (Non-Diagnosis)
                  </div>
                  <p className="mt-1 text-slate-400">
                    {activeParticipant.facilitatorNotePreview}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <label
                    htmlFor="facilitator-demo-note"
                    className="block font-medium text-slate-200"
                  >
                    Simulasi Catatan Umpan Balik Fasilitator (Lokal)
                  </label>
                  <textarea
                    id="facilitator-demo-note"
                    rows={3}
                    value={draftNotes[activeParticipant.id] ?? ''}
                    onChange={(e) => {
                      setDraftNotes((prev) => ({
                        ...prev,
                        [activeParticipant.id]: e.target.value,
                      }));
                      setSavedNoticeId(null);
                    }}
                    placeholder="Tulis umpan balik konstruktif contoh (tidak dikirim ke server)..."
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#091122] p-3 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                  />
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      disabled={!(draftNotes[activeParticipant.id] ?? '').trim()}
                      onClick={() => setSavedNoticeId(activeParticipant.id)}
                      className="min-h-[38px] rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Pratinjau Simpan Umpan Balik
                    </button>
                    {savedNoticeId === activeParticipant.id && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tersimpan di memori sesi demo saja</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
