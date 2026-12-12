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
        "Menghubungkan Kota Kopenhagen di Denmark dan Malmo di Swedia, membentang salah satu "
        "keajaiban teknik paling unik di dunia: Jembatan Oresund. Dibangun pada tahun seribu "
        "sembilan ratus sembilan puluh lima hingga tahun dua ribu sepanjang enam belas kilometer, "
        "jalur lintas dua negara ini memadukan jembatan kabel pancang tujuh koma delapan kilometer, "
        "pulau buatan di tengah laut, lalu tiba-tiba menghilang menjadi terowongan bawah laut."
    ),
    (
        "Mengapa para insinyur tidak membangun jembatan penuh hingga ke pantai Denmark? Ada dua "
        "alasan teknik yang sangat krusial. Pertama, menara pilon setinggi dua ratus empat meter "
        "akan membahayakan jalur lepas landas pesawat di Bandara Kopenhagen. Kedua, deretan pilar "
        "di laut dangkal berisiko menghambat aliran air serta bongkahan es dari Laut Baltik."
    ),
    (
        "Solusinya sungguh brilian. Di tengah selat, mereka membangun pulau buatan Peberholm "
        "sepanjang empat kilometer dari material kerukan dasar laut sebagai titik transisi. "
        "Dari pulau inilah kendaraan turun menembus Terowongan Drogden sepanjang empat kilometer "
        "yang dirakit dari dua puluh segmen beton raksasa di bawah dasar samudra."
    ),
    (
        "Di bagian jembatan kabel pancangnya, struktur rangka baja dua tingkat memisahkan dua moda "
        "transportasi sekaligus: jalan tol empat lajur di dek atas, dan jalur rel kereta api "
        "berkecepatan tinggi di dek bawah. Seluruh kabel pancang serta sambungan bajanya dirancang "
        "kaku menghadapi badai angin kencang dan getaran berat Laut Utara."
    ),
    (
        "Hingga kini, melalui pemeliharaan terpadu pada sensor kabel, sistem ventilasi terowongan, "
        "dan rel kereta api, Jembatan Oresund berdiri megah sebagai simbol persatuan Skandinavia "
        "sekaligus bukti kecerdasan teknik sipil modern."
    ),
]

HIGHLIGHT_WORDS = {
    "kopenhagen",
    "denmark",
    "malmo",
    "swedia",
    "jembatan",
    "oresund",
    "kabel",
    "pancang",
    "pulau",
    "buatan",
    "terowongan",
    "pilon",
    "pesawat",
    "bandara",
    "baltik",
    "es",
    "peberholm",
    "drogden",
    "segmen",
    "beton",
    "samudra",
    "rangka",
    "baja",
    "tol",
    "kereta",
    "api",
    "badai",
    "pemeliharaan",
    "sensor",
    "ventilasi",
    "skandinavia",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "oresund_bridge_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "oresund-bridge", "subtitles.json")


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

    triggers = ["Mengapa", "Solusinya", "Di", "Hingga"]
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
