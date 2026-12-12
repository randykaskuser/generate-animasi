import json

with open("content/mahakarya-kuno/subtitles.json", "r", encoding="utf-8") as f:
    data = json.load(f)

words = data["words"]

EMPHASIS_KEYWORDS = {
    "DEREK", "RAKSASA", "KOMPUTER", "DIESEL", "PURBA", "MAHAKARYA", "GARUK",
    "PIRAMIDA", "GIZA", "MESIR", "2,3", "JUTA", "BALOK", "PULUHAN", "TON",
    "UTARA", "SEJATI", "PRESISI", "SEMPURNA", "BINTANG", "BAYANGAN",
    "KAILASA", "INDIA", "DIPAHAT", "GUNUNG", "UTUH", "200.000", "PUNCAK",
    "RUSAK", "BETON", "ROMAWI", "PANTHEON", "ROMA", "2.000", "TAHUN",
    "VULKANIK", "KAPUR", "RETAK", "MENYEMBUHKAN", "SENDIRI", "NENEK", "MOYANG",
    "KECERDASAN", "SAINS", "MELAMPAUI", "ZAMAN", "MERINDING", "KOMENTAR"
}

BREAK_BEFORE_WORDS = {
    "PERTAMA", "KEDUA", "KETIGA", "NENEK", "MENURUT", "SISI-SISINYA", "BANGUNAN", "DUA", "SALAH", "KUBAH", "KERENNYA", "TULIS"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…")

phrases = []
curr_chunk = []
curr_start = None

for idx, w in enumerate(words):
    raw_text = clean_word(w["text"]).upper()
    next_word = words[idx + 1] if idx + 1 < len(words) else None
    
    # Don't end a chunk on a preposition if we can avoid it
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
    
    # Check if next word is an isolated short word (like YA or UTUH)
    next_after = words[idx + 2] if idx + 2 < len(words) else None
    gap_after_next = (next_after["startFrame"] - next_word["endFrame"]) if (next_word and next_after) else 999
    
    should_break = False
    
    # If currently at 2-3 words and this word is NOT a preposition
    if raw_text not in PREPOSITIONS:
        if len(curr_chunk) >= 4:
            should_break = True
        elif len(curr_chunk) >= 2 and gap_to_next >= 8:
            should_break = True
        elif len(curr_chunk) >= 3 and gap_to_next >= 4:
            should_break = True
        elif next_raw in BREAK_BEFORE_WORDS:
            should_break = True

    # If next word would be orphaned at the end of a sentence
    if should_break and next_word and gap_after_next >= 8 and len(curr_chunk) < 4:
        # Don't break yet, take that single word in this chunk
        pass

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

# Merge any trailing 1-word chunk into previous chunk
merged_phrases = []
for p in phrases:
    words_in_p = p["text"].split()
    if len(words_in_p) == 1 and merged_phrases and (p["startFrame"] - merged_phrases[-1]["endFrame"] <= 8):
        merged_phrases[-1]["text"] += " " + p["text"]
        merged_phrases[-1]["endFrame"] = p["endFrame"]
        merged_phrases[-1]["emphasis"] = merged_phrases[-1]["emphasis"] or p["emphasis"]
    else:
        merged_phrases.append(p)

phrases = merged_phrases

# Add small bridge so subtitles don't flicker between consecutive phrases if gap is tiny
for idx in range(len(phrases) - 1):
    gap = phrases[idx + 1]["startFrame"] - phrases[idx]["endFrame"]
    if 0 < gap <= 4:
        phrases[idx]["endFrame"] = phrases[idx + 1]["startFrame"]

with open("content/mahakarya-kuno/kinetic_subtitles.json", "w", encoding="utf-8") as f:
    json.dump(phrases, f, indent=2, ensure_ascii=False)

print(f"Generated {len(phrases)} refined kinetic phrases.")
for p in phrases[-8:]:
    print(p)
