import asyncio
import json
import os
import edge_tts

TEXT = """Malam itu di sudut kota yang dingin, langkah Bayu terhenti di depan etalase kaca sebuah warteg sederhana.
Di dalam saku jaketnya yang lusuh, tangannya hanya menggenggam dua keping koin dan selembar uang dua ribuan yang kumal.
Dengan suara berbisik menahan malu, ia berkata kepada ibu penjual:
Bu... nasi putih sama kuah sayur aja ya... uang saya cuma cukup segini.
Ia duduk di bangku kayu panjang, menatap meja sambil menahan lapar yang melilit setelah seharian menembus debu mencari pekerjaan.
Ibu pemilik warung menatap pemuda itu dalam hening.
Matanya yang tua dan peka memahami rasa getir yang terpancar dari punggung yang lelah itu.
Beberapa menit kemudian, sepiring nasi diletakkan di mejanya.
Bukan sekadar nasi dan kuah bening... tapi ada sepotong telur dadar tebal yang mengepul, dua potong tempe hangat, dan segelas teh manis panas.
Saat Bayu panik hendak menolak karena tak mampu membayar, sang ibu hanya tersenyum lembut:
Makan yang kenyang ya le. Anak muda di perantauan harus bertenaga, rezeki besok sudah ada yang mengatur.
Di suapan pertamanya, air mata Bayu menetes ke atas meja.
Bukan karena pedas, melainkan karena kebaikan tulus yang menghangatkan jiwanya yang nyaris putus asa.
Di tengah kerasnya perjuangan hidup di negeri ini...
Rasa saling peduli dari rakyat kecillah yang menjadi penyelamat paling nyata... tanpa perlu panggung publisitas.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/kebaikan_warung_narasi.mp3"
OUTPUT_SUBTITLES = "content/kebaikan-warung-makan/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-8%",
        pitch="-2Hz",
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

