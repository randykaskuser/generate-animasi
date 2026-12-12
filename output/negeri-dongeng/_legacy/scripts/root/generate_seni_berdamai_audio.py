import asyncio
import json
import os
import edge_tts

TEXT = """Waktu muda dulu, kita pernah menyusun daftar target hidup dengan begitu rapi di dinding kamar: umur 22 lulus kuliah, 24 punya karier impian, dan 27 hidup mapan tanpa beban.
Namun kenyataan punya skenarionya sendiri. Satu per satu rencana itu patah oleh surat penolakan kerja, pintu yang tertutup, dan langkah yang terasa tertinggal jauh saat melihat teman sebaya melaju lebih dulu.
Kita dipaksa mengambil jalan memutar yang berliku dan sunyi. Ada malam-malam panjang saat kita menatap langit-langit kamar, bertanya kenapa perjalanan kita harus selambat dan sesulit ini.
Sampai suatu hari, waktu membuka rahasianya. Jalan lurus yang dulu kita tangisi ternyata menyimpan badai yang bisa menghancurkan kita, sementara jalan memutar inilah yang diam-diam menyelamatkan langkah kita.
Di sepanjang jalan memutar itulah, kita justru dipertemukan dengan tempat baru untuk bertumbuh, orang-orang yang tulus, dan kebahagiaan hangat yang tak pernah tertulis di daftar rencana masa muda.
Berdamailah dengan rencana yang tak berjalan sesuai harapan. Karena terkadang, cara terbaik semesta menjaga kita adalah dengan menggagalkan rencana kita, demi memberikan akhir yang jauh lebih indah.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/seni_berdamai_narasi.mp3"
OUTPUT_SUBTITLES = "content/seni-berdamai/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Seni Berdamai voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-4%",
        pitch="-2Hz",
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
