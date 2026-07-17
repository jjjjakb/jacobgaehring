# Phase 0 — Complete Website Discovery & Content Archival

**Source site:** https://jacobgaehring.com (WordPress 6.6.5 + Divi + Divi Pixel + Yoast)
**Archived:** 2026-07-17
**Purpose:** This archive is the **source of truth** for the migration. The new Next.js site is
built from this archive, not from the live WordPress install.

> ⚠️ **Do not begin implementation until the reports here have been reviewed.** Implementation of
> the new site starts only after this crawl and the migration inventory are complete (they are).

---

## What was crawled

Every discoverable internal URL, seeded from: the Yoast XML sitemaps (7 sub-sitemaps, 112 URLs),
robots.txt, the RSS feed, the WordPress REST API (`/wp-json/wp/v2/*`), the Apify Website Content
Crawler (152 pages), and recursive in-content link following until no new internal URLs remained.

- **153 indexable pages** archived (200 OK) + 5 genuine 404s + paginated/date/author/feed archives
- Full rendered HTML saved for every page (`raw/html/`)
- Structured record per page (`pages/*.json`): title, meta description, canonical, robots,
  Open Graph, Twitter, JSON-LD, full H1–H6 hierarchy, every image (src/alt/caption/dims/context),
  every link (internal/external/media with placement), every form + field + button, iframes,
  videos, Divi sections/rows/columns/modules/custom ids/classes, menus, widget areas
- **Verbatim content markdown** per page (`pages/*.md`) preserving headings, lists, tables,
  blockquotes, code, emphasis, and link destinations
- **418 media assets** referenced; **391 downloaded** (`media/files/`, 237 MB), classified and flagged
- Complete WP REST API dump (`raw/api/*.ndjson`): 48 posts, 21 pages, 19 projects, 19 categories,
  257 media records, users

## Directory layout

```
_migration/
├── README.md                      ← this file
├── pages/                         ← per-page structured JSON + verbatim markdown (the content)
├── raw/
│   ├── html/                      ← full rendered HTML per page
│   ├── sitemaps/                  ← all Yoast sitemaps
│   ├── api/                       ← WP REST API dumps (posts/pages/projects/media/…)
│   ├── robots.txt, feed.xml       ← robots + RSS
│   └── apify_dataset.json         ← Apify crawl (second source)
├── media/files/                   ← every downloadable asset (deduped, hashed)
├── reports/                       ← ALL MIGRATION DELIVERABLES (start here)
└── scripts/                       ← the crawler + analyzers (re-runnable)
```

## Reports (the deliverables) — read in this order

| Report | What it answers |
|---|---|
| **`reports/MIGRATION_INVENTORY.md`** | Every URL → decision (migrate/consolidate/review/archive/remove), new URL, redirect, word count, inbound links. **The master map.** |
| **`reports/REDIRECT_MAP.md`** (+ `.csv`, `redirect_map.json`) | 147 production 301 redirects, ready for `next.config.js`. |
| **`reports/SEO_AUDIT.md`** | Duplicate titles/descriptions/content, missing meta/H1/alt, thin pages, broken links. |
| **`reports/CONTENT_REQUIRING_APPROVAL.md`** | ⛔ Everything Jacob must approve before launch. |
| **`reports/UNVERIFIED_METRICS.md`** | ⛔ Every metric/claim that must NOT publish until verified. |
| **`reports/LINK_GRAPH.md`** | Internal link graph, orphans, dead-ends, most-linked pages. |
| **`reports/MEDIA_INVENTORY.md`** | Every asset: category, size, dims, duplicates, oversized, broken. |
| **`reports/WP_DIVI_STRUCTURE.md`** | Divi/CPT/taxonomy/module map — **migration reference only, do not recreate.** |

Machine-readable JSON for all of the above lives alongside each report.

## Headline findings

- The site is a **WordPress + Divi** portfolio/blog with a `project` custom post type (19 items),
  48 blog posts, and ~21 pages. Heavy Divi Pixel modules (`dipi_tile_scroll`, `dipi_carousel`,
  `dipi_reading_progress_bar`).
- **Severe SEO debt:** 122/153 pages missing meta descriptions, 73 missing H1, 5 duplicate-title
  groups, 57 near-duplicate content pairs, 112 thin pages.
- **AI-generated content cluster:** ~18 near-duplicate posts (Feb 2025 retail + May 2025 AI/ads)
  plus one exact duplicate post (`...personalized-offers` vs `...-2`). Flagged for consolidation.
- **Fake placeholder content** on the live site: a Los Angeles address/phone/`infoLA@designagency.com`
  on the contact page, and invented "90% conversion / 77% return users" metrics on photography pages.
- **Real client metrics exist but are unverified and duplicated across 6+ pages** — Teton Gravity
  Research 576%, Payless 35%/50%, Sweet Life Cake Supply 220%, Tot Talk 300%, Teton 14%. See
  `UNVERIFIED_METRICS.md`. Do not publish until Jacob confirms each.
- **Media:** 229/257 library images lack alt text; 55 assets >800KB (incl. a 32MB `.mov`); many
  featured images are AI-generated (`ChatGPT-Image-...`); 11 self-hosted images 404 (broken on the
  live site).

## Next step (Phase 1)

Build the Next.js site **from this archive** per the creative brief: `STRATEGY INTO SYSTEMS.`,
the J→G visual framework, and the IA in the brief (`/`, `/work`, `/services/*`, `/about`,
`/insights`, `/contact`). Apply `redirect_map.json` for all changed URLs. Clear
`CONTENT_REQUIRING_APPROVAL.md` before launch.
