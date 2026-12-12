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
        "Membelah perairan biru Selat Riau yang berarus kuat, berdiri megah Jembatan Tengku Fisabilillah "
        "atau yang akrab dikenal sebagai Jembatan Barelang Satu. Dibangun pada tahun seribu sembilan ratus "
        "sembilan puluh dua hingga seribu sembilan ratus sembilan puluh delapan, inilah ikon utama dari "
        "rangkaian enam jembatan yang menyatukan Pulau Batam, Rempang, dan Galang."
    ),
    (
        "Dengan panjang total enam ratus empat puluh dua meter dan bentang utama tiga ratus lima puluh meter, "
        "jembatan ini mengusung struktur kabel pancang modern. Dua menara pilon beton berbentuk huruf H "
        "menjulang setinggi seratus delapan belas meter, menopang kipas kabel baja raksasa yang memikul "
        "seluruh beban dek di atas lautan."
    ),
    (
        "Tantangan paling ekstrem muncul di bawah permukaan laut. Untuk menaklukkan arus kuat Selat Riau, "
        "insinyur menancapkan dinding baja kedap air bernama cofferdam hingga ke dasar laut, lalu memompa "
        "air keluar agar pengecoran fondasi tiang beton dapat dilakukan kering dan presisi."
    ),
    (
        "Sementara itu, demi memastikan kapal kargo internasional tetap leluasa melintas di bawah dek "
        "setinggi tiga puluh delapan meter, pembangunan badan jembatan memakai metode kantilever berimbang. "
        "Segmen dek dipasang simetris ke kiri dan kanan dari tiap menara tanpa perancah di tengah perairan."
    ),
    (
        "Kini, hampir tiga dekade melayani lintas pulau, ketangguhan Jembatan Barelang dijaga ketat melalui "
        "sistem sensor tegangan kabel real-time serta pelapisan anti-korosi air laut modern, menjadikannya "
        "kebanggaan teknik sipil maritim Indonesia."
    ),
]

HIGHLIGHT_WORDS = {
    "selat",
    "riau",
    "tengku",
    "fisabilillah",
    "barelang",
    "batam",
    "rempang",
    "galang",
    "kabel",
    "pancang",
    "pilon",
    "h",
    "cofferdam",
    "fondasi",
    "kapal",
    "kargo",
    "internasional",
    "kantilever",
    "berimbang",
    "sensor",
    "real-time",
    "anti-korosi",
    "maritim",
    "indonesia",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "jembatan_barelang_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "jembatan-barelang", "subtitles.json")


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

    # Smooth micro-gaps so kinetic subtitles stay crisp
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

    triggers = ["Dengan", "Tantangan", "Sementara", "Kini"]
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
