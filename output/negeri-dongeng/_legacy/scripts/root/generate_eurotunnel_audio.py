import asyncio
import json
import os
import edge_tts

TEXT = """Bagaimana cara manusia menyambungkan dua negara yang terpisah lautan ganas, dengan menggali terowongan di kedalaman tujuh puluh lima meter di bawah dasar laut?
Sejak era Napoleon tahun 1802, gagasan menghubungkan Inggris dan Prancis dianggap mimpi mustahil yang terlalu berbahaya.
Hingga akhirnya tahun 1988, proyek Eurotunnel sepanjang lima puluh kilometer resmi dimulai.
Bukan cuma satu, tapi tiga lorong raksasa sekaligus: dua terowongan rel kereta berkecepatan tinggi, dan satu terowongan servis di tengah untuk jalur darurat.
Tantangan tergilanya: dua monster mesin bor TBM raksasa seberat seribu seratus ton menggali dari dua arah berlawanan di bawah lapisan kapur laut!
Dipandu navigasi laser inframerah dan satelit geodetik, pada satu Desember 1990 kedua mata bor akhirnya saling bertatap muka.
Selisih pertemuannya? Hanya tiga puluh lima sentimeter!
Namun masalah terbesar justru muncul setelah kereta beroperasi: gesekan rel dan kereta cepat Eurostar menghasilkan panas masif hingga lima puluh derajat Celsius yang bisa memanggang terowongan.
Solusi jeniusnya: insinyur merancang jaringan pipa pendingin sepanjang empat ratus delapan puluh kilometer yang memompa air es bersuhu tiga derajat Celsius nonstop!
Bahkan kini, seluruh sistem pipa pendinginnya direnovasi total dengan teknologi ramah lingkungan tercanggih di dunia.
Kira-kira, mahakarya teknik sipil mana lagi yang harus kita bedah berikutnya? Tulis di kolom komentar!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/eurotunnel_narasi.mp3"
OUTPUT_SUBTITLES = "content/eurotunnel/subtitles.json"
OUTPUT_SCRIPT = "content/eurotunnel/script.md"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Terowongan Selat Channel (Eurotunnel)\n\n")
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
        
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f_sub:
        json.dump({"words": words}, f_sub, indent=2, ensure_ascii=False)
    
    duration_sec = words[-1]["endSec"] if words else 0
    print(f"Audio generated successfully: {OUTPUT_AUDIO}")
    print(f"Total words: {len(words)}")
    print(f"Duration: {duration_sec:.2f}s ({words[-1]['endFrame']} frames @ 30 FPS)")

if __name__ == "__main__":
    asyncio.run(main())
