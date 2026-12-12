"""Re-anchors a series episode's closing scene to its stage line after a new narration take.

Usage:
  python motion-video-plugin/scripts/series/fix-closing.py <project-dir> \
      --check "kok bisa nomor" --next "berikutnya" [--scene S08_Tahap]
  Last episode (no next card): --check "sepuluh dari" and no --next.

--check: the words where the current episode gets its tick (the stage line starts).
--next:  the word where the next episode lights up (the teaser starts).
Both match the LAST occurrence in public/audio/narration-words.json, ignoring punctuation.
Edits scripts/episode-data.py, or scripts/build-production-spec.mjs when there is none:
the closing scene's `first` and its middle camera key, the chime cue (tick) and the
sparkle cue right after it, and nextBlinkFromFrame / BLINK.
"""
import argparse, json, os, re

ap = argparse.ArgumentParser()
ap.add_argument("project")
ap.add_argument("--check", required=True)
ap.add_argument("--next")
ap.add_argument("--scene", default="S08_Tahap")
a = ap.parse_args()

proj = a.project.rstrip("/\\")
words = json.load(open(os.path.join(proj, "public/audio/narration-words.json"), encoding="utf8"))
norm = [re.sub(r"[^a-z0-9]", "", w["text"].lower()) for w in words]

def last(phrase):
    p = phrase.lower().split()
    hits = [i for i in range(len(norm)) if norm[i : i + len(p)] == p]
    if not hits:
        raise SystemExit(f"'{phrase}' not found in narration-words.json")
    return hits[-1]

check = last(a.check)
nxt = last(a.next) if a.next else min(check + 4, len(norm) - 1)
data = os.path.join(proj, "scripts/episode-data.py")
if not os.path.exists(data):
    data = os.path.join(proj, "scripts/build-production-spec.mjs")
s = open(data, encoding="utf8").read()
sc = re.escape(a.scene)
s, n1 = re.subn(rf'(id: "{sc}", first: )\d+', rf"\g<1>{check}", s)
s, n2 = re.subn(rf'(id: "{sc}".*?keys: \[\["\+0", [^\]]*\], \[)\d+', rf"\g<1>{nxt}", s, flags=re.S)
s, n3 = re.subn(r'cue\("chime", \d+(?=, "accentHi"\),[^\n]*\n\s*cue\("sparkle")', f'cue("chime", {check}', s)
s, n4 = re.subn(r'(cue\("chime", \d+, "accentHi"\),[^\n]*\n\s*cue\("sparkle", )\d+', rf"\g<1>{nxt}", s)
s, n5 = re.subn(r"nextBlinkFromFrame: [^,]*,", f"nextBlinkFromFrame: wf({nxt}),", s)
s, n6 = re.subn(r'BLINK = "wf\(\d+\)"', f'BLINK = "wf({nxt})"', s)
open(data, "w", encoding="utf8").write(s)
print(f"{proj}: check={check} ({words[check]['text']}) next={nxt} ({words[nxt]['text']}) "
      f"edits first={n1} key={n2} chime={n3} sparkle={n4} blink={n5 + n6}")
if n1 == 0:
    print(f"WARNING: scene {a.scene} not found in {data}")
