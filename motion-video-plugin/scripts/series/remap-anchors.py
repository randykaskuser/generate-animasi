"""Moves word-index anchors to a new narration take.

Usage:  python motion-video-plugin/scripts/series/remap-anchors.py <project-dir> [--write] [--ref HEAD]

Run it after a new narration take, before rebuilding the spec. Old words come from git
(`<ref>:<project>/public/audio/narration-words.json`), new words from the file on disk.
Words are paired with difflib. An anchor inside an `equal` block moves to its new index.
An anchor inside a changed block gets the nearest paired neighbour as a proposal and is
printed as REVIEW, with the old and new words around it, so it can be fixed by hand.
Rewrites scripts/episode-data.py and src/scenes/*.tsx (except S08_Tahap.tsx, which finds its words by text).
"""
import difflib, glob, json, os, re, subprocess, sys

proj = sys.argv[1].rstrip("/\\")
write = "--write" in sys.argv
ref = sys.argv[sys.argv.index("--ref") + 1] if "--ref" in sys.argv else "HEAD"
words_path = os.path.join(proj, "public", "audio", "narration-words.json")
top = subprocess.check_output(["git", "rev-parse", "--show-toplevel"], cwd=proj, text=True).strip()
rel = os.path.relpath(os.path.abspath(words_path), top).replace(os.sep, "/")
old = json.loads(subprocess.check_output(["git", "show", f"{ref}:{rel}"], cwd=top).decode("utf8"))
new = json.load(open(f"{proj}/public/audio/narration-words.json", encoding="utf8"))
norm = lambda w: re.sub(r"[^a-z0-9]", "", w["text"].lower())
a, b = [norm(w) for w in old], [norm(w) for w in new]

mapping, review = {}, {}
equal_pairs = []
for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            mapping[i1 + k] = j1 + k
            equal_pairs.append((i1 + k, j1 + k))
    else:
        for i in range(i1, i2):
            review[i] = (tag, j1, j2)
for i, (tag, j1, j2) in review.items():
    # proportional position inside the changed block
    i1 = min(k for k, v in review.items() if v == (tag, j1, j2))
    i2 = max(k for k, v in review.items() if v == (tag, j1, j2)) + 1
    span = max(1, i2 - i1)
    mapping[i] = min(len(b) - 1, j1 + round((i - i1) / span * max(0, j2 - j1 - 1))) if j2 > j1 else min(j1, len(b) - 1)

ctx = lambda ws, i: " ".join(w["text"] for w in ws[max(0, i - 3): i + 4])
data = f"{proj}/scripts/episode-data.py"
if not os.path.exists(data):
    data = f"{proj}/scripts/build-production-spec.mjs"
files = [data] + [f for f in glob.glob(f"{proj}/src/scenes/*.tsx") if not f.endswith("S08_Tahap.tsx")]
patterns = [
    re.compile(r"\b(?P<fn>at|end|wordStart|wordEnd|wf|pauseAfter)\((?P<n>\d+)"),
    re.compile(r"(?P<fn>first): (?P<n>\d+)"),
    re.compile(r"(?P<fn>words)\[(?P<n>\d+)\]"),
    re.compile(r"(?P<fn>key)\[(?P<n>\d+), -?\d+, -?\d+, [\d.]+\]".replace("(?P<fn>key)", "(?P<fn>)")),
    re.compile(r"(?P<fn>cue)\(\"[^\"]+\", (?P<n>\d+)"),
]
flagged = 0
for f in files:
    src = open(f, encoding="utf8").read()
    out = []
    for lineno, line in enumerate(src.split("\n"), 1):
        spans = []
        for p in patterns:
            for m in p.finditer(line):
                spans.append((m.start("n"), m.end("n"), int(m.group("n"))))
        for s, e, n in sorted(spans, reverse=True):
            if n >= len(a):
                print(f"OUT OF RANGE {f}:{lineno} index {n}")
                continue
            m = mapping[n]
            if n in review:
                flagged += 1
                print(f"REVIEW {os.path.basename(f)}:{lineno} {n}->{m} ({review[n][0]})\n   old: …{ctx(old, n)}…  [{old[n]['text']}]\n   new: …{ctx(new, m)}…  [{new[m]['text']}]")
            line = line[:s] + str(m) + line[e:]
        out.append(line)
    if write:
        open(f, "w", encoding="utf8").write("\n".join(out))
print(f"{len(a)} -> {len(b)} words, {len(equal_pairs)} paired, {flagged} anchors to review", "(written)" if write else "(dry run)")
