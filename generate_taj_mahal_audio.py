import asyncio
import json
import os
import edge_tts

TEXT = """Tahukah kamu kalau keempat menara Taj Mahal di Agra, India, ternyata sengaja dibangun sedikit miring keluar demi menyelamatkan kubah utamanya dari gempa bumi? Mahakarya marmer putih Makrana ini dibangun oleh Kaisar Shah Jahan pada tahun 1632 hingga 1653 dengan mengerahkan lebih dari dua puluh ribu pekerja dan seribu gajah!
Rahasia pertamanya tersembunyi di bawah tanah! Karena berdiri di tepi Sungai Yamuna yang tanahnya lembek, para insinyur menanam deretan fondasi sumur bata dan kayu raksasa jauh ke dalam lumpur agar kelembapan sungai menjaga struktur kayunya tetap kokoh dan istana ini tidak pernah amblas!
Tak kalah jenius, keempat menara luar di sudut bangunannya juga sengaja dibangun sedikit miring ke arah luar! Desain cerdas ini memastikan jika gempa bumi dahsyat mengguncang, menara-menara tersebut akan roboh menjauh keluar sehingga tidak menimpa kubah utama di tengah!
Memasuki era modern, asap polusi udara perlahan membuat marmer putih Taj Mahal tampak menguning kusam. Untuk membersihkannya tanpa bahan kimia keras, para ahli mengoleskan masker lumpur tradisional Multani Mitti ke seluruh dinding marmer guna menyerap kerak polusi hingga kembali berkilau!
Perpaduan teknik fondasi sumur kuno, perhitungan anti-gempa, dan perawatan modern inilah yang menjaga Taj Mahal tetap berdiri megah hingga kini. Menurutmu, bangunan bersejarah dunia mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/taj_mahal_narasi.mp3"
OUTPUT_SUBTITLES = "content/taj-mahal/subtitles.json"
OUTPUT_KINETIC = "content/taj-mahal/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "TAJ", "MAHAL", "AGRA", "INDIA", "MENARA", "MIRING", "KELUAR", "KUBAH", "GEMPA", "BUMI",
    "MARMER", "PUTIH", "MAKRANA", "SHAH", "JAHAN", "1632", "1653", "DUA", "PULUH", "RIBU", "PEKERJA", "SERIBU", "GAJAH",
    "FONDASI", "SUMUR", "BATA", "KAYU", "YAMUNA", "LUMPUR", "KOKOH", "AMBLES",
    "JENIUS", "ROBOH", "MENJAUH", "MENIMPA",
    "MODERN", "POLUSI", "UDARA", "MENGUNING", "MULTANI", "MITTI", "BERKILAU", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "KALAU", "TERNYATA", "DEMI", "MAHAKARYA", "OLEH", "DENGAN",
    "RAHASIA", "KARENA", "PARA", "JAUH", "AGAR", "DAN",
    "TAK", "JIKA", "SEHINGGA", "MEMASUKI", "UNTUK", "GUNA", "HINGGA",
    "PERPADUAN", "YANG", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Taj Mahal voiceover with Edge-TTS...", flush=True)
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
