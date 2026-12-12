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
        "Siap, permintaan warga Kaltim kita kabulkan! Pertama kita bedah dulu "
        "Jembatan Mahkota Dua di Samarinda, jembatan kabel megah yang pembangunannya "
        "sempat makan waktu belasan tahun sebelum resmi beroperasi penuh."
    ),
    (
        "Jembatan Mahakam Kota Dua ini mulai dibangun sejak tahun 2002 untuk memecah "
        "kemacetan kota sekaligus membuka jalur logistik baru. Bentangannya menghubungkan "
        "wilayah Sungai Kapih dengan Simpang Pasir di Palaran melintasi Sungai Mahakam."
    ),
    (
        "Setelah melewati perjalanan panjang belasan tahun, uji kelayakan struktur, "
        "serta berbagai penyesuaian konstruksi bentang tengah, jembatan sepanjang "
        "1.428 meter ini akhirnya resmi dibuka bagi lalu lintas pada tahun 2017."
    ),
    (
        "Secara arsitektur, jembatan ini menggunakan sistem cable-stayed atau kabel "
        "pancang modern. Dua menara pilon beton setinggi 78 meter berdiri gagah "
        "menahan puluhan kabel baja raksasa yang menopang seluruh dek jalan."
    ),
    (
        "Berkat bentangan kabel tersebut, bagian tengah Sungai Mahakam terbebas dari "
        "hambatan tiang pilar. Sehingga tongkang batu bara dan kapal-kapal besar dapat "
        "berlayar melintas dengan sangat aman di bawahnya."
    ),
    (
        "Hingga kini, Jembatan Mahkota Dua rutin menjalani pemeliharaan ketegangan kabel "
        "baja, pelapis anti-karat, serta sensor pemantau beban modern. Nah, lanjut di "
        "video berikutnya kita bakal bedah kembarannya di Samarinda, yaitu Jembatan Mahulu!"
    ),
]

HIGHLIGHT_WORDS = {
    "kaltim",
    "mahkota",
    "dua",
    "samarinda",
    "2002",
    "kapih",
    "palaran",
    "mahakam",
    "1.428",
    "2017",
    "cable-stayed",
    "pilon",
    "78",
    "kabel",
    "baja",
    "pilar",
    "tongkang",
    "aman",
    "sensor",
    "mahulu",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "mahkota2_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jembatan-mahkota-2", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 82.0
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
