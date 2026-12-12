import json

with open("content/orang-tua/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

for w in data["words"][:30]:
    print(w)
