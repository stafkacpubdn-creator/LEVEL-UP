/** Pure scoring helpers. No I/O, no randomness, no external services. */

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/** Likert 1..5 -> 0..100. */
export function likertToScore(v: number): number {
  return ((clamp(v, 1, 5) - 1) / 4) * 100;
}

/** Rubric L1..L4 -> 0..100. */
export function rubricToScore(v: number): number {
  return ((clamp(v, 1, 4) - 1) / 3) * 100;
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

/** True when at least `ratio` of the answers are the same value and there are enough answers to judge. */
export function isUniformPattern(values: number[], ratio = 0.9, minCount = 10): boolean {
  if (values.length < minCount) return false;
  const counts = new Map<number, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  return Math.max(...counts.values()) / values.length >= ratio;
}
