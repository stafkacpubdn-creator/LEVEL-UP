import { LEVEL_BY_CODE } from '../content/levels';
import { archetypeForLevel } from '../content/questions/archetype';
import { eqForLevel } from '../content/questions/eq';
import { knowledgeForLevel } from '../content/questions/knowledge';
import { selfForLevel } from '../content/questions/self';
import { HABIT_DAYS, MIN_REFLECTION_CHARS, XP_RULES } from '../engine/config';
import { dayNumber } from '../engine/habit';
import { evaluateGate } from '../engine/gate';
import type { LevelCode } from '../types/levelup';
import type {
  AssessmentSectionId,
  CheckinDifficulty,
  CheckinStatus,
  HabitIntensity,
  HabitSnapshot,
  LearningProgress,
  RatedBy,
  RubricLevel,
} from '../types/learning';
import { emptyProgress } from '../storage/progressStore';
import { analysisFor } from './selectors';

export type ProgressAction =
  | { type: 'module/done'; level: LevelCode; moduleId: string; done: boolean; now: string }
  | { type: 'module/reflect'; level: LevelCode; moduleId: string; text: string }
  | { type: 'practice/rate'; level: LevelCode; moduleId: string; rating: RubricLevel; note: string; ratedBy: RatedBy; now: string }
  | { type: 'attempt/start'; level: LevelCode; kind: 'baseline' | 'reassessment'; id: string; now: string }
  | { type: 'attempt/answer'; level: LevelCode; attemptId: string; section: AssessmentSectionId; itemId: string; value: number }
  | { type: 'attempt/complete'; level: LevelCode; attemptId: string; now: string }
  | { type: 'habit/start'; level: LevelCode; today: string; intensity: HabitIntensity; manual: boolean; snapshot: HabitSnapshot; attemptId: string | null }
  | { type: 'habit/checkin'; level: LevelCode; day: number; status: CheckinStatus; difficulty: CheckinDifficulty; note: string; today: string; now: string }
  | { type: 'habit/intensity'; level: LevelCode; intensity: HabitIntensity }
  | { type: 'habit/end'; level: LevelCode }
  | { type: 'gate/claim'; level: LevelCode; now: string }
  | { type: 'preview/set'; value: boolean }
  | { type: 'reset' }
  | { type: 'import'; progress: LearningProgress };

/** XP is additive and idempotent per key. It never decreases (PDF slides 18-19, Constitution 8). */
function award(state: LearningProgress, key: string, amount: number): LearningProgress {
  if (key in state.awards) return state;
  return { ...state, awards: { ...state.awards, [key]: amount } };
}

function awardMax(state: LearningProgress, key: string, amount: number): LearningProgress {
  if ((state.awards[key] ?? 0) >= amount) return state;
  return { ...state, awards: { ...state.awards, [key]: amount } };
}

function sectionTotal(level: LevelCode, section: AssessmentSectionId): number {
  switch (section) {
    case 'knowledge': return knowledgeForLevel(level).length;
    case 'self': return selfForLevel(level).length;
    case 'eq': return eqForLevel(level).length;
    case 'archetype': return archetypeForLevel(level).length;
  }
}

function patchLevel(state: LearningProgress, level: LevelCode, patch: Partial<LearningProgress['levels'][LevelCode]>): LearningProgress {
  return { ...state, levels: { ...state.levels, [level]: { ...state.levels[level], ...patch } } };
}

export function progressReducer(state: LearningProgress, action: ProgressAction): LearningProgress {
  switch (action.type) {
    case 'module/done': {
      const lp = state.levels[action.level];
      const prev = lp.modules[action.moduleId] ?? { done: false, reflection: '' };
      const next = patchLevel(state, action.level, {
        modules: { ...lp.modules, [action.moduleId]: { ...prev, done: action.done, doneAt: action.done ? prev.doneAt ?? action.now : prev.doneAt } },
      });
      return action.done ? award(next, `module:${action.moduleId}`, XP_RULES.moduleDone) : next;
    }

    case 'module/reflect': {
      const lp = state.levels[action.level];
      const prev = lp.modules[action.moduleId] ?? { done: false, reflection: '' };
      const next = patchLevel(state, action.level, {
        modules: { ...lp.modules, [action.moduleId]: { ...prev, reflection: action.text } },
      });
      return action.text.trim().length >= MIN_REFLECTION_CHARS ? award(next, `reflect:${action.moduleId}`, XP_RULES.reflectionBonus) : next;
    }

    case 'practice/rate': {
      const lp = state.levels[action.level];
      const next = patchLevel(state, action.level, {
        practice: { ...lp.practice, [action.moduleId]: { rating: action.rating, note: action.note, ratedBy: action.ratedBy, ratedAt: action.now } },
      });
      return award(next, `practice:${action.moduleId}`, XP_RULES.practiceRated);
    }

    case 'attempt/start': {
      const lp = state.levels[action.level];
      if (lp.attempts.some((a) => !a.completedAt)) return state; // one open attempt at a time
      return patchLevel(state, action.level, {
        attempts: [...lp.attempts, { id: action.id, level: action.level, kind: action.kind, startedAt: action.now, answers: { knowledge: {}, self: {}, eq: {}, archetype: {} } }],
      });
    }

    case 'attempt/answer': {
      const lp = state.levels[action.level];
      const attempt = lp.attempts.find((a) => a.id === action.attemptId);
      if (!attempt || attempt.completedAt) return state; // completed attempts are immutable records
      const section = { ...attempt.answers[action.section], [action.itemId]: action.value };
      const updated = { ...attempt, answers: { ...attempt.answers, [action.section]: section } };
      let next = patchLevel(state, action.level, { attempts: lp.attempts.map((a) => (a.id === attempt.id ? updated : a)) });
      if (Object.keys(section).length >= sectionTotal(action.level, action.section)) {
        next = award(next, `section:${attempt.id}:${action.section}`, XP_RULES.assessmentSection);
      }
      return next;
    }

    case 'attempt/complete': {
      const lp = state.levels[action.level];
      const attempt = lp.attempts.find((a) => a.id === action.attemptId);
      if (!attempt || attempt.completedAt) return state;
      const sections: AssessmentSectionId[] = ['knowledge', 'self', 'eq', 'archetype'];
      if (!sections.every((s) => Object.keys(attempt.answers[s]).length >= sectionTotal(action.level, s))) return state;
      const next = patchLevel(state, action.level, {
        attempts: lp.attempts.map((a) => (a.id === attempt.id ? { ...a, completedAt: action.now } : a)),
      });
      return award(next, `assess:${attempt.id}`, attempt.kind === 'reassessment' ? XP_RULES.reassessment : XP_RULES.assessmentComplete);
    }

    case 'habit/start':
      return patchLevel(state, action.level, {
        habit: {
          startedAt: action.today, intensity: action.intensity, intensityIsManual: action.manual,
          basedOnAttemptId: action.attemptId, snapshot: action.snapshot, checkins: {},
        },
      });

    case 'habit/checkin': {
      const lp = state.levels[action.level];
      const h = lp.habit;
      if (!h) return state;
      if (action.day < 1 || action.day > HABIT_DAYS) return state;
      if (action.day > dayNumber(h.startedAt, action.today)) return state; // cannot log the future
      const next = patchLevel(state, action.level, {
        habit: { ...h, checkins: { ...h.checkins, [action.day]: { day: action.day, status: action.status, difficulty: action.difficulty, note: action.note, at: action.now } } },
      });
      return awardMax(next, `habit:${action.level}:${h.startedAt}:${action.day}`, action.status === 'done' ? XP_RULES.habitDayDone : XP_RULES.habitDayPartial);
    }

    case 'habit/intensity': {
      const h = state.levels[action.level].habit;
      if (!h) return state;
      return patchLevel(state, action.level, { habit: { ...h, intensity: action.intensity, intensityIsManual: true } });
    }

    case 'habit/end':
      return patchLevel(state, action.level, { habit: null }); // XP already earned stays

    case 'gate/claim': {
      const lp = state.levels[action.level];
      const gate = evaluateGate(action.level, lp, analysisFor(state, action.level));
      if (!gate.met) return state; // a gate is never passed by XP, streak, or a single score
      const nextOrder = LEVEL_BY_CODE[action.level].order + 1;
      return patchLevel(
        { ...state, unlockedOrder: gate.to ? Math.max(state.unlockedOrder, nextOrder) : state.unlockedOrder },
        action.level,
        { gateClaimedAt: action.now },
      );
    }

    case 'preview/set':
      return { ...state, previewAllLevels: action.value };

    case 'reset':
      return emptyProgress();

    case 'import':
      return action.progress;
  }
}

