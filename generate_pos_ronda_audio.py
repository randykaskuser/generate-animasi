import asyncio
import json
import os
import edge_tts

TEXT = """Tepat tengah malam, suara dentang kentongan kayu memecah keheningan sudut kampung.
Di sela suara derik jangkrik dan embusan angin malam, lampu bohlam kuning temaram bergoyang pelan di atas gardu pos ronda berdinding bambu.
Malam ini, jadwal ronda mempertemukan warga yang di siang hari memiliki kesibukan dan dunia yang sangat berbeda.
Pak Joko seorang pensiunan pegawai kantor, Mas Yanto buruh pabrik harian, dan Cak Man penjual gorengan keliling, duduk bersila berdampingan di atas bale bambu yang sama.
Tidak ada kemewahan di atas meja pos ronda.
Hanya ada termos air panas jadul bermotif bunga, cangkir seng berisi seduhan kopi hitam pekat, dan sepiring gorengan dingin sisa dagangan sore yang terasa begitu nikmat disantap bersama.
Di bawah dinginnya malam, obrolan mengalir lepas tanpa sekat kasta.
Mulai dari candaan sepak bola, perdebatan harga sembako, hingga keluh kesah biaya sekolah anak yang diselingi gelak tawa penawar lelah setelah seharian membanting tulang.
Sambil menenteng senter dan kentongan kecil, sebagian dari mereka berkeliling menyusuri gang sempit.
Mengetuk tiang listrik pelan dan memastikan setiap pintu pagar terkunci rapat, agar seluruh warga tertidur lelap tanpa rasa cemas.
Pos ronda bukan sekadar soal menjaga kampung dari bahaya.
Ia adalah ruang sakral tempat gotong royong dan rasa persaudaraan tulus dirawat tanpa memandang harta dan jabatan.
Di pos ronda ini, kita disadarkan bahwa kita semua sejatinya setara: sesama manusia yang saling menjaga dan menguatkan.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/pos_ronda_narasi.mp3"
OUTPUT_SUBTITLES = "content/pos-ronda/subtitles.json"
OUTPUT_SCRIPT = "content/pos-ronda/script.md"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Suara Kentongan & Obrolan Hangat di Pos Ronda (Gaya Dedaun)\n\n")
        f.write(TEXT)
        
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
