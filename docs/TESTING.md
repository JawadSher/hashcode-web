# HashCode Website — Testing & Verification Log

## Latest Run (2026-12-22 — Hydration Fix and UI Pass)

| Check | Command / Tool | Status | Result |
|---|---|---|---|
| TypeScript check | `npx.cmd tsc --noEmit` | **PASS** | Exit code `0` |
| ESLint | `npm.cmd run lint` | **PASS** | Exit code `0` |
| Production build | `npm.cmd run build` | **PASS** | Exit code `0` — 12 static routes prerendered |
| Hydration source review | SSR sections and reveal implementation | **PASS** | Removed pre-hydration class mutation; reveal is CSS scroll-timeline based |
| Manual visual viewport check | Browser at 320 / 768 / 1024 / 1440px | **Pending** | Accent pointer, scroll-active navigation, and workflow graph still need a browser pass |

## Previous Run (2026-12-22 — Phases 05–06 QA Pass)

| Check | Command / Tool | Status | Result |
|---|---|---|---|
| TypeScript check | `npx tsc --noEmit` | **PASS** | Exit code `0` |
| ESLint | `npm run lint` | **PASS** | Exit code `0` |
| Production build | `npm run build` | **PASS** | Exit code `0` — 9 static routes prerendered |
| HTTP route probe | `node next start -p 3123` + `Invoke-WebRequest` | **PASS** | All 8 endpoints returned `200 OK` |
| Placeholder/stale-name scan | `Select-String` across `app/`, `components/`, `lib/` | **PASS** | `0` matches for `YOUR-DOMAIN`, `hashcode.invalid`, `hashcode-portfolio` |
| Manual visual viewport check | Browser at 320 / 768 / 1024 / 1440px | **Pending** | Not claimed visually verified — open locally with `npm run dev` |

## HTTP Probe Output
- `/` → `200` (132,592 bytes)
- `/features` → `200` (59,237 bytes)
- `/how-it-works` → `200` (42,577 bytes)
- `/getting-started` → `200` (46,499 bytes)
- `/docs` → `200` (37,160 bytes)
- `/robots.txt` → `200` (24 bytes)
- `/sitemap.xml` → `200` (110 bytes)
- `/brand/hashcode-logo.svg` → `200` (1,761 bytes)
