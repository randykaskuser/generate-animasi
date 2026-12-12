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
        "Berdiri anggun di Kota Kudus, Jawa Tengah, Masjid Al-Aqsa Manarat Qudus "
        "memukau lewat menara bata merah setinggi delapan belas meter menyerupai candi. "
        "Inilah simbol abadi akulturasi arsitektur Islam dan Jawa-Hindu."
    ),
    (
        "Dibangun tahun 1549 Masehi atau 956 Hijriah oleh Sunan Kudus, Ja'far Shadiq, "
        "masjid ini diawali peletakan batu pertama dari Baitul Maqdis. Gaya arsitektur "
        "Majapahit sengaja diadopsi sebagai dakwah penuh kedamaian."
    ),
    (
        "Struktur menara delapan belas meter ini dibagi tiga bagian: kaki berundak ala "
        "candi, badan berukir dengan piring keramik kuno, serta loteng bedug beratap "
        "tajug bertiang empat kayu jati di puncaknya."
    ),
    (
        "Rahasia ketahanannya hampir lima abad ada pada teknik gosok atau kosod tanpa "
        "semen. Tiap bata terakota digosokkan langsung memakai air hingga porinya halus "
        "dan sari tanah liatnya merekat rapat sekuat batu."
    ),
    (
        "Di sebelahnya, masjid utama mengandalkan atap tumpang bersusun tiga dengan "
        "struktur kayu jati kokoh, dipadukan gerbang paduraksa Majapahit agar aliran "
        "udara sejuk alami dan struktur tetap lentur menghadapi getaran."
    ),
    (
        "Hingga kini, tim cagar budaya rutin mengawal stabilitas tanah pondasi, "
        "mengendalikan kelembapan bata terakota, serta merawat ukiran bata kuno agar "
        "mahakarya abad keenam belas ini tetap lestari untuk generasi mendatang."
    ),
]

HIGHLIGHT_WORDS = {
    "kudus",
    "al-aqsa",
    "bata",
    "merah",
    "delapan",
    "belas",
    "meter",
    "candi",
    "akulturasi",
    "1549",
    "956",
    "sunan",
    "ja'far",
    "shadiq",
    "baitul",
    "maqdis",
    "majapahit",
    "piring",
    "keramik",
    "tajug",
    "jati",
    "kosod",
    "gosok",
    "semen",
    "terakota",
    "tumpang",
    "bersusun",
    "paduraksa",
    "stabilitas",
    "tanah",
    "ukiran",
    "lestari",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "menara_kudus_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "menara-kudus", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 72.0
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
