/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, type FormEvent } from 'react';
import { Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import type { DemoSession, UserRole } from '../../types/levelup';

interface AuthViewProps {
  onEnterDemo: (session: DemoSession) => void;
}

type AuthMode = 'login' | 'register' | 'forgot';

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=75';
const HERO_IMAGE_ALT = 'Kolaborasi Komunikator Muda LEVEL UP';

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
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#070D1A] text-slate-100">
      {/* Latar Belakang Foto Ringan */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={HERO_IMAGE_URL}
          alt={HERO_IMAGE_ALT}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070D1A]/80 via-[#070D1A]/40 to-[#070D1A]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070D1A]/90 via-transparent to-[#070D1A]/55" />
      </div>

      {/* Bilah Atas Ringkas */}
      <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-400/15 font-bold text-amber-300">
            M
          </div>
          <div>
            <div className="text-sm font-bold tracking-wider text-white">
              LEVEL UP
            </div>
            <div className="text-[10px] tracking-widest text-amber-300/90 uppercase">
              UNIT KHUSUS KOMUNIKATOR · MA·CAN
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-xs font-medium text-slate-200 md:flex">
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

        <div className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100 backdrop-blur-md">
          ID
        </div>
      </header>

      {/* Konten Utama */}
      <main className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-8 px-5 py-6 sm:px-8 lg:flex-row lg:items-end lg:py-10">
        {/* Teks Misi Kiri Bawah */}
        <section
          id="tentang-misi"
          className="max-w-xl space-y-3 rounded-2xl border border-white/15 bg-[#091224]/35 p-5 shadow-lg shadow-black/25 backdrop-blur-md sm:p-6"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-amber-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>MISI PERDAMAIAN</span>
          </div>
          <h1
            id="tim-kami"
            className="text-3xl font-extrabold tracking-tight text-white drop-shadow sm:text-5xl"
          >
            PERADABAN BARU
          </h1>
          <p id="program" className="text-sm leading-relaxed text-slate-100 sm:text-base">
            Sampaikan Pesan. Bangun Pemahaman. Majukan Peradaban.
          </p>
        </section>

        {/* Tombol Ringkas "KLIK ➔ MASUK" atau Panel Sign In Kecil & Sangat Transparan */}
        <section className="flex flex-col items-start lg:items-end">
          {!isPanelOpen ? (
            <button
              type="button"
              onClick={() => setIsPanelOpen(true)}
              className="group inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-[#0A1428]/45 px-4 py-2.5 text-xs font-bold tracking-wider text-amber-200 shadow-lg shadow-black/25 backdrop-blur-md transition hover:scale-[1.02] hover:border-amber-300 hover:bg-amber-400 hover:text-slate-950"
            >
              <span>KLIK</span>
              <span aria-hidden="true" className="text-sm leading-none">
                ➔
              </span>
              <span>MASUK</span>
            </button>
          ) : (
            <div className="w-full max-w-[325px] rounded-xl border border-white/20 bg-[#0A1428]/35 p-4 shadow-xl shadow-black/35 backdrop-blur-md">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                    <ShieldCheck className="h-3 w-3" />
                    <span>AKSES PESERTA</span>
                  </div>
                  <h2 className="mt-0.5 text-base font-bold text-white">
                    {mode === 'login' && 'MASUK KE LEVEL UP'}
                    {mode === 'register' && 'DAFTAR AKUN PESERTA'}
                    {mode === 'forgot' && 'PULIHKAN KATA SANDI'}
                  </h2>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-100/85">
                    {mode === 'login' &&
                      'Masuk untuk melanjutkan perjalanan belajar Anda.'}
                    {mode === 'register' &&
                      'Buat profil peserta baru untuk memulai latihan.'}
                    {mode === 'forgot' &&
                      'Masukkan email peserta untuk mengatur ulang kata sandi.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPanelOpen(false)}
                  className="shrink-0 rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-100 transition hover:bg-white/20 hover:text-white"
                  title="Perkecil panel masuk"
                >
                  Perkecil
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2.5">
                {mode === 'register' && (
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-100">
                      Nama Lengkap Peserta
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Raka Pratama"
                      className="w-full rounded-lg border border-white/20 bg-[#060C18]/45 px-3 py-2 text-xs text-white placeholder-slate-200/65 outline-none backdrop-blur-sm transition focus:border-amber-400"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-100">
                    {mode === 'forgot'
                      ? 'Alamat Email Peserta'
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
                    className="w-full rounded-lg border border-white/20 bg-[#060C18]/45 px-3 py-2 text-xs text-white placeholder-slate-200/65 outline-none backdrop-blur-sm transition focus:border-amber-400"
                  />
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-100">
                      Kata Sandi
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Kata Sandi"
                        className="w-full rounded-lg border border-white/20 bg-[#060C18]/45 px-3 py-2 pr-8 text-xs text-white placeholder-slate-200/65 outline-none backdrop-blur-sm transition focus:border-amber-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-200/80 hover:text-white"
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
                  <div className="flex items-center justify-between pt-0.5 text-[11px]">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-slate-100/90">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-3 w-3 rounded border-white/25 bg-[#060C18]/50 accent-amber-400"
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
                  <div className="rounded-lg border border-amber-400/35 bg-amber-400/15 px-2.5 py-1.5 text-[11px] text-amber-100">
                    {statusMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-400/90 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-60"
                >
                  <span>
                    {isSubmitting
                      ? 'Memproses...'
                      : mode === 'login'
                        ? 'MASUK KE AKADEMI'
                        : mode === 'register'
                          ? 'DAFTAR PESERTA'
                          : 'KIRIM TAUTAN PULIH'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>

              <div className="mt-3 border-t border-white/15 pt-2.5 text-center text-[11px] text-slate-100/85">
                {mode === 'login' ? (
                  <>
                    Belum punya akun peserta?{' '}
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
                    Kembali ke halaman masuk
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Bilah Bawah Pilar */}
      <footer className="relative z-30 border-t border-white/15 bg-[#060B16]/55 px-5 py-3 pr-28 text-[11px] tracking-wider text-slate-200 backdrop-blur-md sm:px-8 sm:pr-36">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium">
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
          <div className="shrink-0 text-amber-300">
            DUNIA MENANTIKAN PEKABARAN.
          </div>
        </div>
      </footer>
    </div>
  );
}