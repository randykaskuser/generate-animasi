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
        "Menjulang megah setinggi lima ratus delapan meter di pusat Kota Taipei, "
        "Taiwan, gedung seratus satu lantai ini tampak unik menyerupai ruas batang "
        "bambu raksasa karya arsitek kenamaan C.Y. Lee."
    ),
    (
        "Dibangun pada tahun 1999 hingga 2004, pencakar langit ini berdiri di kawasan "
        "yang paling sering dihantam gempa bumi dahsyat serta terjangan angin topan "
        "kencang dari Samudra Pasifik setiap tahunnya."
    ),
    (
        "Demi kekuatan fondasi vertikal, rangka bangunannya bertumpu pada delapan pilar "
        "kolom super atau megacolumns dari baja raksasa berisi beton berkekuatan "
        "tinggi, yang mengunci kestabilan menara hingga ratusan meter ke atas."
    ),
    (
        "Keajaiban utamanya bersembunyi di antara lantai delapan puluh tujuh hingga "
        "sembilan puluh dua, berupa bola baja berlapis emas seberat enam ratus enam "
        "puluh ton yang menggantung bebas."
    ),
    (
        "Saat topan atau gempa mengguncang gedung ke kanan, bandul raksasa tersebut "
        "langsung mengayun berlawanan arah ke kiri. Mekanisme penyerap hidroliknya "
        "mampu meredam goyangan gedung hingga empat puluh persen."
    ),
    (
        "Hingga kini, jaringan sensor seismik canggih dan pemantauan ketegangan kabel "
        "bandul bekerja nonstop memantau setiap getaran bumi, menjadikan Taipei 101 "
        "tetap berdiri kokoh melindungi ribuan penghuninya."
    ),
]

HIGHLIGHT_WORDS = {
    "taipei",
    "taiwan",
    "bambu",
    "lee",
    "1999",
    "2004",
    "gempa",
    "topan",
    "delapan",
    "pilar",
    "kolom",
    "super",
    "megacolumns",
    "beton",
    "emas",
    "ton",
    "bandul",
    "berlawanan",
    "hidroliknya",
    "meredam",
    "empat",
    "puluh",
    "persen",
    "sensor",
    "seismik",
    "101",
    "kokoh",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "taipei_101_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "taipei-101", "subtitles.json")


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
