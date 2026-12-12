import json

with open('content/nunggu-viral/subtitles.json', 'r', encoding='utf-8') as f:
    words = json.load(f)['words']

print("Total words:", len(words))
print("Start:", words[0]['text'], words[0]['startFrame'])
print("End:", words[-1]['text'], words[-1]['endFrame'])

anchors = [
    'Pernahkah',
    'Warga',
    'Jawabannya',
    'Hingga',
    'Namun',
    'Sampai',
    'Seketika',
    'Malam',
    'Jalan',
    'Sungguh',
    'Pelayanan'
]

for a in anchors:
    matches = [w for w in words if a.lower() in w['text'].lower()]
    for m in matches:
        print(f"{m['text']:<15} : frame {m['startFrame']:<5} ({m['startSec']:.2f}s)")
