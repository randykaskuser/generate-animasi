import asyncio
import json
import os
import edge_tts

TEXT = """Kalian tahu nggak... di pedalaman tebing cadas Jawa Barat, tersembunyi terowongan kereta api aktif terpanjang di Indonesia!
Inilah Terowongan Sasaksaat!
Membentang hampir satu kilometer menembus perut Gunung Cidepong!
Dibangun tahun 1902 oleh kolonial Belanda, proyek ini punya satu pantangan paling mematikan: DILARANG MEMAKAI DINAMIT!
Karakter batu cadas perbukitan yang rapuh bisa memicu longsor dahsyat bila terkena getaran ledakan!
Lalu bagaimana cara menembusnya?
Secara gila-gilaan, ribuan pekerja memahat dan mengebor batu cadas secara manual memakai palu dan linggis, bekerja 24 jam nonstop dari dua sisi gunung berlawanan!
Mengandalkan perhitungan matematika presisi tanpa satelit GPS modern, dua tim penggali dari arah utara dan selatan berhasil bertemu tepat di titik tengah!
Bukan cuma itu, untuk menahan tekanan ratusan ribu ton tanah dan rembesan air bawah tanah, insinyur merancang kubah lengkung semen tebal 85 sentimeter dengan sistem drainase gravitasi alami!
Hasilnya?
Setelah lebih dari 120 tahun berdiri, Terowongan Sasaksaat tetap kokoh tak tergoyahkan dan masih aktif dilintasi kereta modern setiap hari!
Menurut kalian, mahakarya teknik kuno Indonesia mana lagi yang paling luar biasa?
Tulis di kolom komentar ya!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/sasaksaat_narasi.mp3"
OUTPUT_SUBTITLES = "content/terowongan-sasaksaat/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+8%",
        pitch="+0Hz",
        boundary="WordBoundary"
    )
    
    words = []
    audio_data = bytearray()
    
    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            offset = event["offset"]
            duration = event["duration"]
            text = event["text"]
            
            start_sec = offset / 10000000.0
            end_sec = (offset + duration) / 10000000.0
            
            words.append({
                "text": text,
                "startFrame": round(start_sec * 30),
                "endFrame": round(end_sec * 30),
                "startSec": round(start_sec, 3),
                "endSec": round(end_sec, 3)
            })
            
    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)
        
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump({"words": words}, f, indent=2, ensure_ascii=False)
        
    total_sec = words[-1]["endSec"] if words else 0
    total_frames = words[-1]["endFrame"] if words else 0
    print(f"Audio generated successfully: {OUTPUT_AUDIO}")
    print(f"Total words: {len(words)}")
    print(f"Duration: {total_sec}s ({total_frames} frames @ 30 FPS)")

if __name__ == "__main__":
    asyncio.run(main())

