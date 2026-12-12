import json

with open("content/lawang-sewu/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]

EMPHASIS_KEYWORDS = {
    "LAWANG", "SEWU", "SEMARANG", "NIS", "1904", "1907", "KLINKHAMER", "OUËNDAG", "OUENDAG",
    "PINTU", "SERIBU", "BAWAH", "TANAH", "KOLAM", "AIR", "TERMOSIFON", "VENTILASI", "MENARA",
    "ATAP", "AC", "ALAMI", "KACA", "PATRI", "SCHOUTEN", "DELFT", "PT", "KAI", "RESTORASI",
    "CAGAR", "BUDAYA", "MUSEUM", "KOMENTAR", "LISTRIK", "PANAS", "SEJUK"
}

BREAK_BEFORE_WORDS = {
    "INILAH", "DIRANCANG", "NAMUN", "INSINYUR", "MENGGUNAKAN", "HASILNYA", "KEANGGUNAN", "SEMPAT", "MENGEMBALIKAN", "KIRA-KIRA", "TULIS"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…")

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
        if len(curr_chunk) >= 4:
            should_break = True
        elif len(curr_chunk) >= 2 and gap_to_next >= 8:
            should_break = True
        elif len(curr_chunk) >= 3 and gap_to_next >= 4:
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

# Merge orphan 1-word phrases if too short
merged_phrases = []
for p in phrases:
    words_in_p = p["text"].split()
    if len(words_in_p) == 1 and merged_phrases and (p["startFrame"] - merged_phrases[-1]["endFrame"] <= 8):
        merged_phrases[-1]["text"] += " " + p["text"]
        merged_phrases[-1]["endFrame"] = p["endFrame"]
        merged_phrases[-1]["emphasis"] = merged_phrases[-1]["emphasis"] or p["emphasis"]
    else:
        merged_phrases.append(p)

with open("content/lawang-sewu/kinetic_subtitles.json", "w", encoding="utf-8") as f:
    json.dump(merged_phrases, f, indent=2, ensure_ascii=False)

print(f"Generated {len(merged_phrases)} kinetic subtitle phrases.")
for i in range(min(10, len(merged_phrases))):
    print(f"[{merged_phrases[i]['startFrame']:4d} - {merged_phrases[i]['endFrame']:4d}] {merged_phrases[i]['text']} (emph={merged_phrases[i]['emphasis']})")

