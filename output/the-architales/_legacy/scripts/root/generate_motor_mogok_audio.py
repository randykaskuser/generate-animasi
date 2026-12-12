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
        "Menjelang petang ketika hujan deras mengguyur jalanan kota, arus kendaraan "
        "merayap lambat di bawah rintik air. Hampir semua pengendara terburu-buru ingin "
        "segera tiba dan berteduh di rumah."
    ),
    (
        "Di tengah kepadatan itu, sebuah motor mendadak mati mesin dan mogok tepat "
        "di lajur jalan. Pengendaranya tampak panik menyalakan starter berulang kali "
        "sementara klakson di belakang mulai bersahutan."
    ),
    (
        "Belum sempat mendorong motornya sendiri ke tepi trotoar, seorang pengendara "
        "berjas hujan di belakangnya segera merapat. Tanpa banyak tanya, tangannya "
        "memberi isyarat agar rekannya tetap memegang setang."
    ),
    (
        "Dengan sigap, penolong itu menjulurkan kaki ke pijakan belakang motor yang "
        "mogok lalu mendorongnya pelan-pelan menyusuri genangan hujan. Kekompakan dua "
        "orang asing itu membelah macet menuju bahu jalan."
    ),
    (
        "Tak lama berselang, keduanya akhirnya tiba dengan selamat tepat di halaman "
        "bengkel motor terdekat. Montir segera menyambut membantu memperbaiki mesin "
        "yang kemasukan air hujan sore itu."
    ),
    (
        "Sebelum pengendaranya sempat membalas budi, sang penolong sudah tersenyum ramah "
        "dan kembali melaju menembus hujan. Itulah wajah asli solidaritas jalanan kita "
        "yang selalu hadir saat sesama kesulitan."
    ),
]

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "motor_mogok_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "dorong-motor-hujan", "subtitles.json")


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
