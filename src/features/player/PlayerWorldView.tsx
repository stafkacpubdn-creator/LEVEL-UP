import { displayLevelName } from '../../content/levelDisplay';
import { useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  Compass,
  Layers,
  Lock,
  Home,
  Menu,
  Map as MapIcon,
  MapPin,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  FUTURE_PLAYER_NAV_CONCEPTS,
  WORLD_ZONES,
} from '../../data/demoData';
import type {
  DemoSession,
  FutureNavConcept,
  PlayerDrawerTab,
  WorldHotspot,
  WorldZoneId,
} from '../../types/levelup';
import { BasicPreviewDrawer } from './BasicPreviewDrawer';
import { LevelMapModal } from './LevelMapModal';
import { LearningHub } from '../learning/LearningHub';

interface PlayerWorldViewProps {
  session: DemoSession;
}

export function PlayerWorldView({ session }: PlayerWorldViewProps) {
  const [activeZoneId, setActiveZoneId] = useState<WorldZoneId>('lounge');
  const [selectedHotspot, setSelectedHotspot] = useState<WorldHotspot | null>(
    WORLD_ZONES[0].hotspots[0]
  );
  const [basicDrawerOpen, setBasicDrawerOpen] = useState(false);
  const [basicDrawerTab, setBasicDrawerTab] = useState<PlayerDrawerTab>('overview');
  const [levelMapOpen, setLevelMapOpen] = useState(false);
  const [learningHubOpen, setLearningHubOpen] = useState(false);
  const [futureMenuOpen, setFutureMenuOpen] = useState(false);
  const [selectedFutureConcept, setSelectedFutureConcept] =
    useState<FutureNavConcept | null>(FUTURE_PLAYER_NAV_CONCEPTS[0]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [assistiveOpen, setAssistiveOpen] = useState(false);

  const activeZone =
    WORLD_ZONES.find((zone) => zone.id === activeZoneId) ?? WORLD_ZONES[0];

  const handleSelectZone = (zoneId: WorldZoneId) => {
    setActiveZoneId(zoneId);
    const nextZone = WORLD_ZONES.find((z) => z.id === zoneId);
    setSelectedHotspot(nextZone?.hotspots[0] ?? null);
  };

  const handleHotspotAction = (hotspot: WorldHotspot) => {
    switch (hotspot.actionType) {
      case 'open_basic_overview':
        setBasicDrawerTab('overview');
        setBasicDrawerOpen(true);
        break;
      case 'open_basic_quest':
        setBasicDrawerTab('quest');
        setBasicDrawerOpen(true);
        break;
      case 'open_basic_habit':
        setBasicDrawerTab('habit');
        setBasicDrawerOpen(true);
        break;
      case 'open_level_map':
        setLevelMapOpen(true);
        break;
      case 'switch_zone':
        if (hotspot.targetZoneId) {
          handleSelectZone(hotspot.targetZoneId);
        }
        break;
    }
  };

  const openBasicTab = (tab: PlayerDrawerTab) => {
    setBasicDrawerTab(tab);
    setBasicDrawerOpen(true);
  };

  const handleAssistiveBack = () => {
    setAssistiveOpen(false);
    if (learningHubOpen) {
      setLearningHubOpen(false);
      return;
    }
    if (futureMenuOpen) {
      setFutureMenuOpen(false);
      return;
    }
    if (levelMapOpen) {
      setLevelMapOpen(false);
      return;
    }
    if (basicDrawerOpen) {
      setBasicDrawerOpen(false);
      return;
    }
    handleSelectZone('lounge');
  };

  const openAssistiveDestination = (destination: 'home' | 'learning' | 'map' | 'quests') => {
    setAssistiveOpen(false);
    if (destination === 'home') {
      setLearningHubOpen(false);
      setLevelMapOpen(false);
      setBasicDrawerOpen(false);
      setFutureMenuOpen(false);
      handleSelectZone('lounge');
    } else if (destination === 'learning') {
      setLearningHubOpen(true);
    } else if (destination === 'map') {
      setLevelMapOpen(true);
    } else {
      openBasicTab('quest');
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-52px)] bg-[#070D1A] text-slate-100">
      {/* Immersive World Viewport */}
      <div className="relative mx-auto flex min-h-[calc(100vh-52px)] max-w-[1440px] flex-col justify-between overflow-hidden lg:border-x lg:border-slate-800/70">
        {/* Background MA·CAN Photograph */}
        <div key={activeZone.id} className="absolute inset-0 animate-lu-scene">
          {!failedImages[activeZone.id] ? (
            <img
              src={activeZone.imagePath}
              alt={activeZone.imageAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [activeZone.id]: true }))
              }
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#0B1730] via-[#122444] to-[#070D1A]" />
          )}

          {/* Measured Top & Bottom Scrims (center remains crisp for MA·CAN branding & scene) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#070D1A]/85 via-[#070D1A]/20 to-[#070D1A]/95"
          />
        </div>

        {/* Top Contextual Game HUD */}
        <header className="relative z-20 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pt-5">
          {/* Player Identity (Temporary Prototype Representation) */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-700/60 bg-[#070D1A]/80 px-3.5 py-2.5 backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-300/40 bg-amber-400/15 text-amber-200">
              <User className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs">
                <span className="truncate font-semibold text-white">
                  {session.displayName}
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-sky-300 whitespace-nowrap">PEMULA · Kenali Diri</span>
              </div>
              <p className="truncate text-[11px] text-slate-300/85">
                {BRAND_INFO.parentName} {BRAND_INFO.productName} · Identitas Avatar Sementara
              </p>
            </div>
          </div>

          {/* Zone Switcher across the 3 Original MA·CAN Environments */}
          <nav
            aria-label="Ruang Dunia Kampus MA·CAN"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-700/60 bg-[#070D1A]/80 p-1 backdrop-blur-md"
          >
            {WORLD_ZONES.map((zone) => {
              const active = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelectZone(zone.id)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-400 ${
                    active
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  {zone.code}. {zone.name.replace(' MA·CAN', '')}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Spatial Interactive Hotspots Layer (Desktop & Tablet overlay) */}
        <div className="relative z-10 flex-1 min-h-[260px] sm:min-h-[360px]">
          {activeZone.hotspots.map((hotspot) => {
            const isSelected = selectedHotspot?.id === hotspot.id;
            return (
              <button
                key={hotspot.id}
                type="button"
                onClick={() => setSelectedHotspot(hotspot)}
                style={{
                  left: `${hotspot.xPercent}%`,
                  top: `${hotspot.yPercent}%`,
                }}
                aria-label={`Titik eksplorasi: ${hotspot.label}`}
                className={`hidden md:inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium shadow-lg backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-sky-300 ${
                  isSelected
                    ? 'border-sky-300 bg-sky-500 text-slate-950 font-semibold'
                    : 'border-slate-300/40 bg-[#070D1A]/85 text-white hover:border-sky-300/80'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">{hotspot.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Contextual Scene Card & Game-Oriented Navigation */}
        <footer className="relative z-20 space-y-3 p-4 sm:px-6 sm:pb-6">
          {/* Mobile Hotspot Selector Chips (ensures touch usability without overlapping tiny coordinates) */}
          <div className="flex flex-wrap gap-2 md:hidden">
            {activeZone.hotspots.map((hotspot) => {
              const isSelected = selectedHotspot?.id === hotspot.id;
              return (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={() => setSelectedHotspot(hotspot)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-sky-400 bg-sky-500 text-slate-950 font-semibold'
                      : 'border-slate-700/80 bg-[#070D1A]/85 text-slate-200'
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{hotspot.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 lg:grid-cols-12 lg:items-end">
            {/* Active Scene / Selected Hotspot Story Card */}
            <div className="rounded-2xl border border-slate-700/70 bg-[#081122]/90 p-4 backdrop-blur-md sm:p-5 lg:col-span-7 animate-lu-enter">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-amber-300">
                  {activeZone.name} · {activeZone.roleLabel}
                </span>
                {selectedHotspot && (
                  <span className="text-sky-300">{selectedHotspot.contextTag}</span>
                )}
              </div>

              {selectedHotspot ? (
                <div className="mt-2">
                  <h2 className="font-display text-lg font-semibold text-white sm:text-xl">
                    {selectedHotspot.label}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {selectedHotspot.description}
                  </p>
                  <div className="mt-3.5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleHotspotAction(selectedHotspot)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-300"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>{selectedHotspot.actionLabel}</span>
                    </button>
                    <span className="text-[11px] text-slate-400">
                      Prototipe visual lingkungan MA·CAN (bukan dunia 3D penuh)
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mt-2">
                  <h2 className="font-display text-lg font-semibold text-white">
                    {activeZone.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {activeZone.description}
                  </p>
                </div>
              )}
            </div>

            {/* Game-Oriented Contextual Navigation Bar */}
            <nav
              aria-label="Navigasi Game World Player"
              className="rounded-2xl border border-slate-700/70 bg-[#081122]/90 p-2.5 backdrop-blur-md lg:col-span-5"
            >
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                <button
                  type="button"
                  onClick={() => openBasicTab('overview')}
                  className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-700/80 bg-[#0D182E] px-2.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <Layers className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span className="whitespace-nowrap">PEMULA</span>
                </button>

                <button
                  type="button"
                  onClick={() => openBasicTab('quest')}
                  className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-700/80 bg-[#0D182E] px-2.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <Compass className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span className="whitespace-nowrap">QUESTS</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLevelMapOpen(true)}
                  className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-700/80 bg-[#0D182E] px-2.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-sky-400/60 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <MapIcon className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                  <span className="whitespace-nowrap">PETA LEVEL</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLearningHubOpen(true)}
                  className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-sky-400/50 bg-sky-500/10 px-2.5 py-2 text-xs font-semibold text-sky-100 transition-colors hover:bg-sky-500/20 focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <BookOpenCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span className="whitespace-nowrap">PUSAT BELAJAR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFutureMenuOpen(true)}
                  className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#091122] px-2.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span className="whitespace-nowrap">SEGERA HADIR</span>
                </button>
              </div>
            </nav>
          </div>
        </footer>
      </div>

      {/* BASIC Level & Quest Preview Drawer */}
      <BasicPreviewDrawer
        isOpen={basicDrawerOpen}
        activeTab={basicDrawerTab}
        onTabChange={setBasicDrawerTab}
        onClose={() => setBasicDrawerOpen(false)}
      />

      {/* Five-Level Progression Map Modal */}
      <LevelMapModal
        isOpen={levelMapOpen}
        onClose={() => setLevelMapOpen(false)}
        onOpenBasicPreview={() => openBasicTab('overview')}
        onOpenLearning={() => setLearningHubOpen(true)}
      />

      {/* Curriculum, assessment engine & Habit Quest for all five levels */}
      <LearningHub isOpen={learningHubOpen} onClose={() => setLearningHubOpen(false)} />

      {/* Floating Assistive Navigation: always available across Player screens */}
      <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
        {assistiveOpen && (
          <div
            role="menu"
            aria-label="Menu pintasan LEVEL UP"
            className="w-56 overflow-hidden rounded-2xl border border-sky-300/30 bg-[#081326]/95 p-2 text-slate-100 shadow-2xl shadow-black/50 backdrop-blur-xl animate-lu-enter"
          >
            <p className="px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200">
              Pintasan LEVEL UP
            </p>
            <button type="button" role="menuitem" onClick={handleAssistiveBack} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300">
              <ArrowLeft className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Kembali
            </button>
            <button type="button" role="menuitem" onClick={() => openAssistiveDestination('home')} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300">
              <Home className="h-4 w-4 text-sky-300" aria-hidden="true" />
              Beranda / Lounge
            </button>
            <button type="button" role="menuitem" onClick={() => openAssistiveDestination('learning')} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300">
              <BookOpenCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />
              Pusat Belajar
            </button>
            <button type="button" role="menuitem" onClick={() => openAssistiveDestination('map')} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300">
              <MapIcon className="h-4 w-4 text-indigo-300" aria-hidden="true" />
              Peta Level
            </button>
            <button type="button" role="menuitem" onClick={() => openAssistiveDestination('quests')} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300">
              <Compass className="h-4 w-4 text-amber-300" aria-hidden="true" />
              Quest &amp; Latihan
            </button>
          </div>
        )}
        <button
          type="button"
          aria-label={assistiveOpen ? 'Tutup menu pintasan' : 'Buka menu pintasan'}
          aria-expanded={assistiveOpen}
          onClick={() => setAssistiveOpen((open) => !open)}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-sky-200/60 bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-xl shadow-sky-950/50 ring-4 ring-sky-400/10 transition hover:scale-105 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
        >
          {assistiveOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Upcoming Blueprint Navigation Preview Modal (Honest Segera Hadir state) */}
      {futureMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="future-nav-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0A1324] text-slate-100 shadow-2xl animate-lu-enter">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
              <div>
                <p className="text-xs font-medium text-amber-300">
                  Pratinjau Peta Fitur · Segera Hadir
                </p>
                <h2
                  id="future-nav-title"
                  className="mt-1 font-display text-lg font-semibold text-white"
                >
                  Modul Game Lanjutan (Belum Diaktifkan di Fase 1)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFutureMenuOpen(false)}
                aria-label="Tutup pratinjau segera hadir"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-12 sm:p-6">
              <div className="space-y-1.5 sm:col-span-5">
                {FUTURE_PLAYER_NAV_CONCEPTS.map((item) => {
                  const active = selectedFutureConcept?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedFutureConcept(item)}
                      className={`flex min-h-[40px] w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                          : 'border-slate-800 bg-[#0D182E] text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span>{item.label}</span>
                      <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0D182E] p-4 sm:col-span-7">
                {selectedFutureConcept && (
                  <>
                    <div className="text-xs font-medium text-amber-300">
                      {selectedFutureConcept.phaseNote}
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                      {selectedFutureConcept.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {selectedFutureConcept.description}
                    </p>
                    <p className="mt-4 border-t border-slate-800 pt-3 text-[11px] text-slate-400">
                      Sesuai tata kelola Phase 1, modul ini ditampilkan sebagai informasi rencana
                      dan belum diaktifkan sebagai fitur operasional.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
