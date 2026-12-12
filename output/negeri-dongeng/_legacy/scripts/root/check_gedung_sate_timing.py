import json

with open("content/gedung-sate/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]
print("Sentence timing check:")
current = []
for i in range(len(words)):
    w = words[i]
    current.append(w["text"])
    gap = 0
    if i < len(words) - 1:
        gap = words[i+1]["startFrame"] - w["endFrame"]
    if gap > 10 or i == len(words) - 1:
        sf = words[i - len(current) + 1]["startFrame"]
        ef = w["endFrame"]
        print(f"[{sf:4d}f - {ef:4d}f | {sf/30:4.1f}s - {ef/30:4.1f}s] {' '.join(current)}")
        current = []
