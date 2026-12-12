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
        "Membentang gagah di atas Sungai Barito wilayah Marabahan, Barito Kuala, "
        "Kalimantan Selatan, Jembatan Rumpiang sepanjang tujuh ratus lima puluh tiga "
        "meter menjadi tulang punggung baru penghubung darat pesisir Kalimantan Selatan."
    ),
    (
        "Dibangun pada tahun 2003 hingga 2008, proyek ini menaklukkan tantangan berat "
        "berupa pengecoran pilar beton di arus deras sungai serta lapisan tanah rawa "
        "gambut dalam menggunakan tiang pancang pipa baja berukuran besar."
    ),
    (
        "Bagian tengahnya mengandalkan struktur rangka baja pelengkung atau steel arch "
        "truss berbentang utama dua ratus meter. Lengkung baja merah raksasa ini "
        "memindahkan beban kendaraan secara efisien ke kedua pilar utama sungai."
    ),
    (
        "Saat merakit lengkungan raksasanya, para insinyur menerapkan metode kantilever "
        "berimbang. Segmen rangka baja dipasang serentak dari kedua sisi menara ditahan "
        "kabel pengimbang sementara hingga bertemu presisi di puncak tengah bentangan."
    ),
    (
        "Teknik perakitan tanpa perancah di tengah sungai tersebut sengaja dipilih agar "
        "arus lalu lintas kapal tongkang bermuatan di perairan Barito tetap melintas "
        "lancar selama masa konstruksi maupun setelah jembatan beroperasi."
    ),
    (
        "Demi keamanan jangka panjang, sekeliling pilar utamanya dipasangi sistem "
        "fender pelindung benturan kapal tongkang, disertai pemeriksaan rutin struktur "
        "rangka serta pelapisan ulang cat anti karat modern guna melawan cuaca lembap sungai."
    ),
]

HIGHLIGHT_WORDS = {
    "barito",
    "marabahan",
    "rumpiang",
    "2003",
    "2008",
    "pilar",
    "gambut",
    "pancang",
    "pipa",
    "baja",
    "pelengkung",
    "arch",
    "truss",
    "dua",
    "ratus",
    "meter",
    "merah",
    "kantilever",
    "berimbang",
    "kabel",
    "perancah",
    "kapal",
    "tongkang",
    "fender",
    "pelindung",
    "karat",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "rumpiang_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jembatan-rumpiang", "subtitles.json")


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
