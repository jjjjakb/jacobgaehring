#!/usr/bin/env python3
"""Build the final migration inventory: every URL -> decision, destination, redirect, status."""
import json, os, re, glob, collections, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
recs = [json.load(open(f)) for f in sorted(glob.glob(os.path.join(ROOT, "pages", "*.json")))]
ok = {r["url"]: r for r in recs if r.get("status") == 200}
seo = json.load(open(os.path.join(ROOT, "reports", "seo_audit.json")))
lg = json.load(open(os.path.join(ROOT, "reports", "link_graph.json")))
post_tax = json.load(open(os.path.join(ROOT, "reports", "post_taxonomy.json")))
proj_tax = json.load(open(os.path.join(ROOT, "reports", "project_taxonomy.json")))

def P(u): return urllib.parse.urlsplit(u).path.rstrip("/") or "/"

# word counts + dup info from seo audit
wc = {r["url"]: r["word_count"] for r in seo["per_page"]}
no_desc = set(seo["missing_description"])
dup_pairs = seo["duplicate_content_pairs"]
dup_map = collections.defaultdict(set)
for x in dup_pairs:
    dup_map[x["a"]].add((x["b"], x["similarity"]))
    dup_map[x["b"]].add((x["a"], x["similarity"]))
inbound = lg["inbound_counts"]

# manual classification rules ------------------------------------------------
MIGRATE_POSTS_KEEP = {
    "e-commerce-platform-migration-comprehensive-guide",
    "magento-to-woocommerce-migration", "wix-to-squarespace-migration",
    "the-ultimate-guide-to-migrating-gift-cards", "how-to-migrate-and-manage-bundles-a-comprehensive-guide",
    "integrating-pos-and-online-orders-a-complete-guide", "assess-your-current-systems-a-comprehensive-guide-for-businesses",
    "shopify-seo-best-practices-for-your-store", "ecommerce-seo-tips",
    "the-rise-of-social-commerce", "social-commerce-revolution",
    "the-future-of-e-commerce-emerging-trends-for-2025-and-beyond",
    "mastering-landing-page-development-a-comprehensive-guide-to-high-converting-pages",
    "top-web-design-trends-for-2025", "introducing-operator-openais-new-ai-assistant-boosting-your-productivity",
    "chatgpt-instant-checkout-merchant-guide",
    "aeo-for-ecommerce-how-online-stores-can-win-in-ai-driven-search",
    "ai-search-optimization-the-new-frontier-of-organic-visibility",
    "how-to-get-your-website-cited-by-chatgpt-and-other-ai-tools",
    "how-to-optimize-faq-pages-for-ai-search-and-aeo",
    "the-value-of-local-seo-for-portland-companies",
    "wordpress-web-design-in-portland-a-locals-guide",
    "the-ultimate-guide-to-optimizing-product-pages-for-better-conversions",
}
REVIEW_POSTS = {  # possibly valuable but need editorial review / de-duplication
    "aeo-startups-redefine-ai-marketing-strategies", "ai-chatbots-transform-online-retail-experience",
    "ai-tools-transform-design-and-hr-landscapes", "top-5-strategies-to-boost-your-websites-seo-performance-in-2024",
    "boosting-your-seo-5-key-strategies-for-2024", "navigating-tariff-challenges-in-retail",
}
FEED_PATHS = {"feed", "comments", "wp-json"}
# AI-slop cluster: near-duplicate daily AI/retail & AI/ad posts -> consolidate or remove
AI_SLOP = [
    "ai-pricing-a-new-era-for-retail", "ai-driven-pricing-a-new-era-in-retail", "ais-role-in-retail-pricing-a-new-era",
    "ais-role-in-retail-real-time-pricing-and-personalization", "ais-role-in-shaping-retail-experiences",
    "ai-in-retail-enhancing-customer-experiences", "exploring-e-commerce-trends-for-2025-innovations-shaping-the-future-of-online-shopping",
    "ai-enhances-retail-experience-with-smart-solutions", "ais-role-in-retail-a-new-era-of-customer-engagement",
    "ais-impact-on-retail-a-new-era-of-customer-loyalty", "ai-boosts-retail-sales-by-25-with-personalized-offers",
    "ai-boosts-retail-sales-by-25-with-personalized-offers-2", "ai-boosts-walkability-and-retail-efficiency",
    "ai-max-redefines-marketing-strategies-amid-traffic-declines", "ai-max-boosts-ad-precision-amid-traffic-shifts",
    "agentic-ai-cuts-ad-sales-time-by-30", "ai-boosts-ad-conversions-by-65-across-industries",
    "ai-max-for-search-unveils-hidden-high-intent-queries", "amazons-ai-tools-redefine-ad-targeting-precision",
]
# project slug -> new /work slug (map old project CPT to case studies)
PROJECT_TO_WORK = {
    "justin-jesso-tour-merch": "justin-jesso-tour-merch",
    "justin-jesso-merch": "justin-jesso-tour-merch",        # duplicate -> merge
    "palm-tree-crew-coachella": "palm-tree-crew-coachella",
    "palm-tree-crew-coachella-bandanas": "palm-tree-crew-coachella",  # duplicate -> merge
    "blu-scarpa-branding": "blu-scarpa",
    "blu-scarpa": "blu-scarpa",
    "gab-product-photography": "gab-product-photography",
    "joshua-wade-lifestyle": "joshua-wade-lifestyle",
    "del-toro-x-moda-operandi": "del-toro-x-moda-operandi",
    "product-design": "product-design",
    "kts-method": "kts-method",
    "the-stoop": "the-stoop",
    "stch-media-group": "stch-media-group",
    "limone": "limone",
    "hues": "hues",
    "logos": None,            # category-index project, not a case study
    "photography": None,      # category-index project
    "web-design": None,       # category-index project
    "video-production": None, # category-index project
}

def classify(url):
    p = P(url)
    seg = [s for s in p.split("/") if s]
    first = seg[0] if seg else ""
    last = seg[-1] if seg else ""
    r = {"url": url, "path": p, "type": "", "decision": "", "new_url": "", "redirect": "",
         "reason": "", "word_count": wc.get(url, 0), "inbound": inbound.get(url, 0),
         "missing_desc": url in no_desc, "dup_with": sorted({b for b, s in dup_map.get(url, set()) if s >= 0.9})}

    if p == "/":
        r.update(type="page", decision="migrate", new_url="/", redirect="none",
                 reason="Homepage - rebuild with new positioning. Missing meta desc/OG.")
        return r
    if first == "project" and len(seg) == 1:
        r.update(type="project-index", decision="migrate", new_url="/work", redirect="/project/ -> /work",
                 reason="Project archive -> new Work index.")
        return r
    if first == "project":
        dest = PROJECT_TO_WORK.get(last)
        if dest:
            r.update(type="project", decision="migrate", new_url=f"/work/{dest}",
                     redirect=f"/project/{last}/ -> /work/{dest}", reason="Case study -> new case-study template.")
        else:
            r.update(type="project", decision="archive", new_url="/work",
                     redirect=f"/project/{last}/ -> /work", reason="Category-index 'project', not a real case study.")
        return r
    if first == "project_category":
        r.update(type="taxonomy", decision="consolidate", new_url="/work", redirect=f"{p}/ -> /work",
                 reason="Project taxonomy archive -> fold into /work filters.")
        return r
    if first == "category":
        r.update(type="taxonomy", decision="consolidate", new_url="/insights", redirect=f"{p}/ -> /insights",
                 reason="Blog category archive -> /insights topic filter.")
        return r
    if first == "dipi_faq_category":
        r.update(type="taxonomy", decision="remove", new_url="", redirect=f"{p}/ -> /services/aeo",
                 reason="Divi FAQ taxonomy (plugin artifact). Not real content.")
        return r
    if first == "author":
        r.update(type="author", decision="consolidate", new_url="/about", redirect=f"{p}/ -> /about",
                 reason="Author archive -> About page.")
        return r
    if re.match(r"^/20\d\d/\d\d", p):
        r.update(type="date-archive", decision="remove", new_url="", redirect=f"{p}/ -> /insights",
                 reason="Date archive - low value, thin/duplicate listing.")
        return r
    if first == "blog":
        if len(seg) == 1 or (len(seg) >= 2 and seg[1] == "page"):
            r.update(type="blog-index", decision="migrate", new_url="/insights", redirect=f"{p}/ -> /insights",
                     reason="Blog index/pagination -> /insights.")
        else:
            r.update(type="post", decision="review", new_url=f"/insights/{last}",
                     reason="Blog sub-path; verify.")
        return r
    if first == "sample-page":
        r.update(type="page", decision="remove", new_url="", redirect="/sample-page/ -> /",
                 reason="Default WordPress sample page. No value.")
        return r
    if first in ("home2", "home-3"):
        r.update(type="page", decision="remove", new_url="", redirect=f"{p}/ -> /",
                 reason="Abandoned alternate homepage draft (CLOSED MONDAY / Divi test).")
        return r
    # service pages (existing)
    service_map = {
        "digital-marketing-services": ("migrate", "/services", "Services hub."),
        "ecommerce-services": ("migrate", "/services/ecommerce", "eCommerce services hub."),
        "shopify-development": ("migrate", "/services/ecommerce", "Shopify -> eCommerce service."),
        "woocommerce-development": ("migrate", "/services/ecommerce", "WooCommerce -> eCommerce service."),
        "bigcommerce-development": ("migrate", "/services/ecommerce", "BigCommerce -> eCommerce service."),
        "portland-ecommerce-services": ("consolidate", "/services/ecommerce", "Portland eCommerce -> eCommerce (local angle)."),
        "web-design": ("migrate", "/services/web-design-development", "Web design service page."),
        "wordpress-web-design-portland": ("consolidate", "/services/web-design-development", "WP web design -> web design/dev."),
        "ecommerce-strategy-optimization": ("migrate", "/services/ecommerce", "eCommerce strategy + metrics page."),
        "email-sms-and-marketing-automation": ("migrate", "/services/marketing-systems", "Email/SMS/automation -> marketing systems."),
        "klaviyo-flow-setup": ("consolidate", "/services/marketing-systems", "Klaviyo flows -> marketing systems."),
        "what-is-answer-engine-optimization-aeo": ("migrate", "/services/aeo", "AEO pillar page -> AEO service."),
    }
    if last in service_map and (first == last or "digital-marketing-services" in seg or "email-sms-and-marketing-automation" in seg):
        dec, dest, why = service_map[last]
        r.update(type="page", decision=dec, new_url=dest, redirect=f"{p}/ -> {dest}", reason=why)
        return r
    if first in ("branding", "photography", "lifestyle-photography"):
        r.update(type="page", decision="consolidate", new_url="/work", redirect=f"{p}/ -> /work",
                 reason="Old capability page with fake metrics; fold into Work + services.")
        return r
    if first == "contact":
        r.update(type="page", decision="migrate", new_url="/contact", redirect="/contact/ -> /contact",
                 reason="Contact page. NOTE: contains FAKE placeholder address/phone/email - must be replaced.")
        return r
    # RSS / feed endpoints are not pages
    if first in FEED_PATHS:
        r.update(type="feed", decision="migrate", new_url="/insights/feed.xml", redirect="n/a (RSS endpoint)",
                 reason="RSS feed endpoint - re-implement on new site, not a page.")
        return r
    # posts (top-level slugs, WP permalinks)
    if first in MIGRATE_POSTS_KEEP:
        r.update(type="post", decision="migrate", new_url=f"/insights/{first}", redirect=f"/{first}/ -> /insights/{first}",
                 reason="Evergreen/how-to article - migrate, update stats, flag unverified claims.")
        return r
    if first in REVIEW_POSTS:
        r.update(type="post", decision="review", new_url=f"/insights/{first}", redirect=f"/{first}/ -> /insights/{first}",
                 reason="Needs editorial review (possible AI-generated, dup, or outdated).")
        return r
    if first in AI_SLOP:
        r.update(type="post", decision="consolidate", new_url="/insights", redirect=f"/{first}/ -> /insights",
                 reason="AI-generated near-duplicate content cluster. Consolidate; do not migrate verbatim.")
        return r
    # fallback for any post-like single slug
    if len(seg) == 1 and first not in ("wp-content", "cdn-cgi", "et_body_layout"):
        r.update(type="post", decision="review", new_url=f"/insights/{first}", redirect=f"/{first}/ -> /insights/{first}",
                 reason="Uncategorized single-URL item; review.")
        return r
    r.update(type="other", decision="review", new_url="", redirect="", reason="Needs manual triage.")
    return r

inventory = []
seen_paths = set()
for url in sorted(ok):
    row = classify(url)
    # dedupe: same path crawled with different query strings (?et_blog= etc.)
    key = (row["path"], row["type"])
    if key in seen_paths:
        continue
    seen_paths.add(key)
    inventory.append(row)

dec_counts = collections.Counter(r["decision"] for r in inventory)
type_counts = collections.Counter(r["type"] for r in inventory)

# redirect map (only where redirect target differs / page is moving)
redirects = []
for r in inventory:
    if r["redirect"] and " -> " in r["redirect"]:
        src, dst = r["redirect"].split(" -> ", 1)
        src_path = urllib.parse.urlsplit(src).path if src.startswith("http") else src
        if src_path != dst:
            redirects.append({"from": src_path, "to": dst, "status": 301, "decision": r["decision"], "type": r["type"]})
redirects.sort(key=lambda x: x["from"])

out = {
    "summary": {"total_indexable_urls": len(inventory),
                "decisions": dict(dec_counts), "types": dict(type_counts),
                "redirect_count": len(redirects)},
    "inventory": inventory,
    "redirects": redirects,
}
json.dump(out, open(os.path.join(ROOT, "reports", "migration_inventory.json"), "w"), indent=2)
json.dump(redirects, open(os.path.join(ROOT, "reports", "redirect_map.json"), "w"), indent=2)
print("decisions:", dict(dec_counts))
print("types:", dict(type_counts))
print("redirects:", len(redirects))
