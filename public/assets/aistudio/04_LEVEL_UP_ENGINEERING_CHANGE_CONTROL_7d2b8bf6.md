# LEVEL UP — ENGINEERING & CHANGE CONTROL
Version 1.0 | Engineering Governance

## 1. Preferred Stack
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide icons

Additional dependencies require justification and approval if they materially affect architecture, security, bundle size, maintenance, or deployment.

## 2. Architecture Principles
- Modular components.
- Separation of UI, content, game logic, data, and authentication.
- Typed models and explicit interfaces.
- Reusable components.
- Avoid monolithic files.
- Avoid unnecessary dependencies.
- Keep core systems deterministic and independent from external AI.
- Use a storage abstraction where appropriate.
- Do not introduce a backend provider without approval.

## 3. Scope of Changes
For each task:
1. Identify affected files.
2. Explain the intended change briefly.
3. Modify only necessary files.
4. Preserve unrelated working functionality.
5. Avoid broad refactoring.
6. Do not delete or replace features unless explicitly authorized.
7. Report any necessary scope deviation and seek approval.

## 4. Authentication and Demo Mode
- Demo authentication must be clearly labeled as demo.
- Do not represent client-side role routing as secure authorization.
- Do not store real passwords in local storage or unsecured client-side storage.
- Forgot-password flow must not claim that an email was sent unless an actual authorized service did so.
- No production authentication claims without real, verified backend implementation.

## 5. Data and Privacy
- Collect minimum data.
- Do not expose sensitive data in logs, client bundles, public repository files, or URLs.
- Never commit API keys or secrets.
- Keep private journal and assessment data private by default.
- Clearly label sample/demo data.
- Do not use real personal data in demo content.

## 6. AI and External Services
- Core functionality must not require AI API credits.
- AI services and integrations are optional and require approval.
- No API keys in frontend code or repository.
- Do not add integrations, trackers, analytics, external data sources, or remote services without authorization.

## 7. Dependency Governance
Before adding a dependency, state:
- Purpose.
- Why existing tools are insufficient.
- Maintenance and security implications.
- Approximate impact on bundle size, if known.

Do not silently add dependencies.

## 8. Testing and Verification
Perform and report appropriate checks, when available:
- Build
- Type checks
- Lint
- Route and interaction checks
- Responsive review
- Regression review of affected features

Never claim tests passed unless run and observed.

## 9. Git and Deployment
- GitHub is the primary source-control checkpoint.
- Preserve working versions through commits.
- Prefer incremental changes and reviewable commits.
- GitHub Pages is static hosting; it does not provide secure backend authorization or a database.
- Do not publish secrets or sensitive data.
- Deployment must be verified before claiming it is live.
- Do not force-push, overwrite branches, or remove repository history without explicit approval.

## 10. Change Control Protocol
Before implementation:
1. Read the Constitution.
2. Consult relevant approved documents.
3. Identify the authorized task and files.
4. Check for conflicts.
5. Implement only the requested change.
6. Verify the result.
7. Report affected files, tests, results, limitations, and deviations.

## 11. Stop Conditions
Stop and ask for approval if:
- Scope is unclear or conflicts with approved documents.
- A major architecture change is needed.
- Existing functionality would be removed or significantly altered.
- A security/privacy risk is identified.
- A new integration, backend, or data collection is proposed.
- The implementation requires unapproved content or systems.

## 12. Honest Status Reporting
Use status categories:
- IMPLEMENTED
- PARTIALLY IMPLEMENTED
- PROPOSED
- NOT IMPLEMENTED
- VERIFIED
- NOT VERIFIED

Do not conflate these categories.
