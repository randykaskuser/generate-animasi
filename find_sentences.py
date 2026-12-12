import json

with open("content/orang-tua/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]

current_sentence = []
for i, w in enumerate(words):
    current_sentence.append(w['text'])
    if any(w['text'].endswith(p) for p in ['.', '?', '!']):
        text = " ".join(current_sentence)
        print(f"[{w['endFrame']:4d}f / {w['endSec']:5.1f}s] {text}")
        current_sentence = []
