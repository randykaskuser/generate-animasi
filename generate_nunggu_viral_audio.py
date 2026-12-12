import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Pernahkah kamu melihat jalanan rusak di sudut kota yang sudah bertahun-tahun diabaikan?
Warga sudah berulang kali melapor lewat aplikasi resmi, mengisi formulir keluhan, hingga berkas aduan menumpuk berdebu di meja kantor dinas.
Jawabannya selalu sama dan klise: masih dalam proses, bukan wewenang kami, atau menunggu anggaran tahun depan.
Hingga bulan berganti musim, korban terus berjatuhan. Pengendara motor terperosok di tengah malam, pedagang kecil tumpah barang dagangannya, dan ambulans terguncang membawa pasien kritis.
Namun bagi mereka di balik meja dingin berpendingin udara, penderitaan rakyat jelata hanyalah deretan angka statistik tanpa rasa urgensi.
"""

PART2_TEXT = """Sampai suatu hari, seorang pemuda merekam kubangan jalan itu dengan kamera ponselnya.
Video singkat itu diunggah ke jagat maya, dan dalam hitungan jam, meledak dibagikan jutaan kali menjadi perbincangan hangat netizen.
Seketika, keajaiban birokrasi pun terjadi.
Anggaran yang katanya kosong mendadak tersedia. Prosedur yang katanya berbelit mendadak lenyap dalam sekejap.
Malam itu juga, truk aspal panas dan alat berat berdatangan. Pejabat berseragam rapi mendadak menggelar sidak di depan sorot kamera peliput.
Jalan yang bertahun-tahun terbengkalai, mendadak mulus hanya dalam waktu semalam.
Sungguh sebuah ironi yang menyayat hati.
Ketika kewajiban baru dijalankan bukan karena nurani yang terpanggil, melainkan karena rasa takut kehilangan muka di depan publik.
Pelayanan masyarakat semestinya hadir dalam senyap dengan penuh tanggung jawab, bukan panggung sandiwara yang baru bekerja ketika kamera warga mulai menyala.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/nunggu_viral_narasi.mp3"
OUTPUT_SUBTITLES = "content/nunggu-viral/subtitles.json"
OUTPUT_SCRIPT = "content/nunggu-viral/script.md"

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
        f.write("# Naskah Animasi: Budaya 'Nunggu Viral Baru Gerak' (Gaya Dedaun)\n\n")
        f.write("## Bagian 1: Berkas Laporan Berdebu & Korban Berjatuhan\n")
        f.write(PART1_TEXT + "\n\n")
        f.write("## Bagian 2: Meledak di Medsos & Keajaiban Aspal Semalam\n")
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
