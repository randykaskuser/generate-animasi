import asyncio
import json
import os
import edge_tts

TEXT = """Di bawah terik matahari jam satu siang, Nenek Sumi berdiri menggenggam erat sobekan kertas nomor antrean tiga ratus empat puluh dua.
Kakinya yang ringkih sudah tiga jam menopang tubuh, demi sekantong beras lima kilogram dan sebotol minyak goreng subsidi.
Sementara itu, tepat lima puluh meter di hadapannya...
Di bawah tenda berpendingin udara yang megah, panggung karpet merah berdiri anggun dengan hiasan bunga segar.
Spanduk raksasa bergambar senyum pejabat terpampang jelas dengan tulisan: Demi Kesejahteraan Rakyat Kecil.
Satu jam berlalu, habis untuk sambutan panjang, tawa formal antar pejabat, dan sesi foto seremonial menyerahkan beras berpita merah kepada satu warga terpilih.
Namun di balik tirai panggung VIP itu...
Meja prasmanan katering mewah teronggok dingin.
Daging rendang, sate ayam, hingga aneka kue mahal tersisa melimpah, lalu perlahan terbuang ke tempat sampah.
Nenek Sumi akhirnya melangkah pelan menembus debu jalanan, memeluk beras lima kilonya dengan senyum tulus yang lelah.
Sering kali, biaya untuk merayakan sebuah bantuan... jauh lebih mahal daripada bantuan itu sendiri.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/bantuan_simbolis_narasi.mp3"
OUTPUT_SUBTITLES = "content/bantuan-simbolis/subtitles.json"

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
    print(f"Saved audio: {OUTPUT_AUDIO}")
    print(f"Saved subtitles: {OUTPUT_SUBTITLES}")

if __name__ == "__main__":
    asyncio.run(main())
