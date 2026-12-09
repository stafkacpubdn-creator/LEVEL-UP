import { KONFIG } from './konfigurasi.ts';
import { URUTAN_ARCHETYPE, nolArchetype } from './types.ts';
import type { Archetype, Jawaban, KumpulanKunci, SkorArchetype, SoalMesin, TingkatArchetype } from './types.ts';

export interface SkorPetaDiri {
  /** 0..25 per archetype; jumlah semuanya selalu 25. */
  total: SkorArchetype;
  /** Skor hanya dari soal 16 sampai 25 (penentu seri). */
  subskor: SkorArchetype;
}

export function skorPetaDiri(
  soal: readonly SoalMesin[],
  kunci: KumpulanKunci,
  jawaban: readonly Jawaban[],
): SkorPetaDiri {
  const total = nolArchetype();
  const subskor = nolArchetype();
  const dipilih = new Map(jawaban.map((j) => [j.soalId, j.pilihan] as const));
  for (const s of soal) {
    if (s.jenis !== 'PETA_DIRI') continue;
    const pilihan = dipilih.get(s.id);
    if (pilihan === undefined) continue;
    const k = kunci[s.id];
    if (!k || k.tipe !== 'ARCHETYPE') throw new Error(`Kunci soal ${s.id} bukan bertipe ARCHETYPE`);
    const a = k.bobot[pilihan];
    if (!a) throw new Error(`Pilihan "${pilihan}" pada soal ${s.id} tidak punya bobot`);
    total[a] += 1;
    if (s.nomor >= KONFIG.subskorNomorMin && s.nomor <= KONFIG.subskorNomorMaks) subskor[a] += 1;
  }
  return { total, subskor };
}

export function tingkatArchetype(skor: number): TingkatArchetype {
  if (skor >= KONFIG.ambangArchetype.tinggiMin) return 'TINGGI';
  if (skor >= KONFIG.ambangArchetype.sedangMin) return 'SEDANG';
  return 'RENDAH';
}

export interface TipeHasil {
  utama: Archetype;
  pendamping: Archetype;
  areaTumbuh: Archetype;
  /** Dua archetype bila seri posisi utama tidak terpecahkan ("tipe ganda"). */
  ganda: Archetype[] | null;
  serbaguna: boolean;
  /** Untuk Serbaguna: archetype yang dilatih lebih dulu. */
  dilatihDulu: Archetype | null;
  /** Jejak keputusan untuk seri, agar hasil dapat dijelaskan. Contoh: "UTAMA:AVATAR". */
  catatan: string[];
}

type Arah = 'MAKS' | 'MIN';
type Langkah = 'TUNGGAL' | 'AVATAR' | 'SUBSKOR' | 'TAK_TERPECAHKAN';

interface Pilihan {
  pilihan: Archetype;
  kandidat: Archetype[];
  langkah: Langkah;
}

/**
 * Memilih archetype dengan skor tertinggi (MAKS) atau terendah (MIN) dari `pool`.
 * Urutan pemecah seri (Bank Soal, aturan 5): archetype yang sama dengan avatar, lalu skor
 * soal 16 sampai 25, lalu tidak terpecahkan (kandidat tersisa dikembalikan).
 */
function pilihEkstrem(
  pool: readonly Archetype[],
  skor: SkorArchetype,
  subskor: SkorArchetype,
  avatar: Archetype | null,
  arah: Arah,
): Pilihan {
  const saring = (daftar: readonly Archetype[], nilai: (a: Archetype) => number): Archetype[] => {
    const angka = daftar.map(nilai);
    const target = arah === 'MAKS' ? Math.max(...angka) : Math.min(...angka);
    return daftar.filter((a) => nilai(a) === target);
  };
  let kandidat = saring(pool, (a) => skor[a]);
  if (kandidat.length === 1) return { pilihan: kandidat[0], kandidat, langkah: 'TUNGGAL' };
  if (avatar && kandidat.includes(avatar)) return { pilihan: avatar, kandidat: [avatar], langkah: 'AVATAR' };
  kandidat = saring(kandidat, (a) => subskor[a]);
  if (kandidat.length === 1) return { pilihan: kandidat[0], kandidat, langkah: 'SUBSKOR' };
  return { pilihan: kandidat[0], kandidat, langkah: 'TAK_TERPECAHKAN' };
}

export function tentukanTipe(
  skor: SkorArchetype,
  subskor: SkorArchetype,
  avatar: Archetype | null,
): TipeHasil {
  const semua = URUTAN_ARCHETYPE;
  const catatan: string[] = [];

  // Utama
  const u = pilihEkstrem(semua, skor, subskor, avatar, 'MAKS');
  let utama = u.pilihan;
  let pendamping: Archetype;
  let ganda: Archetype[] | null = null;
  if (u.langkah === 'AVATAR' || u.langkah === 'SUBSKOR') catatan.push(`UTAMA:${u.langkah}`);

  if (u.langkah === 'TAK_TERPECAHKAN') {
    // Aturan 5: "tampilkan keduanya sebagai tipe ganda".
    catatan.push('UTAMA:GANDA');
    if (u.kandidat.length > 2) catatan.push('UTAMA:SERI_LEBIH_DARI_DUA');
    ganda = u.kandidat.slice(0, 2);
    utama = ganda[0];
    pendamping = ganda[1];
  } else {
    // Pendamping: skor tertinggi kedua. Aturan seri tidak ada di dokumen; dipakai urutan yang sama (USULAN).
    const p = pilihEkstrem(semua.filter((a) => a !== utama), skor, subskor, avatar, 'MAKS');
    pendamping = p.pilihan;
    if (p.langkah !== 'TUNGGAL') catatan.push(`PENDAMPING:${p.langkah}`);
  }

  // Area tumbuh: skor terendah di antara sisanya. Seri: avatar (sosok yang ingin dituju), lalu
  // skor soal 16 sampai 25 yang lebih rendah, lalu urutan baku (USULAN).
  const a = pilihEkstrem(semua.filter((x) => x !== utama && x !== pendamping), skor, subskor, avatar, 'MIN');
  const areaTumbuh = a.pilihan;
  if (a.langkah !== 'TUNGGAL') catatan.push(`AREA_TUMBUH:${a.langkah}`);

  const nilai = semua.map((x) => skor[x]);
  const serbaguna = Math.max(...nilai) - Math.min(...nilai) <= KONFIG.serbagunaMaksSelisih;

  return {
    utama,
    pendamping,
    areaTumbuh,
    ganda,
    serbaguna,
    dilatihDulu: serbaguna ? areaTumbuh : null,
    catatan,
  };
}

/** Selaras bila archetype avatar termasuk utama atau pendamping (atau tipe ganda). */
export function bandingkanDenganAvatar(
  tipe: Pick<TipeHasil, 'utama' | 'pendamping' | 'ganda'>,
  avatar: Archetype | null,
): 'SELARAS' | 'BERBEDA' | 'TANPA_PILIHAN' {
  if (!avatar) return 'TANPA_PILIHAN';
  const cocok = new Set<Archetype>([tipe.utama, tipe.pendamping, ...(tipe.ganda ?? [])]);
  return cocok.has(avatar) ? 'SELARAS' : 'BERBEDA';
}
