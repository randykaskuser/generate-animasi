import asyncio
import json
import os
import edge_tts

TEXT = """Tahukah kamu kalau dulu bagian tengah Jembatan Ampera di Palembang ini benar-benar bisa terangkat ke atas seperti lift raksasa supaya kapal besar bisa lewat di Sungai Musi?
Jembatan sepanjang seribu seratus tujuh belas meter ini mulai dibangun bulan April 1962 atas gagasan Presiden Soekarno untuk menyatukan kawasan Seberang Ulu dan Seberang Ilir, menggunakan dana pampasan perang Jepang senilai dua setengah juta dolar AS.
Rahasia canggihnya ada di dua menara setinggi enam puluh tiga meter! Di dalamnya terdapat dua bandul pemberat beton seberat masing-masing lima ratus ton yang menarik bentang tengah sepanjang tujuh puluh satu meter ke atas lewat sistem katrol baja.
Namun sejak tahun 1970, mekanisme angkat ini resmi dihentikan karena waktu buka-tutup selama tiga puluh menit bikin lalu lintas darat macet total, hingga akhirnya bandul pemberat dibongkar tahun 1990 demi keamanan struktur.
Setelah sempat berganti warna dari abu-abu ke kuning, sejak tahun 2002 Jembatan Ampera dicat merah menyala lengkap dengan penguatan struktur kabel baja. Menurutmu, jembatan atau bangunan ikonik mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/jembatan_ampera_narasi.mp3"
OUTPUT_SUBTITLES = "content/jembatan-ampera/subtitles.json"
OUTPUT_KINETIC = "content/jembatan-ampera/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "JEMBATAN", "AMPERA", "PALEMBANG", "TERANGKAT", "LIFT", "RAKSASA", "KAPAL", "SUNGAI", "MUSI",
    "SERIBU", "SERATUS", "1962", "SOEKARNO", "SEBERANG", "ULU", "ILIR", "PAMPASAN", "PERANG", "JEPANG",
    "MENARA", "ENAM", "PULUH", "TIGA", "BANDUL", "PEMBERAT", "BETON", "LIMA", "RATUS", "TON",
    "TUJUH", "SATU", "METER", "KATROL", "BAJA", "1970", "DIHENTIKAN", "MACET", "TOTAL", "1990",
    "ABU-ABU", "KUNING", "2002", "MERAH", "MENYALA", "KABEL", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "KALAU", "SUPAYA", "JEMBATAN", "ATAS", "UNTUK", "MENGGUNAKAN", "SENILAI",
    "RAHASIA", "DI", "YANG", "LEWAT", "NAMUN", "KARENA", "BIKIN", "HINGGA",
    "SETELAH", "SEJAK", "LENGKAP", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Jembatan Ampera voiceover with Edge-TTS...", flush=True)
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

    # Build kinetic_subtitles.json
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
