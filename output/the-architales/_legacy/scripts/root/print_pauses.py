import json

with open("content/orang-tua/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]
print("Sentence/Clause segments based on pauses:")
current = []
for i in range(len(words)):
    w = words[i]
    current.append(w["text"])
    gap = 0
    if i < len(words) - 1:
        gap = words[i+1]["startFrame"] - w["endFrame"]
    if gap > 12 or i == len(words) - 1:
        start_f = words[i - len(current) + 1]["startFrame"]
        end_f = w["endFrame"]
        print(f"[{start_f:4d}f - {end_f:4d}f | {start_f/30:4.1f}s - {end_f/30:4.1f}s] {' '.join(current)}")
        current = []
