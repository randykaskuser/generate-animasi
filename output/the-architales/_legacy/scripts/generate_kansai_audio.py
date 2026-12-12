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
        "Lima kilometer di tengah perairan Teluk Osaka, Jepang, berdiri salah satu mahakarya "
        "teknik sipil paling nekat di dunia: Bandara Internasional Kansai. Dibangun pada tahun "
        "seribu sembilan ratus delapan puluh tujuh hingga seribu sembilan ratus sembilan puluh empat "
        "di atas pulau buatan raksasa sepanjang empat kilometer, bandara ini sengaja ditaruh di "
        "lepas pantai demi menghindari kebisingan kota dan keterbatasan lahan."
    ),
    (
        "Namun di balik kemegahannya, para insinyur menghadapi mimpi buruk geologi yang ekstrem. "
        "Dasar laut Teluk Osaka tersusun dari lapisan lumpur aluvial lunak yang terus mengalami "
        "penurunan permukaan, atau land subsidence, jauh lebih cepat dari perkiraan awal, "
        "mencapai lebih dari sebelas meter sejak awal pembangunan."
    ),
    (
        "Untuk mencegah pulau raksasa ini tenggelam ke dasar laut, tim insinyur menanam jutaan "
        "saluran pasir vertikal bernama sand drains jauh menembus lapisan lumpur. Seperti spons "
        "yang diperas, kolom-kolom pasir ini menyedot dan mengalirkan air keluar dari dalam tanah "
        "liat lunak agar dasar laut memadat dengan cepat dan seragam."
    ),
    (
        "Tidak cukup di situ, di bawah kolom-kolom gedung terminal sepanjang satu koma tujuh "
        "kilometer, dipasang lebih dari sembilan ratus dongkrak hidrolik raksasa. Secara berkala, "
        "bangunan diangkat perlahan untuk menyisipkan pelat baja pengganjal agar lantai tetap rata, "
        "sekaligus terbukti selamat tanpa retak dari guncangan hebat Gempa Besar Kobe tahun sembilan lima."
    ),
    (
        "Hari ini, terhubung ke daratan lewat Jembatan Sky Gate dan terus dipantau setiap "
        "milimeternya, Bandara Internasional Kansai berdiri sebagai bukti bahwa rekayasa presisi "
        "manusia mampu menaklukkan dasar samudra yang paling mustahil sekalipun."
    ),
]

HIGHLIGHT_WORDS = {
    "teluk",
    "osaka",
    "jepang",
    "kansai",
    "bandara",
    "pulau",
    "buatan",
    "empat",
    "lima",
    "kilometer",
    "lumpur",
    "aluvial",
    "penurunan",
    "land",
    "subsidence",
    "sebelas",
    "meter",
    "jutaan",
    "saluran",
    "pasir",
    "vertikal",
    "sand",
    "drains",
    "spons",
    "terminal",
    "sembilan",
    "ratus",
    "dongkrak",
    "hidrolik",
    "pelat",
    "baja",
    "pengganjal",
    "gempa",
    "kobe",
    "jembatan",
    "sky",
    "gate",
    "samudra",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "kansai_airport_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "kansai-international-airport", "subtitles.json")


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
    ]
    last_err = None
    for idx_cfg, cfg in enumerate(configs):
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
            print(f"Attempt {idx_cfg + 1} failed ({exc}), retrying...")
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

    last_end_s = words[-1]["endSec"] if words else 82.0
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

    triggers = ["Namun", "Untuk", "Tidak", "Hari"]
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
