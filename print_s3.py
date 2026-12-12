import json
with open("content/lampu-merah/subtitles.json", "r", encoding="utf-8") as f:
    words = json.load(f)["words"]
for i in range(38, 89):
    w = words[i]
    print(f"{i:2}: {w['text']:18} {w['startFrame']:5}f - {w['endFrame']:5}f ({w['startSec']:5.2f}s)")

