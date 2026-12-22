# HashCode Website — Implementation Plan

All development follows strict phased execution. Do not start the next phase until the current phase's acceptance criteria and documentation updates are verified.

---

## Phase 0 — Discovery and Planning
**Status:** Complete (awaiting user approval for Phase 1)

- **Objective:** Inspect the workspace and HashCode source-of-truth repository, verify tools/MCP integrations, gather factual product data, and create persistent project & handoff documentation.
- **Tasks:** P00-T01 through P00-T07 (see [TASKS.md](TASKS.md)).
- **Dependencies:** None.
- **Expected Files:**
  - `AGENTS.md` (updated, preserving Next.js managed blocks)
  - `docs/PROJECT_BRIEF.md`
  - `docs/IMPLEMENTATION_PLAN.md`
  - `docs/TASKS.md`
  - `docs/DESIGN_SYSTEM.md` (Phase 0 skeleton)
  - `docs/ARCHITECTURE.md`
  - `docs/DECISIONS.md`
  - `docs/TESTING.md`
  - `docs/CHANGELOG.md`
  - `docs/HANDOFF.md`
- **Acceptance Criteria:** A new AI coding agent can understand the entire project, factual constraints, blockers, and next task solely by reading `AGENTS.md` and `docs/*.md`.
- **Verification Commands:** Confirm all documentation files exist and match the current workspace state (`git status`).

---

## Phase 1 — Design Exploration
**Status:** Not started

- **Objective:** Evaluate design alternatives inspired by `getdesign.md/claude/design-md` and HashCode's own `#hashcode` visual identity; finalize color tokens, typography, spacing, border radius, and component inventory.
- **Tasks:**
  - Inspect `getdesign.md/claude/design-md` principles in detail.
  - Propose and compare 2–3 visual direction alternatives (e.g., Dark Terminal-First vs Editorial Warm-Light + Dark Terminal Surfaces).
  - Select final palette, font pairing (display, sans, mono), spacing scale, and motion rules.
  - Check whether 21st.dev MCP is configured by the user (if not, document custom component plan).
  - Define homepage section wireframe / layout plan.
- **Dependencies:** Phase 0 approval; optional 21st.dev MCP setup.
- **Expected Files:** `docs/DESIGN_SYSTEM.md` (complete), `docs/DECISIONS.md` (design ADR), `docs/HANDOFF.md`.
- **Acceptance Criteria:** Complete, unambiguous design system ready to implement in Tailwind v4 CSS tokens.
- **Verification:** Design review & user approval before coding.

---

## Phase 2 — Frontend Foundation
**Status:** Not started

- **Objective:** Establish the Next.js App Router structure, design tokens, fonts, global styles, utilities, and layout shell (`Navbar`, `Footer`).
- **Tasks:**
  - Read relevant guides in `node_modules/next/dist/docs/` (per `AGENTS.md` Next.js 16.5.3 rule).
  - Decide on `app/` vs `src/app/` structure (document in `DECISIONS.md`).
  - Copy optimized brand SVG assets from `assets/` into `public/brand/`.
  - Implement Tailwind v4 `@theme` design tokens, `next/font/google` fonts, and global styles with `prefers-reduced-motion`.
  - Create shared types, constants (verified HashCode facts/URLs), navigation config, and `cn` utility.
  - Implement responsive `Navbar` (with mobile menu) and `Footer`.
- **Dependencies:** Phase 1 complete.
- **Expected Files:** `app/layout.tsx`, `app/globals.css`, `components/layout/navbar.tsx`, `components/layout/footer.tsx`, `lib/constants.ts`, `lib/navigation.ts`, `lib/utils.ts`, `types/index.ts`, `public/brand/*`.
- **Acceptance Criteria:** App compiles, lints, and renders clean navigation & footer across mobile/tablet/desktop.
- **Verification Commands:** `npx tsc --noEmit`; `npm run lint`; `npm run build`.

---

## Phase 3 — Homepage (`/`)
**Status:** Not started

- **Objective:** Implement all homepage sections in order, incrementally inspecting and verifying each.
- **Sections:**
  1. Hero (headline, supporting copy, CTAs, open-source indicator)
  2. Interactive Terminal Demonstration (Run / Reset / Replay, illustrative disclaimer)
  3. Core Features Grid (8 verified capabilities)
  4. How It Works (verified LangGraph + runtime workflow)
  5. Control and Safety (permission engine, approvals, path bounds, backups, rollback)
  6. Operating Modes (interactive tabs: Build, Plan, Explore, Review)
  7. Technology Stack (Python, LangGraph, Groq, Tavily, Pydantic, uv)
  8. Installation / Getting Started (honest status, source setup with copy button, placeholder warning)
  9. Open Source (GitHub, MIT License, docs, alpha status)
  10. Final CTA
- **Dependencies:** Phase 2 complete.
- **Verification Commands:** `npx tsc --noEmit`; `npm run lint`; `npm run build`; browser inspection on mobile, tablet, desktop.

---

## Phase 4 — Additional Pages
**Status:** Not started

- **Objective:** Build supporting product routes reusing established components and verified repository content.
- **Routes:** `/features`, `/how-it-works`, `/getting-started`, `/docs`.
- **Dependencies:** Phase 3 complete.
- **Verification Commands:** `npx tsc --noEmit`; `npm run lint`; `npm run build`; route & link check.

---

## Phase 5 — Interactions and Visual Polish
**Status:** Not started

- **Objective:** Refine terminal animation, micro-interactions, spacing consistency, mobile ergonomics, and visual rhythm.
- **Dependencies:** Phase 4 complete.
- **Verification Commands:** `npx tsc --noEmit`; `npm run lint`; `npm run build`; visual pass across 320px, 768px, 1024px, 1440px.

---

## Phase 6 — Quality Assurance
**Status:** Not started

- **Objective:** Final verification before launch readiness.
- **Checks:** Full TypeScript check, ESLint, production build, console error check, responsive audit, accessibility check (keyboard, focus, contrast, reduced motion), SEO & Open Graph metadata, broken-link check, factual-accuracy audit.
- **Dependencies:** Phase 5 complete.
- **Expected Files:** Updated `docs/TESTING.md`, `docs/CHANGELOG.md`, `docs/HANDOFF.md`.
