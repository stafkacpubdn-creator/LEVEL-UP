import { LEVELS } from '../content/levels';
import type { LevelCode } from '../types/levelup';
import type { LearningProgress, LevelProgress } from '../types/learning';

/**
 * Storage abstraction (Engineering rule 2). Data stays in this browser only: no server, no analytics.
 * localStorage is NOT secure storage. Do not put real credentials or sensitive personal data in it.
 */
export interface ProgressStore {
  load(): LearningProgress;
  save(progress: LearningProgress): void;
  clear(): void;
}

export const STORAGE_KEY = 'levelup.learning.v1.demo-player';

export function emptyLevelProgress(): LevelProgress {
  return { modules: {}, attempts: [], practice: {}, habit: null };
}

export function emptyProgress(): LearningProgress {
  const levels = Object.fromEntries(LEVELS.map((l) => [l.code, emptyLevelProgress()])) as Record<LevelCode, LevelProgress>;
  return { version: 1, unlockedOrder: 1, levels, awards: {}, previewAllLevels: false };
}

/** Defensive normalisation: keeps working if storage holds an older or hand-edited shape. */
export function normalizeProgress(raw: unknown): LearningProgress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<LearningProgress>;
  if (r.version !== 1) return base;
  LEVELS.forEach((l) => {
    const lp = r.levels?.[l.code];
    if (lp && typeof lp === 'object') {
      base.levels[l.code] = {
        modules: lp.modules ?? {},
        attempts: Array.isArray(lp.attempts) ? lp.attempts : [],
        practice: lp.practice ?? {},
        habit: lp.habit ?? null,
        gateClaimedAt: lp.gateClaimedAt,
      };
    }
  });
  base.unlockedOrder = Math.min(5, Math.max(1, Number(r.unlockedOrder) || 1));
  base.awards = r.awards && typeof r.awards === 'object' ? r.awards : {};
  base.previewAllLevels = !!r.previewAllLevels;
  return base;
}

export function createLocalStore(key: string = STORAGE_KEY): ProgressStore {
  return {
    load() {
      try {
        const text = window.localStorage.getItem(key);
        return text ? normalizeProgress(JSON.parse(text)) : emptyProgress();
      } catch {
        return emptyProgress();
      }
    },
    save(progress) {
      try {
        window.localStorage.setItem(key, JSON.stringify(progress));
      } catch {
        /* storage may be unavailable (private mode, quota). The app keeps working in memory. */
      }
    },
    clear() {
      try {
        window.localStorage.removeItem(key);
      } catch {
        /* ignore */
      }
    },
  };
}
