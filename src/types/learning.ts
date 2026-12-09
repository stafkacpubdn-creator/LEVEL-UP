import type { DomainCode, LevelCode } from './levelup';

/** All authored instrument content is a draft until reviewed (PDF slide 21, step 1). */
export type ContentStatus = 'DRAFT_FOR_CONTENT_REVIEW';

export type ArchetypeId = 'observer' | 'connector' | 'expressor' | 'structurer' | 'initiator';

export type EqDimensionId =
  | 'self_awareness'
  | 'self_regulation'
  | 'intrinsic_motivation'
  | 'empathy'
  | 'social_skills';

/** 1 = foundation (PEMULA/MANDIRI/UTAMA), 2 = applied (MENTOR), 3 = expert (PERUMUS). */
export type ItemTier = 1 | 2 | 3;

export type RubricLevel = 1 | 2 | 3 | 4;
export type RubricGroup = 'PENGKABAR' | 'PEMBINA';
export type RatedBy = 'self' | 'peer' | 'facilitator';

export interface LearningModule {
  id: string; // e.g. "P01"
  level: LevelCode;
  order: number;
  title: string;
  hook: string;
  keyPoints: string[];
  example: { setting: string; lessEffective: string; moreEffective: string };
  practice: { title: string; steps: string[]; evidenceHint: string };
  reflectionPrompt: string;
  /** 2-minute version of the module's practice, used by the adaptive habit engine. */
  microHabit: string;
}

export interface LevelDefinition {
  code: LevelCode;
  domain: DomainCode;
  order: number;
  stage: string; // Knowing, Doing, ...
  stageEn: string; // Know Yourself, ...
  nameId: string; // Pemula, Mandiri, Utama, Mentor, Perumus
  guidingQuestion: string;
  focus: string;
  mainEvidence: string;
  tagline: string;
  rubricGroup: RubricGroup;
  finalChallenge: { title: string; evidence: string[]; note: string };
  modules: LearningModule[];
}

export interface KnowledgeItem {
  id: string;
  level: LevelCode;
  moduleId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SelfItem {
  id: string;
  level: LevelCode;
  moduleId: string;
  text: string;
}

export interface ArchetypeItem {
  id: string;
  archetype: ArchetypeId;
  tier: ItemTier;
  text: string;
}

export interface EqItem {
  id: string;
  dimension: EqDimensionId;
  tier: ItemTier;
  text: string;
}

export type AssessmentSectionId = 'knowledge' | 'self' | 'eq' | 'archetype';

export interface AttemptAnswers {
  knowledge: Record<string, number>; // item id -> chosen option index
  self: Record<string, number>; // item id -> 1..5
  eq: Record<string, number>;
  archetype: Record<string, number>;
}

export interface AssessmentAttempt {
  id: string;
  level: LevelCode;
  kind: 'baseline' | 'reassessment';
  startedAt: string;
  completedAt?: string;
  answers: AttemptAnswers;
}

export interface PracticeRating {
  rating: RubricLevel;
  note: string;
  ratedBy: RatedBy;
  ratedAt: string;
}

export interface ModuleProgress {
  done: boolean;
  doneAt?: string;
  reflection: string;
}

export type CheckinStatus = 'done' | 'partial';
export type CheckinDifficulty = 'easy' | 'right' | 'hard';

export interface HabitCheckin {
  day: number; // 1..21
  status: CheckinStatus;
  difficulty: CheckinDifficulty;
  note: string;
  at: string;
}

export type HabitIntensity = 'ringan' | 'standar' | 'tantangan';

/** Frozen at Habit Quest start so the 21-day plan stays stable even if later assessments change. */
export interface HabitSnapshot {
  priorityModules: string[];
  eqFocus: EqDimensionId | null;
  archetypeDominant: ArchetypeId | null;
  archetypeGrowth: ArchetypeId | null;
  compositeScore: number | null;
}

export interface HabitQuestState {
  startedAt: string; // YYYY-MM-DD (local)
  intensity: HabitIntensity;
  intensityIsManual: boolean;
  basedOnAttemptId: string | null;
  snapshot: HabitSnapshot;
  checkins: Record<number, HabitCheckin>;
}

export interface LevelProgress {
  modules: Record<string, ModuleProgress>;
  attempts: AssessmentAttempt[];
  practice: Record<string, PracticeRating>; // practice id (= module id) -> rating
  habit: HabitQuestState | null;
  gateClaimedAt?: string;
}

export interface LearningProgress {
  version: 1;
  /** Highest level the player has unlocked through a gate (1..5). */
  unlockedOrder: number;
  levels: Record<LevelCode, LevelProgress>;
  /** key -> XP. XP is only ever added once per key; it never decreases. */
  awards: Record<string, number>;
  /** Content-preview switch so the owner can review locked levels. Does not touch gates. */
  previewAllLevels: boolean;
}
