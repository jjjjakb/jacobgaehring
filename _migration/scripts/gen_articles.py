#!/usr/bin/env python3
"""Generate content/insights/articles.ts from archived markdown + taxonomy."""
import json, os, re, html

ROOT = os.path.dirname(os.path.abspath(__file__))  # _migration/scripts -> _migration
MIG = os.path.dirname(ROOT)  # _migration
post_tax = json.load(open(os.path.join(MIG, "reports", "post_taxonomy.json")))

# slug -> (topics override, relatedServices, relatedProjects)
ARTICLES = [
    ("chatgpt-instant-checkout-merchant-guide", ["AI", "E-commerce"], ["ecommerce"], []),
    ("aeo-for-ecommerce-how-online-stores-can-win-in-ai-driven-search", ["AEO", "E-commerce"], ["aeo", "ecommerce"], []),
    ("ai-search-optimization-the-new-frontier-of-organic-visibility", ["AEO", "AI search"], ["aeo"], []),
    ("how-to-get-your-website-cited-by-chatgpt-and-other-ai-tools", ["AEO", "AI search"], ["aeo"], []),
    ("how-to-optimize-faq-pages-for-ai-search-and-aeo", ["AEO", "Content"], ["aeo"], []),
    ("e-commerce-platform-migration-comprehensive-guide", ["E-commerce", "Migration"], ["ecommerce", "web-design-development"], []),
    ("shopify-seo-best-practices-for-your-store", ["E-commerce", "SEO"], ["ecommerce"], []),
    ("ecommerce-seo-tips", ["E-commerce", "SEO"], ["ecommerce"], []),
    ("the-ultimate-guide-to-optimizing-product-pages-for-better-conversions", ["E-commerce", "CRO"], ["ecommerce"], []),
    ("the-rise-of-social-commerce", ["E-commerce", "Social"], ["ecommerce"], []),
    ("mastering-landing-page-development-a-comprehensive-guide-to-high-converting-pages", ["Web", "CRO"], ["web-design-development"], []),
    ("the-value-of-local-seo-for-portland-companies", ["SEO", "Local"], ["aeo"], []),
]

def clean_body(md, title):
    """Extract readable body blocks from archived markdown."""
    lines = md.split("\n")
    out = []
    skip_toc = False
    seen_title = False
    for raw in lines:
        line = raw.rstrip()
        s = line.strip()
        if not s:
            out.append("")
            continue
        # skip images
        if s.startswith("!["):
            continue
        # skip the category/date nav lines
        if "jacobgaehring.com/category" in s:
            continue
        if re.match(r"^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}$", s):
            continue
        # skip the literal H1 duplicate of the title
        if s.startswith("# ") and not seen_title:
            seen_title = True
            continue
        # skip the "Contents" TOC block (lines of [text](#anchor))
        if s.lower() == "contents":
            skip_toc = True
            continue
        if skip_toc:
            # TOC entries are markdown links to anchors
            if re.match(r"^[-*]?\s*\[.*\]\(#", s) or re.match(r"^\s{2,}[-*]\s*\[.*\]\(#", s):
                continue
            # a non-link line ends the TOC
            if not s.startswith(("-", "*", " ")):
                skip_toc = False
            else:
                continue
        # drop reading-progress / newsletter Divi remnants
        if s.startswith(".newsletter") or "et_pb_" in s:
            continue
        out.append(line)
    # collapse blank runs
    text = "\n".join(out)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    # strip trailing "Read more" / social footer noise
    text = re.sub(r"Read more\s*$", "", text).strip()
    return text

def excerpt_from(text, n=200):
    para = next((p for p in text.split("\n\n") if len(p) > 80 and not p.startswith("#")), "")
    para = re.sub(r"[#*\[\]()]", "", para).strip()
    return (para[:n].rsplit(" ", 1)[0] + "…") if len(para) > n else para

def ts_str(s):
    return json.dumps(s)

blocks = []
for slug, topics, rel_s, rel_p in ARTICLES:
    md_path = os.path.join(MIG, "pages", f"{slug}.md")
    info = post_tax.get(slug, {})
    title = info.get("title", slug.replace("-", " ").title())
    date = info.get("date", "2025-01-01")
    if not os.path.exists(md_path):
        print("MISSING", slug); continue
    md = open(md_path, encoding="utf-8").read()
    body = clean_body(md, title)
    wc = len(re.findall(r"\w+", body))
    rt = max(1, round(wc / 200))
    excerpt = excerpt_from(body)
    blocks.append({
        "slug": slug, "title": title, "excerpt": excerpt, "date": date,
        "topics": topics, "readingTime": rt, "body": body,
        "relatedServices": rel_s, "relatedProjects": rel_p,
    })

# emit TS
out = ['import type { Article } from "../lib/schemas";',
       '', '/** Migrated from the WordPress blog (see _migration/). Bodies are the archived,',
       ' *  cleaned long-form content. AI-generated featured images were intentionally dropped. */',
       'export const articles: Article[] = [']
for b in blocks:
    out.append("  {")
    out.append(f"    slug: {ts_str(b['slug'])},")
    out.append(f"    title: {ts_str(b['title'])},")
    out.append(f"    excerpt: {ts_str(b['excerpt'])},")
    out.append(f"    date: {ts_str(b['date'])},")
    out.append(f"    topics: {json.dumps(b['topics'])},")
    out.append(f"    readingTime: {b['readingTime']},")
    out.append(f"    relatedServices: {json.dumps(b['relatedServices'])},")
    out.append(f"    relatedProjects: {json.dumps(b['relatedProjects'])},")
    out.append(f"    body: {ts_str(b['body'])}.split('\\n\\n'),")
    out.append(f"    legacyPath: {ts_str('/' + b['slug'] + '/')},")
    out.append("    seo: {},")
    out.append("  },")
out.append("];")
out.append("")
out.append("export const articleBySlug = new Map(articles.map((a) => [a.slug, a]));")
out.append("export const allTopics = Array.from(new Set(articles.flatMap((a) => a.topics))).sort();")

dest = os.path.join(os.path.dirname(MIG), "content", "insights", "articles.ts")
open(dest, "w").write("\n".join(out) + "\n")
print(f"wrote {dest} with {len(blocks)} articles")
for b in blocks:
    print(f"  {b['slug'][:55]:<57} {b['readingTime']}min {len(b['body'])}chars")
