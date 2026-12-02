# LEVEL UP — Instrument, Scoring & Habit Engine Spec
Source: "LEVEL UP — Master Instrumen 5 Level" (PDF, 22 slides). Status of all authored text: **DRAFT FOR CONTENT REVIEW** (PDF slide 21, step 1).

## 1. What comes from the PDF vs. what was authored
| Element | From PDF | Authored for this build (needs review) |
|---|---|---|
| 5 levels, focus, evidence, guiding questions | Yes (slides 2-3) | – |
| 6 modules per level (ids + titles) | Yes (slides 9-13) | Module body: hook, key points, example, steps, reflection, micro-habit |
| 6 practices per level | Yes (titles) | Step-by-step guidance and evidence hints |
| Rubric anchors L1-L4 (general + per group) | Yes (slides 6-7) | – |
| 5 archetypes, 5 EQ dimensions, tier growth wording | Yes (slides 8, 15, 16) | All 150 archetype/EQ items |
| Likert scale 1-5 + sample item per level | Yes (slides 5, 14) | Remaining self-assessment items (11 other per level) |
| Knowledge quiz | Format only (slide 4) | All 30 questions |
| Weights | Yes (slide 17) | – |
| Habit Quest phases per level | Yes (slide 18) | 90 daily quest texts |
| Gate criteria (qualitative) | Yes (slide 19) | All numeric thresholds (see §5) |

## 2. Item counts
Knowledge 6 / level (1 per module) · Self-Assessment 12 / level (2 per module) · Archetype 25 · EQ 25 (5 per archetype / dimension). Archetype & EQ use wording tiers: tier 1 for BASIC/ABLE/FUN, tier 2 for RUN, tier 3 for EXPERT (slides 15-16 "tumbuh seiring level").

## 3. Scoring (src/engine/analysis.ts)
- Likert 1-5 → `(v-1)/4*100`. Rubric L1-L4 → `(L-1)/3*100`. Knowledge → % correct.
- Target = 75 (behaviour "Sering"-"Hampir selalu", slide 14). Bands: ≥75 on target, 50-74 developing, <50 priority.
- Archetype section score = mean of all 25 items (breadth of behaviour repertoire). Profile = per-archetype mean. Top archetype(s) = "current tendency", never a type label.
- Performance = mean rubric of rated practices. EXPERT: practices E01/E03/E04/E05 → performance 35%, E02 → mentoring 15%, E06 → impact 10%.
- Composite = Σ(weight × section score) / Σ(weights of sections that have data). `coverage` reports the data share. Weights: BASIC 20/25/20/15/20 · ABLE-FUN-RUN 10/10/10/15/55 · EXPERT 10/10/10/10/35/15/10.
- Module gap score = mean of available components (knowledge item, 2 self items, practice rating). 3 lowest modules = Habit Quest priorities.
- Quality flags: uniform answers (≥90% identical, ≥10 items), self ≫ knowledge, self ≫ practice, incomplete assessment.

## 4. Habit engine (src/engine/habit.ts)
- 21 days = 3 phases × (6 authored quests + 1 review day). Priority modules float to the start of each week.
- Intensity: composite < 45 → Ringan (5 min, micro-habit is the main mission); 45-74 → Standar (10 min + micro); ≥75 → Tantangan (15 min + micro + archetype stretch). Player may override anytime.
- Archetype style tip (day 1 of each week), EQ-focus booster (review days).
- Weekly adaptation (suggestion only, never automatic): last ≤7 elapsed days, done = 1, partial = 0.5. ≥80% and avg difficulty ≤1.5 → raise; <40% or avg ≥2.5 → lighten.
- Plan is frozen from a snapshot at start; reassessment feeds the next cycle.
- No penalty: missed days stay open for catch-up; XP is awarded once per key and only increases.

## 5. Progression gates (src/engine/gate.ts) — PILOT DEFAULTS, REVIEW REQUIRED
Thresholds live in `src/engine/config.ts`: habit ≥13/21 days logged (BASIC), ≥5/6 practices at L2+ (BASIC), ≥4/6 at L3+ (ABLE), core practices at L3+ (FUN F02/F04/F06, RUN R01-R04, EXPERT all), reflections ≥30 chars in ≥4 (BASIC) / ≥5 (ABLE, FUN) modules. Peer/facilitator rating, a Level-4 simulation, and Habit Quest for ABLE+ are **advisory**. A gate cannot be passed through XP, streak, or the composite score.

## 6. Privacy & governance notes
Data is stored only in `localStorage` (key `levelup.learning.v1.demo-player`), with export/import/reset. It is not secure storage and not per-account. No AI/API is used; everything is deterministic (Constitution §7). Archetype/EQ are development frameworks, not diagnoses (slide 8). Self-ratings of practice are inflatable; peer/facilitator rating is supported as a label but not verified (no backend).

## 7. Status
| Item | Status |
|---|---|
| 30 modules, 240 items, 90 habit quests | IMPLEMENTED (content = draft) |
| Scoring, gap analysis, insights, delta | IMPLEMENTED · VERIFIED by `npm run selfcheck` |
| Habit planner + adaptation | IMPLEMENTED · VERIFIED by `npm run selfcheck` |
| Gates | IMPLEMENTED · thresholds NOT VALIDATED |
| UI flow (modules → assessment → results → habit → gate) | IMPLEMENTED · exercised in jsdom, NOT reviewed in a real browser/mobile |
| Facilitator/Admin views of results | NOT IMPLEMENTED (Phase 5/6) |
| Backend, real auth, multi-device sync | NOT IMPLEMENTED |
| Reliability/validity, norms | NOT IMPLEMENTED (slide 21 steps 2-6) |

## 8. Commands
`npm install --legacy-peer-deps` · `npm run lint` · `npm run selfcheck` · `npm run build` · `npm run dev`
