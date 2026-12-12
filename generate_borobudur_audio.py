import asyncio
import json
import os
import edge_tts

TEXT = """Tiga ratus tahun sebelum Angkor Wat berdiri dan empat abad sebelum katedral Notre Dame di Eropa dibangun, peradaban Nusantara sudah menuntaskan candi Buddha terbesar di planet bumi!
Inilah Candi Borobudur!
Tapi tahukah kamu bagian paling gilanya?
Bangunan raksasa seberat lima puluh lima ribu meter kubik ini... berdiri kokoh TANPA SATU PUN TETES SEMEN!
Dua juta balok batu andesit dipotong presisi di tepi sungai, lalu dirakit di atas bukit menggunakan teknik kuncian purus dan lubang, layaknya puzzle lego raksasa!
Bukan sekadar tumpukan batu, rancangannya adalah peta kosmik alam semesta: mulai dari lantai dasar Kamadhatu yang penuh nafsu, naik ke Rupadhatu yang bertingkat, hingga puncaknya Arupadhatu dengan tujuh puluh dua stupa berlubang!
Namun misteri terbesarnya: candi semegah ini sempat HILANG dari muka bumi selama ratusan tahun!
Terkubur debu letusan dahsyat Gunung Merapi dan ditelan lebatnya hutan belantara tropis.
Baru pada tahun 1814, Borobudur ditemukan kembali dan akhirnya dibongkar total batu demi batu oleh UNESCO agar tetap abadi.
Menurut kalian, keajaiban dunia atau bangunan bersejarah mana lagi yang harus kita bongkar rahasianya? Tulis di kolom komentar ya!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/candi_borobudur_narasi.mp3"
OUTPUT_SUBTITLES = "content/candi-borobudur/subtitles.json"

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
