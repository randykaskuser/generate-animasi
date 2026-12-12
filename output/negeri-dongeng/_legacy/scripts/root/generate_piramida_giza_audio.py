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
        "Menjulang megah di gurun Giza, Mesir, Piramida Agung Khufu setinggi seratus "
        "empat puluh enam koma enam meter pernah memegang rekor bangunan tertinggi di "
        "dunia selama lebih dari tiga ribu delapan ratus tahun."
    ),
    (
        "Dibangun sekitar tahun 2560 Sebelum Masehi di masa Firaun Khufu, monumen "
        "raksasa ini tersusun dari sekitar dua koma tiga juta balok batu kapur dan "
        "granit dengan presisi luar biasa."
    ),
    (
        "Untuk menarik balok batu seberat puluhan ton dari tambang jauh, pekerja Mesir "
        "menggunakan kereta luncur kayu di atas pasir basah guna memadatkan permukaan "
        "sekaligus mengurangi gaya gesek hampir separuhnya."
    ),
    (
        "Setelah tiba di lokasi, setiap batu dinaikkan bertahap melalui sistem jalur "
        "landai atau ramp bertingkat yang mengitari badan piramida, memungkinkan "
        "pekerja menyusun batu lapis demi lapis ke puncak."
    ),
    (
        "Di jantung piramida, atas Ruang Raja dilindungi lima ruang pelepas beban "
        "berlapis balok granit dan atap pelana segitiga untuk mengalihkan tekanan "
        "jutaan ton batu di atasnya agar langit-langit tidak runtuh."
    ),
    (
        "Kini, tim ilmuwan modern memantau struktur piramida tanpa merusak batu kunonya, "
        "menggunakan detektor partikel kosmik muon untuk memetakan ruang dan lorong "
        "tersembunyi di balik dinding batu tebalnya."
    ),
]

HIGHLIGHT_WORDS = {
    "giza",
    "mesir",
    "piramida",
    "khufu",
    "tertinggi",
    "2560",
    "firaun",
    "kapur",
    "granit",
    "luncur",
    "pasir",
    "basah",
    "gesek",
    "jalur",
    "landai",
    "ramp",
    "bertingkat",
    "puncak",
    "raja",
    "lima",
    "pelepas",
    "beban",
    "pelana",
    "runtuh",
    "kosmik",
    "muon",
    "rongga",
    "tersembunyi",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "piramida_giza_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "piramida-giza", "subtitles.json")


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
