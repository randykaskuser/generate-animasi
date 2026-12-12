import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-6%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Menjelang senja, langkah kaki seorang ayah terasa berat seusai seharian "
        "bekerja keras di tengah riuh kota. Penghasilannya mungkin pas-pasan, cukup "
        "untuk berputar dari satu bulan ke bulan berikutnya."
    ),
    (
        "Namun di pinggir jalan berderet lampu gerobak, motornya nyaris selalu "
        "melambat lalu menepi. Mata lelahnya berbinar mencari kotak martabak manis "
        "atau bungkusan gorengan hangat kesukaan orang rumah."
    ),
    (
        "Meski isi dompet tinggal beberapa lembar sederhana, tangannya tak pernah "
        "ragu menyisihkannya di gerobak penjual. Baginya, kepenatan seharian seketika "
        "luruh saat membayangkan tawa istri dan anaknya di rumah."
    ),
    (
        "Sesampainya di halaman rumah saat malam mulai turun, aroma gurih gorengan "
        "dari bungkusan kertas seolah mengalahkan rasa letihnya. Ketukan pintu pelan "
        "terdengar disambut derap langkah kecil dari dalam."
    ),
    (
        "Begitu daun pintu terbuka, wajah lelahnya langsung bertemu senyum tulus "
        "istri dan sorak gembira anak kecilnya. Kotak martabak hangat dibuka bersama "
        "di atas meja makan kayu yang sederhana."
    ),
    (
        "Oleh-oleh sederhana itu mungkin tak bernilai mahal di mata orang lain. "
        "Namun dari tangan tulus yang pulang membawa cinta, keluarga selalu belajar "
        "bahwa kebahagiaan dibangun dari hal-hal kecil yang hangat."
    ),
]

HIGHLIGHT_WORDS = {
    "senja",
    "ayah",
    "bekerja",
    "pas-pasan",
    "gerobak",
    "motornya",
    "martabak",
    "manis",
    "gorengan",
    "hangat",
    "dompet",
    "sederhana",
    "tawa",
    "istri",
    "anaknya",
    "rumah",
    "aroma",
    "ketukan",
    "pintu",
    "senyum",
    "tulus",
    "meja",
    "makan",
    "oleh-oleh",
    "cinta",
    "keluarga",
    "kebahagiaan",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "oleh_oleh_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "oleh-oleh-pulang-kerja", "subtitles.json")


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

    async def collect_stream() -> None:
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

    await asyncio.wait_for(collect_stream(), timeout=90.0)

    with open(OUTPUT_MP3, "wb") as f:
        for c in audio_chunks:
            f.write(c)

    last_end_s = words[-1]["endSec"] if words else 70.0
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

    cum_words = 0
    for i, seg in enumerate(SEGMENTS, 1):
        seg_word_count = len(seg.split())
        seg_start = words[cum_words]["startFrame"] if cum_words < len(words) else 0
        cum_words += seg_word_count
        if cum_words < len(words):
            prev_end = words[cum_words - 1]["endFrame"]
            next_start = words[cum_words]["startFrame"]
            midpoint = (prev_end + next_start) // 2
            print(
                f"Segment {i}: {seg_word_count} words | start={seg_start}, "
                f"prev_end={prev_end}, next_start={next_start}, midpoint={midpoint}"
            )
        else:
            prev_end = words[-1]["endFrame"]
            print(
                f"Segment {i}: {seg_word_count} words | start={seg_start}, "
                f"prev_end={prev_end}, total={duration_frames}"
            )


if __name__ == "__main__":
    asyncio.run(main())
