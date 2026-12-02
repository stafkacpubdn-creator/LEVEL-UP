/* Run: npx tsx scripts/uitest.tsx — drives the real components in jsdom. Needs jsdom (npm i --no-save jsdom). */
import { JSDOM } from 'jsdom';
const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: 'http://localhost/', pretendToBeVisual: true });
const g = globalThis as Record<string, unknown>;
g.window = dom.window; g.document = dom.window.document; g.localStorage = dom.window.localStorage;
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
g.HTMLElement = dom.window.HTMLElement; g.Node = dom.window.Node; g.Event = dom.window.Event; g.MouseEvent = dom.window.MouseEvent;
g.IS_REACT_ACT_ENVIRONMENT = true;
(dom.window as unknown as { scrollTo: () => void }).scrollTo = () => {};

const { createRoot } = await import('react-dom/client');
const { act } = await import('react');
const React = await import('react');
const { LearningHub } = await import('../src/features/learning/LearningHub');

let pass = 0, fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.error('FAIL:', m); } };
const root = createRoot(document.getElementById('root')!);
await act(async () => { root.render(React.createElement(LearningHub, { isOpen: true, onClose: () => {} })); });

const $$ = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)];
const byText = (txt: string, sel = 'button') => $$(sel).find((e) => (e.textContent ?? '').includes(txt));
const click = async (el: HTMLElement | undefined, label: string) => { ok(!!el, `found ${label}`); if (el) await act(async () => { el.click(); }); };
const text = () => document.body.textContent ?? '';

// Hub shell
ok(text().includes('LEVEL UP · Lima Level'), 'hub renders');
ok($$('[role="tab"][aria-label="Pilih level"] button, [aria-label="Pilih level"] button').length === 5, 'five level tabs');
ok(text().includes('B01') && text().includes('B06'), 'BASIC modules listed');

// Locked level + preview mode
await click(byText('2. ABLE'), 'ABLE tab');
ok(text().includes('terbuka setelah kamu melewati Progression Gate BASIC'), 'ABLE locked by default');
await click(byText('Mode pratinjau'), 'preview toggle');
ok(byText('Materi', 'button[role="tab"]') !== undefined && !text().includes('terbuka setelah kamu melewati'), 'preview unlocks ABLE view');
await click(byText('Matikan mode pratinjau'), 'preview off');
await click(byText('1. BASIC'), 'BASIC tab');

// Module detail + rating + reflection + done
await click(byText('Mengenal Diri & Pola Komunikasi'), 'open B01');
ok(text().includes('Rekam berbicara 1–2 menit'), 'B01 practice visible');
await click($$('label').find((l) => l.textContent?.includes('L3 · Mandiri')), 'rubric L3');
await click(byText('Simpan penilaian'), 'save rating');
ok(text().includes('Tersimpan di perangkat ini'), 'rating saved');
await click(byText('Tandai selesai'), 'mark done');
ok(text().includes('Modul ditandai selesai'), 'module done');
ok(text().includes('XP:'), 'xp displayed');
await click(byText('Semua modul BASIC', 'button'), 'back');

// Assessment: answer everything with 4 / correct knowledge via real clicks
await click(byText('Asesmen', 'button[role="tab"]'), 'Asesmen tab');
await click(byText('Mulai asesmen'), 'start assessment');
for (let guard = 0; guard < 40; guard++) {
  const radios = $$('[role="radiogroup"] [role="radio"]');
  // Likert pages: click value 4 (aria-label starts with "4 -"); knowledge pages: click first option
  const groups = $$('[role="radiogroup"]');
  for (const grp of groups) {
    const opts = [...grp.querySelectorAll<HTMLElement>('[role="radio"]')];
    const likert = opts.find((o) => (o.getAttribute('aria-label') ?? '').startsWith('4 -'));
    await act(async () => { (likert ?? opts[1]).click(); });
  }
  void radios;
  const finish = byText('Selesai dan lihat hasil');
  if (finish && !(finish as HTMLButtonElement).disabled) { await click(finish, 'finish'); break; }
  const next = byText('Lanjut');
  if (!next || (next as HTMLButtonElement).disabled) break;
  await click(next, 'next page');
}
ok(text().includes('Skor indikatif pilot'), 'results shown after completing');
ok(text().includes('Peta kesenjangan per modul') && text().includes('Dimensi EQ') && text().includes('Archetype komunikasi'), 'results sections present');
ok(text().includes('Temuan utama'), 'insights present');
ok(!text().includes('NaN'), 'no NaN in results');

// Habit Quest
await click(byText('Susun Habit Quest dari hasil ini'), 'go habit');
ok(text().includes('Habit Quest 21 Hari'), 'habit intro');
await click(byText('Mulai hari ini'), 'start habit');
ok(text().includes('Hari ke-1 dari 21'), 'habit day 1');
ok(text().includes('Misi utama') || text().includes('Misi mini'), 'daily mission shown');
await click(byText('Simpan check-in'), 'check-in');
ok(text().includes('1 hari tercatat'), 'check-in recorded');
await click($$('button').find((b) => b.getAttribute('aria-label') === 'Hari 1, selesai'), 'day-1 cell marked');
ok($$('button').find((b) => b.getAttribute('aria-label') === 'Hari 5, belum tiba')?.hasAttribute('disabled') === true, 'future days disabled');

// Gate (unmet)
await click(byText('Gate', 'button[role="tab"]'), 'Gate tab');
ok(text().includes('Progression Gate: BASIC → ABLE'), 'gate header');
ok(text().includes('Langkah penguatan'), 'reinforcement steps shown');
ok(!byText('Buka level ABLE'), 'cannot unlock with unmet gate');

// Persistence
const saved = dom.window.localStorage.getItem('levelup.learning.v1.demo-player');
ok(!!saved && JSON.parse(saved).levels.BASIC.attempts.length === 1, 'progress persisted to localStorage');
ok(!(saved ?? '').toLowerCase().includes('password'), 'no credentials stored');

console.log(`\nuitest: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
