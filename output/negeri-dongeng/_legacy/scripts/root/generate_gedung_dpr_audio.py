import asyncio
import json
import os
import edge_tts

TEXT = """Kenapa sih Gedung DPR bisa sekedap suara itu dan kelihatan sulit banget dibobol waktu ada demo? Ternyata jawabannya ada di cetak biru rahasia pembangunannya!
Gedung Nusantara atau Gedung Kura-Kura ini mulai dibangun tahun 1965 atas gagasan Presiden Soekarno dan dirancang arsitek Soejoedi Wirjoatmodjo. Awalnya, gedung ini dirancang sebagai simbol kepakan sayap burung yang melambangkan kebebasan dan ruang rapat berskala internasional.
Nah, alasan pertama kenapa suara dari luar susah tembus adalah struktur atap cangkang betonnya yang super tebal dan berlapis tembaga. Ditambah lagi, ruang sidang utamanya dipasang puluhan panel akustik peredam gema supaya suara mikrofon di dalam nggak mantul—yang otomatis ikut memblokir kebisingan dari luar.
Kedua, soal sulit dibobol: secara tata letak, posisi Gedung Kura-Kura sengaja ditarik jauh ke belakang dari gerbang utama. Setelah beberapa kali renovasi dan penguatan pagar baja serta beton perimeter, area ini memang didesain dengan standar pengamanan objek vital negara.
Jadi secara teknis, desain akustik dan tata jarak bangunannya memang bikin suasana di dalam tetap senyap. Menurutmu, bangunan ikonik mana lagi yang wajib dibedah Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/gedung_dpr_narasi.mp3"
OUTPUT_SUBTITLES = "content/gedung-dpr/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+0%",
        pitch="-1Hz",
        boundary="WordBoundary"
    )
    
    words = []
    audio_data = bytearray()
    
    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            start_sec = event["offset"] / 10_000_000
            end_sec = start_sec + (event["duration"] / 10_000_000)
            words.append({
                "text": event["text"],
                "startFrame": round(start_sec * 30),
                "endFrame": round(end_sec * 30),
                "startSec": round(start_sec, 3),
                "endSec": round(end_sec, 3)
            })
            
    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)
        
    total_duration = words[-1]["endSec"] if words else 0.0
    total_frames = round(total_duration * 30) + 30 # slight breathing room
    
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump({
            "words": words,
            "totalWords": len(words),
            "durationSec": total_duration,
            "durationFrames": total_frames
        }, f, indent=2, ensure_ascii=False)
        
    print(f"Done! Audio: {len(audio_data)} bytes, {len(words)} words, {total_duration:.2f}s ({total_frames} frames)", flush=True)

if __name__ == "__main__":
    asyncio.run(main())
