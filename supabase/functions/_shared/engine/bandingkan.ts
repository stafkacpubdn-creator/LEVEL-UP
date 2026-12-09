import { KONFIG } from './konfigurasi.ts';
import { KODE_BAROMETER, URUTAN_ARCHETYPE, URUTAN_TINGKAT_BAROMETER, nolArchetype } from './types.ts';
import type { Archetype, KodeBarometer, RingkasanHasil, SkorArchetype, TingkatBarometer } from './types.ts';

const MS_PER_HARI = 86_400_000;

export interface PerubahanBarometer {
  sebelum: number;
  sesudah: number;
  selisih: number;
  tingkatSebelum: TingkatBarometer;
  tingkatSesudah: TingkatBarometer;
  /** NAIK/TURUN bila tingkat berubah, atau selisih skor mencapai ambang perubahan bermakna. */
  arah: 'NAIK' | 'TETAP' | 'TURUN';
}

export interface Perbandingan {
  selisihArchetype: SkorArchetype;
  /** Archetype yang skornya naik minimal sebesar ambang (untuk disorot). */
  archetypeBermakna: Archetype[];
  barometer: Record<KodeBarometer, PerubahanBarometer>;
  hariAntara: number;
  terlaluCepat: boolean;
}

export function selisihHari(dariIso: string, keIso: string): number {
  return Math.floor((new Date(keIso).getTime() - new Date(dariIso).getTime()) / MS_PER_HARI);
}

/** Dokumen: mengulang kurang dari 14 hari, asisten menyarankan menunggu. Hanya saran, bukan larangan. */
export function saranJedaUlang(
  selesaiSebelumnya: string,
  sekarang: Date,
): { terlaluCepat: boolean; hariBerlalu: number; hariTersisa: number } {
  const hariBerlalu = selisihHari(selesaiSebelumnya, sekarang.toISOString());
  const terlaluCepat = hariBerlalu < KONFIG.jedaUlangMinHari;
  return { terlaluCepat, hariBerlalu, hariTersisa: terlaluCepat ? KONFIG.jedaUlangMinHari - hariBerlalu : 0 };
}

export function bandingkanHasil(sebelum: RingkasanHasil, sesudah: RingkasanHasil): Perbandingan {
  const selisihArchetype = nolArchetype();
  const archetypeBermakna: Archetype[] = [];
  for (const a of URUTAN_ARCHETYPE) {
    selisihArchetype[a] = sesudah.skorPetaDiri[a] - sebelum.skorPetaDiri[a];
    if (selisihArchetype[a] >= KONFIG.perubahanBermakna.archetype) archetypeBermakna.push(a);
  }

  const skorB = (r: RingkasanHasil, k: KodeBarometer): number =>
    k === 'NALAR' ? r.nalar : k === 'EMOSI' ? r.emosi : r.makna;

  const barometer = {} as Record<KodeBarometer, PerubahanBarometer>;
  for (const k of KODE_BAROMETER) {
    const tS = sebelum.tingkatBarometer[k];
    const tA = sesudah.tingkatBarometer[k];
    const selisih = skorB(sesudah, k) - skorB(sebelum, k);
    const idxS = URUTAN_TINGKAT_BAROMETER.indexOf(tS);
    const idxA = URUTAN_TINGKAT_BAROMETER.indexOf(tA);
    let arah: PerubahanBarometer['arah'] = 'TETAP';
    if (idxA > idxS) arah = 'NAIK';
    else if (idxA < idxS) arah = 'TURUN';
    else if (selisih >= KONFIG.perubahanBermakna[k]) arah = 'NAIK';
    else if (selisih <= -KONFIG.perubahanBermakna[k]) arah = 'TURUN';
    barometer[k] = { sebelum: skorB(sebelum, k), sesudah: skorB(sesudah, k), selisih, tingkatSebelum: tS, tingkatSesudah: tA, arah };
  }

  const jeda = saranJedaUlang(sebelum.selesaiPada, new Date(sesudah.selesaiPada));
  return { selisihArchetype, archetypeBermakna, barometer, hariAntara: jeda.hariBerlalu, terlaluCepat: jeda.terlaluCepat };
}
