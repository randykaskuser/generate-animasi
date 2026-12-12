import asyncio
import json
import os
import subprocess
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-6%"
PITCH = "-1Hz"
FPS = 30

SEGMENTS = [
    (
        "Di sudut jalan utama kota, deretan ubin trotoar tampak masih mulus, rata, "
        "dan nyaman dilalui pejalan kaki. Saluran air di tepinya pun mengalir lancar "
        "tanpa satu pun retakan."
    ),
    (
        "Namun anehnya, setiap memasuki bulan November hingga Desember, jalanan yang "
        "baik-baik saja itu mendadak dipagari seng dan kerucut pembatas. Suara bor "
        "beton kembali memecah pagi warga."
    ),
    (
        "Pekerja diperintah membongkar ubin keramik yang sebenarnya baru dipasang "
        "tahun kemarin. Bukan karena rusak termakan waktu, melainkan demi "
        "menghabiskan sisa serapan anggaran tahunan sebelum tutup buku."
    ),
    (
        "Dalam logika meja birokrasi, dana tersisa sering dianggap kegagalan "
        "perencanaan. Proyek kejar tayang akhir tahun pun digenjot agar pos "
        "anggaran tetap penuh saat tahun berganti."
    ),
    (
        "Ironisnya, hanya beberapa kilometer dari pusat kota, jalan kampung penuh "
        "kubangan lumpur masih dibiarkan bertahun-tahun. Atap ruang kelas sekolah "
        "pinggiran pun tetap bocor menanti perbaikan yang tak kunjung datang."
    ),
    (
        "Membangun kota bukan soal menghabiskan angka di atas kertas kalender "
        "Desember. Setiap rupiah pajak warga seharusnya memperbaiki yang benar-benar "
        "rapuh, bukan membongkar yang sudah utuh."
    ),
]

HIGHLIGHT_WORDS = {
    "trotoar",
    "mulus",
    "nyaman",
    "saluran",
    "november",
    "desember",
    "dipagari",
    "bor",
    "beton",
    "membongkar",
    "keramik",
    "baru",
    "serapan",
    "anggaran",
    "tutup",
    "buku",
    "birokrasi",
    "kejar",
    "tayang",
    "kampung",
    "lumpur",
    "bertahun-tahun",
    "sekolah",
    "bocor",
    "pajak",
    "rapuh",
    "utuh",
}

FULL_TEXT = " ".join(SEGMENTS)
OUTPUT_MP3 = os.path.join("public", "audio", "proyek_trotoar_narasi.mp3")
OUTPUT_JSON = os.path.join("content", "proyek-trotoar-akhir-tahun", "subtitles.json")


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

    last_end_s = words[-1]["endSec"] if words else 70.0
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

    # Also print exact segment boundary midpoints to align scenes
    cum_words = 0
    for i, seg in enumerate(SEGMENTS, 1):
        seg_word_count = len(seg.split())
        seg_start = words[cum_words]["startFrame"] if cum_words < len(words) else 0
        cum_words += seg_word_count
        if cum_words < len(words):
            prev_end = words[cum_words - 1]["endFrame"]
            next_start = words[cum_words]["startFrame"]
            midpoint = (prev_end + next_start) // 2
            print(f"Segment {i}: {seg_word_count} words | start={seg_start}, prev_end={prev_end}, next_start={next_start}, midpoint={midpoint}")
        else:
            prev_end = words[-1]["endFrame"]
            print(f"Segment {i}: {seg_word_count} words | start={seg_start}, prev_end={prev_end}, total={duration_frames}")


if __name__ == "__main__":
    asyncio.run(main())
