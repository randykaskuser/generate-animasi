import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Pernahkah kamu menyadari, kenapa setiap kali kita menelepon orang tua dari tanah rantau, jawaban mereka selalu sama?
Bapak sama Ibu di sini sehat walafiat, Le. Nggak ada yang sakit. Kamu yang sehat-sehat di perantauan ya, jangan mikirin kami.
Di seberang panggilan, suara mereka terdengar begitu renyah dan hangat, seolah raga mereka masih sebugar puluhan tahun silam.
Namun, pernahkah kamu membayangkan apa yang terjadi sesaat setelah tombol panggilan itu kamu matikan?
"""

PART2_TEXT = """Begitu telepon ditutup, senyum di wajah Ibu perlahan meredup.
Napas berat yang sedari tadi mereka tahan sekuat tenaga, akhirnya dihela pelan.
Bapak melangkah tertatih memegangi pinggangnya yang ngilu, lalu membuka laci meja kayu tua yang selalu terkunci rapat.
Di dalam laci itu, tersimpan botol minyak angin yang hampir tandas, lembaran koyo pereda nyeri, dan strip obat warung yang sengaja mereka sembunyikan agar tak pernah terlihat olehmu.
Mereka bukan kebal dari rasa sakit. Sendi-sendi mereka kian rapuh dimakan usia.
Namun bagi orang tua, kerasnya perjuanganmu membanting tulang di tanah rantau sudah terlalu berat. Mereka tak ingin keluhan sakit mereka menjadi badai baru di pundakmu.
Jika hari ini kamu masih memiliki mereka, luangkanlah waktu untuk menelepon. Dengarkan baik-baik helaan napasnya. Dan jika ada kesempatan, pulanglah, selagi pelukan hangat itu masih menunggumu di rumah.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/orang_tua_sakit_narasi.mp3"
OUTPUT_SUBTITLES = "content/orang-tua/subtitles.json"
OUTPUT_SCRIPT = "content/orang-tua/script.md"

async def synthesize_part(text, offset_sec=0.0):
    for attempt in range(1, 4):
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=VOICE,
                rate="-6%",
                pitch="-2Hz",
                boundary="WordBoundary"
            )
            
            words = []
            audio_data = bytearray()
            
            async for event in communicate.stream():
                if event["type"] == "audio":
                    audio_data.extend(event["data"])
                elif event["type"] == "WordBoundary":
                    # event['offset'] and event['duration'] are in 100ns units
                    start_sec = offset_sec + (event["offset"] / 10_000_000)
                    end_sec = start_sec + (event["duration"] / 10_000_000)
                    words.append({
                        "text": event["text"],
                        "startFrame": round(start_sec * 30),
                        "endFrame": round(end_sec * 30),
                        "startSec": round(start_sec, 3),
                        "endSec": round(end_sec, 3)
                    })
            
            return audio_data, words
        except Exception as e:
            print(f"Attempt {attempt} failed: {e}")
            if attempt == 3:
                raise
            await asyncio.sleep(1.5)

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Part 1...")
    audio1, words1 = await synthesize_part(PART1_TEXT, offset_sec=0.0)
    
    part1_duration = words1[-1]["endSec"] + 0.5 if words1 else 0.0
    print(f"Part 1 done: {len(words1)} words, ~{part1_duration:.2f}s")
    
    print(f"Synthesizing Part 2 (starting at {part1_duration:.2f}s)...")
    audio2, words2 = await synthesize_part(PART2_TEXT, offset_sec=part1_duration)
    
    total_audio = audio1 + audio2
    all_words = words1 + words2
    
    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(total_audio)
    
    total_duration = all_words[-1]["endSec"] if all_words else 0.0
    total_frames = all_words[-1]["endFrame"] if all_words else 0
    
    data = {
        "title": "Kenapa Orang Tua Jarang Mengeluh Sakit?",
        "voice": VOICE,
        "totalDurationSec": total_duration,
        "totalFrames": total_frames,
        "words": all_words
    }
    
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write(f"# Kenapa Orang Tua Jarang Mengeluh Sakit?\n\n## Part 1\n{PART1_TEXT}\n\n## Part 2\n{PART2_TEXT}\n")
        
    print(f"SUCCESS! Total duration: {total_duration:.2f}s ({total_frames} frames @ 30fps)")
    print(f"Saved audio: {OUTPUT_AUDIO}")
    print(f"Saved subtitles: {OUTPUT_SUBTITLES}")

if __name__ == "__main__":
    asyncio.run(main())
