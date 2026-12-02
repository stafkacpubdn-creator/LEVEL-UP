import { LEVEL_BY_CODE } from '../content/levels';
import { analyzeLevel } from '../engine/analysis';
import type { AnalysisResult } from '../engine/types';
import type { LevelCode } from '../types/levelup';
import type { AssessmentAttempt, LearningProgress, LevelProgress } from '../types/learning';

export function completedAttempts(lp: LevelProgress): AssessmentAttempt[] {
  return lp.attempts.filter((a) => !!a.completedAt);
}

/** Latest completed attempt, else the latest in-progress one, else null. */
export function latestAttempt(lp: LevelProgress): AssessmentAttempt | null {
  const done = completedAttempts(lp);
  if (done.length) return done[done.length - 1];
  return lp.attempts.length ? lp.attempts[lp.attempts.length - 1] : null;
}

export function openAttempt(lp: LevelProgress): AssessmentAttempt | null {
  const open = lp.attempts.filter((a) => !a.completedAt);
  return open.length ? open[open.length - 1] : null;
}

export function baselineAttempt(lp: LevelProgress): AssessmentAttempt | null {
  return completedAttempts(lp)[0] ?? null;
}

export function analysisFor(progress: LearningProgress, level: LevelCode): AnalysisResult {
  const lp = progress.levels[level];
  return analyzeLevel(level, latestAttempt(lp), lp.practice);
}

export function analysisForAttempt(lp: LevelProgress, level: LevelCode, attempt: AssessmentAttempt | null): AnalysisResult {
  return analyzeLevel(level, attempt, lp.practice);
}

export function totalXp(progress: LearningProgress): number {
  return Object.values(progress.awards).reduce((a, b) => a + b, 0);
}

export function isLevelAccessible(progress: LearningProgress, level: LevelCode): boolean {
  return progress.previewAllLevels || LEVEL_BY_CODE[level].order <= progress.unlockedOrder;
}

export function modulesDoneCount(lp: LevelProgress, level: LevelCode): number {
  return LEVEL_BY_CODE[level].modules.filter((m) => lp.modules[m.id]?.done).length;
}
