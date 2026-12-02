import { MODULE_BY_ID, getLevel, nextLevelCode } from '../content/levels';
import type { LevelCode } from '../types/levelup';
import type { LevelProgress, RubricLevel } from '../types/learning';
import { GATE_THRESHOLDS, HABIT_DAYS, MIN_REFLECTION_CHARS } from './config';
import type { AnalysisResult } from './types';

export interface GateRequirement {
  id: string;
  label: string;
  detail: string;
  met: boolean;
  /** Advisory requirements are shown but never block (e.g. peer rating, which needs another person). */
  advisory: boolean;
  /** Non-punitive next step shown when the requirement is not yet met. */
  reinforcement: string;
}

export interface GateResult {
  from: LevelCode;
  to: LevelCode | null;
  requirements: GateRequirement[];
  met: boolean;
  metCount: number;
  blockingCount: number;
}

const practiceAtLeast = (p: LevelProgress, id: string, level: RubricLevel) => (p.practice[id]?.rating ?? 0) >= level;
const hasNote = (p: LevelProgress, id: string) => (p.practice[id]?.note ?? '').trim().length >= 10;
const reflectionCount = (p: LevelProgress) =>
  Object.values(p.modules).filter((m) => m.reflection.trim().length >= MIN_REFLECTION_CHARS).length;
export function habitDaysLogged(p: LevelProgress): number {
  return p.habit ? Object.keys(p.habit.checkins).length : 0;
}

export function evaluateGate(level: LevelCode, progress: LevelProgress, analysis: AnalysisResult): GateResult {
  const def = getLevel(level);
  const ids = def.modules.map((m) => m.id);
  const T = GATE_THRESHOLDS;
  const reqs: GateRequirement[] = [];
  const add = (r: Omit<GateRequirement, 'advisory'> & { advisory?: boolean }) => reqs.push({ advisory: false, ...r });

  const modulesDone = ids.filter((id) => progress.modules[id]?.done).length;
  const ratedCount = ids.filter((id) => progress.practice[id]).length;
  const nameOf = (id: string) => `${id} ${MODULE_BY_ID[id].practice.title}`;

  add({
    id: 'assessment', label: 'Asesmen level lengkap',
    detail: 'Knowledge, Self-Assessment, EQ, dan Archetype terisi seluruhnya.',
    met: analysis.assessmentComplete,
    reinforcement: 'Selesaikan bagian asesmen yang belum terisi. Kamu bisa melanjutkan kapan saja.',
  });

  if (level === 'BASIC') {
    add({ id: 'modules', label: 'Modul wajib dipelajari', detail: `${modulesDone}/${ids.length} modul ditandai selesai.`, met: modulesDone === ids.length, reinforcement: 'Buka modul yang belum selesai dan tandai selesai setelah kamu mencoba praktiknya.' });
    add({ id: 'skills', label: 'Skill dasar tampak (minimal "Dengan Arahan")', detail: `${ids.filter((id) => practiceAtLeast(progress, id, T.minPracticeForBasic)).length}/${ids.length} praktik; target ${T.basicPracticesAtLevel}.`, met: ids.filter((id) => practiceAtLeast(progress, id, T.minPracticeForBasic)).length >= T.basicPracticesAtLevel, reinforcement: 'Ulangi praktik yang masih "Belum Tampak" dengan panduan langkah di modulnya, lalu nilai ulang.' });
    add({ id: 'habit', label: 'Program Habit Quest berjalan', detail: `${habitDaysLogged(progress)}/${HABIT_DAYS} hari tercatat; target ${T.habitDaysNeeded}. Hari terlewat boleh dikejar.`, met: habitDaysLogged(progress) >= T.habitDaysNeeded, reinforcement: 'Lanjutkan check-in. Hari yang terlewat bisa dicatat belakangan tanpa pengurangan XP.' });
    add({ id: 'reflection', label: 'Refleksi baseline', detail: `${reflectionCount(progress)}/${ids.length} modul punya refleksi; target ${T.reflectionsNeededBasic}.`, met: reflectionCount(progress) >= T.reflectionsNeededBasic, reinforcement: 'Tulis refleksi singkat (minimal beberapa kalimat) di modul yang sudah kamu praktikkan.' });
  }

  if (level === 'ABLE') {
    add({ id: 'practice_all', label: 'Seluruh skill practice dinilai, tidak ada "Belum Tampak"', detail: `${ratedCount}/${ids.length} dinilai.`, met: ratedCount === ids.length && ids.every((id) => practiceAtLeast(progress, id, 2)), reinforcement: 'Lakukan dan nilai praktik yang belum ada, atau ulangi praktik yang masih "Belum Tampak".' });
    const independent = ids.filter((id) => practiceAtLeast(progress, id, T.independentLevel)).length;
    add({ id: 'independent', label: 'Bukti mandiri', detail: `${independent}/${ids.length} praktik "Mandiri"; target ${T.ableIndependentCount}.`, met: independent >= T.ableIndependentCount, reinforcement: 'Ulangi praktik tanpa melihat panduan, di situasi yang sedikit berbeda, lalu nilai ulang.' });
    add({ id: 'roleplay', label: 'Role-play kritik/perbedaan terdokumentasi', detail: 'Praktik A05 dinilai minimal "Dengan Arahan" dan punya catatan bukti.', met: practiceAtLeast(progress, 'A05', 2) && hasNote(progress, 'A05'), reinforcement: 'Lakukan role-play dengan teman dan catat apa yang terjadi di kolom bukti A05.' });
    add({ id: 'reflection', label: 'Refleksi tertulis', detail: `${reflectionCount(progress)}/${ids.length} modul; target ${T.reflectionsNeededAble}.`, met: reflectionCount(progress) >= T.reflectionsNeededAble, reinforcement: 'Tambahkan refleksi pada modul yang belum punya catatan.' });
  }

  if (level === 'FUN') {
    const core = (id: string, label: string) => ({ id: `core_${id}`, label, detail: `${nameOf(id)} dinilai minimal "Mandiri".`, met: practiceAtLeast(progress, id, T.independentLevel), reinforcement: `Ulangi ${MODULE_BY_ID[id].practice.title} dengan orang atau kelompok berbeda dan catat buktinya.` });
    add(core('F02', 'Evidence inklusi dan empati'));
    add(core('F04', 'Evidence trust'));
    add(core('F06', 'Connection project dan kolaborasi'));
    add({ id: 'others', label: 'Praktik lain minimal "Dengan Arahan"', detail: `${ids.filter((id) => practiceAtLeast(progress, id, 2)).length}/${ids.length} praktik.`, met: ids.every((id) => practiceAtLeast(progress, id, 2)), reinforcement: 'Lengkapi dan nilai praktik yang tersisa (termasuk simulasi konflik F05).' });
    add({ id: 'project_note', label: 'Project evidence terdokumentasi', detail: 'Praktik F06 punya catatan bukti (rencana, dokumentasi, atau umpan balik).', met: hasNote(progress, 'F06'), reinforcement: 'Tulis ringkasan proyek dan umpan balik peserta di kolom bukti F06.' });
    add({ id: 'peer', label: 'Penilaian F06 oleh teman/fasilitator (disarankan)', detail: 'Peer observation membuat bukti lebih kuat.', met: ['peer', 'facilitator'].includes(progress.practice.F06?.ratedBy ?? ''), advisory: true, reinforcement: 'Minta satu teman atau fasilitator mengamati dan memberi penilaian pada proyekmu.' });
    add({ id: 'reflection', label: 'Refleksi tertulis', detail: `${reflectionCount(progress)}/${ids.length} modul; target ${T.reflectionsNeededAble}.`, met: reflectionCount(progress) >= T.reflectionsNeededAble, reinforcement: 'Tambahkan refleksi pada modul yang belum punya catatan.' });
  }

  if (level === 'RUN') {
    add({ id: 'sims', label: 'Enam simulasi dinilai (minimal "Dengan Arahan")', detail: `${ids.filter((id) => practiceAtLeast(progress, id, 2)).length}/${ids.length} simulasi.`, met: ids.every((id) => practiceAtLeast(progress, id, 2)), reinforcement: 'Lakukan simulasi yang belum ada, atau ulangi yang masih "Belum Tampak".' });
    const coreIds = ['R01', 'R02', 'R03', 'R04'];
    add({ id: 'core', label: 'Mandiri/adaptif pada kompetensi inti (strategi, persuasi, fasilitasi, negosiasi)', detail: `${coreIds.filter((id) => practiceAtLeast(progress, id, T.expertCoreIndependent)).length}/${coreIds.length} kompetensi inti minimal "Mandiri".`, met: coreIds.every((id) => practiceAtLeast(progress, id, T.expertCoreIndependent)), reinforcement: 'Ulangi simulasi kompetensi inti yang belum "Mandiri" dengan skenario audiens berbeda.' });
    add({ id: 'portfolio', label: 'Portfolio evidence', detail: `${ids.filter((id) => hasNote(progress, id)).length}/${ids.length} simulasi punya catatan bukti.`, met: ids.every((id) => hasNote(progress, id)), reinforcement: 'Lengkapi catatan bukti (strategi, keputusan, kesepakatan, action plan) untuk tiap simulasi.' });
    add({ id: 'adaptive', label: 'Minimal satu simulasi "Adaptif" (disarankan)', detail: 'Tanda kesiapan menuju EXPERT.', met: ids.some((id) => practiceAtLeast(progress, id, 4)), advisory: true, reinforcement: 'Coba simulasi dengan perubahan situasi di tengah jalan, lalu nilai kemampuan adaptasimu.' });
  }

  if (level === 'EXPERT') {
    add({ id: 'mentoring', label: 'Mentoring evidence', detail: 'E02 dinilai minimal "Mandiri" dan punya bukti sesi.', met: practiceAtLeast(progress, 'E02', 3) && hasNote(progress, 'E02'), reinforcement: 'Dokumentasikan sedikitnya tiga sesi mentoring (tanpa data sensitif mentee) dan nilai ulang.' });
    add({ id: 'impact', label: 'Impact & Legacy Project', detail: 'E06 dinilai minimal "Mandiri" dan punya bukti dampak.', met: practiceAtLeast(progress, 'E06', 3) && hasNote(progress, 'E06'), reinforcement: 'Lengkapi indikator, bukti dampak, dan dokumen transfer proyekmu.' });
    const rest = ['E01', 'E03', 'E04', 'E05'];
    add({ id: 'practice', label: 'Strategi, fasilitasi, leadership, dan culture blueprint', detail: `${rest.filter((id) => practiceAtLeast(progress, id, 3)).length}/${rest.length} minimal "Mandiri".`, met: rest.every((id) => practiceAtLeast(progress, id, 3)), reinforcement: 'Ulangi proyek yang belum "Mandiri" dan tambahkan bukti perancangan serta pelaksanaan.' });
    const e06 = progress.modules.E06;
    add({ id: 'transfer', label: 'Evaluasi dan transfer pembelajaran', detail: 'Modul E06 selesai dengan refleksi tertulis.', met: !!e06?.done && e06.reflection.trim().length >= MIN_REFLECTION_CHARS, reinforcement: 'Tandai E06 selesai dan tulis refleksi tentang evaluasi serta transfer pembelajaran.' });
  }

  if (level !== 'BASIC') {
    add({ id: 'habit_adv', label: 'Habit Quest berjalan (disarankan)', detail: `${habitDaysLogged(progress)}/${HABIT_DAYS} hari tercatat.`, met: habitDaysLogged(progress) >= T.habitDaysNeeded, advisory: true, reinforcement: 'Lanjutkan Habit Quest agar kebiasaan benar-benar menetap.' });
  }

  const blocking = reqs.filter((r) => !r.advisory);
  return {
    from: level,
    to: nextLevelCode(level),
    requirements: reqs,
    met: blocking.every((r) => r.met),
    metCount: blocking.filter((r) => r.met).length,
    blockingCount: blocking.length,
  };
}
