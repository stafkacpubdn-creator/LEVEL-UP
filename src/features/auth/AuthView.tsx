
import { useState, type FormEvent } from 'react';
import {
  AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, 
  Sparkles, Shirt, Palette, UserRound,
} from 'lucide-react';
import type { AuthScreenMode, DemoSession, UserRole } from '../../types/levelup';
import { StaffAccess } from './StaffAccess';
interface AuthViewProps {
  onEnterDemo: (session: DemoSession) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

  const enter = (role: UserRole, name: string, mail: string) =>
    onEnterDemo({
      role,
      displayName: name,
      email: mail,
      isDemo: true,
    });

  const handleStaffAccess = (role: UserRole) =>
    enter(
      role,
      role === 'ADMIN' ? 'Admin Demo' : 'Fasilitator Demo',
      `${role.toLowerCase()}.contoh@demo.local`,
    );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    resetFeedback();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage('Masukkan alamat email yang valid (contoh: nama@email.com).');
      return;
    }

    if (mode === 'forgot') {
      setIsLoading(true);

      window.setTimeout(() => {
        setIsLoading(false);
        setSuccessMessage(
          `Simulasi selesai untuk ${trimmedEmail}. Tidak ada email pemulihan nyata yang dikirim pada Prototipe Fase 1.`,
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
          setErrorMessage('Kata sandi minimal 6 karakter untuk validasi formulir demo.');
          return;
        }

        if (password !== confirmPassword) {
          setErrorMessage('Konfirmasi kata sandi tidak cocok.');
          return;
        }

        if (!acceptedTerms) {
          setErrorMessage('Setujui keterangan privasi dan prototipe sebelum melanjutkan.');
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

        const profile = {
          nickname: nickname.trim(),
          characterId,
          outfitId,
          reflection,
          reflectionReason,
          displayName: displayName.trim(),
          email: trimmedEmail,
          createdAt: new Date().toISOString(),
          demo: true,
        };

        try {
          localStorage.setItem(
            `levelup_demo_profile_${trimmedEmail.toLowerCase()}`,
            JSON.stringify(profile),
          );
        } catch {
          /* storage may be unavailable */
        }

        enter('PLAYER', nickname.trim(), trimmedEmail);
      }, 320);

      return;
    }

    if (password.length < 6) {
      setErrorMessage('Kata sandi minimal 6 karakter untuk validasi formulir demo.');
      return;
    }

    setIsLoading(true);

    window.setTimeout(() => {
      setIsLoading(false);
      enter(
        'PLAYER',
        trimmedEmail.split('@')[0] || 'Peserta Demo',
        trimmedEmail,
      );
    }, 280);
  };

  const selectedCharacter =
    CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];

  const selectedOutfit =
    OUTFITS.find((o) => o.id === outfitId) ?? OUTFITS[0];

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[#061326] text-slate-100">
      <div className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}assets/peace-mission-hero.webp`}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[35%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#061326]/70 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/75 via-transparent to-[#061326]/40" />
        <div className="absolute inset-0 bg-[#061326]/40 lg:hidden" />
      </div>

      <header className="absolute inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}assets/brand/ma-can-logo-light.svg`}
            alt="MA·CAN"
            className="h-auto w-28 drop-shadow-[0_2px_6px_rgba(0,0,0,.7)] sm:w-64 xl:w-80"
          />
          <span className="hidden h-14 w-px bg-white/50 sm:block" />
          <div className="leading-tight">
            <div className="font-display text-xl font-extrabold italic tracking-[.12em] text-white sm:text-3xl">
              LEVEL UP
            </div>
            <div className="mt-1 text-[7px] font-semibold tracking-[.18em] sm:tracking-[.28em] text-slate-200 sm:text-[10px]">
              UNIT KHUSUS KOMUNIKATOR
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-7 rounded-full border border-white/30 bg-[#061326]/30 px-6 py-3 text-xs font-medium text-white backdrop-blur-md md:flex">
          <a href="#mission" className="hover:text-amber-300">Tentang Misi</a>
          <a href="#team" className="hover:text-amber-300">Tim Kami</a>
          <a href="#program" className="hover:text-amber-300">Program</a>
        </nav>

        <span className="shrink-0 whitespace-nowrap rounded-full border border-white/30 bg-[#061326]/40 px-3 py-2 text-xs text-white">
          ◎ ID
        </span>
      </header>

      <main className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center gap-5 px-4 pb-24 pt-24 lg:items-end lg:pb-14 lg:pr-24">
        <div className="flex w-full max-w-[430px] flex-col items-center gap-3">
          <section id="mission" aria-label="Misi Pekabaran" className="text-center drop-shadow-[0_3px_10px_rgba(0,0,0,.9)]">
            <p className="text-base font-bold uppercase tracking-[.28em] text-amber-300 lg:text-lg">
              Misi Pekabaran
            </p>
            <h1 className="mt-2 font-display font-extrabold italic uppercase leading-[1.02] text-white text-[clamp(2.4rem,min(4.2vw,7.4vh),5rem)] max-lg:text-[2.6rem]">
              Menuju<br />Peradaban<br /><span className="text-amber-300">Baru</span>
            </h1>
            <p className="mt-2 text-sm italic leading-snug text-white lg:text-base">
              Sampaikan Pesan.<br />
              Bangun Pemahaman.<br />
              Majukan Peradaban.
            </p>
          </section>

          <div className="animate-lu-enter w-full max-w-[330px] rounded-2xl border border-amber-300/55 bg-[#061326]/20 p-5 shadow-[0_20px_60px_rgba(0,0,0,.35)] backdrop-blur-[3px] [text-shadow:0_1px_4px_rgba(0,0,0,.9)]">
            {mode !== 'login' && (
              <button
                type="button"
                onClick={() =>
                  signupStage === 'identity'
                    ? setSignupStage('account')
                    : switchMode('login')
                }
                className="mb-3 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-sky-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {signupStage === 'identity'
                  ? 'Kembali ke data akun'
                  : 'Kembali ke Masuk'}
              </button>
            )}

            <div className="mb-4 text-center">
              <h2 className="font-display text-base font-semibold uppercase tracking-wide text-white">
                {mode === 'login'
                  ? 'Masuk ke LEVEL UP'
                  : mode === 'signup'
                    ? signupStage === 'identity'
                      ? 'Buat Identitas Peserta'
                      : 'Buat Akun Demo'
                    : 'Bantuan Kata Sandi (Demo)'}
              </h2>
              {mode !== 'login' && (
                <p className="mt-1 text-xs text-slate-300">
                  {mode === 'signup'
                    ? signupStage === 'identity'
                      ? 'Pilih nama panggilan, avatar, dan pakaian yang akan menemani perjalanan Anda.'
                      : 'Registrasi demo dimulai dari data akun.'
                    : 'Pratinjau alur pemulihan kata sandi.'}
                </p>
              )}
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
              <div className="max-h-[55svh] space-y-5 overflow-y-auto pr-1">
                <div className="rounded-2xl border border-amber-400/30 bg-slate-950/30 p-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-28 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCharacter.tone} text-6xl shadow-lg`}
                      aria-label={`Avatar ${selectedCharacter.name}`}
                    >
                      {selectedCharacter.emoji}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-amber-300">
                        <Sparkles size={16} />
                        <span className="text-xs font-semibold uppercase tracking-widest">
                          Pratinjau Peserta
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold text-white">
                        {nickname || 'Nama panggilan Anda'}
                      </h3>
                      <p className="text-xs text-slate-300">
                        {selectedCharacter.label}
                      </p>
                      <p className="mt-1 text-sm text-slate-100">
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
                    className="min-h-[44px] w-full rounded-xl border border-white/30 bg-slate-950/20 px-3.5 text-sm text-white placeholder:text-slate-300 focus:border-amber-400 focus:outline-none"
                  />
                  <p className="mt-1 text-xs text-slate-300">
                    Maksimal 24 karakter. Hindari data pribadi yang sensitif.
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <UserRound size={16} className="text-amber-300" />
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
                            : 'border-white/25 bg-slate-950/25 hover:border-slate-300'
                        }`}
                      >
                        <div className={`mx-auto flex h-16 items-center justify-center rounded-lg bg-gradient-to-br ${c.tone} text-4xl`}>
                          {c.emoji}
                        </div>
                        <span className="mt-1 block text-xs font-medium">{c.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Preset ilustratif pada prototipe; bukan avatar realistis final.
                  </p>
                </div>

                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Shirt size={16} className="text-amber-300" />
                    Pilih Pakaian
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {OUTFITS.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setOutfitId(o.id)}
                        className={`flex items-center gap-3 rounded-xl border p-3 text-left ${
                          outfitId === o.id
                            ? 'border-amber-400 bg-amber-400/15'
                            : 'border-white/25 bg-slate-950/25 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-2xl">{o.emoji}</span>
                        <span>
                          <span className="block text-xs font-semibold text-white">{o.label}</span>
                          <span className="block text-[10px] text-slate-300">{o.detail}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/20 bg-slate-950/25 p-3">
                  <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Palette size={16} className="text-amber-300" />
                    Refleksi ekspresi (opsional)
                  </div>

                  <label className="mb-1 block text-xs text-slate-200">
                    Avatar ini lebih menggambarkan
                  </label>
                  <select
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    className="mb-3 min-h-[42px] w-full rounded-lg border border-white/25 bg-slate-950/50 px-3 text-sm text-white"
                  >
                    <option value="current">Diri saya saat ini</option>
                    <option value="aspirational">Diri yang ingin saya kembangkan</option>
                    <option value="both">Gabungan keduanya</option>
                    <option value="just-character">Karakter yang saya sukai</option>
                  </select>

                  <label className="mb-1 block text-xs text-slate-200">
                    Alasan utama memilih tampilan
                  </label>
                  <select
                    value={reflectionReason}
                    onChange={(e) => setReflectionReason(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-white/25 bg-slate-950/50 px-3 text-sm text-white"
                  >
                    <option value="looks">Saya menyukai tampilannya</option>
                    <option value="comfort">Saya merasa nyaman dengan style ini</option>
                    <option value="expression">Saya ingin mengekspresikan diri</option>
                    <option value="experiment">Saya ingin mencoba sesuatu yang berbeda</option>
                  </select>

                  <p className="mt-2 text-[11px] text-slate-300">
                    Pilihan ini hanya bahan refleksi, tidak digunakan untuk menilai arketipe atau EQ.
                  </p>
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
                      const profile = {
                        nickname: nickname.trim(),
                        characterId,
                        outfitId,
                        reflection,
                        reflectionReason,
                        displayName: displayName.trim(),
                        email: email.trim(),
                        createdAt: new Date().toISOString(),
                        demo: true,
                      };
                      try {
                        localStorage.setItem(
                          `levelup_demo_profile_${email.trim().toLowerCase()}`,
                          JSON.stringify(profile),
                        );
                      } catch {
                        /* storage may be unavailable */
                      }
                      enter('PLAYER', nickname.trim(), email.trim());
                    }, 320);
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:brightness-105 disabled:opacity-60"
                >
                  {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>BUAT IDENTITAS &amp; MULAI</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label htmlFor="lu-display-name" className="mb-1.5 block text-xs font-medium text-slate-100">
                      Nama Lengkap
                    </label>
                    <input
                      id="lu-display-name"
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Nama Anda"
                      className="min-h-[44px] w-full rounded-xl border border-white/30 bg-slate-950/20 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-sky-400 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="lu-email" className="mb-1.5 block text-xs font-medium text-slate-100">
                    Alamat Email
                  </label>
                  <input
                    id="lu-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@contoh.id"
                    className="min-h-[44px] w-full rounded-xl border border-white/30 bg-slate-950/20 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-sky-400 focus:outline-none"
                  />
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="lu-password" className="text-xs font-medium text-slate-100">
                        Kata Sandi (Demo)
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="text-xs font-medium text-sky-300"
                        >
                          Lupa kata sandi?
                        </button>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        id="lu-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimal 6 karakter"
                        className="min-h-[44px] w-full rounded-xl border border-white/30 bg-slate-950/20 py-2.5 pl-3.5 pr-11 text-sm text-white placeholder:text-slate-300 focus:border-sky-400 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'signup' && (
                  <>
                    <div className="relative">
                      <label htmlFor="lu-confirm-password" className="mb-1.5 block text-xs font-medium text-slate-100">
                        Konfirmasi Kata Sandi
                      </label>
                      <input
                        id="lu-confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Ulangi kata sandi"
                        className="min-h-[44px] w-full rounded-xl border border-white/30 bg-slate-950/20 px-3.5 pr-11 text-sm text-white placeholder:text-slate-300 focus:border-sky-400 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label="Tampilkan atau sembunyikan konfirmasi"
                        className="absolute right-1.5 bottom-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/20 bg-slate-950/25 p-3 text-xs text-slate-100">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4"
                      />
                      <span>
                        Saya memahami ini prototipe Mode Demo tanpa akun nyata atau pengiriman data pribadi ke server.
                      </span>
                    </label>
                  </>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-200 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:brightness-105 disabled:opacity-60"
                >
                  {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {mode === 'login'
                      ? 'MASUK AKADEMI'
                      : mode === 'signup'
                        ? 'LANJUT KE IDENTITAS PESERTA'
                        : 'Simulasikan Permintaan Reset'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}

            {mode === 'login' && (
              <p className="mt-4 text-center text-xs text-slate-200">
                Belum memiliki akun demo?{' '}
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
              <p className="mt-5 text-center text-xs text-slate-200">
                Sudah memiliki akun demo?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="font-semibold text-sky-300"
                >
                  Masuk sekarang
                </button>
              </p>
            )}
            <p className="mt-3 text-center text-[10px] leading-snug text-slate-200">
              Mode Demo Fase 1: simulasi lokal, bukan keamanan produksi. Kata sandi tidak disimpan.
            </p>
          </div>
        </div>
      </main>

      <StaffAccess onGranted={handleStaffAccess} />

      <footer
        id="program"
        className="absolute inset-x-0 bottom-0 z-40 hidden items-center justify-center gap-7 border-t border-white/20 bg-[#061326]/35 px-6 py-4 text-[10px] font-semibold tracking-[.12em] text-white/90 backdrop-blur-sm lg:flex"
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
