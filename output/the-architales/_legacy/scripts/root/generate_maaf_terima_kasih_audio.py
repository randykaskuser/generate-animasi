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
        "Saat membeli kopi pagi atau berbelanja di toko, betapa ringannya kita "
        "tersenyum ramah. Sepatah kata maaf ketika tak sengaja bersenggolan dan terima "
        "kasih kepada kasir mengalir begitu saja tanpa beban."
    ),
    (
        "Di tempat kerja pun kita menjaga tutur kata selembut mungkin di depan rekan "
        "sejawat. Ucapan terima kasih dan permisi selalu terucap santun agar tetap "
        "dinilai sopan oleh orang sekitar."
    ),
    (
        "Namun anehnya, sikap ramah itu sering mendadak memudar begitu melangkah pulang "
        "melewati pintu rumah. Nada bicara menjadi singkat kepada ibu, pasangan, atau "
        "saudara yang menyambut sejak sore."
    ),
    (
        "Dua kata sederhana yakni maaf dan terima kasih mendadak terasa sangat berat "
        "diucapkan di rumah. Kita diam-diam menganggap orang terdekat sudah terbiasa "
        "dan pasti mengerti meski tanpa kata."
    ),
    (
        "Padahal justru hati orang terdekatlah yang paling sering memaklumi lelah dan "
        "salah kita diam-diam. Bukan karena mereka tak butuh dihargai, melainkan karena "
        "mereka terlalu menyayangi kita tanpa syarat."
    ),
    (
        "Sebelum hari berganti malam, jangan lagi simpan kelembutan kata hanya untuk "
        "orang asing. Ucapkanlah maaf dan terima kasih dengan tulus hari ini kepada "
        "keluarga tercinta yang selalu menunggu pulang."
    ),
]

HIGHLIGHT_WORDS = {
    "toko",
    "ramah",
    "maaf",
    "terima",
    "kasih",
    "kasir",
    "rekan",
    "santun",
    "sopan",
    "pulang",
    "rumah",
    "singkat",
    "ibu",
    "pasangan",
    "berat",
    "terdekat",
    "mengerti",
    "memaklumi",
    "dihargai",
    "menyayangi",
    "kelembutan",
    "tulus",
    "keluarga",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "maaf_terima_kasih_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "maaf-terima-kasih", "subtitles.json")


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
