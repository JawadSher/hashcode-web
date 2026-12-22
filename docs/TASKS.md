# HashCode Website — Task Tracker

**Status Legend:**
- `[ ]` Not started
- `[~]` In progress
- `[x]` Completed
- `[!]` Blocked
- `[-]` Deferred

---

## Phase 00 — Discovery and Planning

- [x] **P00-T01** Inspect `D:\hashcode-web` workspace, `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `app/`, `assets/`, and Git state.
  - Files: `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `app/*`, `assets/*`
  - Verification: Directory listing, file reads, `git status`, `git diff package.json` executed.
  - Notes: Next.js `16.5.3`, React `19.3.1`, Tailwind CSS `4.3.3`. Uncommitted removal of `@21st-dev/cli` in `package.json` / `package-lock.json` and untracked `assets/` folder detected.

- [x] **P00-T02** Inspect HashCode source-of-truth repository (`D:\HashCode`, read-only).
  - Files: `README.md`, `pyproject.toml`, `LICENSE`, `docs/architecture.md`, `docs/architecture-assessment.md`, `src/coding_agent/modes.py`, `src/coding_agent/version.py`, `src/coding_agent/distribution.py`, `src/coding_agent/tools/registry.py`, `src/coding_agent/permissions/engine.py`, `src/coding_agent/ui/theme.py`, `.github/workflows/ci.yml`, `.github/workflows/release.yml`
  - Verification: Read directly from local repo `D:\HashCode`; zero modifications made to `D:\HashCode`.
  - Notes: Verified `hashcode-cli` v0.1.0 (Alpha), MIT License, Python 3.14+, 4 modes, 29 tools (23 offered in Build), `opencode` default CLI theme palette (`#568BFF` accent, `#202020` panels, `#292929` borders, `#F5F5F5` text, `#858585` muted).

- [x] **P00-T03** Verify 21st.dev MCP and UI skill availability.
  - Files: Runtime environment tool & skill inventory
  - Verification: Checked connected MCP servers (`StitchMCP` only) and installed skills (no 21st.dev skill present).
  - Notes: **Blocker recorded in `HANDOFF.md`** — 21st.dev MCP is not connected in this session. Do not claim any component came from 21st.dev unless installed after configuration.

- [x] **P00-T04** Inspect `getdesign.md/claude/design-md` reference principles.
  - Verification: Web search confirmed warm editorial layout, clear typography hierarchy, 8px spacing grid, restrained colors, and clean dark/light surface pairing.

- [x] **P00-T05** Inspect existing HashCode brand assets.
  - Files: `assets/hashcode-logo-transparent.svg`, `assets/hashcode.svg`, `assets/logo.jpeg`
  - Verification: Read SVG source and viewed `logo.jpeg`. Confirmed distinctive `#hashcode` block-pixel wordmark (`#747474` hash, `#ffffff` code).

- [x] **P00-T06** Create persistent documentation structure (`docs/`).
  - Files: `docs/PROJECT_BRIEF.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/TASKS.md`, `docs/DESIGN_SYSTEM.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/TESTING.md`, `docs/CHANGELOG.md`, `docs/HANDOFF.md`
  - Verification: Created and reviewed.

- [x] **P00-T07** Update root `AGENTS.md` with permanent project rules & handoff protocol.
  - Files: `AGENTS.md`
  - Verification: Preserved all Next.js managed blocks verbatim and appended HashCode website rules.

---

## Phase 01 — Design Exploration

- [x] **P01-T01** Evaluate 2–3 distinct visual direction options inspired by `getdesign.md` and HashCode's CLI identity.
  - Files: `docs/DESIGN_SYSTEM.md`
  - Verification: Compared Directions A (Dark Terminal-First), B (Editorial Light + Dark Panels), and C (Hybrid High-Contrast).
- [x] **P01-T02** Finalize color tokens (light/dark surface balance, accent, borders, semantic colors, WCAG contrast).
  - Files: `docs/DESIGN_SYSTEM.md`
  - Verification: Checked WCAG contrast targets (primary >17:1, secondary >9:1, muted >5.2:1, accent >5.8:1 on `#0B0B0C`).
- [x] **P01-T03** Finalize typography system (display, sans body, monospace code/terminal).
  - Files: `docs/DESIGN_SYSTEM.md`
  - Verification: Selected `Geist` (UI/display) + `JetBrains Mono` (code/terminal) via `next/font/google`.
- [x] **P01-T04** Define spacing, container widths, radii, elevation, and motion guidelines.
  - Files: `docs/DESIGN_SYSTEM.md`
  - Verification: Documented 4px/8px rhythm, `max-w-6xl`, hairline borders, and `prefers-reduced-motion`.
- [x] **P01-T05** Resolve 21st.dev MCP availability (web search shortlist + custom component fallback) and document component selections.
  - Files: `docs/DESIGN_SYSTEM.md`, `docs/DECISIONS.md` (`ADR-007`)
  - Verification: Documented exact component names/authors found via web search honestly (none claimed as MCP-installed).
- [x] **P01-T06** Document homepage section-by-section wireframe & responsive layout rules in `docs/DESIGN_SYSTEM.md`.
  - Files: `docs/DESIGN_SYSTEM.md`
  - Verification: All 12 homepage sections specified with responsive behavior.

---

## Phase 02 — Frontend Foundation

- [x] **P02-T01** Read relevant Next.js `16.5.3` docs in `node_modules/next/dist/docs/` before coding.
- [x] **P02-T02** Align `package.json` name (`hashcode-portfolio` → `hashcode-web`) and retain root `app/` convention.
- [x] **P02-T03** Optimize brand SVG into `public/brand/hashcode-logo.svg` (stripped embedded C2PA metadata).
- [x] **P02-T04** Configure Tailwind v4 `@theme` design tokens, `next/font/google` (`Geist` + `JetBrains Mono`), and `globals.css`.
- [x] **P02-T05** Create `lib/constants.ts`, `lib/navigation.ts`, `lib/utils.ts`, and `types/index.ts`.
- [x] **P02-T06** Implement reusable UI primitives (`ButtonLink`, `Badge`, `SectionHeader`, `CopyButton`, `GitHubIcon`).
- [x] **P02-T07** Implement responsive `Navbar` (sticky, mobile drawer) and `Footer`.
- [x] **P02-T08** Verify foundation (`tsc`, `lint`, `build`).
  - Verification: `npx tsc --noEmit` (exit 0), `npm run lint` (exit 0), `npm run build` (static prerender success).

---

## Phase 03 — Homepage (`/`)

- [x] **P03-T01** Section: Hero (`components/sections/hero.tsx`)
- [x] **P03-T02** Section: Interactive Terminal Demonstration (`components/sections/terminal-demo.tsx`)
- [x] **P03-T03** Section: Core Features Grid (`components/sections/features.tsx`)
- [x] **P03-T04** Section: How It Works Workflow (`components/sections/workflow.tsx`)
- [x] **P03-T05** Section: Control and Safety (`components/sections/safety.tsx`)
- [x] **P03-T06** Section: Operating Modes interactive tabs (`components/sections/operating-modes.tsx`)
- [x] **P03-T07** Section: Technology Stack (`components/sections/tech-stack.tsx`)
- [x] **P03-T08** Section: Installation / Getting Started (`components/sections/installation.tsx`)
- [x] **P03-T09** Section: Open Source (`components/sections/open-source.tsx`)
- [x] **P03-T10** Section: Final CTA (`components/sections/final-cta.tsx`)
- [x] **P03-T11** Full homepage verification (`tsc`, `lint`, `build`, HTTP 200 probe passed).

---

## Phase 04 — Additional Pages

- [x] **P04-T01** Implement `/features` page (`app/features/page.tsx`).
- [x] **P04-T02** Implement `/how-it-works` page (`app/how-it-works/page.tsx`).
- [x] **P04-T03** Implement `/getting-started` page (`app/getting-started/page.tsx`).
- [x] **P04-T04** Implement `/docs` landing page (`app/docs/page.tsx`).
- [x] **P04-T05** Verify all routes (`tsc`, `lint`, `build`, HTTP 200 probe passed).

---

## Phase 05 — Interactions and Visual Polish

- [x] **P05-T01** Add `aria-live="polite"` to terminal demo output and verify reduced-motion fallback.
- [x] **P05-T02** Add WAI-ARIA keyboard arrow/Home/End navigation to `OperatingModesSection` tabs and `Escape` dismissal to mobile `Navbar`.
- [x] **P05-T03** Add `app/robots.ts` and env-gated `app/sitemap.ts` (no placeholder domain emitted).
- [x] **P05-T04** Modernize the hero with a layered CSS 3D workflow illustration, add progressive CSS scroll-timeline reveals, and refine pointer feedback. Verified with TypeScript, ESLint, and production build; reduced-motion and unsupported-browser fallbacks are included.
- [x] **P05-T05** Replace cursor spotlight with a precise custom pointer, soften card hover treatment, and add a responsive animated workflow graph. TypeScript, ESLint, and production build pass; reduced-motion and text-entry fallbacks are included.
- [x] **P05-T06** Color the custom pointer with the site accent on interactive targets and add scroll-aware active states for homepage section links. TypeScript, ESLint, and production build pass.

---

## Phase 06 — Quality Assurance

- [x] **P06-T01** Run full TypeScript check (`TSC:0`), ESLint (`LINT:0`), and production build (exit 0).
- [x] **P06-T02** Verify all 8 HTTP routes/assets return `200 OK` against `next start`.
- [x] **P06-T03** Manual visual browser check across 320px, 768px, 1024px, 1440px (verified by user: "I did it everything was fine").
- [x] **P06-T04** Code-level accessibility audit (skip link, semantic landmarks, `Escape` menu close, arrow-key tabs, `aria-live`, focus-visible, reduced motion).
- [x] **P06-T05** SEO & Open Graph metadata verified (`layout.tsx`, per-page metadata, `robots.ts`, `sitemap.ts`).
- [x] **P06-T06** Placeholder/stale-string & factual-accuracy audit (`YOUR-DOMAIN`, `hashcode.invalid`, `hashcode-portfolio` = 0 matches).
- [x] **P06-T07** Update `TESTING.md`, `CHANGELOG.md`, and final `HANDOFF.md`.
