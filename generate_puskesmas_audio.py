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
        "Pagi hari di puskesmas kelurahan, ruang tunggu sudah ramai oleh warga "
        "berbagai usia. Di kursi antrean, para ibu, lansia, dan pekerja sabar "
        "memegang kertas nomor giliran."
    ),
    (
        "Menunggu giliran masuk ke ruang periksa kerap menghadirkan rasa cemas "
        "tersendiri. Sebagian datang dengan keluhan demam atau tekanan darah tinggi, "
        "sambil sesekali menoleh cemas ke layar panggilan."
    ),
    (
        "Namun keheningan itu perlahan mencair ketika warga yang duduk bersebelahan "
        "mulai saling menyapa ramah. Dari sekadar bertanya nomor berapa, obrolan "
        "hangat pun mengalir layaknya saudara sendiri."
    ),
    (
        "Mereka bertukar cerita ringan tentang gejala yang dirasakan dan pengalaman "
        "sembuh sebelumnya. Bahkan ada ibu yang dengan tulus mengingatkan sang nenek "
        "agar tidak telat minum obat setelah makan."
    ),
    (
        "Ketika suara bel loket akhirnya memanggil satu per satu nomor antrean, warga "
        "tetap saling mendahulukan lansia dan menepuk bahu penuh semangat. Kecemasan "
        "berangsur berubah menjadi ketenangan hati."
    ),
    (
        "Terkadang obat pertama yang paling menenangkan bukanlah resep di atas kertas "
        "semata. Melainkan sapaan tulus sesama warga di kursi tunggu yang membuat kita "
        "tak merasa berjuang sendirian."
    ),
]

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "puskesmas_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "kursi-tunggu-puskesmas", "subtitles.json")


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
