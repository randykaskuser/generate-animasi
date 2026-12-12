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
        "Malam hari di kamar yang hening, cahaya biru layar ponsel kembali menyala "
        "menerangi wajah yang lelah. Jemari terus menggulir linimasa, diam-diam "
        "membandingkan hidup sendiri dengan pencapaian orang lain."
    ),
    (
        "Seolah hidup baru berarti bila penuh hal luar biasa untuk diunggah. Mulai "
        "dari foto liburan estetik, karier cemerlang di usia muda, hingga deretan "
        "barang tren yang serba mewah."
    ),
    (
        "Tanpa sadar, tekanan batin itu perlahan menumpuk di dalam dada. Banyak anak "
        "muda merasa tertinggal, padahal setiap orang memang berjalan di garis waktu "
        "yang berbeda-beda."
    ),
    (
        "Akhirnya ponsel itu diletakkan terbalik agar pikiran bisa bernapas lega. Tirai "
        "jendela dibuka perlahan, membiarkan hangat cahaya mentari pagi masuk "
        "menggantikan bising notifikasi yang melelahkan."
    ),
    (
        "Di meja makan yang sederhana, tawa keluarga dan sepiring nasi hangat terasa "
        "begitu menenangkan. Cukup makan, badan sehat, dan saling menguatkan ternyata "
        "menghadirkan rasa aman yang tulus."
    ),
    (
        "Kita sering lupa bahwa hidup yang tenang, tidur nyenyak tanpa cemas, dan "
        "rukun bersama keluarga sebenarnya adalah kemewahan sejati yang diam-diam "
        "diimpikan banyak orang di luar sana."
    ),
]

HIGHLIGHT_WORDS = {
    "biru",
    "ponsel",
    "linimasa",
    "membandingkan",
    "pencapaian",
    "diunggah",
    "liburan",
    "estetik",
    "karier",
    "barang",
    "tren",
    "mewah",
    "tekanan",
    "batin",
    "tertinggal",
    "waktu",
    "terbalik",
    "lega",
    "mentari",
    "notifikasi",
    "meja",
    "makan",
    "keluarga",
    "cukup",
    "tenang",
    "tidur",
    "nyenyak",
    "rukun",
    "kemewahan",
    "sejati",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "takut_biasa_saja_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "takut-biasa-saja", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 68.0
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
