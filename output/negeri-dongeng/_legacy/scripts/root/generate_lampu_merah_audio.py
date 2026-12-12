import asyncio
import json
import os
import edge_tts

TEXT = """Di bawah terik aspal dan bisingnya klakson persimpangan kota, puluhan pengendara berhenti berjajar menatap detik lampu merah yang merayap lambat.
Di tempat yang sering dianggap keras dan penuh orang terburu-buru ini, hal-hal kecil justru paling sering menghangatkan hati.
Tiba-tiba pengendara di sebelah menoleh dan menunjuk ke bawah: Mas... standar sampingnya belum dinaikkan! Begitu kita panik refleks nendang standar... eh taunya cuma dikerjain, dia malah teriak: Hihuuuuu! Candaan receh jalanan yang bikin geregetan tapi ngakak. Tapi kalau yang beneran, kepedulian sederhana ini nyata menyelamatkan orang asing dari bahaya di tikungan.
Saat langit mendadak menumpahkan hujan deras, seorang bapak tua tanpa ragu merogoh bagasinya, lalu mengulurkan jas hujan plastik darurat kepada pemuda yang berteduh menggigil: Pakai ini, Mas... rumah saya sudah dekat.
Bahkan saat sirene ambulans meraung darurat memecah kemacetan, sopir angkot yang kerap dicap ugal-ugalan dengan sigap memutar setir ke tepi, membuka jalan demi menyelamatkan satu nyawa.
Tak ada nama yang saling bertukar, hanya anggukan hormat dan senyum tulus yang terpancar lewat binar mata di balik masker.
Kota ini mungkin melelahkan, tapi selama rasa peduli masih ada di antara kita, jalanan tidak akan pernah terasa sepi dan dingin.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/lampu_merah_narasi.mp3"
OUTPUT_SUBTITLES = "content/lampu-merah/subtitles.json"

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
        
    total_sec = words[-1]["endSec"] if words else 0
    total_frames = words[-1]["endFrame"] if words else 0
    print(f"Audio generated successfully: {OUTPUT_AUDIO}")
    print(f"Total words: {len(words)}")
    print(f"Duration: {total_sec}s ({total_frames} frames @ 30 FPS)")

if __name__ == "__main__":
    asyncio.run(main())
