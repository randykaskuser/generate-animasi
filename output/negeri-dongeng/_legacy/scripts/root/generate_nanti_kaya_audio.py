import asyncio
import json
import os
import edge_tts

TEXT = """Pernahkah kamu menunda ajakan sederhana dari orang terdekat dengan satu kalimat andalan: nanti saja kalau sudah kaya? Saat keluarga mengajak duduk santai atau makan bersama, pikiran kita justru sibuk mengejar mimpi yang belum tiba.
Semua momen kebersamaan terus ditangguhkan oleh alasan yang terasa logis: nanti kalau sudah sukses, nanti kalau tabungan sudah banyak, atau nanti kalau sudah punya waktu luang yang benar-benar tenang.
Namun waktu terus berjalan tanpa menunggu kesiapan kita. Tahun demi tahun berganti, kesibukan pekerjaan makin menumpuk tinggi, sementara rambut orang-orang tercinta di rumah perlahan mulai memutih menua.
Hingga suatu hari, apa yang dulu dikejar akhirnya tercapai. Namun ketika menoleh ke meja makan dengan kondisi yang jauh lebih mapan, kursi di sekelilingnya terasa begitu sunyi karena kesempatan sederhana itu perlahan telah berlalu.
Di titik itulah kita tersadar, bahwa kebahagiaan orang-orang terdekat ternyata tidak pernah menuntut harta berlimpah. Mereka hanya merindukan kehadiran, sapaan hangat, dan perhatian kecil sebelum waktu memisahkan.
Jangan tunggu kaya atau sempurna untuk membahagiakan orang yang kamu sayangi. Luangkan waktu hari ini, selagi tawa mereka masih bisa kita dengar dan genggam dengan nyata.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/nanti_kalau_sudah_kaya_narasi.mp3"
OUTPUT_SUBTITLES = "content/nanti-kalau-sudah-kaya/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Nanti Kalau Sudah Kaya voiceover with Edge-TTS...", flush=True)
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
