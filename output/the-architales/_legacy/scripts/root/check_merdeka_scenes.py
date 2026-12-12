import json

with open("content/gedung-merdeka/subtitles.json", encoding="utf-8") as f:
    d = json.load(f)

words = d["words"]
print("Total words:", len(words))
print("Total frames:", d["durationFrames"])

for i in range(len(words) - 1):
    w = words[i]
    next_w = words[i + 1]
    gap = next_w["startFrame"] - w["endFrame"]
    if w["text"].endswith("."):
        print(f"[{i:3d}] '{w['text']}' end={w['endFrame']} -> '{next_w['text']}' start={next_w['startFrame']} (gap={gap})")
