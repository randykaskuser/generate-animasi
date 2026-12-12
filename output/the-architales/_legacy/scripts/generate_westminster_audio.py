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
        "Di tepi Sungai Thames, London, berdiri salah satu ikon arsitektur paling termasyhur di "
        "dunia: Palace of Westminster dan Menara Jam Big Ben. Setelah kebakaran hebat tahun "
        "seribu delapan ratus tiga puluh empat menghancurkan istana lama, arsitek Charles Barry "
        "dan Augustus Pugin membangunnya kembali pada tahun seribu delapan ratus empat puluh "
        "hingga seribu delapan ratus tujuh puluh dengan gaya Neo Gotik yang megah."
    ),
    (
        "Membangun istana raksasa di atas tanah rawa tepi Sungai Thames menuntut rekayasa luar "
        "biasa. Para insinyur mengecor fondasi rakit beton tebal agar bangunan tidak amblas, "
        "lalu merakit rangka atap dari besi cor tahan api untuk memastikan tragedi kebakaran "
        "seribu delapan ratus tiga puluh empat tidak pernah terulang."
    ),
    (
        "Yang paling mencengangkan adalah pembangunan Elizabeth Tower setinggi sembilan puluh enam "
        "meter. Menara jam ini dibangun bertahap dari dalam menggunakan derek internal tanpa "
        "perancah luar sama sekali, agar dinding batu kapurnya tetap rapi dan bebas hambatan "
        "angin London."
    ),
    (
        "Di puncaknya, mekanisme jam raksasa Big Ben berdetak dengan presisi legendaris. Untuk "
        "menjaga akurasi waktu hingga sepersekian detik, para teknisi masih meletakkan koin "
        "tembaga lama di atas pendulumnya, menambah atau mengurangi satu koin saja mengubah "
        "kecepatan jam sebesar dua per lima detik per hari."
    ),
    (
        "Hingga kini, proyek restorasi menyeluruh bernilai miliaran poundsterling dijalankan "
        "untuk memperbaiki keretakan batu kapur serta meremajakan mekanisme loncengnya, menjaga "
        "Palace of Westminster dan Big Ben terus berdentang gagah melintasi abad."
    ),
]

HIGHLIGHT_WORDS = {
    "sungai",
    "thames",
    "london",
    "palace",
    "westminster",
    "big",
    "ben",
    "kebakaran",
    "charles",
    "barry",
    "augustus",
    "pugin",
    "neo",
    "gotik",
    "rawa",
    "fondasi",
    "rakit",
    "beton",
    "rangka",
    "atap",
    "besi",
    "cor",
    "tahan",
    "api",
    "elizabeth",
    "tower",
    "derek",
    "internal",
    "perancah",
    "batu",
    "kapur",
    "mekanisme",
    "jam",
    "presisi",
    "koin",
    "tembaga",
    "pendulum",
    "restorasi",
    "poundsterling",
    "lonceng",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "palace_of_westminster_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "palace-of-westminster", "subtitles.json")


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

    triggers = ["Membangun", "Yang", "Di", "Hingga"]
    print("\n--- SCENE BOUNDARY PAUSE MIDPOINTS ---")
    for trig in triggers:
        for i, w in enumerate(words):
            if w["text"] == trig and i > 10:
                if trig == "Di" and i < 120:
                    continue
                prev_w = words[i - 1]
                mid = (prev_w["endFrame"] + w["startFrame"]) // 2
                print(
                    f"Before '{w['text']}' (word[{i}], start={w['startFrame']}) "
                    f"after '{prev_w['text']}' (end={prev_w['endFrame']}) => midpoint = {mid}"
                )
                break


if __name__ == "__main__":
    asyncio.run(main())
