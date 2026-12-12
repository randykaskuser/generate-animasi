import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Hampir dua ribu tahun yang lalu, di jantung kota Roma, berdiri sebuah mahakarya teknik sipil terbesar peradaban kuno yang mampu menampung lebih dari lima puluh ribu penonton: Colosseum.
Dibangun antara tahun tujuh puluh hingga delapan puluh Masehi di era Kaisar Vespasianus dan Titus, amfiteater raksasa ini dirancang dengan presisi luar biasa.
Menggunakan lebih dari seratus ribu meter kubik batu travertin dan beton Romawi, strukturnya ditopang oleh delapan puluh gerbang lengkung bertingkat yang disebut vomitoria.
Sistem jalur evakuasi ini begitu canggih, hingga mampu mengosongkan seluruh stadion penuh sesak hanya dalam waktu lima belas menit.
Namun, keajaiban teknik paling menakjubkan dari Colosseum justru tersembunyi di bawah kakimu.
"""

PART2_TEXT = """Tepat di bawah lantai arena kayu yang dilapisi pasir tebal, terdapat Hypogeum, sebuah jaringan terowongan labirin bawah tanah dua tingkat yang sangat kompleks.
Di sinilah gladiator bersiap dan ratusan satwa buas seperti singa Afrika dan harimau dikurung dalam kegelapan.
Untuk menciptakan tontonan dramatis, para insinyur Romawi merancang dua puluh delapan sistem lift bertenaga katrol manual.
Digerakkan oleh putaran drum kayu raksasa yang ditarik puluhan pekerja, kurungan satwa buas dikerek meluncur naik menembus pintu jebakan di lantai arena, seolah muncul dari dalam bumi dalam sekejap mata.
Bahkan di bagian atas, pelaut Romawi membentangkan velarium, kanopi kain layar raksasa untuk mendinginkan puluhan ribu penonton dari terik matahari.
Kini di era modern, Colosseum menjalani pemugaran kolosal. Kerak hitam polusi berabad-abad dibersihkan dengan teknologi semprotan kabut air presisi, mengembalikan kemilau asli batu travertin dan melestarikan keagungannya melintasi zaman.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/colosseum_narasi.mp3"
OUTPUT_SUBTITLES = "content/colosseum/subtitles.json"
OUTPUT_SCRIPT = "content/colosseum/script.md"

async def synthesize_part(text, offset_sec=0.0):
    for attempt in range(1, 4):
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=VOICE,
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
                    text_word = event["text"]
                    
                    start_sec = (offset / 10000000.0) + offset_sec
                    end_sec = ((offset + duration) / 10000000.0) + offset_sec
                    
                    words.append({
                        "text": text_word,
                        "startFrame": round(start_sec * 30),
                        "endFrame": round(end_sec * 30),
                        "startSec": round(start_sec, 3),
                        "endSec": round(end_sec, 3)
                    })
                    
            if len(audio_data) > 0 and len(words) > 0:
                return audio_data, words
            print(f"Percobaan {attempt} kosong, mencoba ulang...")
            await asyncio.sleep(2.0)
        except Exception as e:
            print(f"Percobaan {attempt} gagal ({e}), mencoba ulang...")
            await asyncio.sleep(2.0)
            
    raise RuntimeError("Gagal menghasilkan audio setelah 3 percobaan.")

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Colosseum Roma & Rekayasa Lift Hypogeum (Gaya TimeForge)\n\n")
        f.write("## Bagian 1: Mahakarya 50.000 Penonton & Gerbang Vomitoria\n")
        f.write(PART1_TEXT + "\n\n")
        f.write("## Bagian 2: Labirin Hypogeum, Lift Katrol Satwa, & Pemugaran Travertin\n")
        f.write(PART2_TEXT)
        
    print("Merekam Bagian 1...")
    audio1, words1 = await synthesize_part(PART1_TEXT, offset_sec=0.0)
    dur1 = words1[-1]["endSec"]
    print(f"Bagian 1 selesai: {len(words1)} kata, durasi {dur1:.2f}s")
    
    pause_sec = 0.6
    offset_part2 = dur1 + pause_sec
    
    print("Merekam Bagian 2...")
    await asyncio.sleep(2.0)
    audio2, words2 = await synthesize_part(PART2_TEXT, offset_sec=offset_part2)
    dur2 = words2[-1]["endSec"]
    print(f"Bagian 2 selesai: {len(words2)} kata, berakhir di {dur2:.2f}s")
    
    combined_audio = audio1 + audio2
    combined_words = words1 + words2
    
    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(combined_audio)
        
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f_sub:
        json.dump({"words": combined_words}, f_sub, indent=2, ensure_ascii=False)
        
    print(f"Total kata: {len(combined_words)}")
    print(f"Total durasi audio: {dur2:.2f}s ({round(dur2 * 30)} frame @ 30 FPS)")
    print(f"File tersimpan di {OUTPUT_AUDIO} dan {OUTPUT_SUBTITLES}")

if __name__ == "__main__":
    asyncio.run(main())
