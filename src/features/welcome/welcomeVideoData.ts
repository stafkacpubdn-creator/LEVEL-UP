import type { PlayerIdentity } from '../../types/levelup';

export const ARCHETYPE_LABELS: Record<PlayerIdentity['archetypeId'], { name: string; title: string; motto: string }> = {
  explorer: { name: 'EXPLORER', title: 'The Discoverer', motto: 'Observe · Discover · Explore' },
  scholar: { name: 'SCHOLAR', title: 'The Thinker', motto: 'Learn · Understand · Analyze' },
  communicator: { name: 'COMMUNICATOR', title: 'The Connector', motto: 'Connect · Express · Influence' },
  creator: { name: 'CREATOR', title: 'The Maker', motto: 'Imagine · Create · Produce' },
  strategist: { name: 'STRATEGIST', title: 'The Planner', motto: 'Plan · Decide · Execute' },
};

export interface WelcomeVideoAsset {
  id: string;
  archetypeId: PlayerIdentity['archetypeId'];
  presentation: PlayerIdentity['presentation'];
  src: string;
  poster: string;
  durationLabel: string;
  status: 'coming_soon' | 'ready';
}

// Ten fixed slots: one pre-produced clip for each archetype and character presentation.
// Add the finished local MP4 files at these paths when video production is complete.
export const WELCOME_VIDEO_ASSETS: WelcomeVideoAsset[] = (
  ['explorer', 'scholar', 'communicator', 'creator', 'strategist'] as const
).flatMap((archetypeId) =>
  (['male', 'female'] as const).map((presentation) => ({
    id: `${archetypeId}-${presentation}`,
    archetypeId,
    presentation,
    src: `${import.meta.env.BASE_URL}assets/welcome/${archetypeId}-${presentation}.mp4`,
    poster: `${import.meta.env.BASE_URL}assets/welcome/posters/${archetypeId}-${presentation}.jpg`,
    durationLabel: '± 20 detik',
    status: 'coming_soon' as const,
  })),
);

export function getWelcomeVideo(identity: PlayerIdentity): WelcomeVideoAsset {
  return WELCOME_VIDEO_ASSETS.find(
    (asset) => asset.archetypeId === identity.archetypeId && asset.presentation === identity.presentation,
  ) ?? WELCOME_VIDEO_ASSETS[0];
}
