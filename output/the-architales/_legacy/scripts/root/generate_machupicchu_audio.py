import asyncio
import json
import os
import socket
import subprocess
import sys
import threading
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-4%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Berdiri megah di ketinggian dua ribu empat ratus meter di atas punggung "
        "pegunungan Andes, Machu Picchu dibangun sekitar tahun 1450 Masehi oleh "
        "Kaisar Pachacuti di atas patahan gempa aktif."
    ),
    (
        "Diapit jurang curam Sungai Urubamba, peradaban Inca membelah dan membentuk "
        "jutaan ton batu granit keras menggunakan martil batu sungai dan baji "
        "perunggu tanpa mengenal perkakas besi maupun roda."
    ),
    (
        "Seluruh dinding istana dan kuil disusun memakai teknik ashlar tanpa "
        "setetes pun semen. Setiap balok granit dipahat bersudut poligonal sangat "
        "rapat, hingga sebilah pisau pun mustahil diselipkan di celahnya."
    ),
    (
        "Ketika gempa tektonik hebat mengguncang Andes, struktur batu ini tidak "
        "runtuh. Balok-balok granit saling bergeser halus menyerap energi "
        "getaran, lalu kembali mengunci rapat ke posisi semula."
    ),
    (
        "Lereng curam diperkuat ratusan teras bertingkat atau andenes. Di bawah "
        "tanahnya tersimpan lapisan batu kerikil dan pasir yang mengalirkan "
        "derasnya curah hujan ekstrem pegunungan agar tanah tidak longsor."
    ),
    (
        "Lebih dari lima ratus tahun bertahan di puncak awan, pemantauan sensor "
        "satelit dan pembatasan konservasi kini menjaga keajaiban rekayasa "
        "batu Machu Picchu agar tetap tegak abadi."
    ),
]

HIGHLIGHT_WORDS = {
    "machu",
    "picchu",
    "andes",
    "1450",
    "pachacuti",
    "patahan",
    "gempa",
    "urubamba",
    "inca",
    "granit",
    "ashlar",
    "semen",
    "poligonal",
    "pisau",
    "dancing",
    "stones",
    "tektonik",
    "mengunci",
    "teras",
    "andenes",
    "drainase",
    "kerikil",
    "longsor",
    "sensor",
    "satelit",
    "lestari",
    "abadi",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "machu_picchu_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "machu-picchu", "subtitles.json")


def check_network_or_exit(host: str = "speech.platform.bing.com", port: int = 443, timeout_s: float = 3.0) -> None:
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
