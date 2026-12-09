import type { PlayerIdentity } from '../../types/levelup';

export const ARCHETYPE_LABELS: Record<PlayerIdentity['archetypeId'], { name: string; title: string; motto: string }> = {
  explorer: { name: 'EXPLORER', title: 'The Discoverer', motto: 'Observe · Discover · Explore' },
  scholar: { name: 'SCHOLAR', title: 'The Thinker', motto: 'Learn · Understand · Analyze' },
  communicator: { name: 'COMMUNICATOR', title: 'The Connector', motto: 'Connect · Express · Influence' },
  creator: { name: 'CREATOR', title: 'The Maker', motto: 'Imagine · Create · Produce' },
  strategist: { name: 'STRATEGIST', title: 'The Planner', motto: 'Plan · Decide · Execute' },
};

export const OPENING_VIDEO_URL = '/assets/movies/opening.mp4';
export const OPENING_VIDEO_DURATION = '4 menit';

export interface WelcomeVideoAsset {
  id: string;
  archetypeId: PlayerIdentity['archetypeId'];
  presentation: PlayerIdentity['presentation'];
  src: string;
  poster: string;
  durationLabel: string;
  status: 'coming_soon' | 'ready';
}

export const WELCOME_VIDEO_ASSETS: WelcomeVideoAsset[] = (
  ['explorer', 'scholar', 'communicator', 'creator', 'strategist'] as const
).flatMap((archetypeId) =>
  (['male', 'female'] as const).map((presentation) => ({
    id: `${archetypeId}-${presentation}`,
    archetypeId,
    presentation,
    src: OPENING_VIDEO_URL,
    poster: `/assets/welcome/posters/${archetypeId}-${presentation}.jpg`,
    durationLabel: OPENING_VIDEO_DURATION,
    status: 'ready' as const,
  })),
);

export function getWelcomeVideo(identity: PlayerIdentity): WelcomeVideoAsset {
  return WELCOME_VIDEO_ASSETS.find(
    (asset) => asset.archetypeId === identity.archetypeId && asset.presentation === identity.presentation,
  ) ?? WELCOME_VIDEO_ASSETS[0];
}
