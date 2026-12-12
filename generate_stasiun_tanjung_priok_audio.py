import asyncio
import json
import os
import edge_tts

TEXT = """Tahukah kamu kalau di pesisir utara Jakarta berdiri salah satu stasiun kereta api termegah di Asia Tenggara pada masanya yang punya bunker rahasia di bawah tanah? Inilah Stasiun Tanjung Priok, mahakarya bergaya Art Deco yang mulai dibangun tahun 1914 dan diresmikan tahun 1925 untuk menghubungkan pelabuhan utama Hindia Belanda.
Membangun istana kereta sebesar ini di atas tanah rawa pesisir pantai jelas bukan perkara mudah! Arsitek C.W. Koch bersama ribuan pekerja harus menanam hampir empat ribu tiang pancang kayu dan beton jauh ke dalam lumpur rawa menggunakan mesin uap agar gedung raksasa ini tidak ambles.
Di bagian peronnya, terbentang atap baja lengkung raksasa atau overkapping tanpa tiang tengah yang menaungi delapan jalur rel sekaligus, sekaligus menjadi saksi melajunya kereta listrik pertama di Indonesia pada tahun 1925.
Lebih mengejutkan lagi, tepat di bawah lantai utamanya tersembunyi ruang bunker beton bertulang yang dulunya berfungsi sebagai gudang logistik darurat sekaligus tempat perlindungan rahasia di dekat kawasan pelabuhan.
Setelah sempat terbengkalai, PT KAI melakukan pemugaran besar-besaran sebagai bangunan cagar budaya hingga kembali megah melayani penumpang KRL masa kini. Menurutmu, stasiun atau bangunan bersejarah mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/stasiun_tanjung_priok_narasi.mp3"
OUTPUT_SUBTITLES = "content/stasiun-tanjung-priok/subtitles.json"
OUTPUT_KINETIC = "content/stasiun-tanjung-priok/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "PESISIR", "JAKARTA", "STASIUN", "TERMEGAH", "ASIA", "TENGGARA", "BUNKER", "RAHASIA",
    "TANJUNG", "PRIOK", "MAHAKARYA", "ART", "DECO", "1914", "1925", "PELABUHAN", "HINDIA", "BELANDA",
    "RAWA", "KOCH", "EMPAT", "RIBU", "TIANG", "PANCANG", "KAYU", "LUMPUR", "MESIN", "UAP", "AMBLES",
    "BAJA", "LENGKUNG", "OVERKAPPING", "DELAPAN", "JALUR", "KERETA", "LISTRIK", "PERTAMA",
    "BETON", "LOGISTIK", "PERLINDUNGAN", "KAI", "PEMUGARAN", "CAGAR", "BUDAYA", "KRL", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "KALAU", "YANG", "INILAH", "DAN", "UNTUK", "MEMBANGUN", "ARSITEK",
    "HARUS", "JAUH", "AGAR", "DI", "SEKALIGUS", "LEBIH", "TEPAT",
    "SETELAH", "SEBAGAI", "HINGGA", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Stasiun Tanjung Priok voiceover with Edge-TTS...", flush=True)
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
