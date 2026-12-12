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
        "Berdiri agung sejak abad kedelapan belas di jantung Yogyakarta, Keraton "
        "Ngayogyakarta Hadiningrat menyimpan kearifan teknik bangunan Jawa tingkat "
        "tinggi yang berpusat pada pendopo megah Bangsal Kencono."
    ),
    (
        "Mulai dibangun tahun 1755 oleh arsitek sekaligus raja Sri Sultan "
        "Hamengkubuwono Pertama, tata letak keraton mengikuti sumbu filosofis lurus "
        "yang menyatukan Gunung Merapi, Tugu Golong-Gilig, Keraton, hingga Pantai "
        "Parangtritis."
    ),
    (
        "Pendopo utama Bangsal Kencono mengandalkan atap joglo dengan struktur kayu "
        "jati bertingkat atau tumpang sari yang mengunci beban atap secara seimbang ke "
        "empat tiang utama sokoguru berukir indah."
    ),
    (
        "Seluruh konstruksinya disambung memakai pasak kayu dan sistem bongkar pasang "
        "tanpa paku logam. Saat gempa besar Yogyakarta mengguncang, sambungan tersebut "
        "bergoyang lentur menyerap energi getaran agar rangka jati tidak patah."
    ),
    (
        "Selain tahan gempa, pelataran berlapis pasir halus serta jaringan saluran "
        "drainase batu bawah tanah dirancang cermat mengalirkan derasnya air hujan "
        "tropis sehingga kawasan istana tetap bebas banjir."
    ),
    (
        "Hingga kini, tim konservasi rutin memugar ukiran prada emas, menjaga keawetan "
        "tiang kayu jati tua, serta merawat struktur tumpang sari agar warisan "
        "arsitektur Kesultanan Yogyakarta ini tetap lestari."
    ),
]

HIGHLIGHT_WORDS = {
    "yogyakarta",
    "keraton",
    "bangsal",
    "kencono",
    "1755",
    "hamengkubuwono",
    "sumbu",
    "filosofis",
    "merapi",
    "tugu",
    "golong-gilig",
    "parangtritis",
    "joglo",
    "jati",
    "tumpang",
    "sari",
    "sokoguru",
    "pasak",
    "kayu",
    "paku",
    "gempa",
    "lentur",
    "drainase",
    "banjir",
    "ukiran",
    "prada",
    "emas",
    "lestari",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "keraton_yogya_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "keraton-yogyakarta", "subtitles.json")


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
