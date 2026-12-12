import asyncio
import json
import os
import edge_tts

TEXT = """Tahukah kamu kalau demi membangun satu bendungan raksasa di Mesir, dunia pernah harus memotong dan memindahkan kuil batu kuno seberat ribuan ton ke atas bukit? Inilah Bendungan Aswan yang dibangun tahun 1960 hingga 1970 untuk mengendalikan banjir tahunan Sungai Nil yang kerap menghancurkan lahan pertanian, sekaligus membangkitkan listrik raksasa bagi seluruh Mesir.
Dengan tinggi seratus sebelas meter dan membentang selebar tiga koma delapan kilometer, bendungan ini tidak memakai dinding beton tipis melainkan teknik rock-fill dam. Insinyur menimbun puluhan juta meter kubik batu granit dan pasir gurun, lalu menguncinya dengan inti tanah liat kedap air tepat di tengah agar tekanan air Sungai Nil tidak pernah bisa menembus.
Namun terbentuknya waduk raksasa Danau Nasser membawa ancaman besar: air bahnya akan menenggelamkan Kuil Abu Simbel berusia tiga ribu tahun! UNESCO pun melancarkan operasi penyelamatan ekstrem dengan menggergaji patung raksasa Firaun Ramses menjadi lebih dari seribu blok batu berat, lalu mengangkatnya enam puluh lima meter ke dataran lebih tinggi.
Hasilnya luar biasa! Air Danau Nasser kini tersimpan rapi untuk mengairi jutaan hektar pertanian gurun saat musim kemarau, turbin raksasanya memasok listrik bagi jutaan rumah warga Mesir, sementara Kuil Abu Simbel tetap berdiri utuh menyelamatkan warisan peradaban kuno.
Bendungan Aswan membuktikan bagaimana rekayasa teknik modern mampu berjalan beriringan dengan pelestarian sejarah manusia. Menurutmu, keajaiban rekayasa dunia mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/bendungan_aswan_narasi.mp3"
OUTPUT_SUBTITLES = "content/bendungan-aswan/subtitles.json"
OUTPUT_KINETIC = "content/bendungan-aswan/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "BENDUNGAN", "ASWAN", "MESIR", "KUIL", "ABU", "SIMBEL", "RIBUAN", "TON", "1960", "1970",
    "BANJIR", "SUNGAI", "NIL", "PERTANIAN", "LISTRIK", "RAKSASA",
    "SERATUS", "SEBELAS", "METER", "KOMA", "KILOMETER", "ROCK-FILL", "GRANIT", "INTI", "TANAH", "LIAT", "KEDAP", "AIR",
    "DANAU", "NASSER", "TENGGELAM", "UNESCO", "EKSTREM", "MENGGERGAJI", "RAMSES", "SERIBU", "BLOK", "ENAM", "PULUH", "LIMA",
    "TURBIN", "WARISAN", "KUNO", "PELESTARIAN", "ARCHITALES"
}

BREAK_BEFORE_WORDS = {
    "KALAU", "DUNIA", "INILAH", "UNTUK", "SEKALIGUS",
    "DENGAN", "BENDUNGAN", "INSINYUR", "LALU", "AGAR",
    "NAMUN", "AIR", "UNESCO", "HASILNYA", "TURBIN", "SEMENTARA",
    "MEMBUKTIKAN", "MENURUTMU"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Bendungan Aswan voiceover with Edge-TTS...", flush=True)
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
