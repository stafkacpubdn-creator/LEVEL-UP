import type { LevelCode } from '../types/levelup';
import type { ArchetypeId, EqDimensionId } from '../types/learning';
import type { WeightKey } from './config';

export interface SectionScore {
  score: number; // 0..100
  answered: number;
  total: number;
  complete: boolean;
  /** True when >= 90% of Likert answers are identical (low-information response pattern). */
  uniformPattern: boolean;
}

export type ModuleBand = 'strong' | 'developing' | 'priority' | 'unknown';

export interface ModuleScore {
  moduleId: string;
  score: number | null;
  band: ModuleBand;
  components: { knowledge?: number; self?: number; practice?: number };
}

export interface ProfileEntry<T extends string> {
  id: T;
  score: number; // 0..100
  mean: number; // 1..5
  answered: number;
  total: number;
}

export interface AnalysisResult {
  level: LevelCode;
  attemptId: string | null;
  sections: Partial<Record<WeightKey, SectionScore>>;
  composite: { score: number | null; coverage: number };
  modules: ModuleScore[];
  archetypes: ProfileEntry<ArchetypeId>[]; // sorted high -> low
  eq: ProfileEntry<EqDimensionId>[]; // sorted high -> low
  priorityModules: string[]; // 3 lowest-scoring modules (for the habit engine)
  belowTargetModules: string[];
  strengthModules: string[];
  archetypeDominant: ArchetypeId[];
  archetypeGrowth: ArchetypeId | null;
  eqStrongest: EqDimensionId | null;
  eqFocus: EqDimensionId | null;
  insights: string[];
  cautions: string[];
  assessmentComplete: boolean;
}

export interface SectionDelta {
  section: WeightKey;
  before: number;
  after: number;
  delta: number;
}
