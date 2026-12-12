import json

with open("content/candi-borobudur/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]

# Grouping words into punchy kinetic phrases
phrases = []
i = 0
n = len(words)

# Priority keywords for emphasis
EMPHASIS_KEYWORDS = {
    "BOROBUDUR", "ANGKOR", "NOTRE", "BUDDHA", "TERBESAR", "GILANYA",
    "SEMEN", "KOKOH", "ANDESIT", "PURUS", "PUZZLE", "LEGO",
    "KAMADHATU", "RUPADHATU", "ARUPADHATU", "STUPA", "HILANG",
    "MERAPI", "HUTAN", "1814", "UNESCO", "ABADI", "MISTERI"
}

def clean_word(w):
    return w.strip(".,!?:;\"'()…")

# Hand-crafted clean chunking based on semantic pauses
# Let's write an intelligent chunker:
curr_chunk = []
curr_start = None

for w in words:
    raw_text = clean_word(w["text"]).upper()
    if not curr_chunk:
        curr_start = w["startFrame"]
    
    curr_chunk.append((raw_text, w["endFrame"]))
    
    # Break chunk if reaches 2-4 words or punctuation in original text
    orig = w["text"]
    has_punct = any(p in orig for p in [".", ",", "!", "?", "…", ":"])
    
    if len(curr_chunk) >= 3 or (len(curr_chunk) >= 2 and has_punct) or (len(curr_chunk) >= 4):
        phrase_text = " ".join([c[0] for c in curr_chunk])
        end_frame = curr_chunk[-1][1]
        
        has_emph = any(k in phrase_text for k in EMPHASIS_KEYWORDS)
        phrases.append({
            "text": phrase_text,
            "startFrame": curr_start,
            "endFrame": end_frame,
            "emphasis": has_emph
        })
        curr_chunk = []

if curr_chunk:
    phrase_text = " ".join([c[0] for c in curr_chunk])
    end_frame = curr_chunk[-1][1]
    has_emph = any(k in phrase_text for k in EMPHASIS_KEYWORDS)
    phrases.append({
        "text": phrase_text,
        "startFrame": curr_start,
        "endFrame": end_frame,
        "emphasis": has_emph
    })

# Add small bridge so subtitles don't flicker between consecutive phrases
for idx in range(len(phrases) - 1):
    gap = phrases[idx + 1]["startFrame"] - phrases[idx]["endFrame"]
    if 0 < gap <= 4:
        phrases[idx]["endFrame"] = phrases[idx + 1]["startFrame"]

with open("content/candi-borobudur/kinetic_subtitles.json", "w", encoding="utf-8") as f:
    json.dump(phrases, f, indent=2, ensure_ascii=False)

print(f"Generated {len(phrases)} kinetic phrases.")
for p in phrases[:8]:
    print(p)

