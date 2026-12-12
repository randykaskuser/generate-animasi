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
        "Diresmikan pada Desember tahun 2004 di lembah Sungai Tarn, Prancis selatan, "
        "Jembatan Millau langsung memecahkan rekor dunia sebagai jembatan tertinggi "
        "dengan puncak menara mencapai 343 meter."
    ),
    (
        "Puncak tujuh menara baja rampingnya bahkan berdiri lebih tinggi daripada "
        "Menara Eiffel di Paris. Saat kabut pagi menyelimuti ngarai Aveyron, "
        "kendaraan tampak melintasi jalan raya di atas lautan awan."
    ),
    (
        "Rekayasa luar biasa dimulai dengan tujuh pilar beton bertulang super ramping "
        "dari dasar lembah curam, dengan pilar kedua menjulang hingga 245 meter "
        "menopang dek baja sepanjang 2,46 kilometer."
    ),
    (
        "Alih-alih diangkat dari dasar jurang, gelagar dek baja dirakit di kedua ujung bukit "
        "lalu didorong perlahan dari dua arah memakai dongkrak hidrolik raksasa berpandu GPS."
    ),
    (
        "Setiap menara memikul sebelas pasang kabel baja bertegangan tinggi dalam pola Y terbalik, "
        "sementara bentuk dek aerodinamis dan layar penahan angin memotong terpaan badai "
        "lembah secara presisi."
    ),
    (
        "Jaringan sensor kecepatan angin, pengukur regangan laser, serta pemeliharaan berkala "
        "pada selubung anti-korosi memastikan Mahakarya Norman Foster dan Michel Virlogeux ini "
        "tetap kokoh melintasi Eropa."
    ),
]

HIGHLIGHT_WORDS = {
    "2004",
    "millau",
    "tertinggi",
    "343",
    "eiffel",
    "awan",
    "tujuh",
    "245",
    "2,46",
    "kilometer",
    "didorong",
    "hidrolik",
    "gps",
    "sebelas",
    "kabel",
    "terbalik",
    "aerodinamis",
    "angin",
    "sensor",
    "laser",
    "kokoh",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "millau_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jembatan-millau", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 65.0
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
