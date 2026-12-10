// Letakkan di bagian atas src/data/avatarCharacters.ts
// Jika file ada di public/assets/characters/... -> `${import.meta.env.BASE_URL}assets/characters`
// Jika file langsung ada di public/assets/... -> `${import.meta.env.BASE_URL}assets`
import { ARCHETYPES } from '../content/levels';

export const ASSET_BASE = `${import.meta.env.BASE_URL}assets/characters`;

export interface CharacterPreset {
  id: string;
  archetypeId: string;
  gender: 'male' | 'female';
  genderLabel: string;
  displayName: string;
  imageWebp: string;
  imageFallbackJpg: string;
}

export const CHARACTER_ROSTER: CharacterPreset[] = Object.entries(ARCHETYPES).flatMap(
  ([id, arch]) => [
    {
      id: `${id}-female`,
      archetypeId: id,
      gender: 'female',
      genderLabel: 'Perempuan',
      displayName: `${arch.name} (Perempuan)`,
      imageWebp: `${ASSET_BASE}/${id}-female.webp`,
      imageFallbackJpg: `${ASSET_BASE}/${id}-female.jpg`,
    },
    {
      id: `${id}-male`,
      archetypeId: id,
      gender: 'male',
      genderLabel: 'Laki-laki',
      displayName: `${arch.name} (Laki-laki)`,
      imageWebp: `${ASSET_BASE}/${id}-male.webp`,
      imageFallbackJpg: `${ASSET_BASE}/${id}-male.jpg`,
    },
  ]
);
