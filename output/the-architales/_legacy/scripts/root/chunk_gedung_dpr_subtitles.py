import json

with open("content/gedung-dpr/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]

EMPHASIS_KEYWORDS = {
    "GEDUNG", "DPR", "KEDAP", "SUARA", "DIBOBOL", "DEMO", "CETAK", "BIRU", "RAHASIA",
    "NUSANTARA", "KURA-KURA", "1965", "SOEKARNO", "SOEJOEDI", "KEPAKAN", "SAYAP",
    "BURUNG", "KEBEBASAN", "CANGKANG", "BETON", "SUPER", "TEBAL", "TEMBAGA",
    "PANEL", "AKUSTIK", "PEREDAM", "GEMA", "MIKROFON", "MEMBLOKIR", "KEBISINGAN",
    "TATA", "LETAK", "JAUH", "GERBANG", "RENOVASI", "PAGAR", "BAJA", "PERIMETER",
    "OBJEK", "VITAL", "SENYAP", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "TERNYATA", "GEDUNG", "AWALNYA", "NAH", "DITAMBAH", "KEDUA", "SETELAH", "JADI", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SAAT", "SERTA", "SIH", "ADA", "INI"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

phrases = []
curr_chunk = []
curr_start = None

for idx, w in enumerate(words):
    raw_text = clean_word(w["text"]).upper()
    next_word = words[idx + 1] if idx + 1 < len(words) else None
    
    if curr_chunk and raw_text in BREAK_BEFORE_WORDS:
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
        curr_start = None

    if not curr_chunk:
        curr_start = w["startFrame"]
    
    curr_chunk.append((raw_text, w["endFrame"]))
    
    gap_to_next = (next_word["startFrame"] - w["endFrame"]) if next_word else 999
    next_raw = clean_word(next_word["text"]).upper() if next_word else ""
    
    should_break = False
    
    if raw_text not in PREPOSITIONS:
        if len(curr_chunk) >= 3:
            should_break = True
        elif len(curr_chunk) >= 2 and gap_to_next >= 6:
            should_break = True
        elif next_raw in BREAK_BEFORE_WORDS:
            should_break = True

    if should_break:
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
        curr_start = None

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

# Extend endFrame slightly to prevent flashing
for i in range(len(phrases) - 1):
    next_start = phrases[i + 1]["startFrame"]
    if phrases[i]["endFrame"] < next_start:
        phrases[i]["endFrame"] = min(phrases[i]["endFrame"] + 3, next_start)

with open("content/gedung-dpr/kinetic_subtitles.json", "w", encoding="utf-8") as f:
    json.dump(phrases, f, indent=2, ensure_ascii=False)

print(f"Generated {len(phrases)} kinetic subtitle chunks for Gedung DPR!")
