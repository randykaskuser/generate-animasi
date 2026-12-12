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
        "Di banyak sudut jalan kota dan pinggir kali, ada pemandangan ironis yang "
        "sering kita temui. Tepat di bawah spanduk bertuliskan dilarang buang sampah, "
        "kantong plastik justru menggunung."
    ),
    (
        "Tulisan melanggar kena denda jutaan rupiah terpampang gagah berwarna mencolok "
        "di tiang besi. Namun anehnya, tumpukan sampah di bawahnya tetap saja bertambah "
        "dari hari ke hari."
    ),
    (
        "Sebagian warga yang melintas kerap berpikir sama: karena sudah terlanjur ada "
        "satu dua kantong tergeletak, tak apa ikut menitipkan sampah sambil melaju "
        "di atas motor pagi hari."
    ),
    (
        "Di sisi lain, warga juga kebingungan karena sulit mencari tempat pembuangan "
        "sementara yang layak dan terangkut rutin. Terkadang memasang spanduk larangan "
        "jauh lebih praktis daripada menyediakan kontainer sampah."
    ),
    (
        "Akibat saling tunggu itu, lingkungan sekitar menanggung bau tak sedap, got "
        "tersumbat saat hujan turun, dan petugas kebersihan harus bekerja dua kali lipat "
        "membersihkan sudut yang sama."
    ),
    (
        "Kebersihan tidak pernah terwujud hanya dari selembar spanduk peringatan saja. "
        "Kota menjadi bersih ketika pengelola menyediakan fasilitas layak, dan warga "
        "memiliki disiplin untuk membuang sampah pada tempatnya."
    ),
]

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "spanduk_sampah_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "spanduk-sampah", "subtitles.json")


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
            start_s = chunk["offset"] / 10_000_000.0
            dur_s = chunk["duration"] / 10_000_000.0
            end_s = start_s + dur_s
            words.append(
                {
                    "text": chunk["text"],
                    "startSec": round(start_s, 3),
                    "endSec": round(end_s, 3),
                    "startFrame": int(round(start_s * FPS)),
                    "endFrame": int(round(end_s * FPS)),
                }
            )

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
