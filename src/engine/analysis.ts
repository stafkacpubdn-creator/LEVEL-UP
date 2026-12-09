import { ARCHETYPES, EQ_DIMENSIONS, MODULE_BY_ID, ARCHETYPE_IDS, EQ_IDS, getLevel } from '../content/levels';
import { archetypeForLevel } from '../content/questions/archetype';
import { eqForLevel } from '../content/questions/eq';
import { knowledgeForLevel } from '../content/questions/knowledge';
import { selfForLevel } from '../content/questions/self';
import type { LevelCode } from '../types/levelup';
import type {
  ArchetypeId,
  AssessmentAttempt,
  EqDimensionId,
  PracticeRating,
} from '../types/learning';
import { ASSESSMENT_WEIGHTS, DEVELOPING_SCORE, TARGET_SCORE, type WeightKey } from './config';
import { isUniformPattern, likertToScore, mean, round1, rubricToScore } from './scoring';
import type {
  AnalysisResult,
  ModuleBand,
  ModuleScore,
  ProfileEntry,
  SectionDelta,
  SectionScore,
} from './types';

/** In EXPERT, the 6 practices split into performance / mentoring / impact (PDF slide 17). */
export const EXPERT_MENTORING_PRACTICE = 'E02';
export const EXPERT_IMPACT_PRACTICE = 'E06';

export function bandFor(score: number | null): ModuleBand {
  if (score === null) return 'unknown';
  if (score >= TARGET_SCORE) return 'strong';
  if (score >= DEVELOPING_SCORE) return 'developing';
  return 'priority';
}

function likertSection(values: number[], total: number): SectionScore | undefined {
  if (values.length === 0) return undefined;
  return {
    score: round1(likertToScore(mean(values))),
    answered: values.length,
    total,
    complete: values.length >= total,
    uniformPattern: isUniformPattern(values),
  };
}

function practiceSection(ids: string[], practice: Record<string, PracticeRating>): SectionScore | undefined {
  const rated = ids.filter((id) => practice[id]).map((id) => practice[id].rating);
  if (rated.length === 0) return undefined;
  return {
    score: round1(mean(rated.map(rubricToScore))),
    answered: rated.length,
    total: ids.length,
    complete: rated.length >= ids.length,
    uniformPattern: false,
  };
}

function profile<T extends string>(
  ids: T[],
  items: Array<{ id: string }>,
  groupOf: (itemId: string) => T,
  answers: Record<string, number>,
): ProfileEntry<T>[] {
  const out = ids.map((id) => {
    const groupItems = items.filter((i) => groupOf(i.id) === id);
    const vals = groupItems.map((i) => answers[i.id]).filter((v): v is number => typeof v === 'number');
    const m = vals.length ? mean(vals) : 0;
    return {
      id,
      mean: round1(m),
      score: vals.length ? round1(likertToScore(m)) : 0,
      answered: vals.length,
      total: groupItems.length,
    };
  });
  // Stable sort: high -> low, ties keep canonical order.
  return out
    .map((e, idx) => ({ e, idx }))
    .sort((a, b) => b.e.score - a.e.score || a.idx - b.idx)
    .map((x) => x.e);
}

export function analyzeLevel(
  level: LevelCode,
  attempt: AssessmentAttempt | null,
  practice: Record<string, PracticeRating>,
): AnalysisResult {
  const def = getLevel(level);
  const kItems = knowledgeForLevel(level);
  const sItems = selfForLevel(level);
  const aItems = archetypeForLevel(level);
  const eItems = eqForLevel(level);
  const ans = attempt?.answers ?? { knowledge: {}, self: {}, eq: {}, archetype: {} };

  // ---- Sections
  const sections: AnalysisResult['sections'] = {};
  const kCorrect = kItems.filter((k) => k.id in ans.knowledge).map((k) => (ans.knowledge[k.id] === k.correctIndex ? 100 : 0));
  if (kCorrect.length) {
    sections.knowledge = { score: round1(mean(kCorrect)), answered: kCorrect.length, total: kItems.length, complete: kCorrect.length >= kItems.length, uniformPattern: false };
  }
  const selfSec = likertSection(sItems.map((s) => ans.self[s.id]).filter((v): v is number => typeof v === 'number'), sItems.length);
  if (selfSec) sections.self = selfSec;
  const eqSec = likertSection(eItems.map((e) => ans.eq[e.id]).filter((v): v is number => typeof v === 'number'), eItems.length);
  if (eqSec) sections.eq = eqSec;
  const arSec = likertSection(aItems.map((a) => ans.archetype[a.id]).filter((v): v is number => typeof v === 'number'), aItems.length);
  if (arSec) sections.archetype = arSec;

  const practiceIds = def.modules.map((m) => m.id);
  if (level === 'PERUMUS') {
    const perf = practiceSection(practiceIds.filter((id) => id !== EXPERT_MENTORING_PRACTICE && id !== EXPERT_IMPACT_PRACTICE), practice);
    if (perf) sections.performance = perf;
    const men = practiceSection([EXPERT_MENTORING_PRACTICE], practice);
    if (men) sections.mentoring = men;
    const imp = practiceSection([EXPERT_IMPACT_PRACTICE], practice);
    if (imp) sections.impact = imp;
  } else {
    const perf = practiceSection(practiceIds, practice);
    if (perf) sections.performance = perf;
  }

  // ---- Composite (weights renormalised over sections that have data; coverage shown honestly)
  const weights = ASSESSMENT_WEIGHTS[level];
  let wSum = 0;
  let acc = 0;
  (Object.keys(weights) as WeightKey[]).forEach((k) => {
    const sec = sections[k];
    const w = weights[k] ?? 0;
    if (sec && w > 0) {
      wSum += w;
      acc += w * sec.score;
    }
  });
  const composite = { score: wSum > 0 ? round1(acc / wSum) : null, coverage: wSum };

  // ---- Per-module gap analysis (knowledge + self + practice, equal weight among available components)
  const modules: ModuleScore[] = def.modules.map((m) => {
    const components: ModuleScore['components'] = {};
    const k = kItems.find((x) => x.moduleId === m.id);
    if (k && k.id in ans.knowledge) components.knowledge = ans.knowledge[k.id] === k.correctIndex ? 100 : 0;
    const sv = sItems.filter((s) => s.moduleId === m.id).map((s) => ans.self[s.id]).filter((v): v is number => typeof v === 'number');
    if (sv.length) components.self = round1(likertToScore(mean(sv)));
    if (practice[m.id]) components.practice = round1(rubricToScore(practice[m.id].rating));
    const parts = Object.values(components);
    const score = parts.length ? round1(mean(parts)) : null;
    return { moduleId: m.id, score, band: bandFor(score), components };
  });

  const known = modules.filter((m) => m.score !== null);
  const byAsc = [...known].sort((a, b) => (a.score ?? 0) - (b.score ?? 0) || a.moduleId.localeCompare(b.moduleId));
  const priorityModules = byAsc.slice(0, 3).map((m) => m.moduleId);
  const belowTargetModules = byAsc.filter((m) => (m.score ?? 0) < TARGET_SCORE).map((m) => m.moduleId);
  const strengthModules = [...known].sort((a, b) => (b.score ?? 0) - (a.score ?? 0) || a.moduleId.localeCompare(b.moduleId)).slice(0, 2).map((m) => m.moduleId);

  // ---- Profiles
  const archetypes = profile<ArchetypeId>(ARCHETYPE_IDS, aItems, (id) => aItems.find((a) => a.id === id)!.archetype, ans.archetype);
  const eq = profile<EqDimensionId>(EQ_IDS, eItems, (id) => eItems.find((e) => e.id === id)!.dimension, ans.eq);
  const hasArchetype = archetypes.some((a) => a.answered > 0);
  const hasEq = eq.some((e) => e.answered > 0);

  const topArch = hasArchetype ? archetypes[0].score : 0;
  const archetypeDominant = hasArchetype ? archetypes.filter((a) => a.score === topArch && a.answered > 0).map((a) => a.id) : [];
  const archetypeGrowth = hasArchetype ? [...archetypes].reverse().find((a) => a.answered > 0)?.id ?? null : null;
  const eqStrongest = hasEq ? eq[0].id : null;
  const eqFocus = hasEq ? [...eq].reverse().find((e) => e.answered > 0)?.id ?? null : null;

  const assessmentComplete = !!attempt?.completedAt && (['knowledge', 'self', 'eq', 'archetype'] as const).every((k) => sections[k]?.complete);

  const result: AnalysisResult = {
    level, attemptId: attempt?.id ?? null, sections, composite, modules, archetypes, eq,
    priorityModules, belowTargetModules, strengthModules, archetypeDominant, archetypeGrowth,
    eqStrongest, eqFocus, insights: [], cautions: [], assessmentComplete,
  };
  const { insights, cautions } = buildInsights(result);
  result.insights = insights;
  result.cautions = cautions;
  return result;
}

const titleOf = (id: string) => `${id} ${MODULE_BY_ID[id]?.title ?? id}`;
const join = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} dan ${xs[xs.length - 1]}`);

/** Deterministic, template-based narrative. No labels, no diagnosis (PDF slide 8, Constitution 8). */
export function buildInsights(r: AnalysisResult): { insights: string[]; cautions: string[] } {
  const insights: string[] = [];
  const cautions: string[] = [];

  if (r.strengthModules.length) {
    insights.push(`Kekuatan yang paling terlihat saat ini: ${join(r.strengthModules.map(titleOf))}.`);
  }
  if (r.priorityModules.length) {
    const below = r.priorityModules.filter((id) => r.belowTargetModules.includes(id));
    insights.push(
      below.length
        ? `Area yang paling layak dilatih lebih dulu: ${join(below.map(titleOf))}. Targetnya perilaku muncul "Sering" sampai "Hampir selalu".`
        : `Semua modul sudah mendekati atau mencapai target. Fokus penguatan lanjutan: ${join(r.priorityModules.map(titleOf))}.`,
    );
  }
  if (r.archetypeDominant.length && r.archetypeDominant.length < 5) {
    const names = r.archetypeDominant.map((id) => ARCHETYPES[id].name);
    insights.push(`Kecenderungan komunikasi yang paling menonjol hari ini: ${join(names)}. Ini potret saat ini, bukan label permanen.`);
  }
  if (r.archetypeGrowth && !r.archetypeDominant.includes(r.archetypeGrowth)) {
    insights.push(`Sisi yang masih jarang kamu pakai: ${ARCHETYPES[r.archetypeGrowth].name} (${ARCHETYPES[r.archetypeGrowth].essence.toLowerCase()}). Peluang untuk melatih fleksibilitas.`);
  }
  if (r.eqStrongest && r.eqFocus && r.eqStrongest !== r.eqFocus) {
    insights.push(`Dimensi EQ yang paling kuat: ${EQ_DIMENSIONS[r.eqStrongest].name}. Dimensi yang paling berpeluang tumbuh: ${EQ_DIMENSIONS[r.eqFocus].name}.`);
  }

  const k = r.sections.knowledge?.score;
  const s = r.sections.self?.score;
  const p = r.sections.performance?.score;
  if (k !== undefined && s !== undefined && s - k >= 25) {
    cautions.push('Penilaian dirimu jauh lebih tinggi daripada hasil kuis pengetahuan. Tinjau ulang konsep modul, lalu uji dengan praktik nyata.');
  }
  if (k !== undefined && s !== undefined && k - s >= 25) {
    insights.push('Kamu sudah memahami konsepnya, tinggal membiasakan. Habit Quest dirancang untuk itu.');
  }
  if (s !== undefined && p !== undefined && s - p >= 25) {
    cautions.push('Penilaian dirimu lebih tinggi daripada skor praktik. Minta teman atau fasilitator ikut menilai satu praktik sebagai pembanding.');
  }
  (['self', 'eq', 'archetype'] as const).forEach((sec) => {
    if (r.sections[sec]?.uniformPattern) {
      cautions.push('Pada salah satu bagian kuesioner, hampir semua jawabanmu sama. Hasilnya kurang informatif. Coba ulangi dengan lebih membedakan tiap butir.');
    }
  });
  if (!r.assessmentComplete) {
    cautions.push('Asesmen belum lengkap, sehingga hasil di atas masih sementara.');
  }
  if (p !== undefined && r.sections.performance && !r.sections.performance.complete) {
    cautions.push('Penilaian praktik belum lengkap. Skor akan lebih akurat setelah semua praktik dinilai.');
  }
  return { insights: [...new Set(insights)], cautions: [...new Set(cautions)] };
}

/** Compare two analyses of the same level (baseline vs reassessment). */
export function compareAnalyses(before: AnalysisResult, after: AnalysisResult): SectionDelta[] {
  const keys = new Set<WeightKey>([...(Object.keys(before.sections) as WeightKey[]), ...(Object.keys(after.sections) as WeightKey[])]);
  const out: SectionDelta[] = [];
  keys.forEach((section) => {
    const a = before.sections[section];
    const b = after.sections[section];
    if (a && b) out.push({ section, before: a.score, after: b.score, delta: round1(b.score - a.score) });
  });
  return out;
}
