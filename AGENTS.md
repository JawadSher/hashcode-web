<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

## HashCode Product Website — Permanent Development Rules

This repository (`D:\hashcode-web`) hosts the official product website for **HashCode** (`https://github.com/JawadSher/HashCode`). It is **not** a personal portfolio and must stay completely independent from the Python agent repository at `D:\HashCode`.

### Mandatory Startup Protocol (Every Agent / Session)

Before making changes, read in order:
1. `AGENTS.md` (this file)
2. `docs/PROJECT_BRIEF.md`
3. `docs/IMPLEMENTATION_PLAN.md`
4. `docs/TASKS.md`
5. `docs/DESIGN_SYSTEM.md`
6. `docs/ARCHITECTURE.md`
7. `docs/DECISIONS.md`
8. `docs/HANDOFF.md`
9. Check `git status` and verify code matches docs before acting.

### Core Engineering Rules

1. **Follow phased execution:** Do not jump ahead across phases without approval/completion criteria.
2. **Never modify `D:\HashCode`:** Use it strictly read-only as the factual source of truth.
3. **Factual accuracy only:** Never invent user numbers, stars, testimonials, partnerships, benchmarks, downloads, pricing, or production deployment status. Label `hashcode-cli` v0.1.0 honestly as Alpha.
4. **Never expose placeholder installer URL as live:** `https://YOUR-DOMAIN.com/install.ps1` in HashCode's README is an intentional placeholder.
5. **MCP honesty:** Never claim a component came from `21st.dev` unless it was actually retrieved and installed via the connected MCP.
6. **Server Components first:** Use Client Components only for interactive leaves (mobile nav, terminal demo, mode tabs, copy button).
7. **Accessibility & responsiveness:** Semantic HTML, keyboard navigation, visible focus states, WCAG contrast, `prefers-reduced-motion`, 320px–1440px+ layouts.
8. **Verify before completing:** Never mark a task `[x]` in `docs/TASKS.md` without verifying it (`tsc`, `lint`, `build`, or browser check as appropriate).

### Mandatory Documentation Update Protocol

After completing every meaningful task:
1. Update `docs/TASKS.md`
2. Update `docs/HANDOFF.md`
3. Record architectural/design choices in `docs/DECISIONS.md`
4. Update `docs/CHANGELOG.md` when functionality or structure changes
5. Record verification results in `docs/TESTING.md`

