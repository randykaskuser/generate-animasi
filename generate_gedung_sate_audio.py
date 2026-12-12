import asyncio
import json
import os
import edge_tts

PART1_TEXT = """Di jantung kota Bandung, berdiri sebuah mahakarya arsitektur termegah yang menjadi ikon kebanggaan Jawa Barat: Gedung Sate.
Dibangun pada tahun 1920 di era Hindia Belanda, mahakarya rancangan arsitek Ir. J. Gerber ini awalnya dipersiapkan sebagai pusat pemerintahan kolonial saat rencana pemindahan ibu kota dari Batavia ke Bandung.
Namun yang membuatnya begitu istimewa adalah kejeniusan desainnya.
Gedung Sate bukan sekadar bangunan bergaya Barat, melainkan peleburan mahakarya antara kemegahan Neoklasik Renaissance Italia dengan kearifan lokal Nusantara.
Fasad simetrisnya berpadu dengan lengkungan Moor Spanyol, sementara atap tumpang bertingkatnya mengadopsi filosofi pura Meru di Bali serta puncak menara berornamen stupa Candi Borobudur yang sakral.
"""

PART2_TEXT = """Daya tarik paling legendaris tentu berada tepat di puncak menara utamanya.
Sebuah tiang logam dengan enam bulatan ornamen jambangan bunga melati yang sekilas menyerupai tusuk sate.
Bukan sekadar hiasan puncak, enam bulatan ini dipasang sebagai simbol penanda sejarah dari total biaya pembangunannya yang menelan dana fantastis: enam juta gulden.
Pemasangannya di era 1920 menuntut keberanian dan presisi tinggi di atas ketinggian atap sirap kayu ulin yang sangat curam.
Kekuatan sejati Gedung Sate tertanam pada pondasi batu kali raksasa yang elastis menahan gempa tektonik, serta struktur kuda-kuda balok kayu jati solid yang dirakit dengan teknik sambungan pasak kayu tanpa paku logam.
Hingga era modern, pemugaran pelestarian cagar budaya terus dilakukan demi menjaga keaslian batu andesit dan keindahan serat kayu jatinya, menjadikan Gedung Sate tetap tegak abadi melintasi zaman.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/gedung_sate_narasi.mp3"
OUTPUT_SUBTITLES = "content/gedung-sate/subtitles.json"
OUTPUT_SCRIPT = "content/gedung-sate/script.md"

async def synthesize_part(text, offset_sec=0.0):
    for attempt in range(1, 4):
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=VOICE,
                rate="-4%",
                pitch="-1Hz",
                boundary="WordBoundary"
            )
            
            words = []
            audio_data = bytearray()
            
            async for event in communicate.stream():
                if event["type"] == "audio":
                    audio_data.extend(event["data"])
                elif event["type"] == "WordBoundary":
                    start_sec = offset_sec + (event["offset"] / 10_000_000)
                    end_sec = start_sec + (event["duration"] / 10_000_000)
                    words.append({
                        "text": event["text"],
                        "startFrame": round(start_sec * 30),
                        "endFrame": round(end_sec * 30),
                        "startSec": round(start_sec, 3),
                        "endSec": round(end_sec, 3)
                    })
            
            return audio_data, words
        except Exception as e:
            print(f"Attempt {attempt} failed: {e}", flush=True)
            if attempt == 3:
                raise
            await asyncio.sleep(1.5)

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Part 1...", flush=True)
    audio1, words1 = await synthesize_part(PART1_TEXT, offset_sec=0.0)
    
    part1_duration = words1[-1]["endSec"] + 0.5 if words1 else 0.0
    print(f"Part 1 done: {len(words1)} words, ~{part1_duration:.2f}s", flush=True)
    
    print(f"Synthesizing Part 2 (starting at {part1_duration:.2f}s)...", flush=True)
    audio2, words2 = await synthesize_part(PART2_TEXT, offset_sec=part1_duration)
    
    total_audio = audio1 + audio2
    all_words = words1 + words2
    
    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(total_audio)
    
    total_duration = all_words[-1]["endSec"] if all_words else 0.0
    total_frames = all_words[-1]["endFrame"] if all_words else 0
    
    data = {
        "title": "Gedung Sate: Mahakarya Arsitektur Indo-Eropa & Tusuk Sate 6 Juta Gulden",
        "voice": VOICE,
        "totalDurationSec": total_duration,
        "totalFrames": total_frames,
        "words": all_words
    }
    
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write(f"# Gedung Sate\n\n## Part 1\n{PART1_TEXT}\n\n## Part 2\n{PART2_TEXT}\n")
        
    print(f"SUCCESS! Total duration: {total_duration:.2f}s ({total_frames} frames @ 30fps)", flush=True)
    print(f"Saved audio: {OUTPUT_AUDIO}", flush=True)
    print(f"Saved subtitles: {OUTPUT_SUBTITLES}", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
