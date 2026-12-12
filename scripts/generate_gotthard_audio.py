import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-3%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Di bawah megahnya puncak Pegunungan Alpen Swiss yang berselimut salju, "
        "terbentang terowongan rel terpanjang dan terdalam di muka bumi: Gotthard Base Tunnel. "
        "Dibangun selama tujuh belas tahun sepanjang lima puluh tujuh koma satu kilometer, "
        "jalur ini menembus batuan hingga kedalaman dua koma empat puluh lima kilometer di bawah puncak gunung."
    ),
    (
        "Tantangan terberatnya adalah menembus granit keras serta zona patahan rapuh Piora Syncline "
        "yang menyimpan pasir marmer berair tekanan tinggi. Untuk menaklukkannya, empat mesin bor raksasa "
        "TBM sepanjang empat ratus meter dikerahkan, mengeruk lebih dari dua puluh delapan juta ton batuan gunung."
    ),
    (
        "Semakin dalam mengebor, ancaman maut muncul dari panas geotermal bumi yang memanggang "
        "terowongan hingga empat puluh enam derajat Celsius. Para insinyur membangun sistem ventilasi "
        "raksasa dengan poros vertikal sedalam delapan ratus meter, menyemprotkan air dingin untuk "
        "memangkas suhu kerja ke dua puluh delapan derajat."
    ),
    (
        "Struktur terowongan dirancang dengan dua tabung paralel terpisah, diperkuat seratus tujuh puluh "
        "delapan lorong evakuasi darurat setiap tiga ratus dua puluh lima meter, serta dua stasiun multifungsi "
        "bawah tanah di Sedrun dan Faido."
    ),
    (
        "Kini, kereta cepat melesat mulus hingga dua ratus lima puluh kilometer per jam, "
        "memangkas rute Zurich menuju Milan menjadi kurang dari tiga jam. Dipandu ribuan sensor "
        "serat optik presisi, Gotthard Base Tunnel berdiri abadi sebagai puncak kejayaan rekayasa manusia."
    ),
]

HIGHLIGHT_WORDS = {
    "alpen",
    "swiss",
    "gotthard",
    "base",
    "tunnel",
    "terpanjang",
    "terdalam",
    "57",
    "granit",
    "piora",
    "syncline",
    "tbm",
    "geotermal",
    "46",
    "ventilasi",
    "paralel",
    "evakuasi",
    "sedrun",
    "faido",
    "kereta",
    "cepat",
    "250",
    "zurich",
    "milan",
    "sensor",
    "optik",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "gotthard_base_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "gotthard-base-tunnel", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 85.0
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
