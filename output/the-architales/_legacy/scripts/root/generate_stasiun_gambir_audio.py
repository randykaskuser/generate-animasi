import asyncio
import json
import os
import edge_tts

TEXT = """Pernah perhatikan nggak, kenapa di Stasiun Gambir kereta apinya justru melintas di lantai paling atas gedung beratap Joglo Betawi tepat di sebelah Monas?
Jauh sebelum megah seperti sekarang, stasiun ini lahir tahun 1884 di era Hindia Belanda dengan nama Halte Koningsplein. Bangunan awalnya bergaya klasik Neoklasik dengan rel kereta yang masih menempel di atas tanah dan membelah jalanan Batavia.
Memasuki era 1990-an, kemacetan Jakarta memaksa revolusi besar! Rel kereta diangkat ke atas tiang beton raksasa, menjadikannya stasiun jalur layang pertama di Indonesia tahun 1992, lengkap dengan atap Joglo dan ukiran Gigi Balang khas Betawi berwarna hijau-kuning.
Kini, struktur tiga lantainya makin modern: dari lobi pemindai wajah otomatis di bawah, ruang tunggu nyaman di lantai dua, hingga peron layang tempat kereta eksekutif melaju di atas hiruk-pikuk kota.
Perpaduan warisan sejarah, rekayasa jalur layang, dan budaya Betawi dalam satu mahakarya. Menurutmu, stasiun atau gedung bersejarah mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/stasiun_gambir_narasi.mp3"
OUTPUT_SUBTITLES = "content/stasiun-gambir/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Stasiun Gambir voiceover with Edge-TTS...", flush=True)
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
