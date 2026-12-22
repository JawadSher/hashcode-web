# HashCode Website — Project Brief

## 1. Project Objective

Build the official, production-quality product website for **HashCode** (`https://github.com/JawadSher/HashCode`), an open-source, terminal-first AI software engineer.

This is **not** a personal developer portfolio. It is the product website for an engineering developer tool, designed to communicate HashCode's actual capabilities, safety model, architecture, operating modes, setup requirements, and open-source status with clarity and restraint.

## 2. Product Positioning

**Tagline direction:** *Your AI Software Engineer. Right in Your Terminal.*

HashCode helps developers understand codebases, investigate errors, identify root causes, propose targeted changes, apply approved modifications, and validate results—without surrendering control over their files or terminal.

**Core differentiators (verified against `D:\HashCode`):**

- Local, zero-token intent routing (`conversation` vs `project`) before any project scan or LLM call.
- LangGraph-orchestrated high-level workflow with a decoupled dynamic LLM tool-calling runtime (`runtime/agent_loop.py`).
- Centralized permission engine (`allow` / `ask` / `deny`), three permission modes (`ask` / `auto` / `readonly`), secret-file and protected-path denials, and human-in-the-loop approvals with diff previews.
- Four capability-enforced operating modes: **Build**, **Plan**, **Explore**, and **Review**.
- 29 registered tools with JSON schemas, risk metadata, and derived per-mode tool surfaces (23 offered by default in Build mode).
- Byte-exact backups, pre- and post-write syntax validation, reverse rollback journal, and structured append-only JSONL event logging (`events.jsonl`).
- Installable Windows CLI (`hashcode-cli` / `hashcode`) built with `uv` (Python 3.14+).

## 3. Target Audience

- Software engineers (especially Python and Windows developers) seeking a transparent, controllable terminal coding assistant.
- Open-source contributors interested in LangGraph agent architecture, tool-calling runtimes, and permission systems.
- Technical evaluators verifying how an AI agent protects local repositories before installing it.

## 4. Core User Journeys

1. **First impression & evaluation:** Land on `/` → understand what HashCode is within seconds → watch/interact with the illustrative terminal demo → inspect safety & operating modes.
2. **Technical deep dive:** Navigate to `/features` or `/how-it-works` → inspect the LangGraph + runtime architecture, tool registry, and permission model.
3. **Getting started:** Navigate to `/getting-started` → review real requirements (Python 3.14+, `uv`, Groq & Tavily API keys) → copy verified source-checkout setup commands → understand clearly that the public one-command installer URL (`YOUR-DOMAIN.com`) is not yet hosted.
4. **Documentation & open source:** Navigate to `/docs` or GitHub → jump straight to real repository docs (`README.md`, `docs/architecture.md`, `LICENSE`) and contribution entry points.

## 5. Website Features & Routes

| Route | Purpose |
|---|---|
| `/` | Primary product landing page (Hero, Terminal Demo, Core Features, How It Works, Control & Safety, Operating Modes, Tech Stack, Installation, Open Source, Final CTA, Footer) |
| `/features` | Deeper breakdown of verified HashCode capabilities |
| `/how-it-works` | High-level architecture and request lifecycle from `docs/architecture.md` |
| `/getting-started` | Verified requirements, source-checkout installation, Windows CLI reference, and honest release/hosting status |
| `/docs` | Structured documentation hub linking to real GitHub documentation |

## 6. Technical Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5` (strict mode)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Linting:** ESLint `^10` with `eslint-config-next` `16.5.3`
- **Fonts:** Optimized via `next/font/google` (final selection in Phase 1 `DESIGN_SYSTEM.md`)
- **Component Architecture:** Server Components by default; small Client Components only for interactive elements (terminal demo, tabs, copy-to-clipboard, mobile nav)
- **Deployment Target:** Static product website (no backend required)

## 7. Design Direction

Inspired by the editorial clarity and restraint of `getdesign.md/claude/design-md`, paired with HashCode's own terminal-first identity (existing `#hashcode` block-pixel SVG wordmark and default `opencode` near-black/charcoal palette with `#568BFF` focus accent from `src/coding_agent/ui/theme.py`).

Design alternatives will be formally evaluated in Phase 1 (`DESIGN_SYSTEM.md`) before committing final tokens.

## 8. Scope & Constraints

### In Scope
- Product landing page and 4 supporting routes (`/features`, `/how-it-works`, `/getting-started`, `/docs`)
- Responsive layouts (320px–1440px+)
- Accessible semantic HTML, keyboard navigation, visible focus states, `prefers-reduced-motion` support
- SEO and Open Graph metadata
- Persistent project & handoff documentation inside `docs/`

### Out of Scope
- Modifying the HashCode Python agent repository (`D:\HashCode`)
- Building a backend API, user authentication, or live connection to Groq/Tavily
- Fake documentation portal pretending unfinished docs exist
- Marketing metrics, pricing plans, testimonials, or unverified claims

### Hard Constraints (Factual Accuracy)
- **Do NOT invent:** user counts, GitHub stars, testimonials, company partnerships, benchmarks, download stats, pricing, or production deployment status.
- **Do NOT present placeholder installer URL:** `https://YOUR-DOMAIN.com/install.ps1` in HashCode's README is an intentional placeholder and must never be shown as a live working URL.
- **Label product status honestly:** `pyproject.toml` classifies `hashcode-cli` as `0.1.0` (`Development Status :: 3 - Alpha`).
- **Repository inspection notes:** HashCode uses MIT License (`Copyright (c) 2026 JawadSher`). Verified GitHub repo URL is `https://github.com/JawadSher/HashCode`. Note that `JawadSher/HashCode` was inspected locally at `D:\HashCode` because web search did not index it publicly (it may be private or newly created).
