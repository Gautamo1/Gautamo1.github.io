# Portfolio Report

**Site:** https://gautamo1.github.io/
**Repository:** https://github.com/Gautamo1/Gautamo1.github.io
**Date:** 26 December 2026

---

## 1. What the site contains

A static, client-rendered personal portfolio for Gautam Kumar (B.E. Computer Science, Chandigarh University, 2023–2027), focused on AI engineering, backend systems and full-stack development. There is no backend, no API key and no runtime dependency on the GitHub API.

**Stack:** React 19 + TypeScript (strict, `exactOptionalPropertyTypes` + `noUncheckedIndexedAccess`), Vite 6, Tailwind CSS v4, `motion/react` reveals, `lucide-react` icons, `react-router-dom` (HashRouter), Vitest + Testing Library, GitHub Actions to GitHub Pages.

The site features **eight projects**, in this order:

1. **HackRx6.0** — flagship case study: document Q&A over PDF, DOCX and EML with Gemini, FAISS and PostgreSQL
2. **SignalDesk**
3. **Multi-Agent Research Workflow**
4. **Policy RAG**
5. **Autonomous Software Agent**
6. **Car Dealership Inventory**
7. **Claim Verifier**
8. **ElectroHub**

The existing warm-charcoal, amber-accent design is preserved: Space Grotesk / Inter / JetBrains Mono self-hosted via Fontsource, hairline borders, blueprint grid texture and responsive layouts without gradients, fake terminals or stock photos.

**Routing decision:** HashRouter. GitHub Pages has no server-side rewrites, so BrowserRouter deep links would 404 on refresh. Hash routes (`/#/projects/hackrx6`) work on any static host. The trade-off is documented rather than hidden.

## 2. HackRx6.0 case study

HackRx6.0 is the first featured project and the homepage flagship. Its case study covers:

- problem and motivation, proposed solution, system architecture and request/data flow;
- technical decisions (content-hash cache, FAISS-native serialization instead of pickle, per-hop download guards, fail-closed auth/config);
- challenges (safe vector persistence, retrieval without a local model stack, bounding untrusted input);
- testing evidence and known limitations.

**No screenshot is fabricated for HackRx6.0.** The project has no verified product UI screenshot, so the card and case study use an architecture diagram derived from the real code. The diagram (`ArchitectureDiagram.tsx`, data-driven SVG) shows API client → FastAPI auth/rate limit → URL guard and downloader → parser/chunker → Gemini embeddings + FAISS, with PostgreSQL caching index bytes and chunks and Gemini 2.5 Flash answering from retrieved chunks.

Testing details in the case study come from an actual local run on 26 December 2026:

- Python 3.11.9, PostgreSQL 18, `pytest`: **179 passed** with `TEST_DATABASE_URL`; **173 passed, 6 skipped** without it.
- GitHub Actions CI run on `main` (`51546449962`): success with the PostgreSQL 16 service container.
- Not claimed: live Gemini calls, real remote document downloads, real-world PDF/DOCX extraction, optional CrossEncoder reranking, or any public deployment.

## 3. Other project content refresh

Project facts were checked against each repository's current README and source. Changes worth noting:

- **Multi-Agent Research Workflow:** corrected the name (not "Article Generator") and removed Streamlit from the stack; the repository is CLI-only and in-memory. Added accurate routing facts (reviewer pass after every edit, config-driven revision cap, loop termination, guarded page fetch) and the 111-test mocked suite.
- **Policy RAG:** testing section now reflects 81 mocked tests and explicitly labels the Mistral/GPU path, real model downloads and answer quality as unverified; noted remote URL downloads are disabled by default.
- **Autonomous Software Agent:** testing section now reflects 118 mocked tests; live Ollama, real MCP server connections and end-to-end task quality remain unverified.
- **Claim Verifier:** testing section now reflects 58 mocked unit tests and states that the Streamlit UI and full inference path were not re-verified and the published FEVER metrics are not reproduced from the repository.
- **Car Dealership Inventory:** testing section cites the repository's verification notes (40 backend tests, 34 frontend tests across 13 files) and labels live deployment/manual browser flows as not re-verified.
- **ElectroHub:** testing section cites 12 unit tests, 29 PostgreSQL tests, the client build and headless smoke check; the live Render deployment remains unverified.
- All eight entries keep explicit limitations and do not present mocked AI paths as live verification.

## 4. Screenshots and metadata

- Genuine screenshots are still used for SignalDesk, ElectroHub and Claim Verifier; the other projects use architecture diagrams.
- Smoke-run captures were refreshed in `screenshots/` (desktop home, projects, SignalDesk, Policy RAG and the new HackRx6.0 case; mobile home and SignalDesk).
- `index.html` description and Person structured data now mention document Q&A and core technologies; `src/data/skills.ts` adds Gemini API.
- The homepage count reads "Eight projects" and reads from the same single source of truth (`src/data/projects.ts`).

## 5. Measured local validation results

All numbers below are actual output from the local run on 26 December 2026 (Windows, Node 24.18.0, npm 11.16.0, Chrome headless via `puppeteer-core`).

| Gate | Command | Result |
|---|---|---|
| Lint | `npm run lint` | PASS (0 errors) |
| Typecheck | `npm run build` (runs `tsc --noEmit` first) | PASS (strict) |
| Unit/integration tests | `npm test` | PASS — **13/13** (7 data-integrity, 6 routing/content) |
| Production build | `vite build` | PASS — JS 462.27 kB raw / **147.59 kB gzip**, CSS 25.01 kB / 5.60 kB gzip |
| Lighthouse (local preview) | `lighthouse` CLI, mobile and desktop presets | Mobile 97 / 100 / 100 / 100; Desktop 100 / 100 / 100 / 100 (Performance / Accessibility / Best Practices / SEO) |
| Browser smoke | `node scripts/smoke.mjs` against local preview and `BASE_URL=https://gautamo1.github.io` | **SMOKE OK** on both — 47/47 PASS each |
| Production dependency audit | `npm audit --omit=dev` | 0 vulnerabilities; the full audit lists 5 dev-only advisories in the vitest/jsdom toolchain |

Smoke coverage: 13 routes (home, projects, eight case studies, about, contact, 404) at 1440×900, 768×1024 and 360×740 — 39 route checks plus 8 asset checks. Every route rendered one `<h1>`, with zero console errors, page errors, failed requests, HTTP ≥ 400 responses and zero horizontal overflow.

The new HackRx6.0 case-study test in `tests/app.test.tsx` asserts the heading, architecture section, known-limitations section, accessible diagram label and previous/next project links. The test run emits jsdom `window.scrollTo` "not implemented" noise from the app's scroll-restoration effect; it does not fail any test.

Raw Lighthouse JSON for this run is in `reports/lighthouse-mobile.json` and `reports/lighthouse-desktop.json`.

## 6. Deployment

The repository deploys with `.github/workflows/deploy.yml`: pushes to `main` run lint, typecheck, tests and build, then deploy `dist/` via `actions/deploy-pages`. The Pages source is the GitHub Actions workflow (not a legacy branch build).

A previous deployment in December 2026 (`f1d0bbc`, run `51534438087`) established that setup.

For the HackRx6.0 and project-order update:

- Commit `67ef30f` was pushed to `main`; the **Deploy portfolio to GitHub Pages** run `51901942514` completed successfully (build, smoke-test gate and deploy jobs all passed).
- The live site at `https://gautamo1.github.io/` returned `200` and served the new bundle `assets/index-BO9bf9fW.js` and stylesheet `assets/index-CHwko0Q0.css`.
- Live headless Chrome smoke passed **47/47** checks: all 13 routes at desktop, tablet and mobile widths, plus the eight static assets. (The live run refreshed the desktop home screenshot in `screenshots/`.)
- GitHub shows a non-failing annotation that several workflow actions target Node.js 20 and are being run on Node.js 24; action versions were not changed in this update.

## 7. Known limitations

1. **Hash routing.** Deep links use `/#/...`; clean URLs would need a server rewrite or a 404-redirect workaround.
2. **No live demos.** None of the eight projects has a working, maintained public deployment, so no demo buttons are shown.
3. **Unverified AI paths stay labelled.** GPU answer generation (Policy RAG), live Ollama/MCP/Serper runs (agent repositories), Claim Verifier's fine-tuned checkpoint and HackRx's live Gemini/document parsing are described as unverified.
4. **Mobile Lighthouse performance 97.** Residual unused JavaScript and image-delivery headroom remain; accessibility, best practices and SEO score 100.
5. **Resume privacy.** The published resume PDF contains phone and university email by design; the website itself shows only email, GitHub and LinkedIn.
6. **SEO depth.** As a hash-routed SPA, only the root URL is separately indexable; project case studies are not standalone documents.
7. **Dev-only dependency advisories.** Full `npm audit` reports 5 advisories in the Vitest/jsdom test toolchain; production dependencies (`--omit=dev`) report 0. Dependency upgrades were outside this content update.

## 8. Adding future projects

Add one object to `projects` in `src/data/projects.ts` with a unique slug and next `featured` number, a description of the real architecture and case study, and an honest testing/limitations section. Supply a genuine screenshot in `public/images/` if one exists; otherwise leave `image: null` to render the SVG architecture diagram. The data-integrity tests fail on duplicate slugs, missing case-study fields, broken diagram edges, non-local image paths or gaps in the featured order.
