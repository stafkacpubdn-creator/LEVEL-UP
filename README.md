<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/426a53fb-22dd-4c43-a757-cb016ee8090b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## LEVEL UP learning engine (added)
Open the player world and press **PUSAT BELAJAR**. It contains the 5-level curriculum, assessments, the analysis engine, the adaptive 21-day Habit Quest, and progression gates. See `docs/LEVEL_UP_INSTRUMENT_SPEC.md`.

- `npm install --legacy-peer-deps` (the original dependency set has a peer conflict)
- `npm run selfcheck` verifies content integrity and engine behaviour


## LEVEL UP Backend & Assessment Engine (Supabase)
Skema Supabase, data soal/kunci/narasi, dan mesin pembaca diri TypeScript berada di folder `data/`, `supabase/`, `scripts/buat-seed.ts`, dan `tests/`. Lihat detail lengkap di `docs/LEVELUP_BACKEND_README.md`.

- `npm run test:backend` menjalankan 89 unit test mesin backend (`node:test`)
- `npm run typecheck:backend` memeriksa tipe TypeScript untuk mesin backend
- `npm run seed:backend` membuat ulang `supabase/seed.sql` dari folder `data/`
