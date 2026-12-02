import type { LevelCode } from '../types/levelup';

/** Participant-facing labels. Internal level codes and data keys remain unchanged. */
export const LEVEL_DISPLAY_NAMES: Record<LevelCode, string> = {
  BASIC: 'AWAL',
  ABLE: 'DASAR',
  FUN: 'BISA',
  RUN: 'MAHIR',
  EXPERT: 'PIAWAI',
};

export function displayLevelName(code: LevelCode | string): string {
  return LEVEL_DISPLAY_NAMES[code as LevelCode] ?? code;
}
