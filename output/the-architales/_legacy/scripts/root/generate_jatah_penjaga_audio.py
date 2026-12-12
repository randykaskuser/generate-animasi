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
        "Saat jam sudah melewati tengah malam dan lampu-lampu rumah mulai padam, "
        "sudut jalan perumahan tampak sunyi. Hampir semua penghuni terlelap nyenyak "
        "di balik selimut hangat masing-masing."
    ),
    (
        "Namun di pos ronda ujung gang, seorang petugas keamanan masih berjaga "
        "melawan dinginnya angin malam. Dengan senter dan pentungan, ia memastikan "
        "lingkungan tetap aman hingga menjelang subuh."
    ),
    (
        "Sementara itu di sebuah warung makan kecil yang hendak tutup, sang pemilik "
        "justru menyiapkan dua porsi tambahan. Sebelum kompor dimatikan, tangannya "
        "selalu menyisihkan lauk hangat dan menyeduh kopi panas."
    ),
    (
        "Dengan langkah pelan dan senyum tulus, ia menghampiri pos penjaga sambil "
        "membawakan nasi bungkus hangat dan segelas kopi mengepul. Kehangatan "
        "sederhana itu langsung mengusir rasa lelah sepanjang malam."
    ),
    (
        "Menjelang fajar ketika gerobak sampah mulai ditarik menyusuri trotoar yang sepi, "
        "petugas kebersihan pagi turut mendapat bingkisan serupa. Pekerjaan berat "
        "di dini hari terasa jauh lebih ringan dan dihargai."
    ),
    (
        "Kebaikan besar sering berawal dari tangan yang ringan menyisihkan sedikit "
        "rezeki bagi mereka yang berjaga dalam sunyi. Karena mereka menjaga kenyamanan "
        "kita saat seluruh kota sedang terlelap."
    ),
]

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "jatah_penjaga_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jatah-penjaga-malam", "subtitles.json")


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
