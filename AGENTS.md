# Repository Context & Migration State

## Current task
Rebuild **jacobgaehring.com** as a Next.js + React + TypeScript portfolio/consulting site
("STRATEGY INTO SYSTEMS.", J→G visual framework). Full creative brief is in the task prompt.

## Two parts of this repo
1. **Root (`index.html`, `css/`, `js/`)** — a pre-existing, unrelated static site called "Cadence"
   (agentic CRM landing page). **Do not modify unless the user asks.** Linked to Vercel project
   `prj_YmAKey7WSLRV7pBFeAGHHo8SAahU` (see `.vercel/project.json`).
2. **`_migration/`** — the complete Phase-0 archival crawl + migration plan for jacobgaehring.com.
   **This is the source of truth for the rebuild.** The new Next.js app should be built from it.

## Phase 0 (archival crawl) — ✅ COMPLETE
- Crawled jacobgaehring.com (WordPress 6.6.5 + Divi + Divi Pixel + Yoast) via Apify
  (`apify/website-content-crawler`) + a custom recursive crawler (`_migration/scripts/crawl.py`).
- 153 indexable pages archived (full HTML + verbatim markdown + rich metadata JSON per page),
  391/418 media assets downloaded (237MB), full WP REST API dump.
- Key outputs in `_migration/reports/`:
  - `MIGRATION_INVENTORY.md` — every URL → migrate(57)/consolidate(61)/review(6)/archive(7)/remove(19)
  - `redirect_map.json` / `.csv` / `REDIRECT_MAP.md` — 147 production 301s (use in `next.config.js`)
  - `SEO_AUDIT.md` — 122/153 missing meta desc, 57 dup-content pairs, thin/broken/alt issues
  - `UNVERIFIED_METRICS.md` — ⛔ client metrics (Teton 576%, Payless 35/50%, Sweet Life 220%,
    Tot Talk 300%, Teton 14%) duplicated across 6+ pages; DO NOT publish until Jacob verifies
  - `CONTENT_REQUIRING_APPROVAL.md` — ⛔ pre-launch sign-off checklist (location, clients, tools, blog)
  - `LINK_GRAPH.md`, `MEDIA_INVENTORY.md`, `WP_DIVI_STRUCTURE.md` (Divi map = reference only)
- Content facts: 19 `project` CPT items, 48 posts. AI-slop cluster (~18 dup posts Feb+May 2025) →
  consolidate. Fake contact info (LA address/infoLA@designagency.com) + fake "90%/77%" photo metrics
  on live site → delete. Homepage missing meta desc/OG.

## Environment
- Node v22, Python 3.13, npm/pip/curl/jq available. Internet + Apify API reachable.
- Secrets (auto-injected): `APIFY_TOKEN` (valid, Jacob's own Apify account), `VERCEL_TOKEN`,
  `VERCEL_ORG_ID`, `GITHUB_TOKEN`.
- Apify note: `apify/website-content-crawler` requires `proxyConfiguration.useApifyProxy=true`
  (cannot disable proxy on current version).

## Phase 1+ (build) — NOT STARTED
Blocked until Phase 0 review. Next: scaffold Next.js (App Router, TS strict, GSAP ScrollTrigger,
restrained Lenis, Tailwind/CSS Modules, Zod, MDX typed frontmatter), build content models from
`_migration/`, then static routes, then J→G choreography, redirects, contact form, a11y+perf.
