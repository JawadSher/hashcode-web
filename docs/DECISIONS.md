# HashCode Website — Architecture & Design Decisions

---

### ADR-001 — Place documentation at `docs/` in workspace root
- **Date:** 2026-12-22
- **Context:** The prompt recommends `website/docs/`, allowing adaptation if the website repo has a different root structure.
- **Decision:** Place project documentation directly in `D:\hashcode-web\docs\`.
- **Alternatives considered:** Nesting inside `website/docs/`.
- **Reasoning:** `D:\hashcode-web` is already a dedicated website repository (separate from `D:\HashCode`). Adding an extra `website/` folder would create unnecessary nesting.
- **Consequences:** All agents read/update `docs/*.md` at the repo root.

---

### ADR-002 — Use local `D:\HashCode` as read-only source of truth
- **Date:** 2026-12-22
- **Context:** Public web search did not return `github.com/JawadSher/HashCode` (possibly private or not yet indexed), while the complete repository exists locally at `D:\HashCode`.
- **Decision:** Inspect `D:\HashCode` strictly read-only for factual product verification. Never modify `D:\HashCode` during website development.
- **Alternatives considered:** Guessing features from the prompt or relying only on README summaries.
- **Reasoning:** Direct inspection guarantees accuracy of modes, tools, architecture, license, installer placeholder warning, and CLI theme.
- **Consequences:** All website copy reflects verified source code. Note to verify public visibility of GitHub URL before final launch.

---

### ADR-003 — Retain root `app/` convention (subject to Phase 2 confirmation)
- **Date:** 2026-12-22
- **Context:** `create-next-app` initialized the project with `app/` at root rather than `src/app/`, and `tsconfig.json` maps `@/*` to `./*`.
- **Decision:** Plan for root `app/`, `components/`, `lib/`, `types/` to match the scaffold cleanly.
- **Alternatives considered:** Moving everything into `src/`.
- **Reasoning:** Fewer diffs and less configuration churn with Next.js 16.5.3 defaults.
- **Consequences:** Zero unnecessary restructuring during Phase 2.

---

### ADR-004 — Document missing 21st.dev MCP rather than fabricating usage
- **Date:** 2026-12-22
- **Context:** The prompt requires verifying whether 21st.dev MCP and its UI skill are connected/installed before implementation.
- **Decision:** Record `21st.dev MCP` as **unavailable** in this session (only `StitchMCP` is connected; `@21st-dev/cli` was removed in uncommitted `package.json` diff). Do not claim any component came from 21st.dev.
- **Alternatives considered:** Proceeding silently without flagging the missing MCP.
- **Reasoning:** Rule 15 explicitly forbids claiming a component came from 21st.dev unless actually retrieved and installed.
- **Consequences:** User can either connect 21st.dev MCP before Phase 1/2 or approve building clean custom components tailored to the HashCode design system.

---

### ADR-005 — Preserve Next.js managed blocks in `AGENTS.md`
- **Date:** 2026-12-22
- **Context:** `next dev` automatically maintains three comment-delimited blocks inside `AGENTS.md`.
- **Decision:** Keep all three Next.js blocks untouched and append HashCode website rules beneath them.
- **Alternatives considered:** Replacing `AGENTS.md` completely.
- **Reasoning:** Prevents `next dev` from rewriting uncommitted diffs and preserves Next.js 16.5.3 agent instructions.
- **Consequences:** Clean Git diffs and accurate guidance for future agents.

---

### ADR-006 — Select Direction A (Refined Dark Terminal-First) with `getdesign.md` editorial discipline
- **Date:** 2026-12-22
- **Context:** Evaluated 3 design directions inspired by `getdesign.md/claude/design-md` and HashCode's existing assets (`#hashcode` white/gray SVG wordmark) and default `opencode` CLI theme (`src/coding_agent/ui/theme.py`).
- **Decision:** Recommend Direction A — near-black canvas (`#0B0B0C`), elevated charcoal panels (`#18181B`), crisp hairline borders (`#242428`), high-contrast `#F5F5F5` ink, and `#568BFF` focus accent paired with `Geist` + `JetBrains Mono` typography and generous editorial whitespace.
- **Alternatives considered:** Direction B (Warm Editorial Light + Dark Panels) and Direction C (Hybrid Alternating Dark/Light).
- **Reasoning:** Native fit for the existing `#hashcode` wordmark and CLI experience without generic AI gradients or unnecessary theme-switching complexity.
- **Consequences:** Zero logo recoloring needed for primary header/footer; clean CSS variables in Tailwind v4 `@theme` allow easy adjustment later if requested.

---

### ADR-007 — Handle unavailable 21st.dev MCP via web search shortlist + custom component fallback
- **Date:** 2026-12-22
- **Context:** User confirmed `21st.dev` MCP is not working and asked to search via web, download manually if needed, or provide component names.
- **Decision:** Documented real `21st.dev` component candidates discovered via web search in `docs/DESIGN_SYSTEM.md` §7, without claiming any were installed via MCP. Default plan is lightweight custom React + Tailwind v4 components (with optional `lucide-react` icons) unless user supplies downloaded `21st.dev` snippets.
- **Alternatives considered:** Installing unverified third-party packages or adding heavy animation libraries prematurely.
- **Reasoning:** Preserves factual honesty, minimal JS bundle size, and cohesive visual styling under one token system.
- **Consequences:** Zero broken dependencies; clear manual-download names provided to user.

---

### ADR-008 — Use progressive CSS scroll timelines for visual motion
- **Date:** 2026-12-22
- **Context:** The site needed scroll-triggered reveals, more dimensional hero content, and a cursor treatment while retaining its lightweight App Router setup.
- **Decision:** Keep page content in Server Components and use native CSS scroll timelines for section visibility. Build the hero illustration and hover depth with CSS; the initial cursor spotlight was limited to fine pointers.
- **Alternatives considered:** Adding a general-purpose animation package or a WebGL scene.
- **Reasoning:** The requested motion is decorative and does not need a runtime animation framework; native CSS avoids client-side DOM mutation and extra JavaScript.
- **Consequences:** Browsers with scroll-timeline support animate sections; other browsers show them normally. Reduced motion disables the reveals.

---

### ADR-009 — Replace cursor glow and generic hover lift with precise pointer and workflow detail
- **Date:** 2026-12-22
- **Context:** The initial cursor spotlight and card movement felt generic, and the site needed a stronger technical visual with no invented metrics.
- **Decision:** Use an SVG pointer aligned to the actual pointer hotspot, reserve native cursors for touch, reduced-motion, and text-entry contexts, and remove the cursor glow and orbit. Color it with the site accent over interactive targets. Give cards a slower border and shadow response with only a 2px lift. Add a responsive SVG graph showing verified local intent routing, project inspection, runtime tool calling, permission review, and validation.
- **Alternatives considered:** Keeping the blue cursor ring, scaling cards on hover, adding fabricated usage charts, or adding a charting dependency.
- **Reasoning:** The pointer reads cleanly against the dark canvas, hover behavior stays restrained, and the graph creates visual interest from real architecture instead of unsupported numbers.
- **Consequences:** Fine-pointer users get a custom arrow after the first pointer movement. Touch and reduced-motion users retain the browser cursor and static graph; no charting package is added.

---

### ADR-010 — Track homepage section navigation from the visible scroll position
- **Date:** 2026-12-22
- **Context:** Route-based active states did not update when visitors scrolled between linked homepage sections.
- **Decision:** On the homepage, point primary product links to their matching section anchors and update the active nav item from section positions on scroll. On supporting routes, keep route-based active states and their existing destinations.
- **Alternatives considered:** Changing active state only after clicking a nav item or using a broad intersection observer state that can select multiple tall sections at once.
- **Reasoning:** A single animation-frame-coalesced scroll listener provides one deterministic active section and preserves normal route navigation elsewhere.
- **Consequences:** Home, Features, How It Works, Safety, Modes, and Install can reflect scroll position; Docs and GitHub retain their route/external behavior.

---

### ADR-011 — Keep scroll reveals out of the hydrated DOM tree
- **Date:** 2026-12-22
- **Context:** The IntersectionObserver reveal implementation added `is-visible` directly to server-rendered section nodes before React hydration completed, producing a browser hydration mismatch.
- **Decision:** Remove the observer and use progressive CSS scroll-driven animations instead of mutating rendered section attributes.
- **Alternatives considered:** Delaying observer startup or suppressing the hydration warning.
- **Reasoning:** A delay cannot guarantee that every section hydrates before it enters view, and warning suppression would leave server/client markup divergent.
- **Consequences:** Supported browsers keep the scroll reveal without client JavaScript. Browsers without scroll timelines render all content normally, with no hydration mismatch.

