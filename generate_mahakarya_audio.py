import asyncio
import json
import os
import edge_tts

TEXT = """Tanpa derek derek raksasa, tanpa komputer, dan tanpa setetes mesin diesel... Bagaimana peradaban purba bisa membangun mahakarya yang bahkan insinyur modern pun masih garuk-garuk kepala?!
Pertama, Piramida Agung Giza di Mesir!
Tersusun dari dua koma tiga juta balok batu raksasa seberat hingga puluhan ton. Sisi-sisinya sejajar dengan arah utara sejati dengan presisi nyaris sempurna, hanya bermodalkan pengamatan rasi bintang dan tongkat bayangan matahari!
Kedua, Kuil Kailasa di India!
Bangunan megah ini bukan disusun dari tumpukan batu, melainkan DIPAHAT LANGSUNG dari satu bongkahan gunung batu utuh!
Dua ratus ribu ton batu dipahat dari puncak ke bawah. Salah potong satu sentimeter saja, mahakarya ini rusak selamanya!
Ketiga, Kubah Beton Romawi Kuno!
Kubah Pantheon di Roma masih kokoh berdiri setelah dua ribu tahun berkat adukan abu vulkanik dan kapur tohor. Kerennya, saat beton ini retak, air hujan justru memicu reaksi kimia yang membuat betonnya MENYEMBUHKAN DIRINYA SENDIRI!
Nenek moyang kita membuktikan, tanpa teknologi listrik sekalipun, kecerdasan sains manusia sudah melampaui zaman!
Menurut kalian, mahakarya kuno mana lagi yang teknik pembuatannya paling bikin merinding? Tulis di kolom komentar ya!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/mahakarya_kuno_narasi.mp3"
OUTPUT_SUBTITLES = "content/mahakarya-kuno/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+10%",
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
        
    duration = words[-1]["endSec"] if words else 0
    print(f"Generated {len(words)} words.")
    print(f"Audio duration: {duration:.2f}s (~{round(duration * 30)} frames)")
    print(f"Last 5 words: {[w['text'] for w in words[-5:]]}")
    print(f"Saved audio: {OUTPUT_AUDIO}")
    print(f"Saved subtitles: {OUTPUT_SUBTITLES}")

if __name__ == "__main__":
    asyncio.run(main())

