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
        "Ada yang request bahas JIS nih! Bagaimana cara insinyur Indonesia "
        "mengangkat struktur rangka atap baja utama seberat 3.900 ton ke puncak "
        "stadion raksasa berkapasitas 82.000 penonton ini?"
    ),
    (
        "Jakarta International Stadium mulai dibangun sejak tahun 2019 di atas lahan bekas "
        "Taman BMW, Tanjung Priok, Jakarta Utara. Dirancang sebagai stadion sepak bola "
        "modern berstandar FIFA terbesar di Indonesia dengan tiga tingkatan tribun "
        "penonton yang megah."
    ),
    (
        "Momen paling ekstrem konstruksinya terjadi saat pengangkatan rangka atap baja utama "
        "seberat 3.900 ton! Struktur masif ini dirakit utuh dulu di permukaan bawah, lalu "
        "diangkat serentak memakai 16 dongkrak hidrolik khusus setinggi 70 meter hingga "
        "meraih rekor MURI."
    ),
    (
        "Selain rekor pengangkatan raksasa tersebut, JIS dilengkapi atap buka-tutup "
        "otomatis atau retractable roof bertenaga motor rel. Lapangannya pun memakai "
        "teknologi rumput hibrida canggih perpaduan 95 persen rumput alami dan "
        "5 persen serat sintetis."
    ),
    (
        "Dalam perkembangannya, kawasan sekitar JIS terus menjalani berbagai penyempurnaan "
        "penting. Mulai dari pelebaran akses gerbang penonton, pembangunan jembatan "
        "penyeberangan terintegrasi, hingga koneksi cepat menuju armada transportasi umum ibu kota."
    ),
    (
        "Petugas juga rutin merawat sistem drainase bawah tanah, pemangkasan presisi, "
        "serta pencahayaan khusus demi menjaga kualitas rumput lapangan. Nah sobat, "
        "stadion ikonik mana lagi yang pengen kamu bedah di Architales?"
    ),
]

HIGHLIGHT_WORDS = {
    "jis",
    "3.900",
    "82.000",
    "2019",
    "bmw",
    "priok",
    "fifa",
    "tiga",
    "tribun",
    "16",
    "hidrolik",
    "70",
    "muri",
    "retractable",
    "roof",
    "hibrida",
    "alami",
    "sintetis",
    "jembatan",
    "transportasi",
    "drainase",
    "architales",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "jis_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jakarta-international-stadium", "subtitles.json")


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
