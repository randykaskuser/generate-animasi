import asyncio
import json
import os
import socket
import subprocess
import sys
import threading
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-6%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Dua sahabat lama yang dulu nyaris tak terpisahkan kini memilih duduk membisu "
        "saling memunggungi. Padahal jarak itu berawal hanya dari satu kesalahpahaman "
        "kecil yang seharusnya bisa selesai dalam lima menit."
    ),
    (
        "Malam demi malam berlalu dalam keheningan yang terasa dingin. Keduanya "
        "diam-diam sering menatap layar ponsel, menanti nama sahabatnya muncul "
        "duluan sebagai pihak yang memulai obrolan."
    ),
    (
        "Bukan karena rasa sayang itu telah hilang sama sekali, melainkan karena "
        "rasa gengsi yang berdiri bagai dinding tinggi. Masing-masing takut dianggap "
        "paling bersalah bila mengucap maaf terlebih dahulu."
    ),
    (
        "Sementara keduanya terus menunda, lembaran kalender perlahan berganti tahun "
        "demi tahun. Kesibukan baru datang silih berganti hingga celah sunyi di "
        "antara mereka berubah menjadi jurang yang terasa asing."
    ),
    (
        "Hingga suatu hari, saat rindu akhirnya mengalahkan ego, langkah terasa ragu "
        "di depan pintu rumah yang lama tertutup sepi. Kita baru tersadar betapa "
        "mahalnya kata maaf yang disimpan terlalu lama."
    ),
    (
        "Hidup tak pernah menjamin hari esok masih menyisakan kesempatan yang sama. "
        "Selagi masih sempat mendengar suaranya hari ini, jangan biarkan gengsi "
        "membuatmu menyesal seumur hidup."
    ),
]

HIGHLIGHT_WORDS = {
    "sahabat",
    "membisu",
    "jarak",
    "kesalahpahaman",
    "kecil",
    "keheningan",
    "ponsel",
    "menanti",
    "gengsi",
    "dinding",
    "bersalah",
    "maaf",
    "menunda",
    "tahun",
    "jurang",
    "asing",
    "rindu",
    "ego",
    "tertutup",
    "sepi",
    "mahalnya",
    "esok",
    "kesempatan",
    "menyesal",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "menunda_maaf_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "menunda-meminta-maaf", "subtitles.json")


def check_network_or_exit(host: str = "speech.platform.bing.com", port: int = 443, timeout_s: float = 3.0) -> None:
    """Fast daemon-thread probe so sandbox DNS blocks exit in 3s instead of hanging on threadpool shutdown."""
    ok = [False]
    err: list[str] = []

    def probe() -> None:
        try:
            socket.getaddrinfo(host, port)
            ok[0] = True
        except Exception as exc:
            err.append(str(exc))

    t = threading.Thread(target=probe, daemon=True)
    t.start()
    t.join(timeout_s)
    if not ok[0]:
        detail = err[0] if err else f"DNS lookup timed out after {timeout_s}s"
        print(f"Network unreachable ({detail}). Run outside sandbox.", file=sys.stderr)
        sys.stderr.flush()
        os._exit(2)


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
    check_network_or_exit()
    asyncio.run(main())
