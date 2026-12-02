import { HABIT_PHASES, REVIEW_DAY_TEXT } from '../content/habits';
import { ARCHETYPES, EQ_DIMENSIONS, MODULE_BY_ID } from '../content/levels';
import type { LevelCode } from '../types/levelup';
import type { HabitIntensity, HabitQuestState, HabitSnapshot } from '../types/learning';
import { HABIT_DAYS } from './config';
import { clamp } from './scoring';
import type { AnalysisResult } from './types';

export const INTENSITY_META: Record<HabitIntensity, { label: string; minutes: number; description: string }> = {
  ringan: { label: 'Ringan', minutes: 5, description: 'Misi mini sekitar 5 menit per hari. Cocok untuk membangun ritme pelan-pelan.' },
  standar: { label: 'Standar', minutes: 10, description: 'Misi utama sekitar 10 menit ditambah satu micro-habit 2 menit.' },
  tantangan: { label: 'Tantangan', minutes: 15, description: 'Misi utama, micro-habit, dan percobaan keluar dari zona nyaman (±15 menit).' },
};
const ORDER: HabitIntensity[] = ['ringan', 'standar', 'tantangan'];

export interface HabitDay {
  day: number;
  week: 1 | 2 | 3;
  phaseName: string;
  phaseSummary: string;
  kind: 'core' | 'review';
  moduleId: string | null;
  headline: string;
  /** 'mini' => the micro-habit is the main mission (light intensity); 'full' => the core quest is. */
  mode: 'full' | 'mini';
  core: string;
  minutes: number;
  micro: string | null;
  stretch: string | null;
  eqBoost: string | null;
  styleTip: string | null;
}

export interface HabitPlan {
  level: LevelCode;
  intensity: HabitIntensity;
  days: HabitDay[];
  rationale: string[];
}

export function snapshotFromAnalysis(a: AnalysisResult): HabitSnapshot {
  return {
    priorityModules: a.priorityModules.slice(0, 3),
    eqFocus: a.eqFocus,
    archetypeDominant: a.archetypeDominant[0] ?? null,
    archetypeGrowth: a.archetypeGrowth,
    compositeScore: a.composite.score,
  };
}

export const EMPTY_SNAPSHOT: HabitSnapshot = {
  priorityModules: [], eqFocus: null, archetypeDominant: null, archetypeGrowth: null, compositeScore: null,
};

/** Light < 45, challenge >= 75 (target score), otherwise standard. */
export function suggestIntensity(score: number | null): HabitIntensity {
  if (score === null) return 'standar';
  if (score < 45) return 'ringan';
  if (score >= 75) return 'tantangan';
  return 'standar';
}

export function generatePlan(level: LevelCode, snap: HabitSnapshot, intensity: HabitIntensity): HabitPlan {
  const phases = HABIT_PHASES[level];
  const minutes = INTENSITY_META[intensity].minutes;
  const prio = snap.priorityModules;
  const days: HabitDay[] = [];

  phases.forEach((phase, pIdx) => {
    // Priority modules float to the start of the week; ties keep authored order.
    const ordered = phase.quests
      .map((q, idx) => ({ q, idx, rank: prio.indexOf(q[0]) }))
      .sort((a, b) => {
        const ar = a.rank === -1 ? 99 : a.rank;
        const br = b.rank === -1 ? 99 : b.rank;
        return ar - br || a.idx - b.idx;
      })
      .map((x) => x.q);

    for (let i = 0; i < 7; i += 1) {
      const day = pIdx * 7 + i + 1;
      const week = (pIdx + 1) as 1 | 2 | 3;
      const base = { day, week, phaseName: phase.name, phaseSummary: phase.summary, minutes };
      const styleTip = i === 0 && snap.archetypeDominant ? ARCHETYPES[snap.archetypeDominant].style : null;

      if (i === 6) {
        days.push({
          ...base, kind: 'review', moduleId: null, headline: 'Hari Tinjauan', mode: 'full',
          core: REVIEW_DAY_TEXT[pIdx], micro: null, stretch: null,
          eqBoost: snap.eqFocus ? EQ_DIMENSIONS[snap.eqFocus].boost : null, styleTip,
        });
        continue;
      }

      const [moduleId, core] = ordered[i];
      let micro: string | null = null;
      if (prio.length) {
        for (let k = 0; k < prio.length; k += 1) {
          const cand = prio[(i + k) % prio.length];
          if (cand !== moduleId) { micro = MODULE_BY_ID[cand].microHabit; break; }
        }
      }
      if (!micro) micro = MODULE_BY_ID[moduleId].microHabit;

      const stretch = intensity === 'tantangan' && snap.archetypeGrowth && [1, 3, 5].includes(i)
        ? ARCHETYPES[snap.archetypeGrowth].stretch : null;
      const eqBoost = intensity === 'tantangan' && snap.eqFocus && i === 3 ? EQ_DIMENSIONS[snap.eqFocus].boost : null;

      days.push({
        ...base, kind: 'core', moduleId, headline: MODULE_BY_ID[moduleId].title,
        mode: intensity === 'ringan' ? 'mini' : 'full', core, micro, stretch, eqBoost, styleTip,
      });
    }
  });

  const rationale: string[] = [];
  if (prio.length) {
    rationale.push(`Fokus latihan diprioritaskan pada area skor terendah: ${prio.map((id) => `${id} ${MODULE_BY_ID[id].title}`).join(', ')}.`);
  } else {
    rationale.push('Belum ada hasil asesmen, jadi rencana memakai urutan standar level ini.');
  }
  rationale.push(
    snap.compositeScore === null
      ? `Intensitas ${INTENSITY_META[intensity].label} (±${minutes} menit per hari).`
      : `Intensitas ${INTENSITY_META[intensity].label} (±${minutes} menit per hari), mengacu pada skor indikatif ${snap.compositeScore}. Kamu bebas mengubahnya kapan saja.`,
  );
  if (snap.archetypeDominant) rationale.push(`Gaya latihan disesuaikan dengan kecenderungan ${ARCHETYPES[snap.archetypeDominant].name}.`);
  if (snap.eqFocus) rationale.push(`Hari tinjauan menyisipkan booster untuk ${EQ_DIMENSIONS[snap.eqFocus].name}.`);
  return { level, intensity, days, rationale };
}

// ---------- Dates (local calendar days, DST-safe)

export function todayIso(d: Date = new Date()): string {
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function toUtcDay(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d) / 86_400_000;
}

/** 1-based day number of the quest on `today` (not clamped; <1 if the start date is in the future). */
export function dayNumber(startedAt: string, today: string): number {
  return Math.floor(toUtcDay(today) - toUtcDay(startedAt)) + 1;
}

// ---------- Summary and adaptation

export interface HabitSummary {
  currentDay: number; // clamped 1..21
  cycleOver: boolean; // the 21-day window has elapsed
  done: number;
  partial: number;
  logged: number;
  ratio: number; // logged / 21
  catchUpDays: number[]; // past days without a check-in: can still be logged, no penalty
}

export function habitSummary(h: HabitQuestState, today: string): HabitSummary {
  const raw = dayNumber(h.startedAt, today);
  const currentDay = clamp(raw, 1, HABIT_DAYS);
  const entries = Object.values(h.checkins);
  const catchUpDays: number[] = [];
  for (let d = 1; d < currentDay; d += 1) if (!h.checkins[d]) catchUpDays.push(d);
  return {
    currentDay,
    cycleOver: raw > HABIT_DAYS,
    done: entries.filter((c) => c.status === 'done').length,
    partial: entries.filter((c) => c.status === 'partial').length,
    logged: entries.length,
    ratio: entries.length / HABIT_DAYS,
    catchUpDays,
  };
}

export interface HabitAdaptation {
  enoughData: boolean;
  windowDays: number;
  completion: number; // 0..1 (done = 1, partial = 0.5)
  avgDifficulty: number | null; // 1 easy .. 3 hard
  recommendation: 'naik' | 'tetap' | 'turun';
  suggested: HabitIntensity;
  message: string;
}

const DIFF_VALUE = { easy: 1, right: 2, hard: 3 } as const;

/**
 * Looks at up to the last 7 elapsed days (today excluded). Missing days lower the completion ratio but never
 * remove XP or progress; the answer is only a suggestion that the player may accept or ignore.
 */
export function evaluateAdaptation(h: HabitQuestState, today: string): HabitAdaptation {
  const current = clamp(dayNumber(h.startedAt, today), 1, HABIT_DAYS + 1);
  const to = Math.min(current - 1, HABIT_DAYS);
  const from = Math.max(1, to - 6);
  const windowDays = Math.max(0, to - from + 1);
  const idx = ORDER.indexOf(h.intensity);

  if (windowDays < 3) {
    return { enoughData: false, windowDays, completion: 0, avgDifficulty: null, recommendation: 'tetap', suggested: h.intensity, message: 'Setelah beberapa hari berlatih, di sini akan muncul saran penyesuaian ritme.' };
  }

  let score = 0;
  const diffs: number[] = [];
  for (let d = from; d <= to; d += 1) {
    const c = h.checkins[d];
    if (!c) continue;
    score += c.status === 'done' ? 1 : 0.5;
    diffs.push(DIFF_VALUE[c.difficulty]);
  }
  const completion = score / windowDays;
  const avgDifficulty = diffs.length ? diffs.reduce((a, b) => a + b, 0) / diffs.length : null;

  if (completion >= 0.8 && avgDifficulty !== null && avgDifficulty <= 1.5 && idx < 2) {
    const suggested = ORDER[idx + 1];
    return { enoughData: true, windowDays, completion, avgDifficulty, recommendation: 'naik', suggested, message: `Kamu konsisten dan misi terasa mudah. Mau mencoba intensitas ${INTENSITY_META[suggested].label}?` };
  }
  if ((completion < 0.4 || (avgDifficulty !== null && avgDifficulty >= 2.5)) && idx > 0) {
    const suggested = ORDER[idx - 1];
    return { enoughData: true, windowDays, completion, avgDifficulty, recommendation: 'turun', suggested, message: `Beberapa hari terakhir terasa berat, dan itu wajar. Mau menurunkan ke ${INTENSITY_META[suggested].label} supaya lebih ringan? Hari yang terlewat tetap bisa dikejar tanpa pengurangan XP.` };
  }
  return { enoughData: true, windowDays, completion, avgDifficulty, recommendation: 'tetap', suggested: h.intensity, message: 'Ritme latihanmu sudah pas. Pertahankan.' };
}
