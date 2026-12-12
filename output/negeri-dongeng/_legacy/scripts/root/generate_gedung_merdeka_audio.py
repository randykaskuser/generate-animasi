import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-3%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Berdiri megah di persimpangan legendaris Jalan Asia Afrika Bandung, "
        "Gedung Merdeka bermula pada tahun 1895 sebagai Sociëteit Concordia. "
        "Bangunan awal berbahan kayu dan bata sederhana ini menjadi balai "
        "pertemuan eksklusif para pengusaha perkebunan teh Belanda di tanah Parahyangan."
    ),
    (
        "Pada tahun 1926, arsitek kenamaan Wolff Schoemaker bersama A.F. Aalbers "
        "merombak total struktur lama menjadi mahakarya Art Deco tropis. "
        "Fasad sudutnya dibentuk melengkung dinamis dengan tiang-tiang berundak, "
        "kanopi aerodinamis, serta bukaan ventilasi alami yang sejuk menawan."
    ),
    (
        "Kemegahan aula utama diperkuat oleh bentangan lantai marmer mewah yang diimpor "
        "langsung dari Italia. Demi menghasilkan kejernihan suara sempurna, dinding "
        "dan plafonnya dipasangi panel kayu cikenhout akustik yang mampu menyerap "
        "dengung gema tanpa distorsi frekuensi."
    ),
    (
        "Memasuki awal tahun 1955, Presiden Sukarno menunjuk gedung ini sebagai markas "
        "Konferensi Asia Afrika. Dalam proyek renovasi kilat hanya beberapa minggu, "
        "ribuan tukang dan perajin Bandung memodernisasi tata lampu, podium, serta "
        "interior aula hingga dinamai resmi Gedung Merdeka."
    ),
    (
        "Dari mimbar bersejarah inilah Dasa Sila Bandung dikumandangkan, menggetarkan "
        "dunia dan menyulut gelombang kemerdekaan lintas benua. Dilestarikan dengan anggun "
        "sebagai Museum Konferensi Asia Afrika, mahakarya arsitektur ini abadi "
        "menjadi simbol persatuan dan martabat bangsa."
    ),
]

HIGHLIGHT_WORDS = {
    "bandung",
    "gedung",
    "merdeka",
    "1895",
    "sociëteit",
    "concordia",
    "1926",
    "wolff",
    "schoemaker",
    "aalbers",
    "art",
    "deco",
    "tropis",
    "marmer",
    "italia",
    "cikenhout",
    "akustik",
    "gema",
    "distorsi",
    "1955",
    "sukarno",
    "konferensi",
    "asia",
    "afrika",
    "kaa",
    "dasa",
    "sila",
    "museum",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "gedung_merdeka_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "gedung-merdeka", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 85.0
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
