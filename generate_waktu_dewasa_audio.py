import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Pernahkah kamu merasa, kenapa waktu saat kita masih kecil terasa begitu panjang dan lambat, tapi begitu dewasa, waktu seolah berlari kencang tanpa permisi?
Saat kecil, menunggu liburan kenaikan kelas saja rasanya seperti berabad-abad. Setiap sore terasa abadi untuk bermain layang-layang di lapangan.
Namun saat dewasa, hidup kita perlahan terjebak dalam lingkaran rutinitas yang nyaris serupa setiap hari.
Bunyi alarm pagi yang sama, terburu-buru menyeduh kopi, berdesakan di kereta atau terjebak deretan lampu rem di kemacetan jalan raya.
Kita duduk berjam-jam menatap layar monitor, menyelesaikan tumpukan pekerjaan, lalu pulang ke rumah dalam keadaan tubuh dan pikiran yang kehabisan tenaga, hanya untuk tidur dan mengulanginya lagi esok fajar.
"""

PART2_TEXT = """Ketika hari-hari kita diisi oleh pola yang selalu sama, otak kita berhenti merekam kenangan baru sebagai penanda waktu.
Akibatnya, hari Senin tiba-tiba sudah menjelma menjadi hari Jumat. Dan tanpa kita sadari, Januari mendadak sudah berganti menjadi Desember.
Di tengah kesibukan mencari nafkah, kita sering kali lupa bahwa orang-orang terkasih di sekitar kita juga ikut menua.
Rambut orang tua yang kian memutih, canda tawa keluarga yang sering terlewatkan, dan janji kumpul bersama sahabat yang selalu tertunda dengan alasan sibuk kerja.
Waktu sebenarnya tidak pernah bertambah cepat. Yang berubah adalah cara kita menjalaninya.
Mungkin, sudah saatnya kita melambatkan langkah sejenak, menikmati secangkir teh hangat, dan benar-benar hadir untuk mereka yang kita sayangi hari ini.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/waktu_dewasa_narasi.mp3"
OUTPUT_SUBTITLES = "content/waktu-dewasa/subtitles.json"
OUTPUT_SCRIPT = "content/waktu-dewasa/script.md"

async def synthesize_part(text, offset_sec=0.0):
    communicate = edge_tts.Communicate(
        text=text,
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
        f.write("# Naskah Animasi: Kenapa Semakin Dewasa Waktu Berjalan Lebih Cepat? (Gaya Dedaun)\n\n")
        f.write(PART1_TEXT + "\n\n" + PART2_TEXT)
        
    print("Merekam Bagian 1...")
    audio1, words1 = await synthesize_part(PART1_TEXT, offset_sec=0.0)
    dur1 = words1[-1]["endSec"]
    print(f"Bagian 1 selesai: {len(words1)} kata, durasi {dur1:.2f}s")
    
    # Jeda 0.5 detik antar bagian
    pause_sec = 0.5
    offset_part2 = dur1 + pause_sec
    
    print("Merekam Bagian 2...")
    await asyncio.sleep(1.5)
    audio2, words2 = await synthesize_part(PART2_TEXT, offset_sec=offset_part2)
    dur2 = words2[-1]["endSec"]
    print(f"Bagian 2 selesai: {len(words2)} kata, berakhir di {dur2:.2f}s")
    
    # Gabung MP3 audio (silent padding 0.5s atau gabung langsung)
    # 0.5s of MP3 silence can be generated or just combined directly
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
