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
        "Berdiri megah memandang Selat Bosporus di Istanbul, Turki, Hagia Sophia "
        "memadukan kubah utama berdiameter tiga puluh satu meter dengan empat menara "
        "menjulang yang bertahan hampir seribu lima ratus tahun."
    ),
    (
        "Dibangun tahun 532 hingga 537 Masehi atas perintah Kaisar Justinianus Pertama, "
        "bangunan ini bukan dirancang arsitek biasa, melainkan dua ilmuwan fisika dan "
        "matematika: Anthemius dan Isidorus dalam waktu lima tahun saja."
    ),
    (
        "Terobosan terbesarnya adalah teknik pendentive berskala raksasa. Empat "
        "segitiga batu melengkung menjembatani ruang bawah berbentuk persegi untuk "
        "menopang kubah bundar, menyalurkan gaya tekan raksasa langsung menuju empat "
        "pilar utama di sudut ruangan."
    ),
    (
        "Untuk mencegah kubah runtuh menanggung bobotnya sendiri, perancang memakai "
        "batu bata putih berpori sangat ringan dari Pulau Rhodes yang mengapung di air, "
        "dipadukan adukan tebal penyerap getaran bangunan."
    ),
    (
        "Memasuki era Kesultanan Utsmaniyah setelah 1453, arsitek termasuk Mimar Sinan "
        "menambah penopang dinding miring raksasa serta mendirikan empat menara "
        "minaret ikonik yang memperkokoh keseimbangan struktur batu di sekeliling kubah."
    ),
    (
        "Berada di jalur sesar gempa aktif Turki, kini kubah dan pilar utama Hagia "
        "Sophia dipantau sensor getaran presisi tinggi serta diikat cincin tarik khusus "
        "agar warisan arsitektur dunia ini tetap kokoh."
    ),
]

HIGHLIGHT_WORDS = {
    "istanbul",
    "hagia",
    "sophia",
    "kubah",
    "31",
    "tiga",
    "puluh",
    "satu",
    "532",
    "537",
    "justinianus",
    "anthemius",
    "isidorus",
    "lima",
    "pendentive",
    "segitiga",
    "persegi",
    "bundar",
    "pilar",
    "berpori",
    "ringan",
    "rhodes",
    "mengapung",
    "utsmaniyah",
    "1453",
    "sinan",
    "penopang",
    "minaret",
    "gempa",
    "sensor",
    "kokoh",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "hagia_sophia_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "hagia-sophia", "subtitles.json")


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
