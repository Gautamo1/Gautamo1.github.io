# Gautam Kumar — Personal Engineering Portfolio

Live site: **https://gautamo1.github.io/**

A static, accessible portfolio for Gautam Kumar (Computer Science, Chandigarh University) covering AI engineering, backend
systems and full-stack work. Built as a fully client-rendered site with no backend, no API keys and no runtime dependency on
the GitHub API.

## Stack

| Concern | Choice |
|---|---|
| Framework | React 19 + TypeScript (strict) |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), self-hosted fonts via Fontsource |
| Motion | `motion/react` (scroll reveals, reduced-motion aware) |
| Icons | `lucide-react` |
| Routing | `react-router-dom` with **HashRouter** |
| Tests | Vitest + Testing Library (data integrity + routing smoke) |
| CI/CD | GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`) |

**Why HashRouter?** GitHub Pages serves static files with no server-side rewrites, so a direct request to
`/projects/signaldesk` would 404 under BrowserRouter. Hash routing (`/#/projects/signaldesk`) makes deep links, refresh and
back/forward navigation work on any static host with zero configuration.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit (strict)
npm test           # Vitest suite
npm run build      # typecheck + production build to dist/
npm run preview    # serve dist/ locally
```

Browser smoke tests and screenshots (headless Chrome via `puppeteer-core`):

```bash
npm run build && npm run preview &   # serve on :4173
node scripts/smoke.mjs               # routes, console errors, overflow, assets, screenshots
BASE_URL=https://gautamo1.github.io node scripts/smoke.mjs   # same checks against the live site
```

## Project structure

```
src/
  data/projects.ts     # single source of truth: all project + case-study content
  data/skills.ts       # expertise groups
  components/          # Nav, Footer, ProjectCard, ArchitectureDiagram, Reveal, SectionHeading
  pages/               # Home, Projects, ProjectDetail, AboutPage, ContactPage, NotFound
public/
  images/              # optimized project screenshots (WebP)
  resume/              # published resume PDF
  favicon.svg, robots.txt, sitemap.xml, og-image.png
scripts/smoke.mjs      # headless-Chrome route/asset/overflow smoke test + screenshots
screenshots/           # captured desktop + mobile screenshots
reports/               # raw Lighthouse JSON (mobile + desktop)
```

## Adding a future project (e.g. LedgerLens or FlowForge)

1. Add one object to `projects` in `src/data/projects.ts`:
   - `slug`, `title`, `tagline`, `problem`, `year`, `role`, `stack[]`, `capabilities[]`, `github`, `demo` (use `null` unless a real deployment exists),
   - `image` (`/images/<slug>.webp`) **or** leave `null` to render the SVG architecture diagram instead,
   - `diagram` (nodes with `col`/`row` + edges) describing the real architecture,
   - `case` with motivation, solution, architecture, data flow, decisions, challenges, testing and honest limitations,
   - `featured` = next order number (1..N, unique).
2. Drop an optimized screenshot at `public/images/<slug>.webp` if you have one (max ~1200px wide).
3. Nothing else changes: the projects page, case-study route, prev/next navigation, tests and sitemap pick it up automatically.

The data-integrity test (`tests/projects.test.ts`) fails the build if slugs collide, featured orders duplicate, diagram edges
reference missing nodes, or case-study fields are empty — so an unfinished project cannot be published as completed work
by accident.

## Design notes

- Dark warm-charcoal palette, one restrained amber accent, Space Grotesk / Inter / JetBrains Mono (self-hosted).
- Asymmetric hero and bento-free project grid; hairline borders and a subtle grid texture instead of cards-in-cards.
- `prefers-reduced-motion` disables all reveals and transitions.
- Every case study states what is verified and what is not (mocked tests, unverified GPU paths, unpublished checkpoints). HackRx6.0 is the flagship case study: it uses an SVG architecture diagram instead of a fabricated screenshot, and its testing section reflects the 179-test local run plus the CI result.

## Deployment

Pushes to `main` run lint → typecheck → tests → build, then deploy `dist/` to GitHub Pages via the official
`actions/deploy-pages` action. The Pages source must be set to **GitHub Actions** (repository settings → Pages); the
workflow also configures it via `actions/configure-pages`.

See `PORTFOLIO_REPORT.md` for measured validation results and known limitations.