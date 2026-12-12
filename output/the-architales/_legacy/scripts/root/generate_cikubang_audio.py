import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Membentang setinggi delapan puluh meter di atas jurang curam Padalarang, inilah Jembatan Cikubang: jembatan kereta api aktif terpanjang di Indonesia!
Dengan panjang mencapai tiga ratus meter, jembatan mahakarya kolonial ini mulai dibangun pada tahun 1903 oleh perusahaan kereta api Staatsspoorwegen.
Bayangkan tantangan luar biasa para insinyur di era itu.
Tanpa adanya alat berat hidrolik atau crane raksasa modern, mereka harus mendirikan sebelas pilar baja masif di tebing lembah yang sangat terjal dan berbatu.
Ratusan ton gelagar baja yang diimpor langsung dari Eropa, dirakit keping demi keping di ketinggian ekstrem menggunakan sistem katrol derek manual, perancah bambu, dan ribuan paku keling baja panas!
"""

PART2_TEXT = """Dirancang dengan struktur kisi baja ganda yang lentur, kesebelas pilarnya mampu meredam hembusan angin lembah yang ganas dan getaran seismik.
Namun, tantangan terbesar muncul di era modern.
Jembatan yang awalnya dirancang untuk lokomotif uap ringan seberat belasan ton, kini harus menahan beban lokomotif raksasa modern PT KAI seperti seri CC 206 seberat sembilan puluh ton!
Melalui rekayasa cerdas, PT KAI memperkuat struktur jembatan dengan menambahkan batang baja diagonal pengaku, mengganti pelat buhul presisi, serta merawat fondasi pilarnya secara berkala.
Hasilnya, setelah lebih dari seratus delapan belas tahun berdiri, Jembatan Cikubang tetap kokoh melayani jutaan penumpang setiap harinya.
Kira-kira, mahakarya teknik sipil bersejarah mana lagi yang harus kita bedah berikutnya? Tulis di kolom komentar!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/cikubang_narasi.mp3"
OUTPUT_SUBTITLES = "content/cikubang/subtitles.json"
OUTPUT_KINETIC = "content/cikubang/kinetic_subtitles.json"
OUTPUT_SCRIPT = "content/cikubang/script.md"

EMPHASIS_KEYWORDS = {
    "DELAPAN", "PULUH", "METER", "JURANG", "PADALARANG", "CIKUBANG", "JEMBATAN",
    "TERPANJANG", "INDONESIA", "TIGA", "RATUS", "1903", "1906", "STAATSSPOORWEGEN",
    "LUAR", "BIASA", "INSINYUR", "TANPA", "CRANE", "MODERN", "SEBELAS", "PILAR",
    "BAJA", "MASIF", "LEMBAH", "TERJAL", "EROPA", "EKSTREM", "KATROL", "DEREK",
    "PAKU", "KELING", "PANAS", "KISI", "LENTUR", "ANGIN", "SEISMIK", "TANTANGAN",
    "LOKOMOTIF", "UAP", "RAKSASA", "PT", "KAI", "CC", "206", "SEMBILAN",
    "REKAYASA", "CERDAS", "DIAGONAL", "BUHUL", "PRESISI", "SERATUS", "DELAPAN",
    "BELAS", "TAHUN", "KOKOH", "MAHAKARYA", "TEKNIK", "SIPIL"
}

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

def generate_kinetic_subtitles(words):
    phrases = []
    current_words = []
    
    for i, w in enumerate(words):
        clean_text = w["text"].strip()
        current_words.append(w)
        
        is_last = (i == len(words) - 1)
        has_punctuation = any(p in clean_text for p in [".", ",", "!", "?", ":", ";"])
        big_gap = False
        if not is_last:
            gap_frames = words[i + 1]["startFrame"] - w["endFrame"]
            if gap_frames > 8:
                big_gap = True
                
        reach_limit = len(current_words) >= 4
        
        if is_last or has_punctuation or big_gap or reach_limit:
            phrase_text = " ".join([item["text"].strip().upper().replace(",", "").replace(".", "").replace("!", "").replace("?", "").replace(":", "").replace(";", "") for item in current_words])
            start_f = current_words[0]["startFrame"]
            end_f = current_words[-1]["endFrame"]
            
            # Check if any word has emphasis
            has_emphasis = any(w_upper in EMPHASIS_KEYWORDS for w_upper in phrase_text.split())
            
            phrases.append({
                "text": phrase_text,
                "startFrame": start_f,
                "endFrame": end_f,
                "emphasis": has_emphasis
            })
            current_words = []
            
    return phrases

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Jembatan Cikubang (Gaya TimeForge)\n\n")
        f.write("## Bagian 1: Rekor 300 Meter & Perakitan Ekstrem 1903 Tanpa Crane\n")
        f.write(PART1_TEXT + "\n\n")
        f.write("## Bagian 2: 11 Pilar Kisi Baja & Perkuatan Beban CC 206 oleh PT KAI\n")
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
        
    kinetic_phrases = generate_kinetic_subtitles(combined_words)
    with open(OUTPUT_KINETIC, "w", encoding="utf-8") as f_kin:
        json.dump(kinetic_phrases, f_kin, indent=2, ensure_ascii=False)
        
    total_frames = combined_words[-1]["endFrame"]
    print(f"\nAudio berhasil digabungkan: {OUTPUT_AUDIO}")
    print(f"Total kata: {len(combined_words)}")
    print(f"Total frasa kinetik: {len(kinetic_phrases)}")
    print(f"Total durasi: {dur2:.2f}s ({total_frames} frames @ 30 FPS)")

if __name__ == "__main__":
    asyncio.run(main())
