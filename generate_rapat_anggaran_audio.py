import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-4%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Di sebuah gedung perkantoran bertingkat yang megah, ruang rapat berpendingin "
        "udara disiapkan sejak pagi dengan rapi. Sementara di luar pagar, keluhan "
        "jalan rusak warga masih menanti kejelasan."
    ),
    (
        "Begitu pintu ruang rapat ditutup, suasana langsung berubah sejuk di bawah "
        "embusan AC delapan belas derajat. Kursi empuk dan mikrofon tertata rapi "
        "mengawali agenda rapat koordinasi seremonial."
    ),
    (
        "Di sudut ruangan, deretan meja prasmanan tersaji melimpah dari kue pagi "
        "hingga santap siang mewah. Anggaran rapat terus mengalir deras sebelum satu "
        "pun keputusan nyata lahir."
    ),
    (
        "Jarum jam berputar dari pagi hingga menjelang petang, diisi paparan panjang "
        "dan istilah rumit yang membingungkan. Berlembar-lembar catatan menumpuk "
        "tinggi di atas meja kayu mengkilap."
    ),
    (
        "Ketika rapat maraton akhirnya ditutup dan peserta bersiap pulang, awak media "
        "pun menanyakan hasil akhirnya. Jawaban yang keluar tetap sama klasik: sedang "
        "dalam tahap pengkajian mendalam."
    ),
    (
        "Keesokan harinya di lapangan, lubang jalan dan saluran air tetap dibiarkan "
        "menggantung seperti semula. Rapat berbiaya mahal usai sudah, sementara nasib "
        "warga kembali menunggu kajian berikutnya."
    ),
]

HIGHLIGHT_WORDS = {
    "gedung",
    "rapat",
    "warga",
    "kejelasan",
    "ac",
    "delapan",
    "belas",
    "derajat",
    "seremonial",
    "prasmanan",
    "melimpah",
    "mewah",
    "anggaran",
    "mengalir",
    "keputusan",
    "berputar",
    "petang",
    "istilah",
    "rumit",
    "menumpuk",
    "maraton",
    "klasik",
    "tahap",
    "pengkajian",
    "lubang",
    "menggantung",
    "mahal",
    "kajian",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "rapat_anggaran_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "rapat-anggaran-kajian", "subtitles.json")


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

    with open(OUTPUT_MP3, "wb") as f:
        for c in audio_chunks:
            f.write(c)

    last_end_s = words[-1]["endSec"] if words else 68.0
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


if __name__ == "__main__":
    asyncio.run(main())
