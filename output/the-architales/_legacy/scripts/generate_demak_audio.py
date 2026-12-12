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
        "Di jantung Kota Demak, Jawa Tengah, berdiri salah satu masjid tertua sekaligus pusat "
        "penyebaran Islam pertama di Pulau Jawa: Masjid Agung Demak. Dibangun pada abad kelima belas "
        "sekitar tahun seribu empat ratus tujuh puluh sembilan Masehi oleh Raden Patah bersama para "
        "Wali Songo, masjid ini menjadi saksi lahirnya peradaban Islam Nusantara."
    ),
    (
        "Keunikannya langsung terlihat pada atap limas bersusun tiga yang disebut tajug, tanpa kubah "
        "seperti masjid Timur Tengah. Tiga tingkat atap sirap kayu yang melambangkan Iman, Islam, "
        "dan Ihsan ini ditopang langsung oleh empat pilar kayu jati raksasa bernama Saka Guru di ruang utama."
    ),
    (
        "Dari keempat pilar tersebut, lahirlah keajaiban rekayasa kayu legendaris bernama Saka Tatal "
        "karya Sunan Kalijaga. Alih-alih satu batang pohon utuh, tiang raksasa ini dirakit dari "
        "serpihan potongan kayu jati yang disusun rapat, dipadatkan, diikat kuat, dan dipasak menyatu secara presisi."
    ),
    (
        "Seluruh kerangka masjidnya disambung memakai teknik pasak dan purusan kayu tanpa satu pun "
        "paku besi modern, serta bertumpu di atas umpak batu. Struktur kayu elastis ini membuat bangunan "
        "mampu bergoyang lentur dan meredam guncangan gempa bumi Pulau Jawa selama ratusan tahun."
    ),
    (
        "Hingga hari ini, lebih dari lima abad berdiri, Masjid Agung Demak terus dirawat melalui "
        "pemugaran cagar budaya pada struktur kayu jati serta penggantian sirap autentik, menjaga "
        "warisan agung Wali Songo tetap lestari lintas generasi."
    ),
]

HIGHLIGHT_WORDS = {
    "demak",
    "jawa",
    "islam",
    "masjid",
    "agung",
    "raden",
    "patah",
    "wali",
    "songo",
    "nusantara",
    "limas",
    "tajug",
    "iman",
    "ihsan",
    "jati",
    "saka",
    "guru",
    "tatal",
    "sunan",
    "kalijaga",
    "serpihan",
    "pasak",
    "purusan",
    "paku",
    "umpak",
    "elastis",
    "gempa",
    "pemugaran",
    "cagar",
    "budaya",
    "sirap",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "masjid_agung_demak_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "masjid-agung-demak", "subtitles.json")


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

    triggers = ["Keunikannya", "Dari", "Seluruh", "Hingga"]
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
