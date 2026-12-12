import asyncio
import json
import os
import edge_tts

TEXT = """Malam itu di sebuah rumah petak sempit, Pak Joko dan istrinya termenung di depan tumpukan kartu undangan hajatan.
Di sampingnya, ada amplop putih kosong dan sisa uang belanja yang kian menipis.
Bulan ini ada empat hajatan, Mas... Kalau kita ngamplop sedikit, nanti dicap pelit dan jadi omongan di pos ronda, bisik sang istri dengan nada cemas.
Demi rasa gak enakan dan takut dikucilkan, selembar uang seratus ribuan terakhir dimasukkan ke dalam amplop.
Uang yang seharusnya untuk biaya susu dan buku sekolah anak, terpaksa lenyap demi menjaga gengsi di mata tetangga.
Pemandangan yang sama terjadi di pelaminan megah ujung gang.
Pesta sehari semalam digelar mewah, sound system menggelegar menutup jalan, dan aneka hidangan katering melimpah disajikan.
Namun di balik senyum lebar sang tuan rumah, ada jeratan utang pinjaman dan tabungan darurat yang ludes tak bersisa.
Pesta berakhir dalam semalam, tenda dibongkar, dan musik mereda.
Tetapi beban cicilan harus dipikul sendirian dalam sunyi berbulan-bulan.
Hajatan sejatinya adalah doa dan rasa syukur bersama, bukan panggung perlombaan gengsi.
Jangan sampai rasa gak enakan kepada tetangga, mengorbankan ketenangan masa depan keluarga kita sendiri.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/hajatan_kampung_narasi.mp3"
OUTPUT_SUBTITLES = "content/hajatan-kampung/subtitles.json"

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

