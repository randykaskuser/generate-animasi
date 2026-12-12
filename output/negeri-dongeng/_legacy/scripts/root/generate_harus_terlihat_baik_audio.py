import asyncio
import json
import os
import edge_tts

TEXT = """Pernahkah kamu pulang larut malam di kamar kos yang sepi, dengan tubuh sangat lelah, tabungan terus menipis, dan pikiran penuh oleh beban kerja yang tak kunjung reda?
Namun seketika ponselmu berdering. Di seberang sana terdengar suara ibu dan keluarga di rumah yang hangat menanyakan kabarmu, pekerjaanmu, serta apakah uang makanmu cukup bulan ini.
Saat itulah budaya lama langsung bekerja: kamu menarik napas dalam, memasang senyum lebar bak topeng ceria, lalu menjawab seolah semuanya berjalan lancar dan baik-baik saja.
Semua masalah disembunyikan rapat di balik tawa santai di meja keluarga besar, karena kamu takut dianggap lemah, gagal bertahan di perantauan, atau tak tega melihat orang tua ikut khawatir.
Akibatnya, keluarga pulang dengan rasa tenang, sementara dirimu kembali menanggung beban berat seorang diri. Menjaga perasaan orang lain memang mulia, namun memendam luka terlalu lama justru membuat hati makin kesepian.
Tidak apa-apa sesekali berkata bahwa hari ini sedang berat. Berbagi cerita jujur bukan tanda kelemahan, karena keluarga justru hadir untuk menjadi tempat pulang, bukan sekadar penonton kesuksesan kita.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/harus_terlihat_baik_narasi.mp3"
OUTPUT_SUBTITLES = "content/harus-terlihat-baik/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Harus Terlihat Baik voiceover with Edge-TTS...",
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
