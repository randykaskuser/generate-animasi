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
        "Dibangun pada tahun 1993 hingga 1998 di jantung Kuala Lumpur, "
        "Menara Kembar Petronas menjulang setinggi 451,9 meter dengan 88 lantai megah "
        "yang dirancang arsitek ternama Cesar Pelli."
    ),
    (
        "Struktur fasad kacanya terinspirasi dari bentuk geometris bintang segi delapan "
        "Rub el Hizb, menggabungkan dua persegi yang berpotongan untuk memaksimalkan "
        "cahaya alami serta ruang lantai secara efisien."
    ),
    (
        "Saat pengeboran awal, insinyur menemukan lapisan batu kapur miring tajam dan "
        "rongga gua bawah tanah berbahaya. Alhasil, seluruh tapak proyek wajib digeser "
        "sejauh 60 meter menuju batuan dasar yang stabil."
    ),
    (
        "Untuk menopang beban raksasa, dibangun fondasi tiang pancang terdalam di dunia "
        "hingga 114 meter. Insinyur juga memakai beton berkekuatan tinggi pengganti baja "
        "guna meredam getaran secara kokoh."
    ),
    (
        "Di ketinggian 170 meter terbentang jembatan langit dua lantai yang tidak dibaut kaku. "
        "Sendi engsel bola serta kaki penopangnya memungkinkan Skybridge bebas bergeser "
        "mengikuti goyangan angin kedua menara."
    ),
    (
        "Hingga hari ini, perawatan berkala pada puluhan ribu panel kaca, baja tahan karat, "
        "serta pelumasan sendi Skybridge terus menjaga ikon kebanggaan Malaysia ini "
        "tetap gagah membelah langit Asia."
    ),
]

HIGHLIGHT_WORDS = {
    "1993",
    "1998",
    "petronas",
    "451,9",
    "88",
    "pelli",
    "bintang",
    "delapan",
    "rub",
    "hizb",
    "kapur",
    "gua",
    "digeser",
    "60",
    "terdalam",
    "114",
    "beton",
    "baja",
    "170",
    "skybridge",
    "angin",
    "kaca",
    "asia",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "petronas_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "petronas-twin-towers", "subtitles.json")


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
