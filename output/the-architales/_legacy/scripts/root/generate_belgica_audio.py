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
        "Berdiri megah di atas bukit Pulau Banda Neira, Maluku, Benteng Belgica "
        "dijuluki mahkota batu Nusantara berkat siluet segi lima berkubah lima menara "
        "pengawas yang menghadap langsung ke Gunung Api Banda."
    ),
    (
        "Awalnya didirikan VOC tahun 1611 untuk mengawasi perdagangan pala dunia, "
        "benteng ini lalu direnovasi besar-besaran pada tahun 1672 menjadi benteng "
        "strategis berdenah segi lima berlapis dua yang amat kokoh."
    ),
    (
        "Rancangan pentagonalnya memiliki dinding terluar rendah dan dinding inti di "
        "dalam. Lima menara sudut atau bastion ditempatkan simetris sehingga laras "
        "meriam dapat menjangkau seluruh penjuru tanpa menyisakan satu pun titik buta."
    ),
    (
        "Tanpa memakai semen modern, dinding tebalnya disusun dari bongkahan batu "
        "karang laut dan batu andesit lokal yang direkatkan erat memakai adukan kapur "
        "bakar bercampur pasir tahan garam laut serta cuaca tropis."
    ),
    (
        "Setelah sempat termakan usia berabad-abad, proyek pemugaran menyeluruh pada "
        "era 1990-an memulihkan dinding batu, pelataran dalam, serta seluruh menara "
        "sudut hingga bentuk pertahanan aslinya kembali utuh sempurna."
    ),
    (
        "Berkat fondasi bukit batu yang solid dan ketebalan dinding kapurnya, Benteng "
        "Belgica tetap berdiri utuh menantang guncangan kawasan rawan gempa Maluku "
        "sebagai saksi abadi kejayaan sejarah kepulauan rempah."
    ),
]

HIGHLIGHT_WORDS = {
    "banda",
    "neira",
    "maluku",
    "belgica",
    "segi",
    "lima",
    "voc",
    "1611",
    "pala",
    "1672",
    "berlapis",
    "dua",
    "pentagonalnya",
    "bastion",
    "meriam",
    "buta",
    "karang",
    "laut",
    "andesit",
    "kapur",
    "bakar",
    "semen",
    "pemugaran",
    "1990-an",
    "utuh",
    "gempa",
    "rempah",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "benteng_belgica_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "benteng-belgica", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 74.0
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
