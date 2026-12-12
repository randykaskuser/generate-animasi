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
        "Di atas perbukitan sejuk Gianyar, Bali, tepat menghadap mata air suci Pura Tirta Empul, "
        "berdiri Istana Tampaksiring. Dibangun pada tahun seribu sembilan ratus lima puluh tujuh "
        "hingga seribu sembilan ratus enam puluh tiga atas prakarsa Presiden Soekarno bersama "
        "arsitek R.M. Soedarsono, inilah istana kepresidenan pertama yang dibangun murni setelah "
        "kemerdekaan Indonesia."
    ),
    (
        "Berbeda dari istana warisan kolonial, R.M. Soedarsono memadukan arsitektur modern dengan "
        "tata ruang tradisional Bali, yakni Tri Mandala dan Asta Kosala Kosali. Setiap bangunan "
        "ditata berjenjang mengikuti kontur bukit suci, membagi kawasan secara harmonis dari zona "
        "luar hingga puncak utama Wisma Merdeka dan Wisma Yudhistira."
    ),
    (
        "Keindahan wujudnya lahir dari perpaduan material lokal penuh ketelitian. Pengrajin "
        "menyusun batu padas vulkanik Bali, bata merah gosok tanpa plester yang dirapatkan presisi, "
        "serta rangka kayu jati berukir halus pada Wisma Merdeka dan Wisma Yudhistira, memancarkan "
        "wibawa budaya Nusantara."
    ),
    (
        "Membangun di lereng bukit curam Bali yang rawan gempa menuntut rekayasa tanah luar biasa. "
        "Insinyur memperkuat kontur bukit dengan sistem terasering batu padas bertingkat dan saluran "
        "drainase dalam untuk menahan longsor, sementara struktur kayu jati elastisnya dirancang "
        "tangguh meredam guncangan gempa bumi."
    ),
    (
        "Hingga hari ini, Istana Tampaksiring dirawat berkala sebagai cagar budaya kepresidenan, "
        "mulai dari pembersihan lumut alami batu padas, pelapisan kayu jati, hingga pemantauan "
        "kestabilan lereng. Lebih dari enam dekade berdiri, istana ini tetap lestari sebagai "
        "panggung diplomasi dunia dan kebanggaan arsitektur Indonesia merdeka."
    ),
]

HIGHLIGHT_WORDS = {
    "gianyar",
    "bali",
    "tirta",
    "empul",
    "tampaksiring",
    "soekarno",
    "soedarsono",
    "pertama",
    "kemerdekaan",
    "indonesia",
    "tri",
    "mandala",
    "asta",
    "kosala",
    "kosali",
    "wisma",
    "merdeka",
    "yudhistira",
    "padas",
    "vulkanik",
    "bata",
    "gosok",
    "jati",
    "nusantara",
    "terasering",
    "longsor",
    "gempa",
    "elastisnya",
    "cagar",
    "budaya",
    "diplomasi",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "istana_tampaksiring_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "istana-tampaksiring", "subtitles.json")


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

    # Smooth micro-gaps so subtitles stay crisp without flicker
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

    # Compute exact pause midpoints for the 5 scene boundaries
    triggers = ["Berbeda", "Keindahan", "Membangun", "Hingga"]
    print("\n--- SCENE BOUNDARY PAUSE MIDPOINTS ---")
    for trig in triggers:
        for i, w in enumerate(words):
            if w["text"].startswith(trig) and i > 0:
                prev_w = words[i - 1]
                mid = (prev_w["endFrame"] + w["startFrame"]) // 2
                print(
                    f"Before '{w['text']}' (word[{i}], start={w['startFrame']}) "
                    f"after '{prev_w['text']}' (end={prev_w['endFrame']}) => midpoint = {mid}"
                )
                break


if __name__ == "__main__":
    asyncio.run(main())
