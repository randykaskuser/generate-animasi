import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Jauh sebelum mengenal pendingin ruangan modern, bagaimana sebuah gedung megah di pesisir panas Semarang bisa tetap sejuk alami selama lebih dari satu abad?
Inilah Lawang Sewu, kantor pusat perusahaan kereta api Hindia Belanda NIS, yang mulai dibangun pada tahun 1904.
Dirancang arsitek Belanda terkemuka, Klinkhamer dan Ouëndag, gedung ini dijuluki Pintu Seribu karena memiliki deretan lorong panjang dengan ratusan pintu dan jendela lengkung tinggi.
Namun rahasia kejeniusannya, tersembunyi tepat di bawah telapak kaki kita!
Insinyur Belanda sengaja merancang ruang bawah tanah sebagai kolam penampung air sedalam satu meter.
Menggunakan prinsip efek termosifon, udara panas di ruangan tersedot naik ke ventilasi menara atap, sementara udara sejuk dari genangan air bawah tanah ditarik masuk melalui celah kisi-kisi dinding ganda.
Hasilnya: pendingin udara alami tanpa setetes pun listrik!
"""

PART2_TEXT = """Keanggunan gedung ini disempurnakan oleh kaca patri raksasa buatan tahun 1907 karya maestro Johannes Schouten dari Delft Belanda, yang menghiasi tangga utama dengan simbol kemakmuran jalur kereta api Nusantara.
Sempat terbengkalai dan dicap mistis, PT KAI akhirnya melakukan restorasi akbar menyeluruh.
Mengembalikan ribuan keping kaca patri langka, mengeringkan lorong bawah tanah, membersihkan bata merah asli, dan mengubahnya menjadi museum cagar budaya kelas dunia yang membanggakan Indonesia.
Kira-kira, mahakarya arsitektur bersejarah mana lagi di Indonesia yang harus kita bedah berikutnya? Tulis di kolom komentar!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/lawang_sewu_narasi.mp3"
OUTPUT_SUBTITLES = "content/lawang-sewu/subtitles.json"
OUTPUT_SCRIPT = "content/lawang-sewu/script.md"

async def synthesize_part(text, offset_sec=0.0):
    communicate = edge_tts.Communicate(
        text=text,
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
            
    return audio_data, words

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Lawang Sewu & Keajaiban Pendingin Alami Bawah Tanah (TimeForge)\n\n")
        f.write(PART1_TEXT + "\n\n" + PART2_TEXT)
        
    print("Merekam Bagian 1...")
    audio1, words1 = await synthesize_part(PART1_TEXT, offset_sec=0.0)
    dur1 = words1[-1]["endSec"]
    print(f"Bagian 1 selesai: {len(words1)} kata, durasi {dur1:.2f}s")
    
    pause_sec = 0.5
    offset_part2 = dur1 + pause_sec
    
    print("Merekam Bagian 2...")
    await asyncio.sleep(1.5)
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

