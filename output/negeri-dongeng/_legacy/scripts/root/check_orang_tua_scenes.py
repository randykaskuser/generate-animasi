import json

with open("content/orang-tua/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]
print(f"Total words: {len(words)}")
print(f"Total duration: {data['totalDurationSec']}s ({data['totalFrames']} frames)")

# Print word intervals every 20 words to see narrative progression
for i in range(0, len(words), 20):
    w = words[i]
    print(f"[{w['startFrame']:4d}f / {w['startSec']:5.1f}s] word {i:3d}: {w['text']}")

print(f"Final word: [{words[-1]['startFrame']:4d}f / {words[-1]['startSec']:5.1f}s] {words[-1]['text']}")
