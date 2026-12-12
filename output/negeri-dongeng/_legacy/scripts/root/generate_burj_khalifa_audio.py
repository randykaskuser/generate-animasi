import asyncio
import json
import os
import edge_tts

TEXT = """Gimana caranya membangun gedung tertinggi di dunia setinggi 828 meter di tengah gurun pasir Dubai yang lembek tanpa menyentuh batuan keras sama sekali?
Saat Burj Khalifa dibangun tahun 2004, para insinyur tidak menemukan batuan dasar yang kuat. Solusinya, mereka menancapkan 192 tiang pancang beton sedalam 50 meter yang mencengkeram pasir lewat gaya gesekan kulit tiang untuk menahan beban setengah juta ton!
Bukan cuma tanahnya, badai angin gurun di ketinggian itu bisa mematahkan menara biasa. Karena itu, arsitek Adrian Smith merancang denah berbentuk huruf Y dengan 27 teras berundak spiral yang berfungsi mengacaukan dan memecah pusaran angin raksasa dari segala arah.
Setelah berdiri megah, perawatannya juga ekstrem: ada 24.000 panel kaca pemantul panas yang harus dibersihkan setiap hari menggunakan gondola mekanis dari puncak sampai bawah selama tiga bulan nonstop!
Begitulah ketika rekayasa geoteknik dan aerodinamika menaklukkan ganasnya alam gurun. Menurutmu, mahakarya pencakar langit dunia mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/burj_khalifa_narasi.mp3"
OUTPUT_SUBTITLES = "content/burj-khalifa/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Burj Khalifa voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+0%",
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
    total_frames = round(total_duration * 30) + 30
    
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
