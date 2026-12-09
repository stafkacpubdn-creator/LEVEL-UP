import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Palette,
  Shirt,
  Sparkles,
  User,
  UserRound,
} from 'lucide-react';
import type { AuthScreenMode, DemoSession, UserRole } from '../../types/levelup';
import { LoginPanelShell } from '../../components/LoginPanelShell';

interface AuthViewProps {
  onEnterDemo: (session: DemoSession) => void;
}

const CHARACTERS = [
  { id: 'atlas', name: 'Atlas', emoji: '🧑🏻', label: 'Tenang dan membumi', tone: 'from-slate-700 to-blue-950' },
  { id: 'nova', name: 'Nova', emoji: '👩🏽', label: 'Cerah dan ingin tahu', tone: 'from-rose-900 to-purple-950' },
  { id: 'kai', name: 'Kai', emoji: '🧑🏾', label: 'Berani dan energik', tone: 'from-amber-900 to-red-950' },
  { id: 'aura', name: 'Aura', emoji: '👩🏻', label: 'Kreatif dan tenang', tone: 'from-teal-900 to-indigo-950' },
];

const OUTFITS = [
  { id: 'starter', label: 'Kasual Dasar', detail: 'Kaos · celana jin · sepatu', emoji: '👕' },
  { id: 'urban', label: 'Urban', detail: 'Gaya jalanan · santai', emoji: '🧥' },
  { id: 'smart', label: 'Kasual Rapi', detail: 'Rapi · percaya diri', emoji: '👔' },
  { id: 'active', label: 'Aktif', detail: 'Olahraga · leluasa bergerak', emoji: '👟' },
  { id: 'creative', label: 'Kreatif', detail: 'Ekspresif · ceria', emoji: '🎨' },
  { id: 'professional', label: 'Profesional', detail: 'Modern · elegan', emoji: '🧳' },
];

export function AuthView({ onEnterDemo }: AuthViewProps) {
  const [mode, setMode] = useState<AuthScreenMode>('login');
  const [signupStage, setSignupStage] = useState<'account' | 'identity'>('account');
  const [displayName, setDisplayName] = useState('');
  const [nickname, setNickname] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [characterId, setCharacterId] = useState('atlas');
  const [outfitId, setOutfitId] = useState('starter');
  const [reflection, setReflection] = useState('current');
  const [reflectionReason, setReflectionReason] = useState('looks');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const resetFeedback = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const switchMode = (nextMode: AuthScreenMode) => {
    setMode(nextMode);
    setSignupStage('account');
    resetFeedback();
  };

  const enterAsPlayer = (name: string, mail: string) =>
    onEnterDemo({
      role: 'PLAYER' as UserRole,
      displayName: name,
      email: mail,
      isDemo: true,
    });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    resetFeedback();

    const trimmedIdentifier = identifier.trim();

    if (!trimmedIdentifier || trimmedIdentifier.length < 3) {
      setErrorMessage('Masukkan email atau nama pengguna minimal 3 karakter.');
      return;
    }

    if (mode === 'forgot') {
      setIsLoading(true);
      window.setTimeout(() => {
        setIsLoading(false);
        setSuccessMessage(
          `Instruksi pemulihan kata sandi telah disimulasikan untuk ${trimmedIdentifier}.`,
        );
      }, 280);
      return;
    }

    if (mode === 'signup') {
      if (signupStage === 'account') {
        if (displayName.trim().length < 2) {
          setErrorMessage('Nama lengkap minimal 2 karakter.');
          return;
        }

        if (password.length < 6) {
          setErrorMessage('Kata sandi minimal 6 karakter.');
          return;
        }

        if (password !== confirmPassword) {
          setErrorMessage('Konfirmasi kata sandi tidak cocok.');
          return;
        }

        if (!acceptedTerms) {
          setErrorMessage('Centang persetujuan terlebih dahulu sebelum melanjutkan.');
          return;
        }

        setNickname(displayName.trim().split(/\s+/)[0]);
        setSignupStage('identity');
        return;
      }

      if (nickname.trim().length < 2) {
        setErrorMessage('Nama panggilan minimal 2 karakter.');
        return;
      }

      setIsLoading(true);
      window.setTimeout(() => {
        setIsLoading(false);

        const resolvedEmail = trimmedIdentifier.includes('@')
          ? trimmedIdentifier
          : `${trimmedIdentifier.toLowerCase()}@peserta.levelup`;

        const profile = {
          nickname: nickname.trim(),
          characterId,
          outfitId,
          reflection,
          reflectionReason,
          displayName: displayName.trim(),
          email: resolvedEmail,
          createdAt: new Date().toISOString(),
        };

        try {
          localStorage.setItem(
            `levelup_demo_profile_${resolvedEmail.toLowerCase()}`,
            JSON.stringify(profile),
          );
        } catch {
          /* storage tidak tersedia */
        }

        enterAsPlayer(nickname.trim(), resolvedEmail);
      }, 320);

      return;
    }

    if (password.length < 6) {
      setErrorMessage('Kata sandi minimal 6 karakter.');
      return;
    }

    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      const resolvedEmail = trimmedIdentifier.includes('@')
        ? trimmedIdentifier
        : `${trimmedIdentifier.toLowerCase()}@peserta.levelup`;
      const resolvedName = trimmedIdentifier.split('@')[0] || 'Peserta';

      try {
        if (rememberMe) {
          localStorage.setItem('levelup_last_identifier', trimmedIdentifier);
        } else {
          localStorage.removeItem('levelup_last_identifier');
        }
      } catch {
        /* abaikan jika storage dibatasi */
      }

      enterAsPlayer(resolvedName, resolvedEmail);
    }, 280);
  };

  const selectedCharacter =
    CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];

  const selectedOutfit =
    OUTFITS.find((o) => o.id === outfitId) ?? OUTFITS[0];

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[#061326] text-slate-100">
      {/* Latar Belakang Hero */}
      <div className="absolute inset-0">
        <img
          src="/assets/login-hero-poster.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full min-h-[100svh] w-full object-cover object-center"
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/login-hero-poster.webp"
          aria-hidden="true"
          className="absolute inset-0 h-full min-h-[100svh] w-full object-cover object-center"
        >
          <source src="/assets/login-hero-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#061326]/20 via-[#061326]/15 to-[#061326]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/85 via-transparent to-[#061326]/40" />
      </div>

      {/* Header Navigasi */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <img
            src="/assets/brand/gold ma-can-logo-holographic.svg"
            alt="MA·CAN"
            className="h-10 w-24 object-contain sm:h-12 sm:w-28"
          />
          <span className="hidden h-10 w-px bg-white/50 sm:block" />
          <div className="leading-tight">
            <div className="font-display text-xl font-extrabold italic tracking-[.12em] text-white sm:text-3xl">
              LEVEL UP
            </div>
            <div className="mt-1 text-[8px] font-semibold tracking-[.28em] text-slate-200 sm:text-[10px]">
              UNIT KHUSUS KOMUNIKATOR
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-7 rounded-full border border-white/30 bg-[#061326]/35 px-6 py-3 text-xs font-medium text-white backdrop-blur-md md:flex">
          <a href="#mission" className="hover:text-amber-300">Tentang Misi</a>
          <a href="#team" className="hover:text-amber-300">Tim Kami</a>
          <a href="#program" className="hover:text-amber-300">Program</a>
        </nav>

        <span className="rounded-full border border-white/30 bg-[#061326]/45 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md">
          ◎ ID
        </span>
      </header>

      {/* Konten Utama */}
      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1800px] grid-cols-1 items-center px-4 pt-24 md:px-8 lg:grid-cols-12 lg:px-10">
        {/* Tagline Misi Kiri */}
        <section
          id="mission"
          className="hidden lg:col-span-7 lg:block"
          aria-label="Misi Perdamaian"
        >
          <div className="max-w-[560px] pt-24">
            <p className="text-sm font-semibold uppercase tracking-[.28em] text-amber-300">
              MISI PERDAMAIAN
            </p>

            <h1 className="mt-3 font-display text-5xl font-semibold italic leading-[1.08] text-white xl:text-6xl">
              PERADABAN<br />BARU
            </h1>

            <p className="mt-5 max-w-sm text-right text-lg italic leading-relaxed text-white/90">
              Sampaikan Pesan.<br />
              Bangun Pemahaman.<br />
              Majukan Peradaban.
            </p>
          </div>
        </section>

        {/* Panel Masuk Ringkas (Khusus Peserta) */}
        <main className="relative z-20 flex min-h-[100svh] items-center justify-center px-4 py-28 sm:px-8 lg:col-span-5 lg:col-start-8 lg:px-5 lg:py-24">
          <LoginPanelShell className="mx-auto w-full max-w-[390px]">
            <div className="peace-login-panel mx-auto max-h-[calc(100svh-150px)] w-full max-w-[390px] overflow-y-auto overscroll-contain animate-lu-enter rounded-3xl border border-amber-300/60 bg-[#08172E]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,.6)] backdrop-blur-xl sm:p-7">
              {mode !== 'login' && (
                <button
                  type="button"
                  onClick={() =>
                    signupStage === 'identity'
                      ? setSignupStage('account')
                      : switchMode('login')
                  }
                  className="mb-4 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {signupStage === 'identity'
                    ? 'Kembali ke data akun'
                    : 'Kembali ke Masuk'}
                </button>
              )}

              <div className="mb-6 text-center">
                <h2 className="font-display text-xl font-bold tracking-[.08em] text-white sm:text-2xl">
                  {mode === 'login'
                    ? 'MASUK KE LEVEL UP'
                    : mode === 'signup'
                      ? signupStage === 'identity'
                        ? 'BUAT IDENTITAS PESERTA'
                        : 'DAFTAR AKUN PESERTA'
                      : 'PULIHKAN KATA SANDI'}
                </h2>

                <p className="mt-1.5 text-xs text-slate-300">
                  {mode === 'login'
                    ? 'Masuk untuk melanjutkan perjalanan belajar Anda.'
                    : mode === 'signup'
                      ? signupStage === 'identity'
                        ? 'Pilih nama panggilan, karakter, dan gaya yang menemani perjalanan Anda.'
                        : 'Lengkapi data akun untuk bergabung sebagai Peserta.'
                      : 'Masukkan email atau nama pengguna untuk mengatur ulang kata sandi.'}
                </p>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/15 p-3 text-xs text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div
                  role="status"
                  className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-3 text-xs text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {mode === 'signup' && signupStage === 'identity' ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-amber-400/30 bg-slate-950/40 p-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCharacter.tone} text-5xl shadow-lg`}
                        aria-label={`Avatar ${selectedCharacter.name}`}
                      >
                        {selectedCharacter.emoji}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-amber-300">
                          <Sparkles size={14} />
                          <span className="text-[11px] font-semibold uppercase tracking-widest">
                            Pratinjau Peserta
                          </span>
                        </div>
                        <h3 className="mt-1 truncate text-lg font-bold text-white">
                          {nickname || 'Nama panggilan Anda'}
                        </h3>
                        <p className="truncate text-xs text-slate-300">
                          {selectedCharacter.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-100">
                          {selectedOutfit.emoji} {selectedOutfit.label}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lu-nickname" className="mb-1.5 block text-xs font-medium text-slate-100">
                      NAMA PANGGILAN PESERTA
                    </label>
                    <input
                      id="lu-nickname"
                      maxLength={24}
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="Nama panggilan dalam LEVEL UP"
                      className="min-h-[44px] w-full rounded-xl border border-white/25 bg-slate-950/45 px-3.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
                      <UserRound size={15} className="text-amber-300" />
                      Pilih Karakter
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {CHARACTERS.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setCharacterId(c.id)}
                          className={`rounded-xl border p-2 text-center transition ${
                            characterId === c.id
                              ? 'border-amber-400 bg-amber-400/15'
                              : 'border-white/20 bg-slate-950/35 hover:border-slate-300'
                          }`}
                        >
                          <div className={`mx-auto flex h-12 items-center justify-center rounded-lg bg-gradient-to-br ${c.tone} text-3xl`}>
                            {c.emoji}
                          </div>
                          <span className="mt-1 block text-[11px] font-medium">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
                      <Shirt size={15} className="text-amber-300" />
                      Pilih Gaya Pakaian
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {OUTFITS.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setOutfitId(o.id)}
                          className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left ${
                            outfitId === o.id
                              ? 'border-amber-400 bg-amber-400/15'
                              : 'border-white/20 bg-slate-950/35 hover:border-slate-300'
                          }`}
                        >
                          <span className="text-xl">{o.emoji}</span>
                          <span className="min-w-0">
                            <span className="block truncate text-xs font-semibold text-white">{o.label}</span>
                            <span className="block truncate text-[10px] text-slate-300">{o.detail}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/15 bg-slate-950/35 p-3">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-200">
                      <Palette size={15} className="text-amber-300" />
                      Refleksi Ekspresi (Opsional)
                    </div>

                    <label className="mb-1 block text-[11px] text-slate-300">
                      Karakter ini lebih menggambarkan
                    </label>
                    <select
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                      className="mb-2.5 min-h-[40px] w-full rounded-lg border border-white/20 bg-slate-950/60 px-3 text-xs text-white"
                    >
                      <option value="current">Diri saya saat ini</option>
                      <option value="aspirational">Diri yang ingin saya kembangkan</option>
                      <option value="both">Gabungan keduanya</option>
                      <option value="just-character">Karakter yang saya sukai</option>
                    </select>

                    <label className="mb-1 block text-[11px] text-slate-300">
                      Alasan utama memilih tampilan
                    </label>
                    <select
                      value={reflectionReason}
                      onChange={(e) => setReflectionReason(e.target.value)}
                      className="min-h-[40px] w-full rounded-lg border border-white/20 bg-slate-950/60 px-3 text-xs text-white"
                    >
                      <option value="looks">Saya menyukai tampilannya</option>
                      <option value="comfort">Saya merasa nyaman dengan gaya ini</option>
                      <option value="expression">Saya ingin mengekspresikan diri</option>
                      <option value="experiment">Saya ingin mencoba sesuatu yang berbeda</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => {
                      resetFeedback();
                      if (nickname.trim().length < 2) {
                        setErrorMessage('Nama panggilan minimal 2 karakter.');
                        return;
                      }
                      setIsLoading(true);
                      window.setTimeout(() => {
                        setIsLoading(false);
                        const resolvedEmail = identifier.trim().includes('@')
                          ? identifier.trim()
                          : `${identifier.trim().toLowerCase()}@peserta.levelup`;
                        const profile = {
                          nickname: nickname.trim(),
                          characterId,
                          outfitId,
                          reflection,
                          reflectionReason,
                          displayName: displayName.trim(),
                          email: resolvedEmail,
                          createdAt: new Date().toISOString(),
                        };
                        try {
                          localStorage.setItem(
                            `levelup_demo_profile_${resolvedEmail.toLowerCase()}`,
                            JSON.stringify(profile),
                          );
                        } catch {
                          /* storage tidak tersedia */
                        }
                        enterAsPlayer(nickname.trim(), resolvedEmail);
                      }, 320);
                    }}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-3 text-xs font-extrabold uppercase tracking-[.12em] text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-105 disabled:opacity-60"
                  >
                    {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>BUAT IDENTITAS &amp; MULAI →</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {mode === 'signup' && (
                    <div>
                      <label htmlFor="lu-display-name" className="sr-only">
                        Nama Lengkap
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="lu-display-name"
                          type="text"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          placeholder="Nama Lengkap"
                          className="min-h-[46px] w-full rounded-xl border border-white/25 bg-slate-950/45 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="lu-identifier" className="sr-only">
                      Email atau Nama Pengguna
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="lu-identifier"
                        type="text"
                        autoComplete="username"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="Email atau Nama Pengguna"
                        className="min-h-[46px] w-full rounded-xl border border-white/25 bg-slate-950/45 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {mode !== 'forgot' && (
                    <div>
                      <label htmlFor="lu-password" className="sr-only">
                        Kata Sandi
                      </label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="lu-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Kata Sandi"
                          className="min-h-[46px] w-full rounded-xl border border-white/25 bg-slate-950/45 py-2.5 pl-10 pr-11 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === 'login' && (
                    <div className="flex items-center justify-between text-xs">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-slate-200">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="h-4 w-4 rounded border-white/30 bg-slate-950/50 accent-amber-400"
                        />
                        <span>Ingat saya</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="font-medium text-amber-300 underline-offset-2 hover:underline"
                      >
                        Lupa kata sandi?
                      </button>
                    </div>
                  )}

                  {mode === 'signup' && (
                    <>
                      <div className="relative">
                        <label htmlFor="lu-confirm-password" className="sr-only">
                          Konfirmasi Kata Sandi
                        </label>
                        <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="lu-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Ulangi Kata Sandi"
                          className="min-h-[46px] w-full rounded-xl border border-white/25 bg-slate-950/45 py-2.5 pl-10 pr-11 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((v) => !v)}
                          aria-label="Tampilkan atau sembunyikan konfirmasi kata sandi"
                          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
                        >
                          {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>

                      <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/15 bg-slate-950/35 p-3 text-xs text-slate-200">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => setAcceptedTerms(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-amber-400"
                        />
                        <span>
                          Saya menyetujui ketentuan penggunaan platform pembelajaran LEVEL UP.
                        </span>
                      </label>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-3 text-xs font-extrabold uppercase tracking-[.12em] text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-105 disabled:opacity-60"
                  >
                    {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>
                      {mode === 'login'
                        ? 'MASUK KE AKADEMI →'
                        : mode === 'signup'
                          ? 'LANJUT PILIH IDENTITAS →'
                          : 'KIRIM TAUTAN PEMULIHAN →'}
                    </span>
                  </button>
                </form>
              )}

              {mode === 'login' && (
                <p className="mt-5 text-center text-xs text-slate-300">
                  Belum punya akun peserta?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className="font-semibold text-amber-300 hover:text-amber-200"
                  >
                    Daftar di sini
                  </button>
                </p>
              )}

              {mode === 'signup' && signupStage === 'account' && (
                <p className="mt-5 text-center text-xs text-slate-300">
                  Sudah punya akun?{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-amber-300 hover:text-amber-200"
                  >
                    Masuk sekarang
                  </button>
                </p>
              )}
            </div>
          </LoginPanelShell>
        </main>
      </div>

      {/* Footer 6 Pilar */}
      <footer
        id="program"
        className="fixed inset-x-0 bottom-0 z-50 hidden items-center justify-center gap-7 border-t border-white/20 bg-[#061326]/45 px-6 py-4 text-[10px] font-semibold tracking-[.12em] text-white/90 backdrop-blur-md lg:flex"
      >
        <span>◉ AMATI</span>
        <span>⌕ TEMUKAN</span>
        <span>♧ TERHUBUNG</span>
        <span>☏ BERKOMUNIKASI</span>
        <span>▥ PENGARUHI</span>
        <span>▱ BANGUN</span>
        <span className="ml-2 border-l border-white/50 pl-7 italic tracking-[.3em]">
          DUNIA MENANTIKAN PEKABARAN.
        </span>
      </footer>
    </div>
  );
}