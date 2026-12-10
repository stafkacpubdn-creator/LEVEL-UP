// src/features/onboarding/AvatarSelection.tsx
import { useState } from 'react';
import { CHARACTER_ROSTER } from '../../data/avatarCharacters';
import { OUTFITS, ACCESSORIES, REFLECTION_OPTIONS } from '../../data/avatarOnboardingData';
import { ARCHETYPES } from '../../content/levels';

export interface AvatarSelectionProps {
  onComplete: (identity: any) => void;
}

export function AvatarSelection({ onComplete }: AvatarSelectionProps) {
  const [archetypeId, setArchetypeId] = useState<string>('observer');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [outfit, setOutfit] = useState<string>(OUTFITS[0].id);
  const [accessory, setAccessory] = useState<string>('');
  const [reflection, setReflection] = useState<string>('');

  const characters = CHARACTER_ROSTER.filter(c => c.archetypeId === archetypeId && c.gender === gender);
  const character = characters[0];

  const handleComplete = () => {
    onComplete({
      archetypeId,
      gender,
      outfit,
      accessory,
      reflection,
    });
  };

  return (
    <div className="mx-auto max-w-4xl p-6 text-slate-100">
      <h2 className="mb-6 text-2xl font-bold">Pilih Identitas Pemain Anda</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Character Display */}
        <div className="flex flex-col items-center">
            <img src={character.imageWebp} alt={character.displayName} className="w-64 h-64 object-cover rounded-full border-4 border-amber-400" />
            <p className="mt-4 text-lg font-semibold">{ARCHETYPES[archetypeId as keyof typeof ARCHETYPES].name}</p>
        </div>

        {/* Selections */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Archetype</label>
            <select className="w-full bg-slate-800 p-2 rounded" value={archetypeId} onChange={(e) => setArchetypeId(e.target.value)}>
              {Object.keys(ARCHETYPES).map(id => <option key={id} value={id}>{ARCHETYPES[id as keyof typeof ARCHETYPES].name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Gender</label>
            <div className="flex gap-4">
              <button className={`p-2 rounded ${gender === 'male' ? 'bg-amber-600' : 'bg-slate-800'}`} onClick={() => setGender('male')}>Laki-laki</button>
              <button className={`p-2 rounded ${gender === 'female' ? 'bg-amber-600' : 'bg-slate-800'}`} onClick={() => setGender('female')}>Perempuan</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Outfit</label>
            <select className="w-full bg-slate-800 p-2 rounded" value={outfit} onChange={(e) => setOutfit(e.target.value)}>
              {OUTFITS.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Accessory</label>
            <select className="w-full bg-slate-800 p-2 rounded" value={accessory} onChange={(e) => setAccessory(e.target.value)}>
              <option value="">None</option>
              {ACCESSORIES[gender].map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Refleksi</label>
            <select className="w-full bg-slate-800 p-2 rounded" value={reflection} onChange={(e) => setReflection(e.target.value)}>
              <option value="">Pilih alasan...</option>
              {REFLECTION_OPTIONS.map((r, i) => <option key={i} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
      </div>

      <button className="mt-8 w-full bg-amber-500 text-slate-900 font-bold py-3 rounded" onClick={handleComplete}>
        Lanjut ke Game World
      </button>
    </div>
  );
}
