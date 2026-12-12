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
        "Melintasi perairan luas di Barito Kuala, Kalimantan Selatan, Jembatan Barito "
        "berdiri gagah sepanjang seribu delapan puluh dua meter sebagai ikon jembatan "
        "gantung bersejarah yang menyatukan jalur darat Kalimantan."
    ),
    (
        "Diresmikan pada tahun 1997 sebagai jembatan gantung terpanjang di Indonesia "
        "kala itu, tantangan terbesarnya adalah dasar Sungai Barito yang sangat lebar "
        "sekaligus dipenuhi endapan lumpur lunak amat dalam."
    ),
    (
        "Demi fondasi anti amblas, para insinyur memancang puluhan tiang pancang pipa "
        "baja berdiameter besar menembus lapisan lumpur dalam hingga benar-benar "
        "menancap kokoh pada lapisan tanah keras di bawah sungai."
    ),
    (
        "Di kedua ujung daratan tertanam blok angkur beton raksasa penahan gaya tarik "
        "luar biasa dari dua kabel baja utama yang melintas di atas dua menara pilon "
        "setinggi puluhan meter."
    ),
    (
        "Dari kabel utama itu menjuntai deretan kabel penggantung atau hanger yang "
        "menopang dek rangka baja di atas bentang sungai, memberi ruang bebas bagi "
        "kapal tongkang bermuatan melintas di bawahnya."
    ),
    (
        "Hingga kini, tim pemeliharaan rutin mengkalibrasi ketegangan kabel penggantung "
        "hanger, memeriksa kesehatan menara baja, serta melapisi ulang aspal dek "
        "bajanya demi keamanan arus logistik Kalimantan Selatan."
    ),
]

HIGHLIGHT_WORDS = {
    "barito",
    "kuala",
    "kalimantan",
    "1997",
    "gantung",
    "terpanjang",
    "lumpur",
    "lunak",
    "pancang",
    "pipa",
    "baja",
    "tanah",
    "keras",
    "blok",
    "angkur",
    "beton",
    "kabel",
    "utama",
    "pilon",
    "hanger",
    "penggantung",
    "rangka",
    "tongkang",
    "aspal",
    "dek",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "barito_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jembatan-barito", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 76.0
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
