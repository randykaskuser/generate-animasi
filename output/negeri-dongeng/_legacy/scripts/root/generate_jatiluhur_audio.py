import asyncio
import json
import os
import edge_tts

TEXT = """Di tengah tenangnya Danau Jatiluhur Jawa Barat, tersembunyi sebuah lubang raksasa sedalam tiga puluh lantai yang terus menelan jutaan ton air!
Ini adalah Menara Morning Glory di Waduk Jatiluhur, bendungan serbaguna pertama dan terbesar di Indonesia yang digagas Presiden Soekarno sejak tahun 1957.
Dibangun bersama konsultan teknik Prancis, bendungan urukan batu setinggi seratus lima meter ini membendung Sungai Citarum hingga menampung tiga miliar meter kubik air!
Kunci keajaibannya ada pada menara pelimpah raksasa berbentuk corong terompet terbalik dengan diameter sembilan puluh meter di tengah danau.
Saat debit air meluap, corong ini menyedot hingga tiga ribu meter kubik air per detik secara gravitasi murni tanpa memerlukan pompa listrik!
Luncuran air yang dahsyat langsung memutar enam turbin pembangkit listrik berkapasitas seratus delapan puluh tujuh megawatt, sebelum dialirkan mengairi dua ratus empat puluh ribu hektar sawah Pantura dan menyuplai delapan puluh persen air bersih warga Jakarta.
Tanpa mahakarya ini, Jakarta dan Jawa Barat akan tenggelam banjir bandang setiap musim hujan.
Lebih dari setengah abad berdiri kokoh, Jatiluhur membuktikan kehebatan teknik sipil Indonesia!
Kira-kira mahakarya teknik sipil mana lagi yang harus kita bongkar rahasianya? Tulis di kolom komentar!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/jatiluhur_narasi.mp3"
OUTPUT_SUBTITLES = "content/waduk-jatiluhur/subtitles.json"
OUTPUT_SCRIPT = "content/waduk-jatiluhur/script.md"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Waduk Jatiluhur & Corong Raksasa Morning Glory (TimeForge)\n\n")
        f.write(TEXT)
        
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+2%",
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
