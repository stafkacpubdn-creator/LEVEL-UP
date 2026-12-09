export type UserRole = 'PLAYER' | 'FACILITATOR' | 'ADMIN';

export type AuthScreenMode = 'login' | 'signup' | 'forgot';

export type DomainCode = 'PENGKABAR' | 'PEMBINA';

export type LevelCode = 'PEMULA' | 'MANDIRI' | 'UTAMA' | 'MENTOR' | 'PERUMUS';

export type WorldZoneId = 'lounge' | 'discussion' | 'reflection';

export type PlayerDrawerTab = 'overview' | 'habit' | 'quest';

export interface DemoSession {
  role: UserRole;
  displayName: string;
  email: string;
  isDemo: true;
}

export interface GameLevelDefinition {
  code: LevelCode;
  order: number;
  title: string;
  subtitleId: string;
  summaryId: string;
  focusTopicsId: string[];
  status: 'active_preview' | 'coming_soon';
}

export interface WorldHotspot {
  id: string;
  zoneId: WorldZoneId;
  xPercent: number;
  yPercent: number;
  label: string;
  contextTag: string;
  description: string;
  actionLabel: string;
  actionType: 'open_basic_overview' | 'open_basic_quest' | 'open_basic_habit' | 'open_level_map' | 'switch_zone';
  targetZoneId?: WorldZoneId;
}

export interface WorldZone {
  id: WorldZoneId;
  code: string;
  name: string;
  roleLabel: string;
  imagePath: string;
  imageAlt: string;
  description: string;
  recommendedAction: string;
  hotspots: WorldHotspot[];
}

export interface FutureNavConcept {
  id: string;
  label: string;
  phaseNote: string;
  description: string;
}

export interface HabitArcPhase {
  id: string;
  phaseTitle: string;
  dayRange: string;
  focusSummary: string;
  sampleTopics: string[];
}

export interface SampleQuestOption {
  id: string;
  choiceText: string;
  approachLabel: string;
  feedbackTitle: string;
  interpretationNote: string;
  whatWorked: string;
  alternativeTip: string;
}

export interface SampleQuestScenario {
  id: string;
  title: string;
  locationLabel: string;
  context: string;
  npcName: string;
  npcRole: string;
  npcLine: string;
  reflectionPrompt: string;
  options: SampleQuestOption[];
}

export interface DemoParticipantRecord {
  id: string;
  name: string;
  cohort: string;
  activeLevel: LevelCode;
  habitStageLabel: string;
  completedReflectionsCount: number;
  engagementStatus: 'Aktif Berlatih' | 'Perlu Dukungan' | 'Baru Bergabung';
  latestReflectionSnippet: string;
  facilitatorNotePreview: string;
}

export interface DemoAdminUserRecord {
  id: string;
  displayName: string;
  email: string;
  role: UserRole;
  cohortOrUnit: string;
  accountState: 'Aktif (Demo)' | 'Menunggu Tinjauan (Demo)';
}

export interface DemoAdminModuleRecord {
  id: string;
  level: LevelCode;
  title: string;
  learningCycleStage: string;
  approvalStatus: 'Pratinjau Fase 1' | 'Kerangka Rencana' | 'Segera Hadir';
}

/** Identitas avatar peserta (lima archetype × dua presentasi karakter = 10 slot video sambutan). */
export type PlayerArchetypeId = 'explorer' | 'scholar' | 'communicator' | 'creator' | 'strategist';

export type CharacterPresentation = 'male' | 'female';

export interface PlayerIdentity {
  archetypeId: PlayerArchetypeId;
  presentation: CharacterPresentation;
}