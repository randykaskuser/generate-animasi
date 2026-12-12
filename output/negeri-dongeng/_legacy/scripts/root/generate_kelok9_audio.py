import asyncio
import json
import os
import edge_tts

TEXT = """Tahukah kamu kalau di antara dua cagar alam Sumatera Barat berdiri jalan layang berkelok yang menembus jurang sedalam lima puluh delapan meter? Dahulu jalur Kelok Sembilan warisan Belanda tahun 1908 di Lima Puluh Kota ini begitu sempit dan berkelok ekstrem, hingga sering macet parah serta rawan longsor.
Untuk mengatasi kemacetan jalur penghubung Sumatera Barat dan Riau tersebut, dibangunlah jembatan layang megah sepanjang dua koma lima kilometer yang diresmikan tahun 2013. Tantangan terberatnya adalah mengecor deretan tiang pilar beton raksasa setinggi lima puluh delapan meter langsung dari dasar jurang terjal.
Agar tidak merusak hutan lindung cagar alam tepat di bawahnya, para insinyur Indonesia menerapkan teknologi gelagar kotak beton prategang atau box girder yang dicor bertahap mengikuti lengkungan lembah. Metode kantilever berimbang ini membuat badan jembatan bisa melayang di udara tanpa perancah berat menyentuh lantai hutan.
Kini setelah beroperasi penuh, pemeliharaan rutin terus dilakukan mulai dari inspeksi berkala struktur box girder dan bantalan ekspansi di setiap tikungan melengkung, hingga penguatan saluran drainase lereng bukit agar jalan layang tetap kokoh menopang ribuan kendaraan berat setiap hari.
Menjadi mahakarya rekayasa anak bangsa yang menyatu harmonis dengan alam Bukit Barisan, Jembatan Kelok Sembilan terus memperlancar urat nadi ekonomi Sumatra. Menurutmu, infrastruktur kebanggaan Indonesia mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/kelok_9_narasi.mp3"
OUTPUT_SUBTITLES = "content/kelok-9/subtitles.json"
OUTPUT_KINETIC = "content/kelok-9/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "KELOK", "SEMBILAN", "SUMATERA", "BARAT", "CAGAR", "ALAM", "LAYANG", "JURANG", "58", "LIMA", "PULUH", "DELAPAN", "METER",
    "BELANDA", "1908", "SEMPIT", "MACET", "LONGSOR", "KOTA",
    "FLYOVER", "DUA", "KOMA", "KILOMETER", "2013", "PILAR", "BETON", "RAKSASA", "TERJAL",
    "HUTAN", "LINDUNG", "BOX", "GIRDER", "PRATEGANG", "GELAGAR", "KOTAK", "KANTILEVER", "MELAYANG",
    "PEMELIHARAAN", "INSPEKSI", "BANTALAN", "EKSPANSI", "DRAINASE", "KOKOH",
    "MAHAKARYA", "BUKIT", "BARISAN", "EKONOMI", "SUMATRA", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "KALAU", "YANG", "DAHULU", "HINGGA", "UNTUK", "YANG", "TANTANGAN", "LANGSUNG",
    "AGAR", "PARA", "ATAU", "METODE", "TANPA", "KINI", "MULAI", "HINGGA", "MENJADI", "TERUS", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Jembatan Kelok 9 voiceover with Edge-TTS...", flush=True)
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
