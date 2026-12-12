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
        "Di tepi Sungai Batanghari, Jambi, tersembunyi kompleks percandian Hindu Buddha terluas "
        "di Asia Tenggara: Candi Muaro Jambi. Membentang seluas lebih dari tiga ribu sembilan "
        "ratus delapan puluh satu hektare dan dibangun pada abad ketujuh hingga kedua belas "
        "Masehi pada masa Kerajaan Sriwijaya dan Melayu Kuno, kawasan ini pernah menjadi pusat "
        "pendidikan dan peradaban besar Nusantara."
    ),
    (
        "Berbeda dengan candi-candi di Jawa yang memakai batu andesit vulkanik, seluruh bangunan "
        "suci di Muaro Jambi, seperti Candi Tinggi dan Candi Gumpung, dibangun menggunakan batu "
        "bata merah berukuran besar. Warna terakota hangatnya menciptakan identitas arsitektur "
        "khas Sumatra yang megah di tengah rimba tropis."
    ),
    (
        "Yang paling menakjubkan, para arsitek kuno tidak memakai semen modern sama sekali. "
        "Setiap batu bata merah digosok satu sama lain menggunakan air dan abu sekam hingga "
        "permukaannya sangat halus, rata, dan melekat presisi melalui gaya hisap alami yang "
        "bertahan lebih dari seribu tahun."
    ),
    (
        "Karena berada di dataran rendah rawan luapan Sungai Batanghari, masyarakat kuno merancang "
        "jaringan kanal, parit, dan kolam buatan raksasa mengelilingi kompleks candi. Sistem "
        "hidrolika ini berfungsi ganda: mengendalikan banjir musiman sekaligus menjadi jalur "
        "transportasi perahu kuno."
    ),
    (
        "Hari ini, melalui pemugaran cagar budaya yang teliti dan penataan kawasan terpadu modern, "
        "Candi Muaro Jambi kembali bersinar sebagai warisan dunia kebanggaan Indonesia yang "
        "lestari lintas generasi."
    ),
]

HIGHLIGHT_WORDS = {
    "sungai",
    "batanghari",
    "jambi",
    "muaro",
    "candi",
    "asia",
    "tenggara",
    "hektare",
    "sriwijaya",
    "melayu",
    "kuno",
    "nusantara",
    "andesit",
    "tinggi",
    "gumpung",
    "bata",
    "merah",
    "terakota",
    "sumatra",
    "semen",
    "digosok",
    "air",
    "abu",
    "sekam",
    "presisi",
    "kanal",
    "parit",
    "kolam",
    "hidrolika",
    "banjir",
    "transportasi",
    "perahu",
    "pemugaran",
    "cagar",
    "budaya",
    "indonesia",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "candi_muaro_jambi_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "candi-muaro-jambi", "subtitles.json")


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

    words = []
    audio_chunks = []

    configs = [
        {"rate": RATE, "pitch": PITCH},
        {"rate": RATE},
        {"rate": "-5%"},
        {"rate": "+0%"},
    ]
    last_err = None
    for idx_cfg, cfg in enumerate(configs, start=1):
        try:
            words = []
            audio_chunks = []
            communicate = edge_tts.Communicate(
                FULL_TEXT,
                VOICE,
                boundary="WordBoundary",
                **cfg,
            )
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
            if audio_chunks:
                break
        except Exception as exc:
            last_err = exc
            print(f"Attempt {idx_cfg} failed ({exc}), retrying...")
            await asyncio.sleep(2)
    else:
        raise last_err or RuntimeError("Failed to generate TTS audio")

    for idx in range(len(words) - 1):
        curr = words[idx]
        nxt = words[idx + 1]
        if curr["endFrame"] > nxt["startFrame"]:
            curr["endFrame"] = nxt["startFrame"]
        elif nxt["startFrame"] - curr["endFrame"] <= 6:
            curr["endFrame"] = nxt["startFrame"]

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

    triggers = ["Berbeda", "Yang", "Karena", "Hari"]
    print("\n--- SCENE BOUNDARY PAUSE MIDPOINTS ---")
    for trig in triggers:
        for i, w in enumerate(words):
            if w["text"] == trig and i > 10:
                prev_w = words[i - 1]
                mid = (prev_w["endFrame"] + w["startFrame"]) // 2
                print(
                    f"Before '{w['text']}' (word[{i}], start={w['startFrame']}) "
                    f"after '{prev_w['text']}' (end={prev_w['endFrame']}) => midpoint = {mid}"
                )
                break


if __name__ == "__main__":
    asyncio.run(main())
