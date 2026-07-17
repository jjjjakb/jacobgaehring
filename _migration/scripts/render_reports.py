#!/usr/bin/env python3
"""Render the migration reports (Markdown) from the JSON analysis."""
import json, os, collections, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = lambda n: json.load(open(os.path.join(ROOT, "reports", n)))
seo = R("seo_audit.json"); lg = R("link_graph.json"); inv = R("migration_inventory.json")
media = R("media_inventory.json"); wp = R("wp_divi_structure.json")
RED = "\n"

def w(name, text):
    open(os.path.join(ROOT, "reports", name), "w").write(text)
    print("wrote", name, f"({len(text)//1024}KB)")

# ---------------- SEO AUDIT ----------------
s = ["# SEO Migration Audit — jacobgaehring.com",
     "", f"_Generated from a full archival crawl of {seo['page_count']} indexable pages._", ""]
s += ["## Headline numbers", "",
      f"- Indexable pages crawled: **{seo['page_count']}**",
      f"- Pages missing meta description: **{len(seo['missing_description'])} / {seo['page_count']}**",
      f"- Pages missing H1: **{len(seo['missing_h1'])}**",
      f"- Pages with multiple H1s: **{len(seo['multiple_h1'])}**",
      f"- Duplicate title groups: **{len(seo['duplicate_titles'])}**",
      f"- Duplicate description groups: **{len(seo['duplicate_descriptions'])}**",
      f"- Near-duplicate content pairs: **{len(seo['duplicate_content_pairs'])}**",
      f"- Thin pages (<300 words): **{len(seo['thin_pages_under_300w'])}**",
      f"- Broken internal links (404): **{len(seo['broken_internal_links'])}**",
      f"- Pages missing canonical: **{len(seo['missing_canonical'])}**",
      f"- Pages missing og:image: **{len(seo['missing_og_image'])}**",
      f"- Pages with images missing alt text: **{len(seo['pages_with_images_missing_alt'])}**", ""]
s += ["## Duplicate titles", ""]
for t, urls in seo["duplicate_titles"].items():
    s.append(f"### \"{t}\"")
    for u in urls: s.append(f"- {urllib.parse.urlsplit(u).path}")
    s.append("")
s += ["## Duplicate content (near-identical body text)", "",
      "Only non-archive pairs shown. Similarity is Jaccard over 8-word shingles.", ""]
seen = 0
for x in seo["duplicate_content_pairs"]:
    a, b = urllib.parse.urlsplit(x["a"]).path, urllib.parse.urlsplit(x["b"]).path
    if any(k in a for k in ("/category/", "/author/", "/20", "/blog")) or any(k in b for k in ("/category/", "/author/", "/20", "/blog")):
        continue
    s.append(f"- `{x['similarity']:.2f}` **{a}** ~ **{b}**"); seen += 1
if not seen: s.append("- (none beyond archive-page overlap)")
s += ["", "## Broken internal links (404 targets)", ""]
for x in seo["broken_internal_links"]:
    s.append(f"- `{urllib.parse.urlsplit(x['to']).path}` ← linked from `{urllib.parse.urlsplit(x['from']).path}`")
s += ["", "## Thin pages (<300 words) — lowest value", ""]
for r in seo["thin_pages_under_300w"][:40]:
    s.append(f"- `{urllib.parse.urlsplit(r['url']).path}` — {r['word_count']} words")
s += ["", "## Missing meta descriptions (first 60)", ""]
for u in seo["missing_description"][:60]:
    s.append(f"- `{urllib.parse.urlsplit(u).path}`")
w("SEO_AUDIT.md", RED.join(s))

# ---------------- LINK GRAPH ----------------
s = ["# Internal Link Graph — jacobgaehring.com", "",
     f"- Pages: **{lg['page_count']}**  ·  Internal edges: **{lg['edge_count']}**",
     f"- Orphaned pages (no inbound internal links): **{len(lg['orphans'])}**",
     f"- Dead-end pages (no outbound internal links): **{len(lg['dead_ends'])}**", ""]
s += ["## Orphaned pages", "",
      "These pages are reachable only via menus/sitemap, not from in-content links.", ""]
for u in lg["orphans"]: s.append(f"- `{urllib.parse.urlsplit(u).path}`")
s += ["", "## Dead-end pages", ""]
for u in lg["dead_ends"]: s.append(f"- `{urllib.parse.urlsplit(u).path}`")
s += ["", "## Most-linked pages (top 25)", ""]
top = sorted(lg["inbound_counts"].items(), key=lambda kv: -kv[1])[:25]
for u, c in top: s.append(f"- {c:4d}  `{urllib.parse.urlsplit(u).path}`")
w("LINK_GRAPH.md", RED.join(s))

# ---------------- WP / DIVI ----------------
s = ["# WordPress / Divi Structure — migration reference", "",
     "_Recorded for migration only. The new site must NOT inherit Divi's layout patterns._", ""]
s += ["## Theme & builder", "",
      "- Theme: **Divi** (namespace `divi/v1` exposed via REST)",
      "- Builder: Divi Builder (`.et_pb_section` present on most pages)",
      "- Page-builder plugin modules from **Divi Pixel** (`dipi_*`) used heavily",
      "- SEO: **Yoast SEO** (sitemap_index, yoast_head_json, yoast/v1 routes)", ""]
s += ["## Custom post types & taxonomies", "",
      "- `project` (portfolio CPT) — 19 items",
      "- `project_category`, `project_tag` — portfolio taxonomies",
      "- `dipi_faq_category` — Divi Pixel FAQ taxonomy (plugin artifact)",
      "- `dipi_cpt_category`, `dipi_media_category` — Divi Pixel taxonomies",
      "- Standard `category` (19 terms), `post_tag` (0 used)", ""]
s += ["## Most-used Divi modules (across all pages)", ""]
for k, v in list(wp["module_totals"].items())[:20]:
    s.append(f"- `{k}` — {v}")
s += ["", "## Per-page builder usage", ""]
for p in wp["pages"]:
    if p["has_divi"]:
        mc = ", ".join(f"{k.replace('et_pb_','').replace('dipi_','dipi:')}×{v}" for k, v in sorted(p["module_counts"].items()))
        s.append(f"- `{urllib.parse.urlsplit(p['url']).path}` — {p['section_count']} sections · {mc}")
w("WP_DIVI_STRUCTURE.md", RED.join(s))

# ---------------- MEDIA ----------------
ok = [x for x in media if x["status"] == "ok"]
errs = [x for x in media if x["status"] != "ok"]
dups = [x for x in ok if x.get("duplicate_of")]
over = [x for x in ok if "oversized>800KB" in x.get("flags", [])]
low = [x for x in ok if "low-res<600w" in x.get("flags", [])]
bycat = collections.Counter(x["category"] for x in ok)
s = ["# Media Inventory — jacobgaehring.com", "",
     f"- Unique asset URLs referenced: **{len(media)}**",
     f"- Successfully archived: **{len(ok)}** ({sum(x.get('bytes',0) for x in ok)//1_000_000} MB)",
     f"- Broken / unreachable: **{len(errs)}**",
     f"- Content-hash duplicates: **{len(dups)}**",
     f"- Oversized (>800KB): **{len(over)}**",
     f"- Low-resolution (<600px wide): **{len(low)}**", ""]
s += ["## By category", ""]
for k, v in bycat.most_common(): s.append(f"- **{k}**: {v}")
s += ["", "## Broken assets (missing files / dead hotlinks)", ""]
for x in errs:
    s.append(f"- `{urllib.parse.urlsplit(x['url']).path}` ({urllib.parse.urlsplit(x['url']).netloc}) — {x['status'].split(':')[1][:20] if ':' in x['status'] else x['status']}")
s += ["", "## Largest assets (top 20)", ""]
for x in sorted(ok, key=lambda z: -z.get("bytes", 0))[:20]:
    dims = f"{x.get('width')}x{x.get('height')}" if x.get("width") else "?"
    s.append(f"- {x['bytes']//1024:>7,} KB · {dims:>11} · `{os.path.basename(x['local_file'])}` · {x['category']}")
s += ["", "## Duplicate assets (same file, different URL)", ""]
for x in dups[:30]:
    s.append(f"- `{os.path.basename(x['local_file'])}` = duplicate of `{x['duplicate_of']}`")
w("MEDIA_INVENTORY.md", RED.join(s))

print("done rendering core reports")
