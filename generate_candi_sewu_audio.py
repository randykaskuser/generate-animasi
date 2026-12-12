import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-4%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Berdiri megah di Kabupaten Klaten, Jawa Tengah, Candi Sewu merupakan kompleks "
        "candi Buddha terbesar kedua di Indonesia setelah Borobudur, dengan candi utama "
        "menjulang setinggi tiga puluh meter."
    ),
    (
        "Dibangun pada abad kedelapan Masehi, tepatnya sekitar tahun 782 hingga 792 "
        "Masehi, proyek megah ini dirintis pada era Rakai Panangkaran lalu diperluas "
        "masa Rakai Pikatan sebagai lambang harmoni Mataram Kuno."
    ),
    (
        "Candi ini dirancang memakai tata letak simetris mandala suci. Satu candi induk "
        "berdiri di pusat halaman, dikelilingi empat baris berpola rapi yang seluruhnya "
        "berjumlah dua ratus empat puluh candi perwara."
    ),
    (
        "Tanpa memakai perekat semen sedikit pun, para pemahat menyusun ribuan blok batu "
        "andesit vulkanik memakai sistem pasak dan takik saling mengunci, menciptakan "
        "struktur fleksibel yang mampu meredam getaran gempa bumi."
    ),
    (
        "Ketangguhannya diuji hebat saat gempa tektonik Yogyakarta tahun 2006 "
        "mengguncang kawasan Klaten. Sejumlah candi perwara bergetar keras hingga "
        "merobohkan ratusan susunan blok batu andesit ke pelataran candi."
    ),
    (
        "Tim pelestari cagar budaya kemudian menjalankan pemugaran ekstrem. Ribuan "
        "kepingan batu runtuh dipindai lewat pemetaan tiga dimensi presisi tinggi agar "
        "setiap batu kuno dapat disusun kembali pada posisi asalnya."
    ),
]

HIGHLIGHT_WORDS = {
    "klaten",
    "sewu",
    "buddha",
    "borobudur",
    "tiga",
    "puluh",
    "782",
    "792",
    "panangkaran",
    "pikatan",
    "mataram",
    "simetris",
    "mandala",
    "induk",
    "empat",
    "baris",
    "240",
    "dua",
    "ratus",
    "perwara",
    "semen",
    "andesit",
    "pasak",
    "takik",
    "mengunci",
    "fleksibel",
    "gempa",
    "yogyakarta",
    "2006",
    "pemugaran",
    "dimensi",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "candi_sewu_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "candi-sewu", "subtitles.json")


def get_mp3_duration_seconds(path: str, fallback_seconds: float) -> float:
    try:
        from mutagen.mp3 import MP3

        return float(MP3(path).info.length)
    except Exception:
        pass
    try:
        res = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                path,
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        return float(res.stdout.strip())
    except Exception:
        return fallback_seconds


async def main() -> None:
    os.makedirs(os.path.dirname(OUTPUT_MP3), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_JSON), exist_ok=True)

    communicate = edge_tts.Communicate(
        FULL_TEXT,
        VOICE,
        rate=RATE,
        pitch=PITCH,
        boundary="WordBoundary",
    )

    words = []
    audio_chunks = []

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.append(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            raw_text = chunk["text"]
            clean_key = raw_text.strip(".,!?;:\"'").lower()
            is_emphasis = clean_key in HIGHLIGHT_WORDS or any(
                c.isdigit() for c in clean_key
            )
            start_s = chunk["offset"] / 10_000_000.0
            dur_s = chunk["duration"] / 10_000_000.0
            end_s = start_s + dur_s
            entry = {
                "text": raw_text,
                "startSec": round(start_s, 3),
                "endSec": round(end_s, 3),
                "startFrame": int(round(start_s * FPS)),
                "endFrame": int(round(end_s * FPS)),
            }
            if is_emphasis:
                entry["emphasis"] = True
                entry["color"] = "#facc15"
            words.append(entry)

    with open(OUTPUT_MP3, "wb") as f:
        for c in audio_chunks:
            f.write(c)

    last_end_s = words[-1]["endSec"] if words else 75.0
    total_duration_s = get_mp3_duration_seconds(OUTPUT_MP3, last_end_s + 0.8)
    duration_frames = int(round((total_duration_s + 0.5) * FPS))

    payload = {
        "voice": VOICE,
        "fps": FPS,
        "durationSeconds": round(total_duration_s, 3),
        "durationFrames": duration_frames,
        "text": FULL_TEXT,
        "words": words,
    }

    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(
        f"Generated {OUTPUT_MP3}: {total_duration_s:.2f}s ({duration_frames} frames), "
        f"{len(words)} words"
    )


if __name__ == "__main__":
    asyncio.run(main())
