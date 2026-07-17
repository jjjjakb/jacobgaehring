#!/usr/bin/env python3
"""Download every referenced media asset + classify into the media inventory."""
import json, os, re, sys, time, glob, hashlib, urllib.parse, urllib.request, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEDIA_DIR = os.path.join(ROOT, "media", "files")
os.makedirs(MEDIA_DIR, exist_ok=True)
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"
TIMEOUT = 60

# 1. gather every unique media URL: from API media library + from crawled pages
urls = {}  # url -> set of contexts
for m in json.load(open(os.path.join(ROOT, "reports", "media_api.json"))):
    urls.setdefault(m["src"], set()).add("media-library")
    # also register common size variants
for f in glob.glob(os.path.join(ROOT, "pages", "*.json")):
    r = json.load(open(f))
    page = r["url"]
    for img in r.get("images", []):
        src = img.get("src")
        if src:
            urls.setdefault(src, set()).add(f"page:{page}")
    for link in r.get("links", {}).get("media", []):
        urls.setdefault(link, set()).add(f"link:{page}")

def classify(url, contexts):
    p = urllib.parse.urlsplit(url).path.lower()
    base = os.path.basename(p)
    ext = base.rsplit(".", 1)[-1] if "." in base else ""
    name = base.rsplit(".", 1)[0]
    if ext in ("mp4", "mov", "webm"): return "videos"
    if ext == "pdf": return "pdfs"
    if ext in ("doc", "docx", "xls", "xlsx", "ppt", "pptx", "zip", "csv", "txt"): return "documents"
    if ext in ("svg",) or "logo" in name or "icon" in name or name.startswith("cropped-letter"):
        return "logos-icons"
    if re.search(r"chatgpt-image|featured-image|home_test|ezgif", name): return "branding-generated"
    if any("project" in c for c in contexts): return "case-studies"
    if re.search(r"portrait|headshot|jacob|self", name): return "photography"
    return "photography"

def local_name(url):
    p = urllib.parse.urlsplit(url).path
    base = os.path.basename(p) or "file"
    base = re.sub(r"[^A-Za-z0-9._-]+", "-", base)
    h = hashlib.md5(url.encode()).hexdigest()[:7]
    stem, dot, ext = base.rpartition(".")
    return f"{stem}-{h}.{ext}" if dot else f"{base}-{h}"

inventory = []
seen_hash = {}
for i, (url, ctx) in enumerate(sorted(urls.items())):
    ln = local_name(url)
    path = os.path.join(MEDIA_DIR, ln)
    status, size = "ok", 0
    if not os.path.exists(path) or os.path.getsize(path) == 0:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as resp, open(path, "wb") as out:
                while True:
                    chunk = resp.read(1 << 16)
                    if not chunk: break
                    out.write(chunk)
            size = os.path.getsize(path)
        except Exception as e:
            status = f"error:{e}"
            if os.path.exists(path): os.remove(path)
    else:
        size = os.path.getsize(path)
    # content hash for dedup
    dup = ""
    if status == "ok":
        h = hashlib.md5(open(path, "rb").read()).hexdigest()
        if h in seen_hash:
            dup = seen_hash[h]
        else:
            seen_hash[h] = ln
    inventory.append({
        "url": url, "local_file": f"media/files/{ln}" if status == "ok" else "",
        "status": status, "bytes": size, "category": classify(url, ctx),
        "contexts": sorted(ctx), "duplicate_of": dup,
    })
    if (i + 1) % 40 == 0:
        print(f"  {i+1}/{len(urls)} downloaded", flush=True)
    time.sleep(0.15)

json.dump(inventory, open(os.path.join(ROOT, "reports", "media_inventory_raw.json"), "w"), indent=2)
bycat = collections.Counter(x["category"] for x in inventory)
errs = [x for x in inventory if x["status"] != "ok"]
dups = [x for x in inventory if x["duplicate_of"]]
print(f"DONE. total={len(inventory)} ok={len(inventory)-len(errs)} errors={len(errs)} dups={len(dups)}")
print("by category:", dict(bycat))
