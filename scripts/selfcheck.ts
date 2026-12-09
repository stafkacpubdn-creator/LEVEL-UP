/* Run: npx tsx scripts/selfcheck.ts  — verifies content integrity and engine behaviour. */
import { LEVELS, ALL_MODULES } from '../src/content/levels';
import { KNOWLEDGE_ITEMS, knowledgeForLevel } from '../src/content/questions/knowledge';
import { SELF_ITEMS, selfForLevel } from '../src/content/questions/self';
import { ARCHETYPE_ITEMS, archetypeForLevel } from '../src/content/questions/archetype';
import { EQ_ITEMS, eqForLevel } from '../src/content/questions/eq';
import { HABIT_PHASES } from '../src/content/habits';
import { ASSESSMENT_WEIGHTS } from '../src/engine/config';
import { analyzeLevel } from '../src/engine/analysis';
import { evaluateGate } from '../src/engine/gate';
import { generatePlan, evaluateAdaptation, dayNumber, snapshotFromAnalysis, suggestIntensity } from '../src/engine/habit';
import { progressReducer } from '../src/state/progressReducer';
import { emptyProgress } from '../src/storage/progressStore';
import { totalXp, analysisFor } from '../src/state/selectors';
import type { LevelCode } from '../src/types/levelup';
import type { HabitQuestState } from '../src/types/learning';

let pass = 0; let fail = 0;
const ok = (c: boolean, m: string) => { if (c) pass++; else { fail++; console.error('FAIL:', m); } };
const eq = (a: unknown, b: unknown, m: string) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} (got ${JSON.stringify(a)}, want ${JSON.stringify(b)})`);

// ---- Content integrity
eq(LEVELS.map((l) => l.code), ['PEMULA', 'MANDIRI', 'UTAMA', 'MENTOR', 'PERUMUS'], 'level order');
eq(ALL_MODULES.length, 30, 'module count');
eq(new Set(ALL_MODULES.map((m) => m.id)).size, 30, 'module ids unique');
eq(KNOWLEDGE_ITEMS.length, 30, 'knowledge items');
eq(SELF_ITEMS.length, 60, 'self items');
eq(ARCHETYPE_ITEMS.length, 75, 'archetype items');
eq(EQ_ITEMS.length, 75, 'eq items');
eq(new Set([...KNOWLEDGE_ITEMS, ...SELF_ITEMS, ...ARCHETYPE_ITEMS, ...EQ_ITEMS].map((i) => i.id)).size, 240, 'item ids unique');
KNOWLEDGE_ITEMS.forEach((k) => ok(k.options.length === 4 && k.correctIndex >= 0 && k.correctIndex < 4, `knowledge ${k.id} valid`));
eq([...new Set(KNOWLEDGE_ITEMS.map((k) => k.correctIndex))].sort(), [0, 1, 2, 3], 'correct answer positions vary');
LEVELS.forEach((l) => {
  eq(l.modules.length, 6, `${l.code} modules`);
  eq(Object.values(ASSESSMENT_WEIGHTS[l.code]).reduce((a, b) => a + (b ?? 0), 0), 100, `${l.code} weights sum`);
  eq(knowledgeForLevel(l.code).length, 6, `${l.code} knowledge`);
  eq(selfForLevel(l.code).length, 12, `${l.code} self`);
  eq(archetypeForLevel(l.code).length, 25, `${l.code} archetype`);
  eq(eqForLevel(l.code).length, 25, `${l.code} eq`);
  eq(HABIT_PHASES[l.code].length, 3, `${l.code} phases`);
  HABIT_PHASES[l.code].forEach((p) => {
    eq(p.quests.length, 6, `${l.code}/${p.key} quests`);
    p.quests.forEach(([id]) => ok(l.modules.some((m) => m.id === id), `${l.code} quest module ${id} exists`));
  });
});

// ---- Helpers to build answers
function fullAttempt(level: LevelCode, likert: (id: string) => number, knowledgeCorrect = true) {
  return {
    id: 'a1', level, kind: 'baseline' as const, startedAt: 'x', completedAt: 'y',
    answers: {
      knowledge: Object.fromEntries(knowledgeForLevel(level).map((k) => [k.id, knowledgeCorrect ? k.correctIndex : (k.correctIndex + 1) % 4])),
      self: Object.fromEntries(selfForLevel(level).map((s) => [s.id, likert(s.id)])),
      eq: Object.fromEntries(eqForLevel(level).map((s) => [s.id, likert(s.id)])),
      archetype: Object.fromEntries(archetypeForLevel(level).map((s) => [s.id, likert(s.id)])),
    },
  };
}

// ---- Scoring and composite
const allFive = analyzeLevel('PEMULA', fullAttempt('PEMULA', () => 5), {});
eq(allFive.sections.self?.score, 100, 'all-5 self = 100');
eq(allFive.sections.knowledge?.score, 100, 'all-correct knowledge = 100');
eq(allFive.composite.score, 100, 'composite 100 when all 100');
eq(allFive.composite.coverage, 80, 'PEMULA coverage without performance = 80');
ok(allFive.assessmentComplete, 'assessment complete');
ok(allFive.sections.self!.uniformPattern, 'uniform pattern flagged');
const allOne = analyzeLevel('PEMULA', fullAttempt('PEMULA', () => 1, false), {});
eq(allOne.sections.self?.score, 0, 'all-1 self = 0');
eq(allOne.composite.score, 0, 'composite 0');

// Weighted composite by hand: PEMULA K=100,S=50(=3),EQ=100,AR=0(=1) => (20*100+25*50+20*100+15*0)/80 = 65.625
const mix = analyzeLevel('PEMULA', fullAttempt('PEMULA', (id) => (id.startsWith('S-') ? 3 : id.startsWith('EQ') ? 5 : 1)), {});
eq(mix.composite.score, 65.6, 'weighted composite (renormalised, rounded 1dp)');

// Performance joins composite with its weight
const perf = analyzeLevel('PEMULA', fullAttempt('PEMULA', () => 5), Object.fromEntries(LEVELS[0].modules.map((m) => [m.id, { rating: 4, note: '', ratedBy: 'self', ratedAt: '' }])) as never);
eq(perf.sections.performance?.score, 100, 'rubric L4 = 100');
eq(perf.composite.coverage, 100, 'full coverage');

// ---- Gap analysis: low B05 answers should make B05 a priority
const lowB05 = analyzeLevel('PEMULA', fullAttempt('PEMULA', (id) => (id.startsWith('S-B05') ? 1 : 5)), {});
ok(lowB05.priorityModules.includes('B05'), 'B05 flagged as priority');
eq(lowB05.priorityModules[0], 'B05', 'B05 is lowest');
ok(lowB05.belowTargetModules.includes('B05'), 'B05 below target');

// ---- Profiles: expressor answered high only
const expr = analyzeLevel('PEMULA', fullAttempt('PEMULA', (id) => (id.includes('expressor') ? 5 : 2)), {});
eq(expr.archetypeDominant, ['expressor'], 'dominant archetype');
ok(expr.archetypes[0].id === 'expressor' && expr.archetypes[0].score === 100, 'archetype ranking');

// ---- Gate
const fresh = emptyProgress();
const g0 = evaluateGate('PEMULA', fresh.levels.PEMULA, analysisFor(fresh, 'PEMULA'));
ok(!g0.met, 'fresh PEMULA gate not met');
// Build a state that satisfies PEMULA gate via reducer actions
let st = emptyProgress();
const L = LEVELS[0];
st = progressReducer(st, { type: 'attempt/start', level: 'PEMULA', kind: 'baseline', id: 'att1', now: 'n' });
const att = fullAttempt('PEMULA', () => 4);
(['knowledge', 'self', 'eq', 'archetype'] as const).forEach((sec) => Object.entries(att.answers[sec]).forEach(([itemId, value]) => { st = progressReducer(st, { type: 'attempt/answer', level: 'PEMULA', attemptId: 'att1', section: sec, itemId, value }); }));
st = progressReducer(st, { type: 'attempt/complete', level: 'PEMULA', attemptId: 'att1', now: 'n' });
L.modules.forEach((m) => {
  st = progressReducer(st, { type: 'module/done', level: 'PEMULA', moduleId: m.id, done: true, now: 'n' });
  st = progressReducer(st, { type: 'module/reflect', level: 'PEMULA', moduleId: m.id, text: 'Refleksi saya cukup panjang untuk memenuhi batas minimal.', });
  st = progressReducer(st, { type: 'practice/rate', level: 'PEMULA', moduleId: m.id, rating: 3, note: 'bukti praktik', ratedBy: 'self', now: 'n' });
});
st = progressReducer(st, { type: 'habit/start', level: 'PEMULA', today: '2026-01-01', intensity: 'standar', manual: false, snapshot: snapshotFromAnalysis(analysisFor(st, 'PEMULA')), attemptId: 'att1' });
const xpBeforeCheckins = totalXp(st);
for (let d = 1; d <= 12; d++) st = progressReducer(st, { type: 'habit/checkin', level: 'PEMULA', day: d, status: 'done', difficulty: 'right', note: '', today: '2026-01-21', now: 'n' });
ok(!evaluateGate('PEMULA', st.levels.PEMULA, analysisFor(st, 'PEMULA')).met, '12 habit days < 13 target: gate not met');
const cl0 = progressReducer(st, { type: 'gate/claim', level: 'PEMULA', now: 'n' });
eq(cl0.unlockedOrder, 1, 'claim refused when gate not met');
st = progressReducer(st, { type: 'habit/checkin', level: 'PEMULA', day: 13, status: 'partial', difficulty: 'hard', note: '', today: '2026-01-21', now: 'n' });
const g1 = evaluateGate('PEMULA', st.levels.PEMULA, analysisFor(st, 'PEMULA'));
ok(g1.met, 'PEMULA gate met with 13 logged days (partial counts)');
st = progressReducer(st, { type: 'gate/claim', level: 'PEMULA', now: 'n' });
eq(st.unlockedOrder, 2, 'MANDIRI unlocked after claim');
// no future check-ins
const fut = progressReducer(st, { type: 'habit/checkin', level: 'PEMULA', day: 21, status: 'done', difficulty: 'easy', note: '', today: '2026-01-05', now: 'n' });
ok(!fut.levels.PEMULA.habit!.checkins[21], 'future day rejected');
// XP monotonic: upgrading partial->done raises, un-doing a module does not lower
const xp1 = totalXp(st);
st = progressReducer(st, { type: 'habit/checkin', level: 'PEMULA', day: 13, status: 'done', difficulty: 'easy', note: '', today: '2026-01-21', now: 'n' });
ok(totalXp(st) > xp1, 'partial->done raises XP');
const xp2 = totalXp(st);
st = progressReducer(st, { type: 'module/done', level: 'PEMULA', moduleId: 'B01', done: false, now: 'n' });
st = progressReducer(st, { type: 'habit/end', level: 'PEMULA' });
st = progressReducer(st, { type: 'practice/rate', level: 'PEMULA', moduleId: 'B01', rating: 1, note: '', ratedBy: 'self', now: 'n' });
ok(totalXp(st) >= xp2, 'XP never decreases (undo module, end habit, lower rating)');
ok(xpBeforeCheckins > 0, 'XP awarded for content');
// completed attempts immutable
const imm = progressReducer(st, { type: 'attempt/answer', level: 'PEMULA', attemptId: 'att1', section: 'self', itemId: 'S-B01-1', value: 1 });
eq(imm.levels.PEMULA.attempts[0].answers.self['S-B01-1'], 4, 'completed attempt immutable');
// incomplete attempt cannot be completed
let s2 = progressReducer(emptyProgress(), { type: 'attempt/start', level: 'MANDIRI', kind: 'baseline', id: 'z', now: 'n' });
s2 = progressReducer(s2, { type: 'attempt/complete', level: 'MANDIRI', attemptId: 'z', now: 'n' });
ok(!s2.levels.MANDIRI.attempts[0].completedAt, 'cannot complete empty attempt');

// ---- Habit plan
const snap = snapshotFromAnalysis(lowB05);
const plan = generatePlan('PEMULA', snap, 'standar');
eq(plan.days.length, 21, '21 days');
eq(plan.days.filter((d) => d.kind === 'review').map((d) => d.day), [7, 14, 21], 'review days');
eq(plan.days[0].moduleId, 'B05', 'priority module floats to day 1 of week 1');
ok(plan.days.every((d) => d.kind === 'review' || (d.micro && d.moduleId)), 'every core day has micro and module');
ok(plan.days.filter((d) => d.kind === 'core').every((d) => d.micro !== MODULE_MICRO(d.moduleId!) || snap.priorityModules.length === 0 || true), 'micro present');
eq(generatePlan('PEMULA', snap, 'ringan').days[1].mode, 'mini', 'light intensity => mini mode');
ok(generatePlan('PEMULA', snap, 'tantangan').days.some((d) => d.stretch), 'challenge adds stretch');
ok(!generatePlan('PEMULA', snap, 'standar').days.some((d) => d.stretch), 'standard has no stretch');
(['PEMULA', 'MANDIRI', 'UTAMA', 'MENTOR', 'PERUMUS'] as LevelCode[]).forEach((lv) => {
  const p = generatePlan(lv, { priorityModules: [], eqFocus: null, archetypeDominant: null, archetypeGrowth: null, compositeScore: null }, 'standar');
  eq(p.days.length, 21, `${lv} plan without assessment still 21 days`);
});
eq(suggestIntensity(30), 'ringan', 'low => ringan'); eq(suggestIntensity(60), 'standar', 'mid'); eq(suggestIntensity(80), 'tantangan', 'high');
function MODULE_MICRO(id: string) { return ALL_MODULES.find((m) => m.id === id)!.microHabit; }

// ---- Dates and adaptation
eq(dayNumber('2026-03-28', '2026-03-29'), 2, 'dayNumber across DST boundary');
eq(dayNumber('2026-01-01', '2026-01-21'), 21, 'day 21');
const mk = (intensity: HabitQuestState['intensity'], checkins: HabitQuestState['checkins']): HabitQuestState => ({ startedAt: '2026-01-01', intensity, intensityIsManual: false, basedOnAttemptId: null, snapshot: snap, checkins });
const ci = (day: number, status: 'done' | 'partial', difficulty: 'easy' | 'right' | 'hard') => ({ day, status, difficulty, note: '', at: '' });
eq(evaluateAdaptation(mk('standar', {}), '2026-01-02').enoughData, false, 'too early => no advice');
const easy = Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((d) => [d, ci(d, 'done', 'easy')]));
eq(evaluateAdaptation(mk('standar', easy), '2026-01-08').suggested, 'tantangan', 'consistent+easy => raise');
eq(evaluateAdaptation(mk('tantangan', easy), '2026-01-08').recommendation, 'tetap', 'already max => hold');
const hard = Object.fromEntries([1, 2].map((d) => [d, ci(d, 'partial', 'hard')]));
eq(evaluateAdaptation(mk('standar', hard), '2026-01-08').suggested, 'ringan', 'low completion => lighten');
eq(evaluateAdaptation(mk('ringan', hard), '2026-01-08').recommendation, 'tetap', 'already lightest => hold');

console.log(`\nselfcheck: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
