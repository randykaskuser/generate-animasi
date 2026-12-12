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
        "Di lereng barat daya Gunung Agung pada ketinggian sekitar seribu meter di Karangasem, Bali, "
        "berdiri kompleks pura terbesar dan paling suci di Pulau Dewata: Pura Agung Besakih. Berakar "
        "sejak abad kedelapan hingga kesepuluh Masehi dan berkembang pesat pada era Dinasti Warmadewa, "
        "pura ini memadukan spiritualitas luhur dengan kecerdasan rekayasa lereng gunung berapi."
    ),
    (
        "Alih-alih meratakan gunung secara paksa, para leluhur Bali menerapkan tata ruang berundak "
        "yang mengikuti kontur alami lereng Gunung Agung. Teras demi teras disusun rapi dari batu "
        "padas dan batu kali yang saling mengunci, membentuk transisi ruang suci yang kokoh sekaligus "
        "mengalirkan air hujan pegunungan tanpa memicu longsor."
    ),
    (
        "Keajaiban konstruksi terlihat jelas pada bangunan suci beratap ijuk bertingkat ganjil yang "
        "disebut Meru. Rangka utamanya dibuat dari kayu keras pilihan yang dirakit memakai sistem "
        "sambungan pasak kayu dan lilitan tali ijuk fleksibel tanpa paku besi kaku, lalu ditutup "
        "lapisan ijuk hitam tebal yang tahan hujan tropis."
    ),
    (
        "Saat getaran vulkanik Gunung Agung maupun gempa bumi tektonik mengguncang Bali, sistem "
        "sambungan pasak dan tali ijuk bekerja seperti peredam alami. Menara Meru mampu bergoyang "
        "lentur mengikuti gelombang getaran tanpa patah, menjaga kesucian struktur utamanya tetap "
        "tegak melintasi berabad-abad."
    ),
    (
        "Hari ini, pelestarian Pura Besakih terus diperkuat melalui penataan kawasan serta penguatan "
        "talud lereng modern tanpa sedikit pun mengubah struktur pura utama, menjaga warisan agung "
        "Bali tetap lestari bagi generasi mendatang."
    ),
]

HIGHLIGHT_WORDS = {
    "gunung",
    "agung",
    "karangasem",
    "bali",
    "pura",
    "besakih",
    "dinasti",
    "warmadewa",
    "berundak",
    "kontur",
    "teras",
    "batu",
    "padas",
    "kali",
    "longsor",
    "ijuk",
    "ganjil",
    "meru",
    "kayu",
    "pasak",
    "tali",
    "fleksibel",
    "vulkanik",
    "gempa",
    "bumi",
    "peredam",
    "lentur",
    "pelestarian",
    "penataan",
    "talud",
    "lereng",
    "warisan",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "pura_besakih_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "pura-besakih", "subtitles.json")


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

    triggers = ["Alih-alih", "Keajaiban", "Saat", "Hari"]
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
