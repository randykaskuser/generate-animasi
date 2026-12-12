import json

with open("content/lampu-merah/subtitles.json", "r", encoding="utf-8") as f:
    words = json.load(f)["words"]

targets = [
    "Di tempat",
    "Tiba-tiba",
    "Saat langit",
    "Bahkan saat",
    "Tak ada",
    "Kota ini"
]

print(f"Total words: {len(words)}")
for t in targets:
    t_words = t.split()
    for i in range(len(words) - len(t_words) + 1):
        match = True
        for k in range(len(t_words)):
            if t_words[k].lower() not in words[i + k]["text"].lower():
                match = False
                break
        if match:
            w = words[i]
            print(f"{t:15} -> idx {i:3}, startFrame: {w['startFrame']:5}, sec: {w['startSec']:6.2f}s, text: '{w['text']}'")
            break

last_w = words[-1]
print(f"{'END':15} -> idx {len(words)-1:3}, endFrame:   {last_w['endFrame']:5}, sec: {last_w['endSec']:6.2f}s, text: '{last_w['text']}'")

