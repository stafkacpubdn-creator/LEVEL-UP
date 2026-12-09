/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, type FormEvent } from 'react';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import type { DemoSession, UserRole } from '../../types/levelup';

interface AuthViewProps {
  onEnterDemo: (session: DemoSession) => void;
}

type AuthMode = 'login' | 'register' | 'forgot';

const HERO_IMAGE_URL = '/assets/peace-mission-hero.webp';
const MACAN_LOGO_URL = '';
const LEVELUP_LOGO_URL = '';

function MacanEmblem() {
  if (MACAN_LOGO_URL) {
    return (
      <img
        src={MACAN_LOGO_URL}
        alt="Logo MA·CAN"
        className="h-9 w-auto object-contain"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 40"
      className="h-8 w-auto shrink-0"
      aria-label="Logo MA·CAN"
      fill="none"
    >
      <path
        d="M4 34L15 8L26 27L37 8L48 27L59 8"
        stroke="#F5B82E"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 34L21 20L27 34M37 34L43 20L49 34"
        stroke="#F5B82E"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LevelUpBrandMark() {
  if (LEVELUP_LOGO_URL) {
    return (
      <img
        src={LEVELUP_LOGO_URL}
        alt="Logo LEVEL UP"
        className="h-9 w-auto object-contain"
      />
    );
  }

  return (
    <div className="leading-none">
      <div className="relative inline-flex items-baseline gap-0.5 text-xl font-black italic tracking-wider text-white sm:text-2xl">
        <span className="text-amber-400">LEV</span>
        <span className="text-amber-300">EL</span>
        <span className="ml-0.5 text-white">UP</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block text-xs not-italic text-amber-400"
        >
          ★
        </span>
      </div>
      <div className="mt-0.5 text-[9px] font-semibold tracking-[0.2em] text-slate-200/90 uppercase">
        COMMUNICATOR SPECIAL UNIT
      </div>
    </div>
  );
}

export function AuthView({ onEnterDemo }: AuthViewProps) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setStatusMessage(null);
  }, [mode, isPanelOpen]);

  const role: UserRole = 'PLAYER';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (mode === 'forgot') {
      if (!identifier.trim()) {
        setStatusMessage('Masukkan alamat email peserta terlebih dahulu.');
        return;
      }
      setStatusMessage(
        'Tautan pemulihan kata sandi telah dikirim (mode pratinjau lokal).',
      );
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const cleanName =
        fullName.trim() ||
        (identifier.includes('@') ? identifier.split('@')[0] : identifier.trim()) ||
        'Peserta LEVEL UP';

      onEnterDemo({
        role,
        displayName: cleanName,
        email: identifier.includes('@') ? identifier.trim() : 'peserta@levelup.macan',
        isDemo: true,
      });
      setIsSubmitting(false);
    }, 250);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#060E1F] text-slate-100">
      {/* Latar Belakang Wallpaper */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {HERO_IMAGE_URL ? (
          <img
            src={HERO_IMAGE_URL}
            alt="Misi Pekabaran LEVEL UP — MA·CAN"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-85"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_68%_32%,rgba(56,189,248,0.22),transparent_42%),radial-gradient(circle_at_20%_25%,rgba(245,184,46,0.16),transparent_38%),linear-gradient(135deg,#050B18_0%,#0B1933_52%,#060E1F_100%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060E1F]/65 via-[#060E1F]/20 to-[#060E1F]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050A16]/80 via-transparent to-[#050A16]/50" />
      </div>

      {/* Header: Logo MA·CAN + LEVEL UP di Kiri, Navigasi + ID di Kanan */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <MacanEmblem />
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-wide text-white drop-shadow sm:text-xl">
                MA·CAN
              </div>
              <div className="text-[10px] leading-snug text-slate-100/95 drop-shadow">
                Millah Abraham Communicators
                <br />
                Academy Network
              </div>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-white/25 sm:block" />

          <LevelUpBrandMark />
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden items-center gap-5 text-xs font-medium text-slate-100 drop-shadow md:flex">
            <a href="#tentang-misi" className="transition hover:text-amber-300">
              Tentang Misi
            </a>
            <a href="#tim-kami" className="transition hover:text-amber-300">
              Tim Kami
            </a>
            <a href="#program" className="transition hover:text-amber-300">
              Program
            </a>
          </nav>

          <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-[2px]">
            ID
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-5 py-4 sm:px-8 lg:py-6">
        {/* Tagline Ikonik Tanpa Panel */}
        <div className="flex justify-start lg:justify-end">
          <section
            id="tentang-misi"
            className="pointer-events-none max-w-md px-1 py-2 lg:text-right"
          >
            <div
              id="tim-kami"
              className="text-xs font-extrabold italic tracking-[0.26em] text-amber-300 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] uppercase"
            >
              MISI PEKABARAN
            </div>
            <h1 className="mt-1 bg-gradient-to-b from-amber-100 via-amber-300 to-amber-500 bg-clip-text text-4xl font-black italic tracking-tighter text-transparent drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-5xl">
              PERADABAN BARU
            </h1>
            <p
              id="program"
              className="mt-2 text-xs font-medium italic leading-relaxed tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-sm"
            >
              Sampaikan Pesan.
              <br />
              Bangun Pemahaman.
              <br />
              Majukan Peradaban.
            </p>
          </section>
        </div>

        {/* Bagian Bawah: Tombol "KLIK ➔ MASUK" atau Panel Sign In Kecil & Sangat Transparan */}
        <div className="flex items-end justify-end">
          <section
            aria-label="Akses Masuk Peserta"
            className="flex flex-col items-end"
          >
            {!isPanelOpen ? (
              <button
                type="button"
                onMouseEnter={() => setIsPanelOpen(true)}
                onClick={() => setIsPanelOpen(true)}
                className="group inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-[#081329]/25 px-4 py-2.5 text-xs font-bold tracking-wider text-amber-200 shadow-lg shadow-black/25 backdrop-blur-[2px] transition hover:scale-[1.02] hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950"
              >
                <span>KLIK</span>
                <span aria-hidden="true" className="text-sm leading-none">
                  ➔
                </span>
                <span>MASUK</span>
              </button>
            ) : (
              <div className="w-full max-w-[320px] rounded-2xl border border-amber-300/35 bg-[#081329]/15 p-4 shadow-xl shadow-black/30 backdrop-blur-[2px]">
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/15 pb-2">
                  <h2 className="text-xs font-bold tracking-[0.16em] text-amber-300 drop-shadow uppercase">
                    {mode === 'login' && 'MASUK KE LEVEL UP'}
                    {mode === 'register' && 'DAFTAR AKUN PESERTA'}
                    {mode === 'forgot' && 'PULIHKAN KATA SANDI'}
                  </h2>

                  <button
                    type="button"
                    onClick={() => setIsPanelOpen(false)}
                    className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white transition hover:bg-white/20"
                  >
                    Tutup
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  {mode === 'register' && (
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-white drop-shadow">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nama Lengkap Peserta"
                        className="w-full rounded-lg border border-white/25 bg-[#050C1A]/20 px-3 py-2 text-xs text-white placeholder-slate-200/75 outline-none transition focus:border-amber-400 focus:bg-[#050C1A]/40"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-white drop-shadow">
                      {mode === 'forgot'
                        ? 'Email Peserta'
                        : 'Email atau Nama Pengguna'}
                    </label>
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={
                        mode === 'forgot'
                          ? 'nama@email.com'
                          : 'Email atau Nama Pengguna'
                      }
                      className="w-full rounded-lg border border-white/25 bg-[#050C1A]/20 px-3 py-2 text-xs text-white placeholder-slate-200/75 outline-none transition focus:border-amber-400 focus:bg-[#050C1A]/40"
                    />
                  </div>

                  {mode !== 'forgot' && (
                    <div>
                      <label className="mb-1 block text-[11px] font-medium text-white drop-shadow">
                        Kata Sandi
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Kata Sandi"
                          className="w-full rounded-lg border border-white/25 bg-[#050C1A]/20 px-3 py-2 pr-8 text-xs text-white placeholder-slate-200/75 outline-none transition focus:border-amber-400 focus:bg-[#050C1A]/40"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-100/85 hover:text-white"
                          aria-label={
                            showPassword
                              ? 'Sembunyikan kata sandi'
                              : 'Lihat kata sandi'
                          }
                        >
                          {showPassword ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === 'login' && (
                    <div className="flex items-center justify-between pt-0.5 text-[11px] drop-shadow">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-white">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-3 w-3 rounded border-white/30 bg-[#050C1A]/30 accent-amber-400"
                        />
                        <span>Ingat saya</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => setMode('forgot')}
                        className="font-medium text-amber-300 hover:underline"
                      >
                        Lupa kata sandi?
                      </button>
                    </div>
                  )}

                  {statusMessage && (
                    <div className="rounded-lg border border-amber-400/35 bg-amber-400/20 px-2.5 py-1.5 text-[11px] text-amber-100">
                      {statusMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-300 px-3.5 py-2 text-xs font-extrabold tracking-wide text-slate-950 shadow transition hover:brightness-105 disabled:opacity-60"
                  >
                    <span>
                      {isSubmitting
                        ? 'MEMPROSES...'
                        : mode === 'login'
                          ? 'MASUK KE AKADEMI'
                          : mode === 'register'
                            ? 'DAFTAR PESERTA'
                            : 'KIRIM TAUTAN'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>

                <div className="mt-2.5 border-t border-white/15 pt-2 text-center text-[11px] text-white drop-shadow">
                  {mode === 'login' ? (
                    <>
                      Belum punya akun?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('register')}
                        className="font-semibold text-amber-300 hover:underline"
                      >
                        Daftar di sini
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="font-semibold text-amber-300 hover:underline"
                    >
                      Kembali ke masuk
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Bilah Bawah Pilar */}
      <footer className="relative z-30 border-t border-white/15 bg-[#050A16]/25 px-5 py-3 pr-28 text-[11px] tracking-wider text-white backdrop-blur-[2px] sm:px-8 sm:pr-36">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 drop-shadow">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold">
            <span>AMATI</span>
            <span>·</span>
            <span>TEMUKAN</span>
            <span>·</span>
            <span>TERHUBUNG</span>
            <span>·</span>
            <span>BERKOMUNIKASI</span>
            <span>·</span>
            <span>PENGARUHI</span>
            <span>·</span>
            <span>BANGUN</span>
          </div>
          <div className="shrink-0 italic text-amber-300">
            DUNIA MENANTIKAN PEKABARAN.
          </div>
        </div>
      </footer>
    </div>
  );
}
