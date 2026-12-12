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
        "Lanjut bagian kedua dari permintaan warga Samarinda di kolom komentar! "
        "Kali ini kita bedah tuntas Jembatan Mahulu atau Mahakam Ulu, ikon jembatan "
        "lengkung baja merah gagah yang menjadi tulang punggung jalur angkutan berat "
        "Kalimantan Timur."
    ),
    (
        "Mulai dibangun pada tahun 2006 dan diresmikan penuh tahun 2009, Jembatan "
        "Mahakam Ulu dirancang sebagai jalur lingkar luar strategis yang menghubungkan "
        "kawasan Loa Buah di sisi utara menuju Sengkotek di seberang selatan Sungai Mahakam."
    ),
    (
        "Tujuan utamanya sangat vital agar iring-iringan truk batu bara, kontainer "
        "logistik, dan kendaraan bertonase besar dapat melintas lancar memutari kota "
        "tanpa perlu masuk memadati pusat jalanan Kota Samarinda yang semakin sibuk."
    ),
    (
        "Berbeda dari kembarannya Mahkota Dua yang mengandalkan sistem kabel pancang, "
        "Jembatan Mahulu sepanjang 789 meter ini memakai struktur rangka baja "
        "pelengkung atau steel arch truss raksasa pada bentang tengahnya yang membentang 200 meter."
    ),
    (
        "Lengkungan baja merah kokoh itu bekerja menyalurkan gaya tekan beban kendaraan "
        "langsung menuju fondasi pilar beton di kedua tepi sungai, sekaligus membuka "
        "ruang bebas pelayaran setinggi 21 meter bagi kapal tongkang raksasa di bawahnya."
    ),
    (
        "Karena melintasi jalur sungai amat padat rawan benturan kapal tongkang, "
        "pilarnya dilengkapi sistem fender pelindung ekstra kuat serta perawatan "
        "cat anti-karat berkala agar struktur bajanya tetap awet. Nah warga Samarinda, "
        "mana yang paling sering kamu lewati setiap hari: Mahkota Dua atau Mahulu?"
    ),
]

HIGHLIGHT_WORDS = {
    "samarinda",
    "mahulu",
    "mahakam",
    "merah",
    "berat",
    "2006",
    "2009",
    "lingkar",
    "loa",
    "buah",
    "sengkotek",
    "truk",
    "logistik",
    "789",
    "steel",
    "arch",
    "truss",
    "200",
    "pilar",
    "tongkang",
    "fender",
    "anti-karat",
    "mahkota",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "mahulu_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jembatan-mahulu", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 84.0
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
