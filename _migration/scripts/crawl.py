#!/usr/bin/env python3
"""
Authoritative archival crawler for jacobgaehring.com (migration audit).

Fetches every discoverable internal page and records, per page:
  - URL, final URL, status, redirect chain
  - title, meta description, canonical, meta robots
  - Open Graph, Twitter card, all other meta
  - JSON-LD + microdata structured data
  - full H1-H6 heading hierarchy
  - verbatim page content as markdown (headings, lists, tables, blockquotes,
    code, emphasis, link destinations preserved)
  - every image: src, alt, caption, dimensions, type, context/section
  - interactive elements: buttons, forms+fields, CTAs, accordions/tabs/sliders
    (Divi modules), iframes, video/audio, external links
  - Divi structure: sections, rows, columns, modules, custom classes/ids,
    custom post type, template hints, menus, widget areas, shortcodes
  - every link (internal/external/media) for the link graph

Outputs (under _migration/):
  pages/<slug>.json     structured record per page
  pages/<slug>.md       verbatim content markdown
  raw/html/<slug>.html  raw rendered HTML
  reports/crawl_index.json
"""
import json, os, re, sys, time, hashlib, urllib.parse, urllib.request
from collections import deque, defaultdict

try:
    from bs4 import BeautifulSoup
except ImportError:
    sys.exit("beautifulsoup4 required")

BASE = "https://jacobgaehring.com"
BASE_HOST = "jacobgaehring.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES_DIR = os.path.join(ROOT, "pages")
HTML_DIR = os.path.join(ROOT, "raw", "html")
os.makedirs(PAGES_DIR, exist_ok=True)
os.makedirs(HTML_DIR, exist_ok=True)

UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
DELAY = 0.9
TIMEOUT = 40
MAX_PAGES = 400
MAX_429_RETRIES = 6

SKIP_SCHEMES = ("mailto:", "tel:", "javascript:", "data:")
SKIP_PATH_PREFIXES = ("/wp-admin/", "/wp-login.php", "/wp-json/", "/xmlrpc.php")
SKIP_QUERY_KEYS = {"replytocom", "share", "like"}
MEDIA_EXT = re.compile(r"\.(jpe?g|png|gif|webp|svg|avif|ico|pdf|zip|docx?|xlsx?|pptx?|mp4|webm|mov|mp3|wav)(\?.*)?$", re.I)


def norm_url(u, base=BASE):
    """Normalize a URL for crawl dedup. Returns None if not crawlable internal."""
    if not u or u.startswith("#"):
        return None
    low = u.strip().lower()
    if any(low.startswith(s) for s in SKIP_SCHEMES):
        return None
    absu = urllib.parse.urljoin(base, u)
    p = urllib.parse.urlsplit(absu)
    if p.scheme not in ("http", "https"):
        return None
    host = p.netloc.lower()
    if host in ("www.jacobgaehring.com",):
        host = BASE_HOST
    if host != BASE_HOST:
        return None
    path = p.path or "/"
    if any(path.startswith(pre) for pre in SKIP_PATH_PREFIXES):
        return None
    # strip fragment; keep query unless it's a skip key
    q = urllib.parse.parse_qsl(p.query, keep_blank_values=True)
    q = [(k, v) for k, v in q if k.lower() not in SKIP_QUERY_KEYS]
    query = urllib.parse.urlencode(q)
    # collapse trailing slash except root
    norm = urllib.parse.urlunsplit(("https", BASE_HOST, path, query, ""))
    return norm


def slugify(u):
    p = urllib.parse.urlsplit(u)
    path = p.path.strip("/") or "home"
    path = path.replace("/", "__")
    path = re.sub(r"[^A-Za-z0-9_.-]+", "-", path)[:120]
    if p.query:
        h = hashlib.md5(p.query.encode()).hexdigest()[:8]
        path = f"{path}--q{h}"
    return path or "home"


def fetch(u):
    """Return (final_url, status, headers, body_bytes, redirect_chain).
    Retries on HTTP 429 with exponential backoff + Retry-After support."""
    chain = []
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None
    opener = urllib.request.build_opener(NoRedirect)
    attempt = 0
    while True:
        cur = u
        chain = []
        for _ in range(10):
            try:
                with opener.open(urllib.request.Request(cur, headers={"User-Agent": UA}), timeout=TIMEOUT) as r:
                    return cur, r.status, dict(r.headers), r.read(), chain
            except urllib.error.HTTPError as e:
                if e.code in (301, 302, 303, 307, 308):
                    loc = e.headers.get("Location")
                    chain.append((cur, e.code, loc))
                    if not loc:
                        return cur, e.code, dict(e.headers), b"", chain
                    cur = urllib.parse.urljoin(cur, loc)
                    continue
                if e.code == 429 and attempt < MAX_429_RETRIES:
                    ra = e.headers.get("Retry-After")
                    wait = float(ra) if ra and ra.isdigit() else min(2 ** attempt + 2, 45)
                    print(f"    429 on {cur} - backing off {wait:.0f}s (attempt {attempt+1})", flush=True)
                    time.sleep(wait)
                    attempt += 1
                    break  # restart outer loop
                return cur, e.code, dict(e.headers), e.read() if e.fp else b"", chain
            except Exception as e:
                return cur, -1, {"error": str(e)}, b"", chain
        else:
            return cur, -2, {"error": "redirect loop"}, b"", chain


def text(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)) if el else ""


def classify_section(el):
    """Find the nearest meaningful ancestor label for an element."""
    for anc in el.parents:
        if not getattr(anc, "name", None):
            continue
        classes = " ".join(anc.get("class", []))
        aid = anc.get("id", "")
        if anc.name in ("header", "footer", "nav", "aside", "main", "article", "section"):
            label = anc.name
            if aid:
                label += f"#{aid}"
            m = re.search(r"(et_pb_[a-z_]+|dipi_[a-z_]+)", classes)
            if m:
                label += f".{m.group(1)}"
            return label
    return "body"


def extract_divi(soup):
    sections, rows, modules = [], [], []
    module_types = defaultdict(int)
    for sec in soup.select(".et_pb_section"):
        rows_in = []
        for row in sec.select(".et_pb_row"):
            cols = [c.get("class", []) for c in row.select(":scope > .et_pb_column")]
            col_struct = [(" ".join([x for x in cl if x.startswith("et_pb_column_")] ) or "et_pb_column") for cl in cols]
            rows_in.append({"classes": " ".join(row.get("class", [])), "columns": col_struct})
            for mod in row.select(".et_pb_module"):
                cls = mod.get("class", [])
                mtype = next((c for c in cls if c.startswith("et_pb_") and c != "et_pb_module"), None) or \
                        next((c for c in cls if c.startswith("dipi_")), None)
                if mtype:
                    module_types[mtype] += 1
                    modules.append({"type": mtype, "id": mod.get("id", ""), "custom": [c for c in cls if not c.startswith(("et_pb_", "dipi_"))]})
        sections.append({"classes": " ".join(sec.get("class", [])), "rows": rows_in})
    custom_ids = sorted({el.get("id") for el in soup.select("[id]") if el.get("id")})
    custom_classes = sorted({c for el in soup.select("[class]") for c in el.get("class", []) if not c.startswith(("et_", "dipi_", "wp-", "menu-", "page", "post-"))})
    return {
        "sections": sections,
        "module_counts": dict(sorted(module_types.items())),
        "modules": modules,
        "custom_ids": custom_ids,
        "custom_classes_sample": custom_classes[:200],
        "has_divi_builder": bool(soup.select_one(".et_pb_section")),
    }


def extract(soup, url):
    rec = {}
    rec["title"] = text(soup.find("title"))
    def meta(sel, attr="content"):
        el = soup.select_one(sel)
        return el.get(attr, "").strip() if el else ""
    rec["meta_description"] = meta('meta[name="description"]')
    rec["canonical"] = meta('link[rel="canonical"]', "href")
    rec["meta_robots"] = meta('meta[name="robots"]')
    og, tw, other_meta = {}, {}, {}
    for m in soup.find_all("meta"):
        prop = m.get("property") or m.get("name") or ""
        val = (m.get("content") or "").strip()
        if not val:
            continue
        if prop.startswith("og:"):
            og[prop] = val
        elif prop.startswith("twitter:"):
            tw[prop] = val
        elif prop and prop not in ("description", "robots", "viewport", "charset", "generator"):
            other_meta[prop] = val
    rec["open_graph"] = og
    rec["twitter"] = tw
    rec["other_meta"] = other_meta

    # structured data
    jsonld = []
    for s in soup.find_all("script", type="application/ld+json"):
        try:
            jsonld.append(json.loads(s.string or s.get_text() or "null"))
        except Exception:
            jsonld.append({"_unparsed": (s.get_text() or "")[:500]})
    rec["json_ld"] = jsonld
    rec["microdata_types"] = sorted({el.get("itemtype", "") for el in soup.select("[itemtype]") if el.get("itemtype")})

    # headings
    headings = []
    for h in soup.find_all(re.compile("^h[1-6]$")):
        headings.append({"level": int(h.name[1]), "text": text(h), "id": h.get("id", "")})
    rec["headings"] = headings

    # generator / template hints
    rec["generator"] = meta('meta[name="generator"]')
    body = soup.find("body")
    body_classes = body.get("class", []) if body else []
    rec["body_classes"] = body_classes
    rec["template_hints"] = [c for c in body_classes if c.startswith(("page-template", "single", "archive", "post-type", "category", "author", "home", "blog"))]

    # links
    internal, external, media_links = set(), set(), set()
    link_details = []
    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        low = href.lower()
        anchor_text = text(a)
        placement = classify_section(a)
        if low.startswith(("mailto:", "tel:")):
            external.add(href)
            link_details.append({"href": href, "text": anchor_text, "kind": "contact", "placement": placement})
            continue
        nu = norm_url(href, url)
        if nu:
            if MEDIA_EXT.search(nu):
                media_links.add(nu)
                link_details.append({"href": nu, "text": anchor_text, "kind": "media", "placement": placement})
            else:
                internal.add(nu)
                link_details.append({"href": nu, "text": anchor_text, "kind": "internal", "placement": placement})
        else:
            if href.startswith(("http://", "https://")):
                external.add(href)
                link_details.append({"href": href, "text": anchor_text, "kind": "external", "placement": placement})
    rec["links"] = {"internal": sorted(internal), "external": sorted(external), "media": sorted(media_links)}
    rec["link_details"] = link_details

    # images
    images = []
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src") or ""
        srcset = img.get("srcset", "")
        cap = ""
        fig = img.find_parent("figure")
        if fig:
            fc = fig.find("figcaption")
            cap = text(fc)
        images.append({
            "src": urllib.parse.urljoin(url, src) if src else "",
            "srcset": srcset,
            "alt": img.get("alt", ""),
            "width": img.get("width", ""),
            "height": img.get("height", ""),
            "caption": cap,
            "section": classify_section(img),
            "classes": " ".join(img.get("class", [])),
        })
    # background images from inline styles
    for el in soup.select("[style]"):
        st = el.get("style", "")
        for m in re.findall(r"background(?:-image)?\s*:\s*url\((['\"]?)(.*?)\1\)", st):
            images.append({"src": urllib.parse.urljoin(url, m[1]), "srcset": "", "alt": "(background image)",
                           "width": "", "height": "", "caption": "", "section": classify_section(el),
                           "classes": " ".join(el.get("class", [])), "background": True})
    rec["images"] = images

    # interactive components
    forms = []
    for f in soup.find_all("form"):
        fields = []
        for inp in f.find_all(["input", "textarea", "select"]):
            fields.append({"tag": inp.name, "type": inp.get("type", ""), "name": inp.get("name", ""),
                           "id": inp.get("id", ""), "placeholder": inp.get("placeholder", ""),
                           "required": inp.has_attr("required"), "label": ""})
        buttons = [text(b) or b.get("value", "") for b in f.find_all(["button"]) ] + \
                  [i.get("value", "") for i in f.find_all("input", {"type": "submit"})]
        forms.append({"action": f.get("action", ""), "method": f.get("method", "get").upper(),
                      "id": f.get("id", ""), "classes": " ".join(f.get("class", [])),
                      "fields": fields, "buttons": buttons, "section": classify_section(f)})
    rec["forms"] = forms
    rec["buttons"] = [{"label": text(b), "section": classify_section(b), "classes": " ".join(b.get("class", []))}
                      for b in soup.find_all("button") if text(b)]
    rec["iframes"] = [{"src": i.get("src", ""), "title": i.get("title", ""), "section": classify_section(i)}
                      for i in soup.find_all("iframe")]
    rec["videos"] = [{"src": (v.get("src") or (v.find("source").get("src") if v.find("source") else "")),
                      "section": classify_section(v)} for v in soup.find_all("video")]
    rec["embeds"] = {"youtube": bool(soup.find("iframe", src=re.compile("youtube|youtu.be"))),
                     "vimeo": bool(soup.find("iframe", src=re.compile("vimeo"))),
                     "google_maps": bool(soup.find("iframe", src=re.compile("google.com/maps|maps.google")))}

    rec["divi"] = extract_divi(soup)
    # menus + widget areas
    rec["menus"] = [{"id": m.get("id", ""), "classes": " ".join(m.get("class", [])),
                     "items": [text(a) for a in m.find_all("a")][:60]}
                    for m in soup.select("nav ul.menu, .et_pb_menu ul, ul#top-menu, .footer-widget ul.menu")]
    rec["widget_areas"] = [{"id": w.get("id", ""), "classes": " ".join(w.get("class", []))}
                           for w in soup.select(".widget-area, #sidebar, footer .widget, .et_pb_widget")]
    # shortcode leftovers
    raw = str(soup)
    rec["shortcode_leftovers"] = sorted(set(re.findall(r"\[(et_pb_[a-z_]+|dipi_[a-z_]+)[^\]]*\]", raw)))[:50]
    return rec


def content_to_markdown(soup, url):
    """Verbatim content markdown of the main content area."""
    try:
        from markdownify import markdownify as md
    except ImportError:
        return ""
    for sel in ("script", "style", "noscript", "form", "iframe"):
        for el in soup.select(sel):
            el.decompose()
    main = (soup.select_one("article") or soup.select_one(".et_pb_post_inner") or
            soup.select_one("#main-content") or soup.select_one("#content-area") or
            soup.select_one("main") or soup.find("body"))
    if not main:
        return ""
    return md(str(main), heading_style="ATX", bullets="-", strip=["span"]) or ""


def main():
    # seed from sitemap list
    seeds = []
    with open(os.path.join(ROOT, "raw", "sitemap_urls.txt")) as f:
        for line in f:
            parts = line.strip().split("\t")
            if len(parts) == 2:
                seeds.append(parts[1])
    # also seed from Apify dataset discoveries
    apify_path = os.path.join(ROOT, "raw", "apify_dataset.json")
    if os.path.exists(apify_path):
        try:
            for item in json.load(open(apify_path)):
                if item.get("url"):
                    seeds.append(item["url"])
        except Exception:
            pass
    queue = deque()
    seen = set()
    for u in seeds + [BASE + "/"]:
        nu = norm_url(u)
        if nu and nu not in seen:
            seen.add(nu)
            queue.append(nu)

    # resume: skip pages already archived with a 200
    done_ok = set()
    for fn in os.listdir(PAGES_DIR):
        if fn.endswith(".json"):
            try:
                r = json.load(open(os.path.join(PAGES_DIR, fn)))
                if r.get("status") == 200 and r.get("url"):
                    done_ok.add(r["url"])
                    if r.get("final_url"):
                        done_ok.add(r["final_url"])
            except Exception:
                pass
    if done_ok:
        before = len(queue)
        queue = deque(u for u in queue if u not in done_ok)
        print(f"resume: skipping {before - len(queue)} already-archived pages", flush=True)

    index = []
    count = 0
    while queue and count < MAX_PAGES:
        url = queue.popleft()
        count += 1
        slug = slugify(url)
        final, status, headers, body, chain = fetch(url)
        ctype = headers.get("Content-Type", headers.get("content-type", ""))
        rec = {"url": url, "final_url": final, "status": status, "redirect_chain": chain,
               "content_type": ctype, "fetched_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}
        if status == 200 and body and "html" in ctype:
            html_path = os.path.join(HTML_DIR, slug + ".html")
            with open(html_path, "wb") as f:
                f.write(body)
            soup = BeautifulSoup(body, "lxml")
            rec.update(extract(soup, final))
            md = content_to_markdown(BeautifulSoup(body, "lxml"), final)
            with open(os.path.join(PAGES_DIR, slug + ".md"), "w") as f:
                f.write(md)
            rec["content_markdown_file"] = f"pages/{slug}.md"
            rec["raw_html_file"] = f"raw/html/{slug}.html"
            # enqueue newly discovered internal URLs
            for link in rec["links"]["internal"]:
                if MEDIA_EXT.search(link):
                    continue
                if link not in seen:
                    seen.add(link)
                    queue.append(link)
        with open(os.path.join(PAGES_DIR, slug + ".json"), "w") as f:
            json.dump(rec, f, indent=2, ensure_ascii=False)
        index.append({"url": url, "final_url": final, "status": status, "slug": slug,
                      "title": rec.get("title", ""), "redirects": len(chain)})
        print(f"[{count:3d}] {status} {url}" + (f" -> {final}" if final != url else ""), flush=True)
        time.sleep(DELAY)

    with open(os.path.join(ROOT, "reports", "crawl_index.json"), "w") as f:
        json.dump({"total_fetched": len(index), "total_discovered": len(seen),
                   "unfetched": sorted(seen - {i["url"] for i in index} - {i["final_url"] for i in index}),
                   "pages": index}, f, indent=2)
    print(f"DONE. fetched={len(index)} discovered={len(seen)}")


if __name__ == "__main__":
    main()
