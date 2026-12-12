"""Lists phrases that repeat across the episodes of a series, from the words actually recorded.

Usage:
  python motion-video-plugin/scripts/series/repetition-review.py "output/<channel>/<series-slug>-*" \
      [--ignore "mas dodi rina"] [--skip "kok bisa nomor"] [--words public/audio/narration-words.json]

Run it with --scripts on the drafted scripts before recording, and on the recorded words
after recording or any revision. --ignore: character names, separated by spaces or commas (a phrase made only of these is not counted).
--skip: the series' fixed stage line, which repeats by design.
Prints 2-word phrases found in 4+ episodes and 3-word phrases in 3+ episodes.
A phrase that opens the same beat in most episodes (for example the study intro or the
question line) is the kind viewers notice; vary it in the script before recording.
"""
import argparse, glob, json, os, re
from collections import defaultdict

ap = argparse.ArgumentParser()
ap.add_argument("pattern")
ap.add_argument("--ignore", default="")
ap.add_argument("--skip", action="append", default=[])
ap.add_argument("--words", default="public/audio/narration-words.json")
ap.add_argument("--scripts", action="store_true", help="read section 3 of .motion/script.md instead (before recording)")
a = ap.parse_args()
names = set(a.ignore.lower().replace(",", " ").split())
skip = [s.lower() for s in a.skip]
eps = {}
for proj in sorted(glob.glob(a.pattern)):
    name = os.path.basename(proj.rstrip("/\\"))
    if a.scripts:
        p = os.path.join(proj, ".motion", "script.md")
        if os.path.exists(p):
            m = re.search(r"## 3\. [^\n]*\n(.*?)\n## ", open(p, encoding="utf8").read(), re.S)
            if m:
                eps[name] = [t for t in (re.sub(r"[^a-z0-9-]", "", x.lower()) for x in m.group(1).split()) if t]
    else:
        p = os.path.join(proj, a.words)
        if os.path.exists(p):
            eps[name] = [re.sub(r"[^a-z0-9-]", "", w["text"].lower()) for w in json.load(open(p, encoding="utf8"))]
print(f"{len(eps)} episodes")
for n, minimum in ((2, 4), (3, 3)):
    seen = defaultdict(set)
    for ep, w in eps.items():
        for i in range(len(w) - n + 1):
            g = w[i : i + n]
            if all(t in names for t in g):
                continue
            seen[" ".join(g)].add(ep)
    rows = sorted(((len(v), k) for k, v in seen.items() if len(v) >= minimum and not any(k in s or s.startswith(k) for s in skip)), reverse=True)
    print(f"--- {n}-word phrases in {minimum}+ episodes")
    for c, k in rows[:25]:
        print(f"{c}  {k}")
