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
        "Di tepi Sungai Nervión yang dulunya suram sebagai pelabuhan industri Spanyol, "
        "berdiri mahakarya berkilau bernama Guggenheim Museum Bilbao. Dibangun pada tahun "
        "seribu sembilan ratus sembilan puluh tiga hingga seribu sembilan ratus sembilan puluh tujuh "
        "oleh arsitek visioner Frank Gehry, museum ini menghidupkan kembali seluruh kota Bilbao "
        "melalui keajaiban arsitektur modern."
    ),
    (
        "Alih-alih kotak beton biasa, Gehry merancang lekukan kurva organik bebas tanpa sudut siku "
        "sedikit pun. Karena terlalu rumit digambar manual, seluruh bentuk bangunannya dihitung "
        "menggunakan perangkat lunak dirgantara CATIA yang biasa dipakai merancang jet tempur, "
        "menghasilkan presisi hingga tingkat milimeter."
    ),
    (
        "Di balik wujudnya yang mengalir seperti layar kapal, tersembunyi rangka kisi baja tiga "
        "dimensi yang rumit dengan ribuan balok unik tak seragam. Di atas rangka tersebut, pekerja "
        "menyusun lebih dari tiga puluh tiga ribu lembaran titanium super tipis setebal nol koma "
        "tiga puluh delapan milimeter, ditata saling tumpang tindih layaknya sisik ikan."
    ),
    (
        "Berkat lapisan tipis titanium murni itu, fasad museum memantulkan cahaya matahari secara "
        "dinamis dari biru perak hingga emas hangat, sekaligus kebal terhadap karat di iklim pesisir "
        "Atlantik yang lembap."
    ),
    (
        "Hingga hari ini, tim konservasi rutin melakukan pembersihan khusus tanpa bahan abrasif "
        "serta pemantauan presisi pada setiap sambungan panel titaniumnya, menjaga kilau abadi "
        "ikon revitalisasi kota paling berpengaruh di dunia."
    ),
]

HIGHLIGHT_WORDS = {
    "nervión",
    "spanyol",
    "guggenheim",
    "bilbao",
    "frank",
    "gehry",
    "kurva",
    "organik",
    "dirgantara",
    "catia",
    "jet",
    "tempur",
    "milimeter",
    "kisi",
    "baja",
    "titanium",
    "sisik",
    "ikan",
    "dinamis",
    "karat",
    "atlantik",
    "lembap",
    "konservasi",
    "revitalisasi",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "guggenheim_bilbao_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "guggenheim-bilbao", "subtitles.json")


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

    triggers = ["Alih-alih", "Di", "Berkat", "Hingga"]
    print("\n--- SCENE BOUNDARY PAUSE MIDPOINTS ---")
    for trig in triggers:
        for i, w in enumerate(words):
            if trig == "Di" and i < 60:
                continue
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
