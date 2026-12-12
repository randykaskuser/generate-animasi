import asyncio
import json
import os
import edge_tts

TEXT = """Pernahkah kamu melihat betapa penuh sesaknya kereta komuter atau bus kota saat jam pulang kerja tiba? Di tengah deretan orang yang sama-sama lelah berdiri seharian, sebuah kursi kosong terasa begitu berharga.
Lihatlah pemuda di ujung kursi itu. Wajahnya tampak paling lesu setelah seharian bekerja tanpa henti. Namun tak lama berselang, pintu gerbong terbuka, dan masuklah seorang nenek lansia serta orang tua yang menggendong anak kecil.
Di sebelah pemuda itu, beberapa penumpang duduk mulai menyadari kehadiran mereka yang berdiri rapuh di lorong. Namun anehnya, ada yang mendadak memejamkan mata pura-pura tertidur, dan ada pula yang menunduk kaku menatap layar ponsel.
Justru di saat itulah, pemuda yang terlihat paling capek itu menarik napas pelan. Tanpa banyak bicara, ia langsung bangkit berdiri dengan senyum hangat, lalu mempersilakan kursinya untuk ditempati terlebih dahulu.
Seketika suasana kaku di dalam gerbong itu mencair menjadi haru. Nenek itu duduk dengan napas lega, anak kecil itu ikut tersenyum tenang, sementara sang pemuda kembali berpegangan dengan hati yang jauh lebih ringan.
Empati memang tidak pernah menunggu kita punya tenaga yang berlebih. Terkadang satu kursi yang kita relakan hari ini adalah wujud syukur terbaik bahwa kita masih diberi kekuatan untuk mengasihi sesama.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/kursi_kosong_transportasi_narasi.mp3"
OUTPUT_SUBTITLES = "content/kursi-kosong-transportasi/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Kursi Kosong Transportasi Umum voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-4%",
        pitch="-1Hz",
        boundary="WordBoundary"
    )

    words = []
    audio_data = bytearray()

    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            start_sec = event["offset"] / 10_000_000
            end_sec = start_sec + (event["duration"] / 10_000_000)
            words.append({
                "text": event["text"],
                "startFrame": round(start_sec * 30),
                "endFrame": round(end_sec * 30),
                "startSec": round(start_sec, 3),
                "endSec": round(end_sec, 3)
            })

    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)

    total_duration = words[-1]["endSec"] if words else 0.0
    total_frames = round(total_duration * 30) + 36

    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump({
            "words": words,
            "totalWords": len(words),
            "durationSec": total_duration,
            "durationFrames": total_frames
        }, f, indent=2, ensure_ascii=False)

    print(f"Done! Audio: {len(audio_data)} bytes, {len(words)} words, {total_duration:.2f}s ({total_frames} frames)", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
