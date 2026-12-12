import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Pernahkah kamu merasa sesak di dada saat sedang membuka media sosial di larut malam?
Melihat teman sebaya yang dulu biasa saja, tiba-tiba pamer saldo ratusan juta, kunci mobil baru, dan gaya hidup mewah serba instan.
Di sudut kamar, kamu yang setiap hari bangun subuh, menembus lelah, dan memeras keringat demi nafkah yang halal, seketika merasa kerdil dan tertinggal.
Pikiranmu mulai bertanya: apakah aku yang kalah cepat, atau duniaku yang berjalan terlalu lambat?
Tanpa kita sadari, era digital telah mengaburkan batas antara keberhasilan nyata dan ilusi panggung sandiwara.
"""

PART2_TEXT = """Padahal di balik layar yang berkilau, ada banyak rahasia kelam yang tak pernah mereka ceritakan.
Mulai dari flexing sewaan demi validasi, manipulasi saldo, jeratan investasi bodong, hingga racun judi online yang telah merenggut tabungan, masa depan, dan kehormatan keluarga.
Rezeki itu bukan tentang siapa yang paling cepat sampai ke garis akhir.
Rezeki yang didapat dari jalan pintas dan kebohongan, akan roboh secepat angin berhembus.
Namun rezeki halal yang kamu jemput dengan tetesan peluh dan integritas, akan melahirkan ketenangan jiwa yang tidak pernah bisa dibeli dengan tumpukan uang pameran.
Jangan silau oleh kilau jalan pintas orang lain. Berjalanlah dengan tenang dan terhormat di jalanmu, karena rezeki yang berkah tidak akan pernah salah alamat.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/kalah_cepat_narasi.mp3"
OUTPUT_SUBTITLES = "content/kalah-cepat/subtitles.json"
OUTPUT_SCRIPT = "content/kalah-cepat/script.md"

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
        f.write("# Naskah Animasi: Fenomena 'Kalah Cepat Sama Rezeki Orang Lain' (Gaya Dedaun)\n\n")
        f.write("## Bagian 1: Ilusi Panggung Sandiwara & Sesak di Larut Malam\n")
        f.write(PART1_TEXT + "\n\n")
        f.write("## Bagian 2: Jebakan Jalan Pintas & Keindahan Rezeki Berkah\n")
        f.write(PART2_TEXT)
        
    print("Merekam Bagian 1...")
    audio1, words1 = await synthesize_part(PART1_TEXT, offset_sec=0.0)
    dur1 = words1[-1]["endSec"]
    print(f"Bagian 1 selesai: {len(words1)} kata, durasi {dur1:.2f}s")
    
    # Jeda 0.6 detik antar bagian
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
        
    total_frames = combined_words[-1]["endFrame"]
    print(f"\nAudio berhasil digabungkan: {OUTPUT_AUDIO}")
    print(f"Total kata: {len(combined_words)}")
    print(f"Total durasi: {dur2:.2f}s ({total_frames} frames @ 30 FPS)")

if __name__ == "__main__":
    asyncio.run(main())
