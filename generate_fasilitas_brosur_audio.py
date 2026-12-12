import asyncio
import json
import os
import edge_tts

TEXT = """Di brosur rencana pembangunan, fasilitas publik kota selalu tampak megah dan memikat. Taman kota hijau tertata, halte modern berkilau, hingga jembatan penyeberangan futuristis dipamerkan penuh warna.
Saat peresmian tiba, pita merah digunting meriah di depan kamera. Beragam janji manis terlontar bahwa fasilitas ini bakal membuat warga nyaman untuk jangka waktu panjang.
Namun beberapa bulan kemudian, wajahnya di lapangan berubah drastis. Cat jembatan cepat kusam berkarat, atap halte mulai bocor berdebu, dan taman kota dibiarkan kurang terawat.
Saat malam tiba, lampu penerangan padam gelap gulita tanpa kunjung diganti. Pekerja yang pulang malam terpaksa melangkah hati-hati melewati fasilitas rapuh yang jauh dari janji brosur.
Akar masalahnya kerap bersembunyi di balik prioritas anggaran. Dana besar difokuskan hanya pada pembangunan awal yang mentereng, tanpa alokasi serius untuk perawatan rutin berkelanjutan.
Fasilitas umum dibangun bukan sekadar untuk terlihat cantik di lembaran brosur. Keberhasilan sejati terwujud bila lampu tetap menyala, struktur tetap kokoh, dan terus terawat sepanjang tahun.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/fasilitas_brosur_narasi.mp3"
OUTPUT_SUBTITLES = "content/fasilitas-cantik-brosur/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Fasilitas Cantik Brosur voiceover with Edge-TTS...",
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
