# Content Requiring Jacob's Approval — pre-launch checklist

Every item below needs an explicit decision from Jacob before the new site launches.
Grouped by topic. Nothing here is blocked on engineering — it is blocked on verification.

---

## A. Identity & positioning

1. **Current location** — the site repeatedly says "based in Portland, Oregon," but the brief says
   not to assume this. ➜ Provide the correct current location (stored as editable Global Settings,
   not hard-coded).
2. **Availability status** — confirm the exact availability line to show in the hero/nav
   (e.g., "Available for new projects — Q3 2026").
3. **Contact email** — confirm the real public email (the live site shows fake `infoLA@designagency.com`).
4. **Booking / "Book a call" URL** — the live site has "Book a call" CTAs; confirm the destination
   (Calendly/Cal.com/etc.) or remove.
5. **LinkedIn URL** — confirm the correct profile URL.
6. **Résumé file** — confirm whether a downloadable résumé should be offered, and supply the PDF.
7. **Portrait** — a portrait is used on the current site. Confirm whether the archived high-res
   version is approved for reuse in the About section (and that it is not a centered headshot hero).

## B. Clients & case studies (confidentiality)

8. **Which projects may be shown publicly.** The brief lists candidate work: LeadsRx, Clean Freak
   Car Wash, The Car Wash App, Tot Talk, Uriarte Legal, Inner Circle Broker Coaching, Justin Jesso
   tour merch, Palm Tree Crew Coachella, Blu Scarpa. The live site's portfolio contains: Justin Jesso,
   Palm Tree Crew, Blu Scarpa, Del Toro × Moda Operandi, KT's Method, The Stoop, Stch Media Group,
   Limone, Hues, Gab product photography, Joshua Wade lifestyle. ➜ For **each**, confirm:
   - may it be publicly shown?
   - is the client name publishable?
   - any healthcare-sensitive, confidential, or NDA-restricted material to exclude?
9. **Metrics** — approve/reject every number in `UNVERIFIED_METRICS.md` §1, with client, period, source.
10. **Missing clients** — the brief names clients (LeadsRx, Clean Freak Car Wash, The Car Wash App,
    Uriarte Legal, Inner Circle Broker Coaching) that are **not** in the current portfolio. Confirm
    whether to add case studies for them and supply assets, or omit.

## C. Tool & platform index (do not over-claim)

11. The brief lists candidate platforms: Shopify, WooCommerce, Magento, BigCommerce; Zoho CRM/Creator/
    FSM/Analytics/Catalyst/Deluge/REST APIs; Next.js, React, TypeScript, JavaScript, Python, WordPress,
    Figma, Adobe CC. ➜ **Approve the exact list Jacob is willing to claim.** Do not include a platform
    solely because it appears in migrated metadata.

## D. Blog / Insights editorial review

12. **AI-generated content clusters.** ~18 near-duplicate posts (Feb 2025 retail + May 2025 AI/ads)
    are flagged `consolidate`. ➜ Confirm: consolidate into a few strong pieces and 301 the rest, or
    remove entirely? (Recommendation: consolidate; do not migrate verbatim.)
13. **Duplicate posts to resolve:**
    - `/ai-boosts-retail-sales-by-25-with-personalized-offers/` vs `...-2/` (identical body)
    - `/top-5-strategies-to-boost-your-websites-seo-performance-in-2024/` vs
      `/boosting-your-seo-5-key-strategies-for-2024/` (same topic, both 2024)
    - `/lifestyle-photography/` vs `/project/gab-product-photography/` (0.96 similar)
    - `/klaviyo-flow-setup/` vs `/email-sms-and-marketing-automation/klaviyo-flow-setup/` (same page, two URLs)
14. **6 posts flagged `review`** — see MIGRATION_INVENTORY.md §REVIEW. Keep, rewrite, or drop?
15. **Evergreen posts to keep** (flagged `migrate`) still need stats re-sourced and dates checked
    before publishing (e.g., "Top Web Design Trends for 2025", "…Trends for 2025 and Beyond").

## E. Pages to delete (confirm)

16. `/sample-page/` — default WordPress sample page. Confirm removal.
17. `/home2/` and `/home-3/` — abandoned alternate homepage drafts (one is a "CLOSED MONDAY" Divi
    test using an `ess_grid` shortcode). Confirm removal.
18. `/dipi_faq_category/*` — Divi Pixel FAQ taxonomy archives (plugin artifacts, thin/duplicate).
    Confirm removal with 301 to `/services/aeo`.

## F. Structured data & SEO claims

19. **AEO claims** — confirm no unsupported claims about rankings, AI citations, or "guaranteed"
    visibility are carried into the AEO service page or articles.
20. **FAQ schema** — only keep FAQ structured data where a visible FAQ genuinely exists and the
    answers are accurate (current FAQ JSON-LD contains unverified pricing/results).
21. **Person / ProfessionalService schema** — confirm the accurate name, title, location, and
    service area to encode.

---

### Sign-off

- [ ] A. Identity & positioning
- [ ] B. Clients & case studies
- [ ] C. Tool & platform index
- [ ] D. Blog editorial review
- [ ] E. Pages to delete
- [ ] F. Structured data & SEO claims
