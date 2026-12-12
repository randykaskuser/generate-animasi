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
        "Di sudut jalan utama daerah ini, lubang menganga sudah berbulan-bulan "
        "menjadi pemandangan wajib setiap pagi. Saat kemarau tiba, debu beterbangan "
        "menyelimuti kios warga dan pengendara yang melintas."
    ),
    (
        "Begitu hujan turun, aspal berlubang itu langsung berubah menjadi kubangan "
        "air keruh. Setiap hari pengendara motor harus mengerem mendadak dan zig-zag "
        "demi menghindari cipratan maupun jebakan batu."
    ),
    (
        "Sudah berulang kali warga melapor dan menandai lubang dengan batang kayu "
        "serta pot bekas. Namun jawabannya selalu sama: masih menunggu proses anggaran "
        "hingga berbulan-bulan tak kunjung datang."
    ),
    (
        "Hingga suatu sore terdengar kabar mengejutkan bahwa rombongan pejabat pusat "
        "akan melintas esok pagi. Seketika itu juga, suasana jalan mendadak berubah "
        "menjadi proyek paling sibuk sepanjang tahun."
    ),
    (
        "Hanya dalam semalam di bawah sorot lampu proyek, lubang jalan langsung disulap "
        "menjadi aspal hitam mulus. Trotoar dicat belang mengkilap, dan rumput liar "
        "di tepi gang langsung dibabat bersih."
    ),
    (
        "Esok paginya, iring-iringan mobil pejabat melaju sangat mulus tanpa satu pun "
        "guncangan. Warga di pinggir jalan hanya tersenyum maklum, ternyata jalanan "
        "bisa cepat mulus bila ditunggu tamu penting."
    ),
]

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "jalan_disulap_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jalan-disulap-pejabat", "subtitles.json")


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
            start_s = chunk["offset"] / 10_000_000.0
            dur_s = chunk["duration"] / 10_000_000.0
            end_s = start_s + dur_s
            words.append(
                {
                    "text": chunk["text"],
                    "startSec": round(start_s, 3),
                    "endSec": round(end_s, 3),
                    "startFrame": int(round(start_s * FPS)),
                    "endFrame": int(round(end_s * FPS)),
                }
            )

    with open(OUTPUT_MP3, "wb") as f:
        for c in audio_chunks:
            f.write(c)

    last_end_s = words[-1]["endSec"] if words else 65.0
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
