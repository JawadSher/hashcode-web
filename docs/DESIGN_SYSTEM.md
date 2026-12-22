# HashCode Website — Design System

> **Status:** Phase 1 Design Exploration complete — **Direction A (Refined Dark Terminal-First)** recommended for Phase 2 approval.

---

## 1. Design Reference Synthesis (`getdesign.md/claude/design-md`)

Principles adapted from the `claude` `DESIGN.md` profile (without copying Anthropic branding, logo, or terracotta `#da6c47` accent):

| Principle | Reference (`getdesign.md`) | HashCode Adaptation |
|---|---|---|
| Editorial restraint | Generous whitespace, unhurried vertical rhythm, content-first structure | Generous section padding (`py-20` to `py-28`), max-width editorial containers, crisp visual hierarchy |
| Typography contrast | Distinct display voice paired with clean UI sans | Crisp geometric display (`Space Grotesk` / `Geist`) + legible sans body (`Inter` / `Geist`) + `JetBrains Mono` for terminal & code |
| Structural depth | Soft hairline borders (`#e8e6dc`) instead of heavy shadows | Crisp 1px hairline borders (`#262626` / `#2E2E2E`) instead of neon glow, glassmorphism, or heavy drop shadows |
| Focused surface pairing | Clean canvas + dedicated dark code/product blocks | Deep near-black canvas (`#0B0B0C`) + elevated charcoal panels (`#141416`, `#1C1C1F`) + subtle hover surface (`#232327`) |
| Spacing grid | Consistent 4px / 8px rhythm | Strict Tailwind 4px/8px spacing scale across sections, cards, and interactive controls |

---

## 2. Visual Direction Evaluation

### Direction A — Refined Dark Terminal-First *(Recommended)*
- **Concept:** Deep near-black canvas with elevated charcoal panels, crisp hairline borders, high-contrast light ink, muted technical metadata, and HashCode's signature `#568BFF` focus accent from `src/coding_agent/ui/theme.py` (`opencode` theme).
- **Strengths:**
  - Native, zero-compromise fit for the existing `#hashcode` block-pixel SVG wordmark (`#747474` hash + `#FFFFFF` code).
  - Visual continuity with the actual HashCode terminal CLI experience.
  - Feels like a mature, serious developer tool (Linear / Zed / Raycast / Warp precision) without generic purple/cyan AI gradients.
- **Trade-offs:** Dark-only initially (light theme can be added later if requested).

### Direction B — Editorial Light Canvas + Dark Terminal Surfaces
- **Concept:** Warm parchment-white canvas (`#FAF9F5`) inspired closely by `getdesign.md`, deep charcoal ink (`#141413`), and dark product/terminal panels (`#141416`).
- **Strengths:** Maximum daylight editorial feel; strong contrast between prose and code panels.
- **Trade-offs:** Requires creating a light-surface variant of the `#hashcode` SVG wordmark (darkening `code` from `#FFFFFF` to `#141413`) and weakens direct continuity with HashCode's dark CLI aesthetic.

### Direction C — Hybrid High-Contrast Technical
- **Concept:** Dark hero & terminal showcase transitioning into alternating light editorial sections and dark technical panels (Safety, Code, Installation).
- **Strengths:** Visual variety across a long landing page; hero preserves the native dark wordmark.
- **Trade-offs:** Higher complexity to maintain consistent visual rhythm, border contrast, and header transitions on scroll.

> **Recommendation:** Proceed with **Direction A** (see `ADR-006` in [DECISIONS.md](DECISIONS.md)). If you prefer Direction B or C before Phase 2 starts, we can swap the semantic CSS tokens cleanly before building components.

---

## 3. Color Tokens (Direction A — Dark Terminal-First)

Derived from HashCode's verified `opencode` terminal palette (`src/coding_agent/ui/theme.py`) refined for web readability and WCAG AA contrast:

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--bg-canvas` | `#0B0B0C` | Primary page background | Deep near-black, softer than `#000000` |
| `--bg-surface` | `#121214` | Alternate section / card base | Subtle elevation step |
| `--bg-panel` | `#18181B` | Terminal window, code blocks, active cards | Aligns with CLI `#202020` feel |
| `--bg-panel-hover` | `#202024` | Interactive hover / selected tab surface | Clear tactile shift |
| `--border-subtle` | `#242428` | Hairline card & section dividers | Low-noise structure |
| `--border-strong` | `#34343A` | Active borders, focus rings, input outlines | Accessible boundary |
| `--text-primary` | `#F5F5F5` | Headings & primary copy | > 17:1 on `#0B0B0C` (AAA) |
| `--text-secondary` | `#B4B4BC` | Body copy & descriptions | > 9:1 on `#0B0B0C` (AAA) |
| `--text-muted` | `#85858E` | Metadata, labels, timestamps, footer | > 5.2:1 on `#0B0B0C` (AA) |
| `--accent` | `#568BFF` | Primary interactive accent, focus, active indicators | Matches HashCode CLI `opencode` accent (> 5.8:1 on `#0B0B0C`) |
| `--accent-hover` | `#74A1FF` | Hover state for accent actions | Clear feedback |
| `--accent-subtle` | `rgba(86, 139, 255, 0.12)` | Active tab/badge tint | Restrained, non-neon |
| `--status-success` | `#3FB950` | Passing checks, diff additions, approved status | Matches HashCode CLI |
| `--status-warning` | `#D29922` | Approval required, Alpha badge, caution notices | Matches HashCode CLI |
| `--status-error` | `#F85149` | Denied actions, diff removals, errors | Matches HashCode CLI |

**Rules:**
- **No** arbitrary purple/pink/cyan SaaS gradients.
- **No** glowing shadows or heavy backdrop-blur stacks.
- **Semantic colors** (`success`, `warning`, `error`) are reserved strictly for meaningful state (diffs, permissions, validation, Alpha notice).

---

## 4. Typography System

Loaded via `next/font/google` (zero layout shift, self-hosted):

| Role | Font | Weights | Usage |
|---|---|---|---|
| **Display & Headings** | `Geist` (or `Space Grotesk` fallback) | 500, 600, 700 | Hero `<h1>`, section `<h2>`, card titles |
| **Body & UI** | `Geist` (consistent single-family UI voice) | 400, 500, 600 | Navigation, body paragraphs, buttons, tables |
| **Monospace / Terminal** | `JetBrains Mono` | 400, 500 | Terminal demo, code blocks, CLI commands, tool names, badges |

### Type Scale (Responsive)
| Level | Desktop | Mobile | Line Height | Tracking |
|---|---|---|---|---|
| Hero `<h1>` | `3.5rem` (56px) | `2.25rem` (36px) | `1.08` | `-0.03em` |
| Section `<h2>` | `2.25rem` (36px) | `1.75rem` (28px) | `1.15` | `-0.025em` |
| Card `<h3>` | `1.125rem` (18px) | `1.0625rem` (17px) | `1.35` | `-0.01em` |
| Body LG | `1.125rem` (18px) | `1rem` (16px) | `1.6` | `normal` |
| Body MD | `0.9375rem` (15px) | `0.9375rem` (15px) | `1.6` | `normal` |
| Mono / Code | `0.8125rem` (13px) | `0.75rem` (12px) | `1.6` | `normal` |
| Meta / Eyebrow | `0.75rem` (12px) | `0.75rem` (12px) | `1.4` | `0.06em` (uppercase) |

---

## 5. Layout, Spacing, Radii & Motion

- **Max container width:** `max-w-6xl` (`1152px`) for content; `max-w-3xl` (`768px`) for editorial prose.
- **Horizontal padding:** `px-4 sm:px-6 lg:px-8`.
- **Section vertical rhythm:** `py-16 sm:py-20 lg:py-28`, separated by crisp `border-t border-[var(--border-subtle)]` hairlines where appropriate.
- **Border radii:**
  - Buttons & inputs: `rounded-md` (`6px`)
  - Cards & code blocks: `rounded-lg` (`8px`)
  - Terminal window frame: `rounded-xl` (`12px`)
  - Status badges/pills: `rounded-full`
- **Elevation:** Flat border-defined panels (`1px solid var(--border-subtle)`). Minimal subtle shadow reserved only for the hero terminal window or floating mobile menu.
- **Motion:**
  - Subtle CSS transitions (`150ms–200ms cubic-bezier(0.22, 1, 0.36, 1)`) for hover, focus, tabs, and mobile menu.
  - Deterministic, lightweight terminal replay (no heavy animation libraries required unless justified).
  - Strict `@media (prefers-reduced-motion: reduce)` disables typewriter animation and renders final state cleanly.

---

## 6. Brand Asset Treatment

- Use [hashcode-logo-transparent.svg](file:///D:/hashcode-web/assets/hashcode-logo-transparent.svg) as the primary wordmark.
- Copy to `public/brand/hashcode-logo.svg` in Phase 2 and **strip the embedded `<metadata><c2pa:manifest>` block**.
- Scale cleanly: height `20px–22px` in Navbar, `24px–28px` in Footer.

---

## 7. 21st.dev Component Research (Web Search — NOT MCP-Installed)

Since the `21st.dev` MCP server is not connected in this session, components were researched via web search. **None of these are currently installed.**

| Website Section | 21st.dev Component Found | Author / Source | Recommendation |
|---|---|---|---|
| Navbar | `Header 2` / `Header 3` or `Sticky Header Navbar` | Efferd / Diar Muradi | Optional manual download — simple enough to build clean custom `Navbar` matching exact tokens |
| Terminal Demo | `Terminal` (typewriter CLI) | Eduardo Calvo (`21st.dev`) | **Optional manual download** — or build custom deterministic HashCode terminal with Run/Reset/Replay & approval dialog |
| Log / Event View | `Log Viewer` (streaming severity console) | Mohammad Shehadeh (`21st.dev`) | Good inspiration for Safety / `events.jsonl` visual |
| Feature Grid | `Animated Features Bento` / `DevTool Landing Page` | `21st.dev` community | Optional reference; custom CSS grid avoids unnecessary `framer-motion` weight |
| Code Block / Copy | `Code Block` / `Script Copy Button` | `21st.dev` community | Lightweight custom `CopyButton` + pre-styled code panel recommended |
| Workflow | Vertical / Horizontal `Timeline` or `Stepper` | `21st.dev` community | Clean custom semantic `<ol>` stepper with hairline rail |
| Footer | `Minimal Footer` | Shaban (`21st.dev`) | Clean custom footer matching exact HashCode navigation |

> **Manual Download Option:** If you want any of the exact `21st.dev` components above used verbatim, grab their code from `21st.dev` (search by exact component name + author above) and drop it into `components/ui/` before Phase 2. Otherwise, we will build lightweight, zero-bloat custom React + Tailwind v4 components tailored directly to HashCode's design tokens and accessibility standards.

---

## 8. Homepage Section Wireframe & Responsive Layout

1. **Sticky Navbar** (`h-16`, `border-b`): Left `#hashcode` SVG logo · Center links (`Features`, `How It Works`, `Docs`, `GitHub`) · Right CTA (`Get Started`) · Mobile hamburger menu (< `md`).
2. **Hero** (centered or asymmetric editorial stack): Alpha open-source badge (`v0.1.0 Alpha · MIT`) · `<h1>` *"Your AI Software Engineer. Right in Your Terminal."* · concise subtitle · Primary CTA (`Get Started`) + Secondary (`Explore on GitHub`).
3. **Interactive Terminal Demonstration**: macOS/Windows-style dark terminal frame (`#18181B`) with `Run`, `Reset`, `Replay` controls · clearly labeled *"Illustrative demonstration"* · shows realistic HashCode flow (request → inspect → root cause → diff proposal → approval prompt → validation pass).
4. **Core Features** (responsive grid: `1 col` mobile · `2 cols` tablet · `4 cols` or `2×4` desktop): 8 verified capabilities with crisp `lucide-react` icons, short titles, and concise 1–2 line descriptions.
5. **How It Works**: Horizontal/vertical numbered workflow matching `docs/architecture.md` (Local Intent Router → Project Inspection → Error Investigation → Dynamic Tool Loop → Human Approval → Validation & Report).
6. **Control & Safety**: 2-column split — left concise principles (permission policies, approvals, read-only modes, secret/path protection, backups & rollback, validation); right product-style visual mock of an inline HashCode permission prompt & diff preview.
7. **Operating Modes**: Interactive tab bar (`Build`, `Plan`, `Explore`, `Review`) displaying exact verified capability matrix (writes allowed, execute scope, read-only status, offered tool surface).
8. **Technology Stack**: Restrained horizontal grid of 6 verified technologies (`Python`, `LangGraph`, `Groq`, `Tavily`, `Pydantic`, `uv`) with clean monochrome/subtle badges and role labels.
9. **Installation / Getting Started**: Clear distinction between **Verified Source Setup** (copyable `git clone` / `uv sync` / `uv run hashcode setup` commands) and **Windows One-Command Installer** (explicitly labeled *Planned / Not Yet Hosted* — never exposing `YOUR-DOMAIN.com` as live).
10. **Open Source**: Clean split panel highlighting GitHub repo, MIT License, documentation links, and honest Alpha contribution entry point.
11. **Final CTA**: Focused editorial closing headline with `Get Started` and `Explore on GitHub`.
12. **Footer**: `#hashcode` logo, concise product links, docs, GitHub, MIT License, copyright `© 2026 HashCode`.
