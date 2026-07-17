#!/usr/bin/env python3
"""Analysis engine: link graph, WP/Divi structure, SEO audit, migration inventory."""
import json, os, re, glob, collections, urllib.parse, html as htmllib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = sorted(glob.glob(os.path.join(ROOT, "pages", "*.json")))
recs = []
for f in PAGES:
    r = json.load(open(f))
    recs.append(r)
ok = [r for r in recs if r.get("status") == 200]
by_url = {r["url"]: r for r in recs}

def path(u): return urllib.parse.urlsplit(u).path
def host(u): return urllib.parse.urlsplit(u).netloc

# ---------------- link graph ----------------
edges = collections.defaultdict(set)   # from -> set(to)
inbound = collections.defaultdict(set) # to -> set(from)
for r in ok:
    for t in r.get("links", {}).get("internal", []):
        edges[r["url"]].add(t)
        inbound[t].add(r["url"])

all_internal = set(by_url) | {t for s in edges.values() for t in s}
orphans = []       # archived pages with no inbound internal links (excluding self)
deadends = []      # archived pages that link nowhere internally
for r in ok:
    u = r["url"]
    ins = {s for s in inbound.get(u, set()) if s != u}
    if not ins:
        orphans.append(u)
    outs = {t for t in edges.get(u, set()) if t != u}
    if not outs:
        deadends.append(u)

link_graph = {
    "page_count": len(ok),
    "edge_count": sum(len(v) for v in edges.values()),
    "edges": {k: sorted(v) for k, v in sorted(edges.items())},
    "inbound_counts": {u: len([s for s in inbound.get(u, set()) if s != u]) for u in sorted(all_internal)},
    "orphans": sorted(orphans),
    "dead_ends": sorted(deadends),
}
json.dump(link_graph, open(os.path.join(ROOT, "reports", "link_graph.json"), "w"), indent=2)

# ---------------- SEO audit ----------------
def word_count(r):
    md = r.get("content_markdown_file")
    if md:
        p = os.path.join(ROOT, md)
        if os.path.exists(p):
            return len(re.findall(r"\w+", open(p, encoding="utf-8", errors="ignore").read()))
    return 0

titles = collections.defaultdict(list)
descs = collections.defaultdict(list)
seo_rows = []
missing_alt_pages = []

def jsonld_types(r):
    types = set()
    def walk(node):
        if isinstance(node, dict):
            t = node.get("@type")
            if isinstance(t, str): types.add(t)
            elif isinstance(t, list): types.update(x for x in t if isinstance(x, str))
            for v in node.values():
                if isinstance(v, (dict, list)): walk(v)
        elif isinstance(node, list):
            for v in node: walk(v)
    for block in r.get("json_ld", []):
        walk(block)
    return sorted(types)

for r in ok:
    u = r["url"]
    t = (r.get("title") or "").strip()
    d = (r.get("meta_description") or "").strip()
    if t: titles[t].append(u)
    if d: descs[d].append(u)
    imgs = r.get("images", [])
    no_alt = [i for i in imgs if not i.get("alt") and not i.get("background")]
    if no_alt:
        missing_alt_pages.append({"url": u, "missing_alt": len(no_alt), "total": len(imgs)})
    seo_rows.append({
        "url": u, "title": t, "title_len": len(t), "description": d, "desc_len": len(d),
        "canonical": r.get("canonical", ""), "robots": r.get("meta_robots", ""),
        "h1_count": sum(1 for h in r.get("headings", []) if h["level"] == 1),
        "h1_texts": [h["text"] for h in r.get("headings", []) if h["level"] == 1],
        "word_count": word_count(r), "images": len(imgs),
        "images_missing_alt": len(no_alt),
        "redirects": len(r.get("redirect_chain", [])),
        "jsonld_types": jsonld_types(r),
    })

dup_titles = {k: v for k, v in titles.items() if len(v) > 1}
dup_descs = {k: v for k, v in descs.items() if len(v) > 1}
no_desc = [r["url"] for r in seo_rows if not r["description"]]
no_h1 = [r["url"] for r in seo_rows if r["h1_count"] == 0]
multi_h1 = [r["url"] for r in seo_rows if r["h1_count"] > 1]
thin = [r for r in seo_rows if r["word_count"] < 300]
long_title = [r for r in seo_rows if r["title_len"] > 60]
long_desc = [r for r in seo_rows if r["desc_len"] > 160]

# duplicate content detection via markdown similarity (shingles)
def shingles(text, n=8):
    w = re.findall(r"\w+", text.lower())
    return set(" ".join(w[i:i+n]) for i in range(max(0, len(w)-n+1)))
md_text = {}
for r in ok:
    p = os.path.join(ROOT, r.get("content_markdown_file", ""))
    if r.get("content_markdown_file") and os.path.exists(p):
        md_text[r["url"]] = open(p, encoding="utf-8", errors="ignore").read()
dup_content = []
urls = list(md_text)
sh = {u: shingles(md_text[u]) for u in urls}
for i in range(len(urls)):
    for j in range(i+1, len(urls)):
        a, b = sh[urls[i]], sh[urls[j]]
        if not a or not b: continue
        inter = len(a & b); union = len(a | b)
        if union and inter/union > 0.55:
            dup_content.append({"a": urls[i], "b": urls[j], "similarity": round(inter/union, 2)})

# broken internal links: internal link targets that 404 or never 200
def canon(u):
    p = urllib.parse.urlsplit(u)
    path = p.path.rstrip("/") or "/"
    return urllib.parse.urlunsplit(("https", p.netloc.lower(), path, "", ""))
canon_status = {}
for r in recs:
    canon_status[canon(r["url"])] = r.get("status")
broken_internal = []
seen_bi = set()
for r in ok:
    for t in r.get("links", {}).get("internal", []):
        ct = canon(t)
        st = canon_status.get(ct)
        key = (r["url"], t)
        if key in seen_bi: continue
        if st == 404:
            broken_internal.append({"from": r["url"], "to": t, "status": 404}); seen_bi.add(key)
        elif st is None:
            broken_internal.append({"from": r["url"], "to": t, "status": "unverified"}); seen_bi.add(key)

seo_audit = {
    "page_count": len(ok),
    "duplicate_titles": dup_titles,
    "duplicate_descriptions": dup_descs,
    "missing_description": no_desc,
    "missing_h1": no_h1,
    "multiple_h1": multi_h1,
    "thin_pages_under_300w": sorted(thin, key=lambda x: x["word_count"]),
    "titles_over_60": long_title,
    "descriptions_over_160": long_desc,
    "pages_with_images_missing_alt": missing_alt_pages,
    "duplicate_content_pairs": sorted(dup_content, key=lambda x: -x["similarity"]),
    "broken_internal_links": broken_internal,
    "missing_canonical": [r["url"] for r in seo_rows if not r["canonical"]],
    "missing_og_image": [r["url"] for r in ok if not (r.get("open_graph", {}).get("og:image"))],
    "redirect_chains": [{"url": r["url"], "chain": r["redirect_chain"]} for r in recs if r.get("redirect_chain")],
    "per_page": sorted(seo_rows, key=lambda x: x["url"]),
}
json.dump(seo_audit, open(os.path.join(ROOT, "reports", "seo_audit.json"), "w"), indent=2)

# ---------------- WP / Divi structure ----------------
divi_doc = []
module_totals = collections.Counter()
for r in ok:
    dv = r.get("divi", {})
    for k, v in dv.get("module_counts", {}).items():
        module_totals[k] += v
    divi_doc.append({
        "url": r["url"],
        "body_classes": r.get("body_classes", []),
        "template_hints": r.get("template_hints", []),
        "has_divi": dv.get("has_divi_builder", False),
        "section_count": len(dv.get("sections", [])),
        "module_counts": dv.get("module_counts", {}),
        "custom_ids": dv.get("custom_ids", []),
        "menus": r.get("menus", []),
        "widget_areas": r.get("widget_areas", []),
        "forms": r.get("forms", []),
        "shortcode_leftovers": r.get("shortcode_leftovers", []),
    })
wp_divi = {
    "module_totals": dict(module_totals.most_common()),
    "pages": divi_doc,
}
json.dump(wp_divi, open(os.path.join(ROOT, "reports", "wp_divi_structure.json"), "w"), indent=2)

print("link graph: pages=%d edges=%d orphans=%d deadends=%d" % (
    link_graph["page_count"], link_graph["edge_count"], len(orphans), len(deadends)))
print("seo: dup_titles=%d dup_descs=%d no_desc=%d no_h1=%d multi_h1=%d thin=%d dup_content_pairs=%d broken_internal=%d" % (
    len(dup_titles), len(dup_descs), len(no_desc), len(no_h1), len(multi_h1), len(thin), len(dup_content), len(broken_internal)))
print("divi module totals:", dict(module_totals.most_common(12)))
