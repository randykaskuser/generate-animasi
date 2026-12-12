import asyncio
import json
import os
import edge_tts

TEXT = """Tahukah kamu kalau atap layar ikonik Sydney Opera House di Australia ini dulu hampir gagal dibangun karena bentuk lengkungnya dianggap mustahil dihitung secara matematika? Semuanya bermula tahun 1957 saat arsitek muda Denmark, Jørn Utzon, memenangkan sayembara lewat sketsa tangan sederhana.
Namun saat konstruksi dimulai, para insinyur menghadapi krisis besar selama empat tahun! Karena setiap cangkang punya lengkungan bebas yang berbeda-beda, biaya cetakan betonnya membengkak gila-gilaan dan atapnya terancam runtuh.
Hingga tahun 1961, Jørn Utzon menemukan solusi jenius dari satu bentuk bola raksasa berjari-jari tujuh puluh lima koma dua meter! Dengan memotong seluruh cangkang dari permukaan bola yang sama, ribuan rusuk beton pracetak akhirnya bisa diproduksi massal secara presisi.
Permukaan atapnya kemudian dilapisi lebih dari satu juta ubin keramik khusus buatan Swedia yang disusun membentuk pola chevron, serta dirancang mampu membersihkan debu secara mandiri setiap kali diguyur air hujan.
Kini, setelah renovasi akustik besar-besaran pada ruang konser utamanya dengan panel pemantul suara modern, mahakarya ini berdiri abadi di tepi Pelabuhan Sydney. Menurutmu, keajaiban arsitektur dunia mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/sydney_opera_house_narasi.mp3"
OUTPUT_SUBTITLES = "content/sydney-opera-house/subtitles.json"
OUTPUT_KINETIC = "content/sydney-opera-house/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "SYDNEY", "OPERA", "HOUSE", "AUSTRALIA", "GAGAL", "MUSTAHIL", "MATEMATIKA",
    "1957", "DENMARK", "JØRN", "UTZON", "SAYEMBARA", "SKETSA",
    "KRISIS", "EMPAT", "TAHUN", "CANGKANG", "BETONNYA", "RUNTUH",
    "1961", "SOLUSI", "JENIUS", "BOLA", "RAKSASA", "TUJUH", "PULUH", "LIMA", "METER",
    "RIBUAN", "RUSUK", "PRACETAK", "PRESISI", "SATU", "JUTA", "UBIN", "KERAMIK", "SWEDIA",
    "CHEVRON", "MANDIRI", "HUJAN", "RENOVASI", "AKUSTIK", "KONSER", "MAHAKARYA", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "KALAU", "KARENA", "SEMUANYA", "SAAT", "MEMENANGKAN", "NAMUN", "PARA",
    "BIAYA", "HINGGA", "DARI", "DENGAN", "RIBUAN", "PERMUKAAN", "YANG",
    "SERTA", "SETIAP", "KINI", "MAHAKARYA", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Sydney Opera House voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+0%",
        pitch="-1Hz",
        boundary="WordBoundary"
    )

    words = []
    audio_data = bytearray()

    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            start_sec = event["offset"] / 10_000_000
            end_sec = start_sec + (event["duration"] / 10_000_000)
            words.append({
                "text": event["text"],
                "startFrame": round(start_sec * 30),
                "endFrame": round(end_sec * 30),
                "startSec": round(start_sec, 3),
                "endSec": round(end_sec, 3)
            })

    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)

    total_duration = words[-1]["endSec"] if words else 0.0
    total_frames = round(total_duration * 30) + 30

    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump({
            "words": words,
            "totalWords": len(words),
            "durationSec": total_duration,
            "durationFrames": total_frames
        }, f, indent=2, ensure_ascii=False)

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

    for i in range(len(phrases) - 1):
        next_start = phrases[i + 1]["startFrame"]
        if phrases[i]["endFrame"] < next_start:
            phrases[i]["endFrame"] = min(phrases[i]["endFrame"] + 3, next_start)

    with open(OUTPUT_KINETIC, "w", encoding="utf-8") as f:
        json.dump(phrases, f, indent=2, ensure_ascii=False)

    print(f"Done! Audio: {len(audio_data)} bytes, {len(words)} words, {total_duration:.2f}s ({total_frames} frames), {len(phrases)} kinetic chunks", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
