# HashCode Website — Changelog

All notable changes to the HashCode product website repository are documented here.

## [Unreleased]

### Cursor and Workflow Graph Refinement (2026-12-22)
- Removed the blue cursor spotlight and orbit; added a monochrome SVG pointer aligned at the cursor hotspot, with native cursor fallback for touch, reduced motion, and text entry.
- Replaced abrupt card transforms with a slower border and shadow response and a restrained 2px lift.
- Added an accessible responsive workflow graph that depicts the local conversation branch and verified project request path, with subtle animated traces and reduced-motion support.
- The pointer now adopts the HashCode accent color over interactive targets. Homepage nav links point to sections and update their active states as those sections enter the reading position; supporting routes retain route-based active states.
- Verified with TypeScript, ESLint, and production build.

### Hydration Mismatch Fix (2026-12-22)
- Replaced the IntersectionObserver reveal that mutated server-rendered section classes before hydration with progressive CSS scroll-timeline animations.
- Unsupported browsers keep sections visible, and reduced-motion users receive static content.
- Verified with TypeScript, ESLint, and production build.

### Modern UI Motion Pass (2026-12-22)
- Reworked the homepage hero into a responsive editorial split layout with a layered CSS 3D workflow illustration based on verified product behavior.
- Added lightweight IntersectionObserver section reveals across routes, with no-JavaScript and reduced-motion fallbacks.
- Refined the ambient cursor spotlight with an expanding accent orbit over links and controls; disabled on touch and reduced-motion devices.
- Added subtle perspective lift to hoverable feature/workflow cards without adding an animation dependency.
- Verified TypeScript, ESLint, and production build. Browser review of this pass is pending.

### UI Polish & Interactive Enhancements (2026-12-22)
- Marked `P06-T03` completed (verified by user).
- Added site-wide subtle 2D hairline grid background (`app/globals.css`).
- Added ambient cursor spotlight glow (`components/ui/cursor-spotlight.tsx`) illuminating the grid via CSS custom properties (zero React re-renders, disabled on touch & reduced motion).
- Added middleweight GPU-accelerated CSS 3D tilt + glare panel (`components/ui/tilt-panel.tsx`) applied to `TerminalDemo` and `SafetySection` permission card (zero Three.js/WebGL overhead).
- Added custom dark scrollbar color theme (Firefox `scrollbar-color` + WebKit `::-webkit-scrollbar` with `#568BFF` hover).
- Upgraded `Navbar` to a floating pill sticky header with active accent dot and added **Home** (`/`) link (`lib/navigation.ts`, `components/layout/navbar.tsx`).
- Increased Footer `#hashcode` logo size from `h-6` to `h-10 sm:h-11` (`components/layout/footer.tsx`).
- Converted `TerminalDemo` to auto-start in a continuous looping running state with Pause/Resume, Replay, blinking caret, and `running` badge (`components/sections/terminal-demo.tsx`).
- Added staggered hero rise animations and tactile `.card-lift` hover glow on feature cards.

### Domain Configuration (2026-12-22)
- Configured canonical public website URL `https://hashcode-cli.vercel.app` in `lib/constants.ts`, `app/layout.tsx` (`metadataBase`, `canonical`, `openGraph.url`), `app/sitemap.ts`, and `app/robots.ts` (env override via `NEXT_PUBLIC_SITE_URL` preserved).
- Kept `install.ps1` marked as unhosted/planned until actually deployed there.

### Phases 05–06 — Polish & QA Verification (2026-12-22)
- Added `Escape` key handler to close mobile navigation menu (`components/layout/navbar.tsx`).
- Added WAI-ARIA arrow / `Home` / `End` keyboard navigation and roving `tabIndex` to `OperatingModesSection` tabs (`components/sections/operating-modes.tsx`).
- Added `aria-live="polite"` to `TerminalDemo` output container (`components/sections/terminal-demo.tsx`).
- Added `app/robots.ts` and env-gated `app/sitemap.ts` (emits entries only when `NEXT_PUBLIC_SITE_URL` is configured).
- Verified `npx tsc --noEmit` (0), `npm run lint` (0), `npm run build` (0), placeholder scan (0 hits), and HTTP `200` across all 8 routes/assets.

### Phases 02–04 — Foundation, Homepage & Supporting Routes (2026-12-22)
- Installed `lucide-react` and added inline `GitHubIcon` (`components/ui/icons.tsx`).
- Renamed `package.json` from `hashcode-portfolio` to `hashcode-web`.
- Added optimized brand logo `public/brand/hashcode-logo.svg` with embedded C2PA metadata stripped.
- Configured Tailwind v4 `@theme` tokens (Direction A: Refined Dark Terminal-First), `Geist` + `JetBrains Mono` via `next/font/google`, skip link, focus rings, and `prefers-reduced-motion` in `app/globals.css` and `app/layout.tsx`.
- Created shared `types/index.ts`, `lib/utils.ts`, `lib/navigation.ts`, and verified `lib/constants.ts`.
- Built reusable UI primitives (`ButtonLink`, `Badge`, `SectionHeader`, `CopyButton`), sticky responsive `Navbar`, and `Footer`.
- Built all 10 homepage sections (`Hero`, `TerminalDemo`, `FeaturesSection`, `WorkflowSection`, `SafetySection`, `OperatingModesSection`, `TechStackSection`, `InstallationSection`, `OpenSourceSection`, `FinalCta`).
- Built `/features`, `/how-it-works`, `/getting-started`, and `/docs` routes.
- Verified clean `npx tsc --noEmit`, `npm run lint`, and static `npm run build`.

### Phase 01 — Design Exploration (2026-12-22)
- Researched `getdesign.md/claude/design-md` tokens and principles via web search.
- Researched `21st.dev` component candidates via web search (documented honestly as web-search shortlist, not MCP-installed).
- Evaluated 3 visual directions (A, B, C) and recommended Direction A (Refined Dark Terminal-First) matching HashCode's `#hashcode` SVG wordmark and `opencode` CLI palette.
- Completed `docs/DESIGN_SYSTEM.md` with finalized color tokens, typography (`Geist` + `JetBrains Mono`), spacing/radii/motion rules, component shortlist, and 12-section homepage wireframe.
- Added `ADR-006` and `ADR-007` to `docs/DECISIONS.md`.

### Phase 00 — Discovery and Planning (2026-12-22)
- Inspected `D:\hashcode-web` workspace (Next.js `16.5.3`, React `19.3.1`, Tailwind CSS `4.3.3`).
- Inspected `D:\HashCode` source-of-truth repository (read-only) to verify capabilities, architecture, operating modes, permission engine, CLI commands, license, version (`0.1.0` Alpha), and default `opencode` terminal theme.
- Verified brand assets in `assets/` (`hashcode-logo-transparent.svg`, `hashcode.svg`, `logo.jpeg`).
- Checked 21st.dev MCP availability (not connected in this session; recorded as setup blocker).
- Created persistent documentation suite in `docs/`:
  - `PROJECT_BRIEF.md`, `IMPLEMENTATION_PLAN.md`, `TASKS.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `TESTING.md`, `CHANGELOG.md`, `HANDOFF.md`.
- Updated `AGENTS.md` with permanent project development rules and AI agent handoff protocol (preserving Next.js managed blocks).
