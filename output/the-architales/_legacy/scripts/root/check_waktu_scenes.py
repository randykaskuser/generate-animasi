import json

with open("content/waktu-dewasa/subtitles.json", "r", encoding="utf-8") as f:
    words = json.load(f)["words"]

targets = [
    "permisi?", "lapangan.", "hari.", "raya.", "fajar.", "waktu.", "desember.", "menua.", "kerja.", "menjalannya.", "ini."
]

for idx, w in enumerate(words):
    t_clean = w["text"].lower().strip(".,?!…")
    for t in targets:
        if t.strip(".,?!…") == t_clean:
            print(f"[{idx:3d}] {w['text']:20s} -> frame {w['endFrame']:4d} ({w['endSec']:5.2f}s)")

