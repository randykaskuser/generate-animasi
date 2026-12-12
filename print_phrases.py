import json
with open("content/terowongan-sasaksaat/kinetic_subtitles.json", "r", encoding="utf-8") as f:
    phrases = json.load(f)

for i, p in enumerate(phrases):
    print(f"{i:2}: [{p['startFrame']:4}f - {p['endFrame']:4}f] {p['text']}")

