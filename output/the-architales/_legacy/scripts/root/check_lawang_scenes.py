import json

with open("content/lawang-sewu/subtitles.json", "r", encoding="utf-8") as f:
    words = json.load(f)["words"]

targets = [
    "abad?", "1904.", "tinggi.", "kita!", "meter.", "ganda.", "listrik!", "nusantara.", "menyeluruh.", "indonesia.", "komentar!"
]

for idx, w in enumerate(words):
    t_clean = w["text"].lower().strip(".,?!…")
    for t in targets:
        if t.strip(".,?!…") == t_clean:
            print(f"[{idx:3d}] {w['text']:20s} -> frame {w['endFrame']:4d} ({w['endSec']:5.2f}s)")

