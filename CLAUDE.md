# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**LEVEL UP** is a learning engine with a 2-Domain curriculum (Domain Pengkabar: PEMULA → MANDIRI → UTAMA, Domain Pembina: MENTOR → PERUMUS), built as a React + Vite frontend with a Supabase backend. It contains:

- **Frontend**: React 19 + TypeScript, Vite, Tailwind CSS v4, motion.dev for animations
- **Backend**: Supabase (PostgreSQL + Edge Functions), self-contained TypeScript engine in `supabase/functions/_shared/engine/`
- **Content**: 5 levels × 6 modules = 30 modules, 240 assessment items, 90 habit quests
- **Storage**: localStorage for demo player progress; Supabase for production

## Commands

### Frontend Development
```bash
cd levelup_work
npm install --legacy-peer-deps    # Required due to peer dependency conflicts
npm run dev                       # Starts Vite on port 3000 (0.0.0.0)
npm run build                     # Production build to dist/
npm run preview                   # Preview production build
npm run lint                      # TypeScript type check (tsc --noEmit)
npm run selfcheck                 # Verifies content integrity and engine behaviour (tsx scripts/selfcheck.ts)
```

### Backend (Supabase) Development
```bash
npm run test:backend              # Runs 89 unit tests using node:test (no external deps)
npm run typecheck:backend         # TypeScript check for backend engine (tsc -p tsconfig.backend.json --noEmit)
npm run seed:backend              # Regenerates supabase/seed.sql from data/ folder
# Requires Supabase CLI for full local dev:
# supabase init
# supabase db reset                # Runs migrations + seed.sql
# supabase functions deploy proses-asesmen
```

### Testing
```bash
npm run selfcheck                 # Frontend engine self-check (content integrity, scoring, gates, habit engine)
npm run test:backend              # Backend engine unit tests (89 tests in tests/*.test.ts)
```

## Architecture

### High-Level Structure

```
levelup_work/
├── src/
│   ├── engine/           # Core scoring & logic (analysis, gate, habit, config, scoring, types)
│   ├── features/         # Feature-based UI modules
│   │   ├── admin/        # Admin portal (placeholder)
│   │   ├── auth/         # Login/signup/forgot password
│   │   ├── facilitator/  # Facilitator dashboard (placeholder)
│   │   ├── learning/     # Learning hub: modules, assessment, results, habit, gate
│   │   ├── player/       # Player world view (main app)
│   │   └── welcome/      # Welcome video flow
│   ├── state/            # Redux-like reducer for progress (progressReducer.ts)
│   ├── storage/          # localStorage persistence (progressStore.ts)
│   ├── content/          # Authored curriculum content (levels, questions, habits)
│   ├── types/            # TypeScript types (learning.ts, levelup.ts)
│   └── components/       # Shared components (DemoBanner, LoginPanel)
├── supabase/
│   ├── functions/
│   │   ├── _shared/engine/    # Backend engine (pure TypeScript, no I/O)
│   │   └── proses-asesmen/    # Edge Function for assessment processing
│   ├── migrations/            # 4 SQL migrations: schema, triggers, RLS, RPC
│   └── seed.sql               # Generated from data/ (questions, keys, narratives, etc.)
├── data/                      # Source JSON: soal.json, kunci.json, narasi.json, kebiasaan.json, kelas.json, lencana.json
├── tests/                     # Backend unit tests (node:test)
└── scripts/                   # Build/seed/selfcheck utilities
```

### Key Concepts

**2 Domains / 5 Levels** (in order): 
- Domain Pengkabar: PEMULA → MANDIRI → UTAMA
- Domain Pembina: MENTOR → PERUMUS

Each level has modules belonging to its domain.

**Assessment Sections** (per level):
- Knowledge: 6 items (1 per module)
- Self-assessment: 12 items (2 per module, Likert 1-5)
- Archetype: 25 items (5 archetypes × 3 tiers → 15 items per level shown, 75 total)
- EQ: 25 items (5 dimensions × 3 tiers → 15 items per level shown, 75 total)

**Scoring** (`src/engine/analysis.ts`, `supabase/functions/_shared/engine/proses.ts`):
- Likert 1-5 → `(v-1)/4*100`, Rubric L1-L4 → `(L-1)/3*100`, Knowledge → % correct
- Target = 75 ("Sering" to "Hampir selalu"). Bands: ≥75 on target, 50-74 developing, <50 priority
- Composite = weighted average of sections with data. Weights per level in `config.ts`
- Module gap score = mean of available components; 3 lowest = Habit Quest priorities

**Habit Engine** (`src/engine/habit.ts`):
- 21 days = 3 phases × (6 quests + 1 review day)
- Priority modules float to start of each week
- Intensity: composite <45 → Ringan (5 min), 45-74 → Standar (10 min), ≥75 → Tantangan (15 min)
- Weekly adaptation (suggestion only): ≥80% completion + avg difficulty ≤1.5 → raise; <40% or avg ≥2.5 → lighten
- Plan frozen from snapshot at start; reassessment feeds next cycle

**Progression Gates** (`src/engine/gate.ts`, `config.ts` GATE_THRESHOLDS):
- PEMULA: ≥13/21 habit days, ≥5/6 practices at L2+, reflections ≥30 chars in ≥4 modules
- MANDIRI: ≥4/6 practices at L3+, reflections in ≥5 modules
- UTAMA: Core practices F02/F04/F06 at L3+
- MENTOR: Core practices R01-R04 at L3+
- PERUMUS: All practices at L3+
- Gates **cannot** be passed through XP, streak, or composite score alone

**Archetypes** (5): Observer, Connector, Expressor, Structurer, Initiator  
**EQ Dimensions** (5): Self-awareness, Self-regulation, Intrinsic motivation, Empathy, Social skills

### Content Status

All authored content is **DRAFT FOR CONTENT REVIEW** (per PDF slide 21, step 1). See `docs/LEVEL_UP_INSTRUMENT_SPEC.md` for details on what's from PDF vs. authored.

### Data Separation (Security)

- `data/soal.json` — Public questions (client-safe)
- `data/kunci.json` — Answer keys (server-only, never sent to client)
- `supabase/functions/proses-asesmen/` — Edge Function reads keys via service role, processes assessment, writes results

### Frontend State Management

- `src/state/progressReducer.ts` — Pure reducer for all progress actions (module, attempt, habit, gate, practice)
- `src/storage/progressStore.ts` — localStorage persistence (key: `levelup.learning.v1.demo-player`)
- XP is additive and idempotent per key; never decreases (Constitution §8)
- Completed attempts are immutable; incomplete attempts cannot be force-completed

### Backend Engine (Shared)

The engine in `supabase/functions/_shared/engine/` is pure TypeScript with no I/O — same logic used by frontend (via copy) and Edge Function. Key files:
- `proses.ts` — Main `prosesAsesmen()` orchestrator
- `peta-diri.ts` — Archetype scoring
- `barometer.ts` — Nalar/Emosi/Makna scoring
- `narasi.ts` — Narrative generation (deterministic template selection)
- `kelulusan.ts` — Gate evaluation
- `konfigurasi.ts` — Quality thresholds (uniform answers ≥80% same position, median time <2s)

## Development Notes

- **Peer deps**: Use `--legacy-peer-deps` on install (React 19 + some libs have conflicts)
- **TypeScript**: Two configs — `tsconfig.json` (frontend) and `tsconfig.backend.json` (backend engine)
- **No external test deps**: Backend tests use `node:test` (Node 22.6+)
- **Deterministic**: All engines are deterministic; no AI/API calls in core logic
- **Privacy**: Demo uses localStorage only; no secure storage or per-account isolation

## Key Files to Understand

1. `docs/LEVEL_UP_INSTRUMENT_SPEC.md` — Full spec for scoring, habit engine, gates
2. `docs/LEVELUP_BACKEND_README.md` — Backend architecture, Supabase schema, migration status
3. `src/engine/config.ts` — Weights, thresholds, XP rules, target scores
4. `src/engine/analysis.ts` — Frontend scoring & composite logic
5. `src/engine/habit.ts` — Habit quest generation & adaptation
5. `src/engine/gate.ts` — Gate evaluation logic
6. `src/state/progressReducer.ts` — State transitions & XP awards
7. `supabase/functions/_shared/engine/proses.ts` — Backend assessment processing
8. `scripts/selfcheck.ts` — Comprehensive integrity & behaviour verification

## Pending / Known Gaps (from docs)

- Module content for 12 Pemula modules not yet imported
- RLS tests (pgTAP) not written
- Edge Function not tested in Supabase environment
- Facilitator/Admin views not implemented (Phase 5/6)
- Real auth, multi-device sync not implemented
- Validity/reliability norms not established (PDF slide 21 steps 2-6)