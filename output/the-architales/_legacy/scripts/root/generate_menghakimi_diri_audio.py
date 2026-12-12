import asyncio
import json
import os
import edge_tts

TEXT = """Ketika seorang teman melakukan kesalahan dan merasa bersalah, kita begitu cepat memaafkan. Kita menenangkan hatinya sambil berkata, tidak apa-apa, setiap orang pasti pernah keliru saat belajar.
Saat orang terdekat jatuh gagal, kita rela duduk berlama-lama memberi semangat tulus. Kita ingatkan mereka bahwa proses tiap manusia berbeda, dan kegagalan hari ini bukanlah akhir segalanya.
Bahkan ketika rekan di sekitar meraih pencapaian baru, kita ikut tersenyum dan ringan memberi pujian hangat. Hati kita mampu melihat usaha keras mereka dengan begitu lapang.
Namun anehnya, kelembutan itu mendadak hilang ketika berhadapan dengan cermin diri sendiri. Baru melakukan kesalahan kecil saja, suara di kepala langsung menghukum tanpa belas kasihan sepanjang malam.
Begitu pula saat langkah hidup terasa lebih lambat dari teman sebaya, kita kerap mencela diri sebagai orang lemah, seakan semua usaha bertahun-tahun tidak pernah berarti apa-apa.
Cobalah perlakukan dirimu sendiri sebagaimana kamu menyayangi sahabat baikmu. Kamu berhak menerima maaf, kesabaran, dan tepukan lembut di bahu saat melangkah pelan menyusuri hidup.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/menghakimi_diri_narasi.mp3"
OUTPUT_SUBTITLES = "content/menghakimi-diri-sendiri/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Menghakimi Diri Sendiri voiceover with Edge-TTS...",
        flush=True,
    )
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-4%",
        pitch="-1Hz",
        boundary="WordBoundary",
    )

    words = []
    audio_data = bytearray()

    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            start_sec = event["offset"] / 10_000_000
            end_sec = start_sec + (event["duration"] / 10_000_000)
            words.append(
                {
                    "text": event["text"],
                    "startFrame": round(start_sec * 30),
                    "endFrame": round(end_sec * 30),
                    "startSec": round(start_sec, 3),
                    "endSec": round(end_sec, 3),
                }
            )

    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)

    total_duration = words[-1]["endSec"] if words else 0.0
    total_frames = round(total_duration * 30) + 36

    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(
            {
                "words": words,
                "totalWords": len(words),
                "durationSec": total_duration,
                "durationFrames": total_frames,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(
        f"Done! Audio: {len(audio_data)} bytes, {len(words)} words, "
        f"{total_duration:.2f}s ({total_frames} frames)",
        flush=True,
    )


if __name__ == "__main__":
    asyncio.run(main())
