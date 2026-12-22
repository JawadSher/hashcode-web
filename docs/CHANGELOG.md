# HashCode Website — Changelog

All notable changes to the HashCode product website repository are documented here.

## [Unreleased]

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
