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
        "Di kawasan bersejarah Kota Tua Jakarta, berdiri megah salah satu gedung kolonial terindah "
        "di Indonesia: Gedung Bank Indonesia, yang dahulu bernama De Javasche Bank. Dibangun secara "
        "bertahap sejak tahun seribu sembilan ratus sembilan hingga seribu sembilan ratus tiga puluh "
        "tujuh oleh biro arsitek ternama Eduard Cuypers dan Marius Hulswit, bangunan ini memadukan "
        "kemegahan Neo Renaisans Eropa dengan adaptasi cerdas bagi iklim tropis."
    ),
    (
        "Untuk menaklukkan teriknya matahari Jakarta tanpa pendingin udara modern, para arsitek "
        "merancang dinding bata berlapis ganda dengan rongga udara di tengahnya guna meredam "
        "rambatan panas. Mereka juga memasang jendela kaca patri artistik berventilasi tinggi, "
        "yang mengalirkan udara panas keluar sambil membiarkan cahaya alami masuk dengan lembut."
    ),
    (
        "Di bawah lantainya yang anggun, tersembunyi benteng penyimpanan kekayaan negara: ruang "
        "brankas bawah tanah atau kluis. Ruangan ini dibungkus dinding beton bertulang ekstra tebal "
        "dan pintu baja masif yang dirancang kedap air bah serta tahan api, menjaga cadangan emas "
        "dan uang kertas tetap aman meski banjir besar melanda Batavia."
    ),
    (
        "Demi menyelamatkan mahakarya sejarah ini, dilakukan pemugaran cagar budaya secara teliti "
        "untuk mengubahnya menjadi Museum Bank Indonesia. Tata pencahayaan museum modern serta "
        "sistem pengatur suhu dan kelembapan udara dipasang presisi untuk melindungi koleksi "
        "numismatik tanpa sedikit pun mengubah struktur aslinya."
    ),
    (
        "Hari ini, saat senja turun di Kota Tua Jakarta, fasad putih Gedung Bank Indonesia kembali "
        "bersinar megah, menjadi saksi hidup perjalanan ekonomi Nusantara sekaligus bukti kecerdasan "
        "arsitektur tropis yang bertahan melampaui satu abad."
    ),
]

HIGHLIGHT_WORDS = {
    "kota",
    "tua",
    "jakarta",
    "bank",
    "indonesia",
    "javasche",
    "eduard",
    "cuypers",
    "marius",
    "hulswit",
    "neo",
    "renaisans",
    "tropis",
    "dinding",
    "bata",
    "ganda",
    "rongga",
    "udara",
    "kaca",
    "patri",
    "ventilasi",
    "brankas",
    "kluis",
    "beton",
    "bertulang",
    "baja",
    "tahan",
    "api",
    "emas",
    "batavia",
    "pemugaran",
    "cagar",
    "budaya",
    "museum",
    "pencahayaan",
    "kelembapan",
    "numismatik",
    "nusantara",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "museum_bank_indonesia_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "museum-bank-indonesia", "subtitles.json")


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

    triggers = ["Untuk", "Di", "Demi", "Hari"]
    print("\n--- SCENE BOUNDARY PAUSE MIDPOINTS ---")
    for trig in triggers:
        for i, w in enumerate(words):
            if w["text"] == trig and i > 10:
                if trig == "Di" and i < 80:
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
