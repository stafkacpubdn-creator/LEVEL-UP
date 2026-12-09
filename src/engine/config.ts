import type { LevelCode } from '../types/levelup';
import type { AssessmentSectionId } from '../types/learning';

/**
 * Assessment weights (PDF slide 17, "Bobot Asesmen — Usul Pilot").
 * Operational design for a pilot, NOT a validated norm.
 * Total score is never the only basis for passing a gate (PDF slides 17 & 19).
 */
export type WeightKey = AssessmentSectionId | 'performance' | 'mentoring' | 'impact';

export const ASSESSMENT_WEIGHTS: Record<LevelCode, Partial<Record<WeightKey, number>>> = {
  PEMULA: { knowledge: 20, self: 25, eq: 20, archetype: 15, performance: 20 },
  MANDIRI: { knowledge: 10, self: 10, eq: 10, archetype: 15, performance: 55 },
  UTAMA: { knowledge: 10, self: 10, eq: 10, archetype: 15, performance: 55 },
  MENTOR: { knowledge: 10, self: 10, eq: 10, archetype: 15, performance: 55 },
  PERUMUS: { knowledge: 10, self: 10, eq: 10, archetype: 10, performance: 35, mentoring: 15, impact: 10 },
};

/** Target behaviour frequency is "Sering" to "Hampir selalu" (PDF slide 14) => 4/5 => 75/100. */
export const TARGET_SCORE = 75;
export const DEVELOPING_SCORE = 50;

export const LIKERT_LABELS = [
  'Hampir tidak pernah',
  'Jarang',
  'Kadang-kadang',
  'Sering',
  'Hampir selalu',
] as const;

export const RUBRIC_LABELS = ['Belum Tampak', 'Dengan Arahan', 'Mandiri', 'Adaptif'] as const;

export const HABIT_DAYS = 21;

/** Positive-only XP (PDF slide 18/19, Constitution 8). Awarded once per key, never removed. */
export const XP_RULES = {
  moduleDone: 20,
  practiceRated: 15,
  assessmentSection: 25,
  assessmentComplete: 40,
  habitDayDone: 10,
  habitDayPartial: 6,
  reflectionBonus: 5,
  reassessment: 30,
} as const;

export const MIN_REFLECTION_CHARS = 30;

/** PILOT DEFAULT thresholds for progression gates. Must be reviewed after pilot (PDF slide 21). */
export const GATE_THRESHOLDS = {
  habitCompletionRatio: 0.6, // BASIC -> ABLE: share of 21 days with a check-in (done or partial)
  minPracticeForBasic: 2, // rubric level
  basicPracticesAtLevel: 5, // of 6 practices must reach minPracticeForBasic
  independentLevel: 3, // "Mandiri"
  ableIndependentCount: 4, // of 6 practices at L3+
  reflectionsNeededBasic: 4, // of 6 modules with a written reflection
  reflectionsNeededAble: 5, // of 6 modules with a written reflection
  habitDaysNeeded: 13, // ceil(0.6 * 21)
  expertCoreIndependent: 3,
} as const;
