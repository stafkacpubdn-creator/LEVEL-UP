# LEVEL UP — THE PEACE MISSION Login Visual Implementation

## Scope
- Reworked the existing `AuthView` presentation layer only.
- Preserved existing demo login, role selection, signup, player identity, and password-reset simulation handlers.
- Added the approved MA·CAN master SVG at `public/assets/brand/ma-can-logo.svg`.
- Added a compressed WebP cinematic hero background at `public/assets/peace-mission-hero.webp`, cropped from the supplied login visual to avoid baking the sample login panel into the live UI.
- Added responsive styling and reduced-motion handling in `src/index.css`.

## Important product status
The existing authentication flow is explicitly a local demo prototype. It is not production authentication and does not send real password-reset email. Keep the prototype notice visible when sharing the review link.

## Files changed
- `src/features/auth/AuthView.tsx`
- `src/index.css`
- `public/assets/brand/ma-can-logo.svg` (new)
- `public/assets/peace-mission-hero.webp` (new)

No curriculum, assessment, level progression, learning engine, player world, facilitator, or admin source files were changed.

## Local run (Windows PowerShell)
```powershell
npm.cmd install --legacy-peer-deps
npm.cmd run dev
```
Open `http://localhost:3000/`.

Before publishing:
```powershell
npm.cmd run build
```
Then deploy the built `dist` directory to the project's chosen static hosting provider. Do not describe the page as production-secure authentication until a real backend auth provider is configured.
