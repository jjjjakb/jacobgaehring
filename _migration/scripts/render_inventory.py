#!/usr/bin/env python3
"""Render the master MIGRATION_INVENTORY.md + redirect map + CSV."""
import json, os, csv, collections, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
inv = json.load(open(os.path.join(ROOT, "reports", "migration_inventory.json")))
R = inv["inventory"]; RED = "\n"

dec_order = ["migrate", "consolidate", "review", "archive", "remove"]
by_dec = collections.defaultdict(list)
for r in R: by_dec[r["decision"]].append(r)

s = ["# Migration Inventory & URL Map — jacobgaehring.com → new Next.js site", "",
     "Every indexable URL from the archival crawl, with an explicit decision.",
     "No page disappears without a decision. Generated from `migration_inventory.json`.", ""]
s += ["## Decision summary", ""]
s.append("| Decision | Count | Meaning |")
s.append("|---|---|---|")
meaning = {
    "migrate": "Move to a corresponding new page (may be rewritten)",
    "consolidate": "Merge into a parent/topic page; 301 to closest replacement",
    "review": "Hold for Jacob's editorial decision before migrating",
    "archive": "Keep in archive, not published; 301 to closest replacement",
    "remove": "Delete; 301 to closest relevant replacement",
}
for d in dec_order:
    s.append(f"| **{d}** | {len(by_dec[d])} | {meaning[d]} |")
s += ["", f"**Total indexable URLs:** {inv['summary']['total_indexable_urls']}  ·  **301 redirects:** {inv['summary']['redirect_count']}", ""]

for d in dec_order:
    s += ["", f"## {d.upper()} ({len(by_dec[d])})", ""]
    s.append("| Old URL | New URL | Type | Words | Inbound | Notes |")
    s.append("|---|---|---|---|---|---|")
    for r in sorted(by_dec[d], key=lambda x: x["path"]):
        note = r["reason"]
        flags = []
        if r["missing_desc"]: flags.append("no-meta-desc")
        if r["dup_with"]: flags.append("dup")
        if flags: note += " _[" + ",".join(flags) + "]_"
        nu = r["new_url"] or "—"
        s.append(f"| `{r['path']}` | `{nu}` | {r['type']} | {r['word_count']} | {r['inbound']} | {note} |")

open(os.path.join(ROOT, "reports", "MIGRATION_INVENTORY.md"), "w").write(RED.join(s))

# Redirect map as clean table + CSV + next.config-ready JSON
reds = inv["redirects"]
s = ["# 301 Redirect Map — WordPress → Next.js", "",
     f"{len(reds)} permanent redirects. Implement in `next.config.js` `redirects()`", 
     "or at the edge. Source of truth: `redirect_map.json`.", "",
     "| From | To | Type |", "|---|---|---|"]
for x in reds:
    s.append(f"| `{x['from']}` | `{x['to']}` | {x['type']} |")
open(os.path.join(ROOT, "reports", "REDIRECT_MAP.md"), "w").write(RED.join(s))

with open(os.path.join(ROOT, "reports", "redirect_map.csv"), "w", newline="") as f:
    wcsv = csv.writer(f); wcsv.writerow(["from", "to", "status", "decision", "type"])
    for x in reds: wcsv.writerow([x["from"], x["to"], x["status"], x["decision"], x["type"]])

print("wrote MIGRATION_INVENTORY.md,", len(R), "rows")
print("wrote REDIRECT_MAP.md / redirect_map.csv,", len(reds), "redirects")
