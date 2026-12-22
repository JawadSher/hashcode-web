# HashCode Website — Architecture

## 1. Current Repository State

The workspace (`D:\hashcode-web`) is a freshly bootstrapped **Next.js 16.5.3** App Router project using:

- React `19.3.1`
- TypeScript `^5` (`strict: true`, path alias `@/* -> ./*`)
- Tailwind CSS `4.3.3` via `@tailwindcss/turbopack`
- ESLint `^10` with `eslint-config-next` `16.5.3`
- `next.config.ts` with `cacheComponents: true`, `partialPrefetching: true`, and `experimental.agentFeedback: true`

## 2. Proposed Directory Structure

Keep the existing root `app/` convention created by `create-next-app` (unless Phase 2 decides to migrate to `src/app/`):

```text
D:\hashcode-web\
├── AGENTS.md                   # Permanent agent rules + Next.js managed blocks
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata, Navbar, Footer
│   ├── globals.css             # Tailwind v4 imports, @theme tokens, base styles
│   ├── page.tsx                # Homepage (/)
│   ├── features/page.tsx       # /features
│   ├── how-it-works/page.tsx   # /how-it-works
│   ├── getting-started/page.tsx# /getting-started
│   └── docs/page.tsx           # /docs
├── components/
│   ├── layout/
│   │   ├── navbar.tsx          # Sticky header + mobile menu
│   │   └── footer.tsx          # Simple product footer
│   ├── sections/
│   │   ├── hero.tsx
│   │   ├── terminal-demo.tsx   # Client Component (interactive, illustrative)
│   │   ├── features.tsx
│   │   ├── workflow.tsx
│   │   ├── safety.tsx
│   │   ├── operating-modes.tsx # Client Component (tabs: Build/Plan/Explore/Review)
│   │   ├── tech-stack.tsx
│   │   ├── installation.tsx    # Source setup + copy button + honest status
│   │   ├── open-source.tsx
│   │   └── final-cta.tsx
│   └── ui/
│       ├── button.tsx
│       ├── badge.tsx
│       ├── copy-button.tsx     # Client Component
│       └── section-header.tsx
├── lib/
│   ├── constants.ts            # Verified HashCode facts, modes, tools, URLs
│   ├── navigation.ts           # Header & footer link config
│   └── utils.ts                # Class merging & small helpers
├── types/
│   └── index.ts                # Shared TypeScript interfaces
├── public/
│   └── brand/                  # Optimized SVG logo assets (copied from assets/)
├── assets/                     # Original source brand files
└── docs/                       # Persistent planning, design, testing & handoff docs
```

## 3. Rendering Strategy

- **Server Components by default** for all pages and static sections.
- **Client Components strictly isolated** to interactive leaves:
  - Mobile navigation toggle (`navbar.tsx`)
  - Terminal demonstration (`terminal-demo.tsx`)
  - Operating modes tab switcher (`operating-modes.tsx`)
  - Copy-to-clipboard button (`copy-button.tsx`)
- No backend routes, databases, or external API calls at runtime.

## 4. Source-of-Truth Facts from HashCode (`D:\HashCode`)

- **Package:** `hashcode-cli` v`0.1.0` (`Development Status :: 3 - Alpha`)
- **CLI Entry Points:** `hashcode`, `coding-agent`
- **Repository:** `https://github.com/JawadSher/HashCode`
- **License:** MIT (`Copyright (c) 2026 JawadSher`)
- **Python Requirement:** `>=3.14`
- **Core Dependencies:** `groq>=1.7.0`, `langgraph>=1.3.3`, `python-dotenv>=1.2.4`, `tavily-python>=0.8.5`, `black>=25.12.0`, `rich>=14.0.0`, `prompt_toolkit>=3.0.50` (managed by `uv`)
- **Default Model:** `openai/gpt-oss-120b` via Groq
- **Operating Modes:** `build` (23 offered tools), `plan` (read-only), `explore` (strictly read-only), `review` (read-only + safe validation commands)
- **Permission Modes:** `ask`, `auto`, `readonly`
- **Registered Tools:** 29 total (registry metadata controls risk, category, schema, approval stage)
- **Workflow Nodes:** `user_input` → `direct_response` (conversation) OR `analyze_request` → `inspect_project` → `investigate_error` → optional `research_problem` (`CODING_AGENT_ERROR_RESEARCH=1`) → `agent_loop` → `propose_solution` → `request_approval` → `apply_changes` → `validate_changes` → `prepare_next_task` → `final_report`
- **Installer Status:** `installer/install.ps1` exists and is ready for static hosting, but `https://YOUR-DOMAIN.com/install.ps1` is an intentional placeholder. Do **not** present it as a live installer URL.
- **CLI Commands:** `hashcode`, `hashcode --version`, `hashcode --help`, `hashcode setup`, `hashcode update [VERSION]`, `hashcode uninstall [--purge-config] [--yes]`
