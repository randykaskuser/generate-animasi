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
        "Kemarin pagi, ia masih bekerja dengan hati riang dan penuh rasa syukur. "
        "Penghasilannya memang sederhana, tetapi cukup menopang kebutuhan hidup serta "
        "selalu memberi ketenangan di dalam hati."
    ),
    (
        "Segalanya berubah ketika ia datang menghadiri acara reuni teman sekolah di "
        "tengah kota. Di ruangan yang meriah, satu per satu sahabat lama datang "
        "menyapa dengan pencapaian besar."
    ),
    (
        "Obrolan meja segera dipenuhi cerita jabatan tinggi, perusahaan raksasa, "
        "hingga penghasilan fantastis. Seketika itu pula pekerjaannya yang sederhana "
        "mendadak terasa kecil ketika dibandingkan dengan standar bergengsi masyarakat."
    ),
    (
        "Sepulang dari pertemuan tersebut, muncul rasa minder dan pikiran bahwa "
        "hidupnya tidak berarti apa-apa. Padahal kemarin, pekerjaan yang sama itu mampu "
        "membuatnya tidur nyenyak penuh senyuman."
    ),
    (
        "Kebahagiaan kita sering rusak bukan karena kurang bersyukur, melainkan karena "
        "salah mencari ukuran. Pekerjaan yang halal, jujur, dan memberi manfaat nyata "
        "bagi sesama sudah sangat bernilai tinggi."
    ),
    (
        "Setiap orang berjalan di medan hidup dan panggilan rezeki yang berbeda-beda. "
        "Jangan biarkan karier orang lain yang tampak mengkilap merampas rasa bangga "
        "atas perjuanganmu hari ini."
    ),
]

HIGHLIGHT_WORDS = {
    "bekerja",
    "syukur",
    "cukup",
    "ketenangan",
    "reuni",
    "pencapaian",
    "jabatan",
    "tinggi",
    "fantastis",
    "bergengsi",
    "kecil",
    "minder",
    "berarti",
    "nyenyak",
    "ukuran",
    "halal",
    "jujur",
    "manfaat",
    "bernilai",
    "rezeki",
    "karier",
    "bangga",
    "perjuanganmu",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "harga_diri_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "harga-diri-pekerjaan", "subtitles.json")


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
