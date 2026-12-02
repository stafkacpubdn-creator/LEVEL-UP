import type { LevelCode } from '../types/levelup';

/** Participant-facing labels. Internal level codes and data keys remain unchanged. */
export const LEVEL_DISPLAY_NAMES: Record<LevelCode, string> = {
  BASIC: 'PEMULA',
  ABLE: 'MANDIRI',
  FUN: 'UTAMA',
  RUN: 'MENTOR',
  EXPERT: 'PAKAR',
};

export function displayLevelName(code: LevelCode | string): string {
  return LEVEL_DISPLAY_NAMES[code as LevelCode] ?? code;
}
