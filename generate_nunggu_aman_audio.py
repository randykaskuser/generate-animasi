import asyncio
import json
import os
import edge_tts

TEXT = """Pernahkah kamu menyimpan segudang ide cemerlang di kepala, entah itu membuka usaha kecil, merintis karya baru, atau memulai perubahan hidup, namun hingga kini satu langkah pun belum pernah benar-benar diambil?
Di buku catatan, semua rencananya tertulis rapi. Namun setiap kali hendak melangkah, selalu ada bisikan yang menahannya: nanti saja tunggu modalnya terkumpul sempurna, tunggu peralatannya lengkap dulu.
Hari demi hari berganti minggu, ia terus menunggu datangnya waktu yang paling pas, padahal jauh di lubuk hatinya, yang paling ia takuti sebenarnya adalah tatapan dan penilaian orang sekitar jika ia sampai gagal.
Tanpa terasa, bulan berganti tahun. Dari balik jendela, ia justru melihat orang lain yang dulu niatnya tak sebanyak dirinya kini sudah berjalan jauh, hanya karena berani memulai dengan perlengkapan seadanya.
Di titik itu ia tersadar, bahwa kata aman sering kali hanyalah topeng halus dari rasa takut. Waktu tidak pernah menunggu kita siap sepenuhnya, dan kesiapan sejati justru tumbuh setelah langkah pertama berani diambil.
Jangan tunggu segalanya sempurna untuk memulai sesuatu yang baik. Mulailah dari hal kecil yang ada di tangan hari ini, karena satu langkah nyata jauh lebih berharga daripada rencana megah yang selamanya hanya diam di kepala.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/nunggu_aman_narasi.mp3"
OUTPUT_SUBTITLES = "content/nunggu-aman/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Nunggu Aman voiceover with Edge-TTS...", flush=True)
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
