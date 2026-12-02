import { useState, type FormEvent } from 'react';
import {
  AlertCircle, ArrowLeft, CheckCircle2, Eye, EyeOff, Loader2, ShieldAlert,
  UserCheck, Sparkles, Shirt, Palette, UserRound,
} from 'lucide-react';
import { BRAND_INFO, ROLE_DESCRIPTIONS, WORLD_ZONES } from '../../data/demoData';
import type { AuthScreenMode, DemoSession, UserRole } from '../../types/levelup';

interface AuthViewProps { onEnterDemo: (session: DemoSession) => void; }
const LOUNGE_IMAGE = WORLD_ZONES[0].imagePath;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CHARACTERS = [
  { id: 'atlas', name: 'Atlas', emoji: '🧑🏻', label: 'Calm & grounded', tone: 'from-slate-700 to-blue-950' },
  { id: 'nova', name: 'Nova', emoji: '👩🏽', label: 'Bright & curious', tone: 'from-rose-900 to-purple-950' },
  { id: 'kai', name: 'Kai', emoji: '🧑🏾', label: 'Bold & energetic', tone: 'from-amber-900 to-red-950' },
  { id: 'aura', name: 'Aura', emoji: '👩🏻', label: 'Creative & calm', tone: 'from-teal-900 to-indigo-950' },
];
const OUTFITS = [
  { id: 'starter', label: 'Starter Casual', detail: 'T-shirt · jeans · sneakers', emoji: '👕' },
  { id: 'urban', label: 'Urban', detail: 'Streetwear · relaxed', emoji: '🧥' },
  { id: 'smart', label: 'Smart Casual', detail: 'Clean · confident', emoji: '👔' },
  { id: 'active', label: 'Active', detail: 'Sport · movement', emoji: '👟' },
  { id: 'creative', label: 'Creative', detail: 'Expressive · playful', emoji: '🎨' },
  { id: 'professional', label: 'Professional', detail: 'Modern · polished', emoji: '🧳' },
];

export function AuthView({ onEnterDemo }: AuthViewProps) {
  const [mode, setMode] = useState<AuthScreenMode>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('PLAYER');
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
  const [imageFailed, setImageFailed] = useState(false);

  const resetFeedback = () => { setErrorMessage(null); setSuccessMessage(null); };
  const switchMode = (nextMode: AuthScreenMode) => { setMode(nextMode); setSignupStage('account'); resetFeedback(); };
  const enter = (role: UserRole, name: string, mail: string) => onEnterDemo({ role, displayName: name, email: mail, isDemo: true });

  const handleQuickDemoEntry = (role: UserRole) => {
    resetFeedback(); setIsLoading(true);
    window.setTimeout(() => { setIsLoading(false); enter(role, role === 'PLAYER' ? 'Pemain Demo' : role === 'FACILITATOR' ? 'Fasilitator Demo' : 'Admin Demo', `${role.toLowerCase()}.contoh@demo.local`); }, 240);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault(); resetFeedback();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) { setErrorMessage('Masukkan alamat email yang valid (contoh: nama@email.com).'); return; }
    if (mode === 'forgot') {
      setIsLoading(true); window.setTimeout(() => { setIsLoading(false); setSuccessMessage(`Simulasi selesai untuk ${trimmedEmail}. Tidak ada email pemulihan nyata yang dikirim pada Prototipe Fase 1.`); }, 280); return;
    }
    if (mode === 'signup') {
      if (signupStage === 'account') {
        if (displayName.trim().length < 2) { setErrorMessage('Nama lengkap minimal 2 karakter.'); return; }
        if (password.length < 6) { setErrorMessage('Kata sandi minimal 6 karakter untuk validasi formulir demo.'); return; }
        if (password !== confirmPassword) { setErrorMessage('Konfirmasi kata sandi tidak cocok.'); return; }
        if (!acceptedTerms) { setErrorMessage('Setujui keterangan privasi dan prototipe sebelum melanjutkan.'); return; }
        setNickname(displayName.trim().split(/\s+/)[0]); setSignupStage('identity'); return;
      }
      if (nickname.trim().length < 2) { setErrorMessage('Nickname minimal 2 karakter.'); return; }
      setIsLoading(true);
      window.setTimeout(() => {
        setIsLoading(false);
        const profile = { nickname: nickname.trim(), characterId, outfitId, reflection, reflectionReason, displayName: displayName.trim(), email: trimmedEmail, createdAt: new Date().toISOString(), demo: true };
        try { localStorage.setItem(`levelup_demo_profile_${trimmedEmail.toLowerCase()}`, JSON.stringify(profile)); } catch { /* storage may be unavailable */ }
        enter('PLAYER', nickname.trim(), trimmedEmail);
      }, 320); return;
    }
    if (password.length < 6) { setErrorMessage('Kata sandi minimal 6 karakter untuk validasi formulir demo.'); return; }
    setIsLoading(true); window.setTimeout(() => { setIsLoading(false); enter(selectedRole, trimmedEmail.split('@')[0] || 'Peserta Demo', trimmedEmail); }, 280);
  };

  const selectedCharacter = CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];
  const selectedOutfit = OUTFITS.find((o) => o.id === outfitId) ?? OUTFITS[0];

  return (
    <div className="relative min-h-screen bg-[#070D1A] text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-12">
        <section aria-label="Lingkungan Kampus MA·CAN" className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-slate-800/80 lg:col-span-7 lg:min-h-screen lg:border-b-0 lg:border-r">
          {!imageFailed ? <img src={LOUNGE_IMAGE} alt={WORLD_ZONES[0].imageAlt} referrerPolicy="no-referrer" onError={() => setImageFailed(true)} className="absolute inset-0 h-full w-full object-cover object-center" /> : <div className="absolute inset-0 bg-gradient-to-br from-[#0B1730] via-[#10213D] to-[#070D1A]" />}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#070D1A] via-[#070D1A]/55 to-[#070D1A]/45" />
          <div className="relative z-10 flex items-center justify-between gap-4 p-6 sm:p-8"><div className="text-sm font-medium text-slate-200"><span className="font-display font-semibold tracking-wide text-amber-200">{BRAND_INFO.parentName}</span><span aria-hidden="true" className="mx-2 text-slate-400">·</span><span>{BRAND_INFO.parentFullName}</span></div></div>
          <div className="relative z-10 mt-auto p-6 sm:p-10 lg:p-12"><p className="text-xs font-medium tracking-wide text-sky-300">Pengalaman Belajar Gen-Z · Ekosistem MA·CAN</p><h1 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{BRAND_INFO.productName}</h1><p className="mt-2 max-w-xl text-base font-medium text-amber-200/95 sm:text-lg">{BRAND_INFO.tagline}</p><p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-200/90">Simulator komunikasi, kecerdasan sosial, dan pengembangan diri berbasis dunia kampus nyata. Mulai perjalanan Anda dari AWAL.</p></div>
        </section>

        <main className="flex flex-col justify-center bg-[#091122] px-5 py-8 sm:px-10 lg:col-span-5 lg:px-12">
          <div className="mx-auto w-full max-w-md animate-lu-enter">
            <div className="mb-6 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100"><div className="flex items-start gap-2.5"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true"/><div><p className="font-semibold text-amber-200">Mode Demo Prototipe Fase 1</p><p className="mt-0.5 text-amber-100/85">Autentikasi ini simulasi lokal, bukan sistem keamanan produksi. Tidak menyimpan kata sandi asli.</p></div></div></div>

            {mode !== 'login' && <button type="button" onClick={() => signupStage === 'identity' ? setSignupStage('account') : switchMode('login')} className="mb-3 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-sky-200"><ArrowLeft className="h-3.5 w-3.5"/> {signupStage === 'identity' ? 'Kembali ke data akun' : 'Kembali ke Masuk'}</button>}
            <div className="mb-6"><h2 className="font-display text-2xl font-semibold text-white">{mode === 'login' ? 'Masuk ke Ekosistem LEVEL UP' : mode === 'signup' ? signupStage === 'identity' ? 'Buat Player Identity' : 'Buat Akun Demo' : 'Bantuan Kata Sandi (Demo)'}</h2><p className="mt-1 text-sm text-slate-400">{mode === 'login' ? 'Masuk untuk melanjutkan perjalanan.' : mode === 'signup' ? signupStage === 'identity' ? 'Pilih nickname, avatar dan outfit yang akan menemani perjalanan Anda.' : 'Registrasi demo dimulai dari data akun.' : 'Pratinjau alur pemulihan kata sandi.'}</p></div>

            {mode !== 'forgot' && mode !== 'signup' && <div className="mb-5"><span className="mb-2 block text-xs font-medium text-slate-300">Peran Tujuan (Simulasi Routing Demo)</span><div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-[#0D182E] p-1">{(['PLAYER','FACILITATOR','ADMIN'] as UserRole[]).map((role) => <button key={role} type="button" onClick={() => setSelectedRole(role)} className={`min-h-[40px] rounded-lg px-2 py-2 text-xs font-semibold ${selectedRole === role ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800/70'}`}>{role}</button>)}</div><p className="mt-2 text-xs text-slate-400">{ROLE_DESCRIPTIONS[selectedRole].summaryId}</p></div>}

            {errorMessage && <div role="alert" className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0"/><span>{errorMessage}</span></div>}
            {successMessage && <div role="status" className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-100"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0"/><span>{successMessage}</span></div>}

            {mode === 'signup' && signupStage === 'identity' ? (
              <div className="space-y-5">
                <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#132443] to-[#0D182E] p-4"><div className="flex items-center gap-4"><div className={`flex h-28 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCharacter.tone} text-6xl shadow-lg`} aria-label={`Avatar ${selectedCharacter.name}`}>{selectedCharacter.emoji}</div><div className="min-w-0 flex-1"><div className="flex items-center gap-2 text-amber-300"><Sparkles size={16}/><span className="text-xs font-semibold uppercase tracking-widest">Player Preview</span></div><h3 className="mt-2 text-xl font-bold text-white">{nickname || 'Your nickname'}</h3><p className="text-xs text-slate-400">{selectedCharacter.label}</p><p className="mt-1 text-sm text-slate-200">{selectedOutfit.emoji} {selectedOutfit.label}</p></div></div></div>
                <div><label htmlFor="lu-nickname" className="mb-1.5 block text-xs font-medium text-slate-200">PLAYER NICKNAME</label><input id="lu-nickname" maxLength={24} value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder="Nama panggilan dalam LEVEL UP" className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#0D182E] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"/><p className="mt-1 text-xs text-slate-500">Maksimal 24 karakter. Hindari data pribadi yang sensitif.</p></div>
                <div><div className="mb-2 flex items-center gap-2 text-sm font-semibold"><UserRound size={16} className="text-amber-300"/> Pilih Character</div><div className="grid grid-cols-4 gap-2">{CHARACTERS.map((c) => <button key={c.id} type="button" onClick={() => setCharacterId(c.id)} className={`rounded-xl border p-2 text-center transition ${characterId === c.id ? 'border-amber-400 bg-amber-400/10' : 'border-slate-700 bg-[#0D182E] hover:border-slate-500'}`}><div className={`mx-auto flex h-16 items-center justify-center rounded-lg bg-gradient-to-br ${c.tone} text-4xl`}>{c.emoji}</div><span className="mt-1 block text-xs font-medium">{c.name}</span></button>)}</div><p className="mt-1 text-xs text-slate-500">Preset ilustratif pada prototipe; bukan avatar realistis final.</p></div>
                <div><div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Shirt size={16} className="text-amber-300"/> Pilih Outfit</div><div className="grid grid-cols-2 gap-2">{OUTFITS.map((o) => <button key={o.id} type="button" onClick={() => setOutfitId(o.id)} className={`flex items-center gap-3 rounded-xl border p-3 text-left ${outfitId === o.id ? 'border-amber-400 bg-amber-400/10' : 'border-slate-700 bg-[#0D182E] hover:border-slate-500'}`}><span className="text-2xl">{o.emoji}</span><span><span className="block text-xs font-semibold text-white">{o.label}</span><span className="block text-[10px] text-slate-400">{o.detail}</span></span></button>)}</div></div>
                <div className="rounded-xl border border-slate-800 bg-[#0D182E]/70 p-3"><div className="mb-2 flex items-center gap-2 text-sm font-semibold"><Palette size={16} className="text-amber-300"/> Refleksi ekspresi (opsional)</div><label className="mb-1 block text-xs text-slate-300">Avatar ini lebih menggambarkan</label><select value={reflection} onChange={(e) => setReflection(e.target.value)} className="mb-3 min-h-[42px] w-full rounded-lg border border-slate-700 bg-[#091122] px-3 text-sm"><option value="current">Diri saya saat ini</option><option value="aspirational">Diri yang ingin saya kembangkan</option><option value="both">Gabungan keduanya</option><option value="just-character">Karakter yang saya sukai</option></select><label className="mb-1 block text-xs text-slate-300">Alasan utama memilih tampilan</label><select value={reflectionReason} onChange={(e) => setReflectionReason(e.target.value)} className="min-h-[42px] w-full rounded-lg border border-slate-700 bg-[#091122] px-3 text-sm"><option value="looks">Saya menyukai tampilannya</option><option value="comfort">Saya merasa nyaman dengan style ini</option><option value="expression">Saya ingin mengekspresikan diri</option><option value="experiment">Saya ingin mencoba sesuatu yang berbeda</option></select><p className="mt-2 text-[11px] text-slate-500">Pilihan ini hanya bahan refleksi, tidak digunakan untuk menilai arketipe atau EQ.</p></div>
                <button type="button" disabled={isLoading} onClick={() => { resetFeedback(); if (nickname.trim().length < 2) { setErrorMessage('Nickname minimal 2 karakter.'); return; } setIsLoading(true); window.setTimeout(() => { setIsLoading(false); const profile = { nickname: nickname.trim(), characterId, outfitId, reflection, reflectionReason, displayName: displayName.trim(), email: email.trim(), createdAt: new Date().toISOString(), demo: true }; try { localStorage.setItem(`levelup_demo_profile_${email.trim().toLowerCase()}`, JSON.stringify(profile)); } catch { /* storage may be unavailable */ } enter('PLAYER', nickname.trim(), email.trim()); }, 320); }} className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:brightness-105 disabled:opacity-60">{isLoading && <Loader2 className="h-4 w-4 animate-spin"/>}<span>CREATE IDENTITY & ENTER AWAL</span></button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'signup' && <div><label htmlFor="lu-display-name" className="mb-1.5 block text-xs font-medium text-slate-200">Nama Lengkap</label><input id="lu-display-name" type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Nama Anda" className="min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-[#0D182E] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"/></div>}
                <div><label htmlFor="lu-email" className="mb-1.5 block text-xs font-medium text-slate-200">Alamat Email</label><input id="lu-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@contoh.id" className="min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-[#0D182E] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"/></div>
                {mode !== 'forgot' && <div><div className="mb-1.5 flex items-center justify-between"><label htmlFor="lu-password" className="text-xs font-medium text-slate-200">Kata Sandi (Demo)</label>{mode === 'login' && <button type="button" onClick={() => switchMode('forgot')} className="text-xs font-medium text-sky-300">Lupa kata sandi?</button>}</div><div className="relative"><input id="lu-password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimal 6 karakter" className="min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-[#0D182E] py-2.5 pl-3.5 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"/><button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'} className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800">{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div></div>}
                {mode === 'signup' && <><div className="relative"><label htmlFor="lu-confirm-password" className="mb-1.5 block text-xs font-medium text-slate-200">Konfirmasi Kata Sandi</label><input id="lu-confirm-password" type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Ulangi kata sandi" className="min-h-[44px] w-full rounded-xl border border-slate-700/80 bg-[#0D182E] px-3.5 pr-11 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"/><button type="button" onClick={() => setShowConfirmPassword((v) => !v)} aria-label="Tampilkan atau sembunyikan konfirmasi" className="absolute right-1.5 bottom-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800">{showConfirmPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div><label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-800 bg-[#0D182E]/70 p-3 text-xs text-slate-300"><input type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-0.5 h-4 w-4"/><span>Saya memahami ini prototipe Mode Demo tanpa akun nyata atau pengiriman data pribadi ke server.</span></label></>}
                <button type="submit" disabled={isLoading} className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60">{isLoading && <Loader2 className="h-4 w-4 animate-spin"/>}<span>{mode === 'login' ? ROLE_DESCRIPTIONS[selectedRole].destinationLabel : mode === 'signup' ? 'LANJUT KE PLAYER IDENTITY' : 'Simulasikan Permintaan Reset'}</span></button>
              </form>
            )}

            {mode === 'login' && <div className="mt-6 border-t border-slate-800 pt-5"><p className="mb-2.5 text-xs font-medium text-slate-400">Akses Cepat Review Fase 1</p><div className="grid grid-cols-1 gap-2 sm:grid-cols-3">{(['PLAYER','FACILITATOR','ADMIN'] as UserRole[]).map((role) => <button key={role} type="button" disabled={isLoading} onClick={() => handleQuickDemoEntry(role)} className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0D182E] px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/50"><UserCheck size={14} className="text-sky-300"/>Demo {role}</button>)}</div><p className="mt-5 text-center text-xs text-slate-400">Belum punya akun demo? <button type="button" onClick={() => switchMode('signup')} className="font-semibold text-sky-300 hover:text-sky-200">Daftar di sini</button></p></div>}
            {mode === 'signup' && signupStage === 'account' && <p className="mt-5 text-center text-xs text-slate-400">Sudah punya akun demo? <button type="button" onClick={() => switchMode('login')} className="font-semibold text-sky-300">Masuk sekarang</button></p>}
          </div>
        </main>
      </div>
    </div>
  );
}
