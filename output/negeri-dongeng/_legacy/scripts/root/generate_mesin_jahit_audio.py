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
        "Dari balik sudut rumah yang sederhana, bunyi ketukan mesin jahit tua kerap "
        "terdengar paling pagi. Seorang ibu penjahit rumahan merapikan tumpukan kain "
        "dan benang penuh ketekunan."
    ),
    (
        "Baju seragam hingga celana pesanan tetangga sekitar datang silih berganti "
        "tiap hari. Meski upahnya tak selalu besar, setiap jahitan diselesaikan serapi "
        "mungkin demi menjaga kepercayaan warga."
    ),
    (
        "Saat malam makin larut dan rumah lain mulai terlelap, cahaya lampu meja "
        "hangat masih menyala. Jemarinya tetap mengarahkan jarum tanpa sekalipun "
        "terdengar keluhan capek keluar dari bibirnya."
    ),
    (
        "Lembar demi lembar upah jahitan dan recehan rupiah dikumpulkan rapi di balik "
        "amplop kayu. Semua disisihkan khusus untuk melunasi buku pelajaran sekolah "
        "hingga uang semester kuliah anak-anaknya."
    ),
    (
        "Bertahun-tahun berlalu bersama suara putaran roda mesin jahit tersebut, kerja "
        "kerasnya berbuah manis. Anak-anak yang dulu belajar di ruang tamu akhirnya "
        "berdiri gagah mengenakan toga sarjana."
    ),
    (
        "Kini ketika mereka telah meraih gelar dan masa depan cerah, mesin jahit di "
        "sudut rumah itu tetap dikenang sebagai saksi paling sunyi dari cinta tak "
        "terbatas orang tua."
    ),
]

HIGHLIGHT_WORDS = {
    "sudut",
    "mesin",
    "jahit",
    "ibu",
    "penjahit",
    "kain",
    "ketekunan",
    "tetangga",
    "upahnya",
    "kepercayaan",
    "larut",
    "lampu",
    "hangat",
    "jarum",
    "capek",
    "recehan",
    "rupiah",
    "sekolah",
    "kuliah",
    "manis",
    "toga",
    "sarjana",
    "gelar",
    "cerah",
    "saksi",
    "cinta",
    "orang",
    "tua",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "mesin_jahit_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "mesin-jahit-sarjana", "subtitles.json")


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
