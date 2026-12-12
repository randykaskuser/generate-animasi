import json

with open("content/eurotunnel/subtitles.json", "r", encoding="utf-8") as f:
    words = json.load(f)["words"]

targets = [
    "laut?", "berbahaya.", "dimulai.", "darurat.", "laut!", "muka.", "sentimeter!",
    "terowongan.", "nonstop!", "dunia.", "komentar!"
]

for w in words:
    t_clean = w["text"].lower().strip(".,?!…")
    for t in targets:
        if t.strip(".,?!…") == t_clean:
            print(f"{w['text']:20s} -> frame {w['endFrame']:4d} ({w['endSec']:5.2f}s)")

