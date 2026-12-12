import asyncio
import json
import os
import edge_tts

TEXT = """Siap, kali ini kita bedah Jembatan Mahakam di Samarinda! Gimana caranya para insinyur tahun delapan puluhan membangun jembatan pertama yang membelah salah satu sungai terdalam dan terlebar di Indonesia?
Sebelum jembatan ini berdiri, Sungai Mahakam yang lebarnya mencapai ratusan meter jadi pemisah utama antara kawasan Samarinda Kota dan Samarinda Seberang. Warga dan angkutan barang harus bergantung penuh pada kapal feri dan perahu penyeberangan, yang sering kali antre panjang dan terhambat saat arus sungai sedang deras.
Proyek ambisius ini akhirnya mulai dibangun pada tahun 1982. Tantangan terbesarnya ada di bawah air: Sungai Mahakam punya kedalaman ekstrem dan arus deras. Para insinyur harus menanam tiang pancang baja dan pilar beton raksasa jauh menembus dasar sungai berlumpur. Sementara untuk bentang tengahnya, digunakan struktur rangka baja melengkung sepanjang 400 meter agar tetap ringan namun kokoh, sekaligus memberi ruang tinggi di bawahnya supaya kapal tongkang batu bara raksasa tetap bisa melintas.
Jembatan ini resmi dibuka pada tahun 1986 dan langsung mengubah wajah ekonomi Kalimantan Timur. Namun seiring padatnya lalu lintas kapal tongkang raksasa, pilar Jembatan Mahakam tercatat sudah lebih dari dua puluh kali tertabrak kapal! Akibatnya, jembatan ini beberapa kali menjalani renovasi besar, penguatan struktur rangka baja, hingga pemasangan fender pelindung pilar ekstra tebal. Karena volume kendaraan makin padat, pemerintah akhirnya membangun jembatan kembar tepat di sebelahnya, yaitu Jembatan Mahakam Empat yang diresmikan tahun 2020 untuk membagi beban lalu lintas.
Warga Kaltim mana suaranya? Kira-kira infrastruktur kebanggaan Kalimantan atau daerah mana lagi nih yang wajib kita bedah di Architales? Tulis di kolom komentar!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/jembatan_mahakam_narasi.mp3"
OUTPUT_SUBTITLES = "content/jembatan-mahakam/subtitles.json"
OUTPUT_KINETIC = "content/jembatan-mahakam/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "MAHAKAM", "SAMARINDA", "DELAPAN", "PULUHAN", "TERDALAM", "TERLEBAR", "INDONESIA",
    "SEBERANG", "KOTA", "FERI", "PENYEBERANGAN", "ARUS", "DERAS",
    "1982", "TIANG", "PANCANG", "PILAR", "BETON", "LUMPUR", "RANGKA", "BAJA", "400", "METER", "TONGKANG", "BATU", "BARA",
    "1986", "EKONOMI", "TERTABRAK", "KAPAL", "RENOVASI", "FENDER", "PELINDUNG", "EMPAT", "2020", "LALU", "LINTAS",
    "KALTIM", "ARCHITALES", "KOMENTAR"
}

BREAK_BEFORE_WORDS = {
    "KALI", "GIMANA", "YANG", "DI", "SEBELUM", "WARGA", "DAN",
    "PROYEK", "TANTANGAN", "PARA", "SEMENTARA", "AGAR", "SEKALIGUS", "SUPAYA",
    "JEMBATAN", "NAMUN", "AKIBATNYA", "KARENA", "YAITU", "UNTUK",
    "WARGA", "KIRA-KIRA", "TULIS"
}

PREPOSITIONS = {"DI", "KE", "DARI", "DAN", "YANG", "PUN", "PADA", "UNTUK", "ATAS", "BAWAH", "OLEH", "DENGAN", "SERTA", "ADA", "INI", "ITU"}

def clean_word(w):
    return w.strip(".,!?:;\"'()…—")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Jembatan Mahakam voiceover with Edge-TTS...", flush=True)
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
