#!/usr/bin/env bash
# Summarizes the website's first-party analytics from the systemd journal.
# Usage on the Droplet: sudo bash analytics-report.sh [days]   (default 7)
# Read-only. The events carry no IP address, user agent or identifier (see src/routes/api/event.ts).
set -euo pipefail
DAYS="${1:-7}"
journalctl -u mantle360-web --since "${DAYS} days ago" --no-pager -o cat | grep '^{"type":"analytics"' | python3 -c '
import sys, json, collections
ev = collections.Counter(); pages = collections.Counter(); refs = collections.Counter()
ctas = collections.Counter(); contacts = collections.Counter(); days = collections.defaultdict(int)
for line in sys.stdin:
    try: e = json.loads(line)
    except ValueError: continue
    ev[e["event"]] += 1
    if e["event"] == "page_view":
        pages[e["path"]] += 1; days[e["t"][:10]] += 1
        if e.get("ref"): refs[e["ref"]] += 1
    if e["event"] == "contact_click":
        contacts[e["props"].get("method", "?") + " | " + e["props"].get("location", "?")] += 1
    if e["event"] == "cta_click":
        ctas[e["props"].get("location", "?") + " | " + e["props"].get("label", "?")] += 1
views = ev["page_view"]; subs = ev["demo_request_submitted"]
print("Events"); [print(f"  {n:6d}  {k}") for k, n in ev.most_common()]
print(f"\nDemo requests per 100 page views: {100*subs/views:.1f}" if views else "\nNo page views recorded.")
print("\nTop pages");  [print(f"  {n:6d}  {k}") for k, n in pages.most_common(10)]
print("\nReferrers");  [print(f"  {n:6d}  {k}") for k, n in refs.most_common(10)]
print("\nCall to action clicks"); [print(f"  {n:6d}  {k}") for k, n in ctas.most_common()]
print("\nContact clicks (phone and email links)"); [print(f"  {n:6d}  {k}") for k, n in contacts.most_common()]
print("\nPage views per day"); [print(f"  {k}  {n}") for k, n in sorted(days.items())]
'
