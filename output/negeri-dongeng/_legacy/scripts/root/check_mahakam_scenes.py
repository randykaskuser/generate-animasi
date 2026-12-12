import json

with open('content/jembatan-mahakam/subtitles.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

words = data['words']

markers = [
    ("Scene 1 End", "Indonesia"),
    ("Scene 2 End", "deras"),
    ("Scene 3 End", "melintas"),
    ("Scene 4 End", "lintas"),
    ("Scene 5 End", "komentar")
]

for label, tgt in markers:
    for idx, w in enumerate(words):
        c = w['text'].strip('.,!?:;"\'()…—')
        if c.lower() == tgt.lower():
            next_word = words[idx + 1] if idx + 1 < len(words) else None
            print(f"{label} ({tgt}): Word endFrame={w['endFrame']} ({w['endSec']}s), Next startFrame={next_word['startFrame'] if next_word else 'EOF'} ({next_word['startSec'] if next_word else 'EOF'}s)")
