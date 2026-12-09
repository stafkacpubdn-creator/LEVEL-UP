import type { DomainCode, LevelCode } from '../types/levelup';

export const DOMAIN_DISPLAY_NAMES: Record<DomainCode, string> = {
  PENGKABAR: 'Domain Pengkabar',
  PEMBINA: 'Domain Pembina',
};

export const LEVEL_DISPLAY_NAMES: Record<LevelCode, string> = {
  PEMULA: 'Pemula',
  MANDIRI: 'Mandiri',
  UTAMA: 'Utama',
  MENTOR: 'Mentor',
  PERUMUS: 'Perumus',
};

export function displayDomainName(code: DomainCode | string): string {
  return DOMAIN_DISPLAY_NAMES[code as DomainCode] ?? code;
}

export function displayLevelName(code: LevelCode | string): string {
  return LEVEL_DISPLAY_NAMES[code as LevelCode] ?? code;
}
