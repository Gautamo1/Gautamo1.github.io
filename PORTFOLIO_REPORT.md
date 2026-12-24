# Portfolio Report

**Site:** https://gautamo1.github.io/
**Repository:** https://github.com/Gautamo1/Gautamo1.github.io
**Local source:** `C:\Users\kumar\Desktop\ClearTax\Portfolio\`
**Date:** 24 December 2026

---

## 1. What was built

A static, client-rendered personal portfolio for Gautam Kumar (B.E. Computer Science, Chandigarh University, 2023–2027),
positioned around AI engineering, backend systems and full-stack development. No backend, no API keys, no runtime
dependency on the GitHub API.

**Stack:** React 19 + TypeScript (strict, `exactOptionalPropertyTypes` + `noUncheckedIndexedAccess`), Vite 6,
Tailwind CSS v4, `motion/react` for reveals, `lucide-react` icons, `react-router-dom` (HashRouter), Vitest +
Testing Library, GitHub Actions → GitHub Pages.

**Sections:** compact responsive nav (Home / Projects / About / Contact / Resume / GitHub), asymmetric hero with
node-graph motif, seven featured projects with case-study routes, expertise groups, about, contact, footer.

**Design:** dark warm-charcoal base (`#131110`), warm off-white ink, one restrained amber accent (`#e3a43c`);
Space Grotesk / Inter / JetBrains Mono self-hosted via Fontsource (no Google Fonts link); hairline borders and a
subtle blueprint grid instead of cards-in-cards; no gradients, glows, fake terminals, skill bars or stock photos.

**Routing decision:** HashRouter. GitHub Pages has no server-side rewrites, so BrowserRouter deep links
(`/projects/signaldesk`) would 404 on direct navigation or refresh. Hash routes (`/#/projects/signaldesk`) work on any
static host with zero configuration. Trade-off documented rather than hidden.

## 2. Content sourcing (no invented claims)

- Project facts, stack, testing evidence and limitations were taken from the verified Phase 2–5 audit reports and the
  merged repositories' actual state (all seven featured repos are public with merged hardening PRs and green CI).
- Screenshots are real captures from the projects: `signaldesk` command center, `electrohub` home, claim-verifier model
  comparison chart. `car-dealership` deliberately uses an SVG architecture diagram instead: its only screenshots show
  either the removed role-selector UI or placeholder data, which would misrepresent the current app.
- Projects without usable screenshots (Policy RAG, Autonomous Software Agent, Multi-Agent) render custom SVG
  architecture diagrams derived from their real architectures.
- Every case study states known limitations (simulated feed, unverified GPU/Ollama/Serper paths, unpublished
  checkpoint, no auth/rate limiting). Mocked tests are never presented as live AI verification.
- Contact page shows email + GitHub + LinkedIn only. Phone number, street address and student ID are not published on
  the page. The published resume (`public/resume/Gautam-Kumar-Resume.pdf`, the 23 Dec 2026 version confirmed by the
  owner) contains the owner's own contact details by design.
- About page includes only verifiable facts: degree/dates from the resume, and the Wipro TalentNext and Coursera
  (BITS Pilani) certificates plus Hacknauts 2025 / SIH 2025 achievements present in the owner's resume.

## 3. Measured validation results

All numbers below are actual measured output, not estimates.

### Quality gates (local, Node 24.18, npm 11.16)

| Gate | Command | Result |
|---|---|---|
| Lint | `npm run lint` | PASS (0 errors, 0 warnings) |
| Typecheck | `npm run typecheck` | PASS (strict) |
| Unit/integration tests | `npm test` | PASS — 12/12 (7 data-integrity, 5 routing/content) |
| Production build | `npm run build` | PASS — JS 450.66 kB raw / **143.71 kB gzip**, CSS 24.30 kB / 5.53 kB gzip |

### Browser smoke tests (`scripts/smoke.mjs`, headless Chrome via puppeteer-core)

Run against both the local preview server and the **live production site**. For each of 12 routes (home, projects,
seven case studies, about, contact, 404) at 1440×900, 768×1024 and 360×740:

- console errors: **0**
- uncaught page errors: **0**
- failed requests / HTTP ≥ 400: **0**
- horizontal overflow: **none** (`scrollWidth == innerWidth` at every viewport, including 360px)
- every route renders exactly one `<h1>` with expected text
- asset availability: favicon, robots.txt, sitemap.xml, og-image.png, resume PDF and all three WebP images → **200**

Result: `SMOKE OK` on the live site (36 route checks + 8 asset checks, 0 failures).

### Lighthouse (measured against the live site's built output, Chrome headless)

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Raw JSON kept in `reports/lighthouse-mobile.json` and `reports/lighthouse-desktop.json`.
Mobile performance is 99 rather than 100 because of residual "unused JavaScript" (Motion + router code-splitting
headroom) and image-delivery insights; nothing actionable remains above the 90 target.

### Screenshots

Captured from the live site at desktop (1440px) and mobile (360px, DPR 2):
`screenshots/desktop-home.png`, `desktop-projects.png`, `desktop-case-signaldesk.png`, `desktop-case-rag.png`,
`mobile-home.png`, `mobile-case-signaldesk.png`.

## 4. Deployment

1. Repository `Gautamo1/Gautamo1.github.io` did not exist; created it as public (authorized).
2. First push (`f1d0bbc`) triggered `.github/workflows/deploy.yml`; the workflow succeeded, but GitHub Pages was
   initially on a **legacy** branch build, which served the raw repository source (`/src/main.tsx`) instead of `dist/`.
   The live URL was verified to be serving source, not the build.
3. Fixed by switching the Pages source to the Actions build type:
   `PUT /repos/Gautamo1/Gautamo1.github.io/pages` with `build_type=workflow`, then re-running the workflow
   (run `51534438087`, success).
4. Verified: `https://gautamo1.github.io/` now serves the built app (`/assets/index-*.js`), the Pages API reports
   `build_type: workflow`, and the full smoke suite passes against the live URL.

Every push to `main` runs lint → typecheck → tests → build, then deploys `dist/` via `actions/deploy-pages`.

## 5. Deliverables checklist

- Complete source code — `src/`, `public/`, `scripts/`, `tests/`, configs
- Professional README — `README.md` (stack, commands, structure, add-a-project guide)
- Reusable project configuration — `src/data/projects.ts` is the single source of truth; a data-integrity test blocks
  malformed or duplicate entries
- Architecture diagrams — custom SVG per project (`src/components/ArchitectureDiagram.tsx`), derived from real
  architectures
- Desktop and mobile screenshots — `screenshots/`
- Automated tests — `tests/projects.test.ts`, `tests/app.test.tsx` (12 passing)
- GitHub Actions deployment workflow — `.github/workflows/deploy.yml`
- Live website URL — https://gautamo1.github.io/
- This report — `PORTFOLIO_REPORT.md`

## 6. Known limitations

1. **Hash routing.** Deep links use `/#/...`. Chosen deliberately for GitHub Pages correctness; clean URLs would need a
   404-redirect hack or a server rewrite.
2. **No live demos.** None of the seven projects has a working public deployment, so no demo links are shown.
3. **Unverified paths stay labelled.** GPU answer generation (Policy RAG), live Ollama/MCP/Serper runs (agent repos)
   and the claim-verifier checkpoint are documented as unverified in each case study, matching the repositories'
   READMEs.
4. **Mobile performance 99.** Residual unused-JS insights; acceptable and documented.
5. **Resume privacy.** The published resume PDF contains the owner's phone number and university email (normal for a
   resume); the website itself does not display them.
6. **SEO depth.** As a hash-routed SPA, only the root URL is crawlable; project case studies are not separate indexable
   documents. This is inherent to static hash routing without SSR.

## 7. Adding future projects (LedgerLens, FlowForge, …)

Add one object to `projects` in `src/data/projects.ts` (title, slug, problem, stack, capabilities, diagram, case study,
next `featured` number), optionally drop an optimized screenshot in `public/images/`, and the projects page, case-study
route, prev/next navigation and integrity tests pick it up automatically. Unfinished projects cannot be published as
completed work by accident: the integrity test fails the build on missing case-study fields or duplicate slugs.