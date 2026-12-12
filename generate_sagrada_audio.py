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
        "Menjulang ikonik di jantung Kota Barcelona, Spanyol, Sagrada Familia adalah "
        "proyek gereja luar biasa yang telah dibangun selama lebih dari seratus empat "
        "puluh tahun menuju ketinggian puncak seratus tujuh puluh dua koma lima meter."
    ),
    (
        "Dimulai pada tahun 1882, mahakarya ini dirancang oleh arsitek jenius Antoni "
        "Gaudi yang mendedikasikan hampir seluruh hidupnya memadukan bentuk organik "
        "alam ke dalam konstruksi batu raksasa."
    ),
    (
        "Tidak seperti katedral Gotik tradisional yang memakai penopang dinding luar "
        "atau flying buttress, Gaudi menciptakan pilar kolom miring bercabang mirip "
        "batang pohon menggunakan geometri hiperboloid dan paraboloid agar beban atap "
        "turun alami."
    ),
    (
        "Jauh sebelum komputer ditemukan, ia menghitung sudut lengkungan sempurna "
        "memakai model rantai terbalik. Rantai digantung dengan beban kantong kecil, "
        "lalu pantulan bayangan terbaliknya menjadi garis lengkung bangunan anti runtuh."
    ),
    (
        "Untuk mempercepat konstruksi abad kedua puluh satu, tim modern memanfaatkan "
        "pemindaian laser tiga dimensi dan mesin pemotong batu CNC agar ribuan blok "
        "presisi segera dirakit di ketinggian."
    ),
    (
        "Kini bagian puncaknya dipadukan modul panel batu dan beton prategang "
        "berteknologi tinggi, menuntaskan menara utama setinggi seratus tujuh puluh dua "
        "koma lima meter sekaligus menjaga visi abadi Antoni Gaudi tetap hidup."
    ),
]

HIGHLIGHT_WORDS = {
    "barcelona",
    "spanyol",
    "sagrada",
    "familia",
    "1882",
    "gaudi",
    "organik",
    "gotik",
    "flying",
    "buttress",
    "miring",
    "bercabang",
    "pohon",
    "hiperboloid",
    "paraboloid",
    "rantai",
    "terbalik",
    "gravitasi",
    "laser",
    "dimensi",
    "cnc",
    "beton",
    "prategang",
    "menara",
    "meter",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "sagrada_familia_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "sagrada-familia", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 75.0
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
