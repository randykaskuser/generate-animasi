import asyncio
import json
import os
import edge_tts

TEXT = """Seharian penuh, kita sibuk berlari memenuhi ekspektasi semua orang. Menyelesaikan tuntutan pekerjaan yang tak ada habisnya, dan selalu berkata sanggup meski tenaga sebenarnya sudah terkuras.
Saat sore tiba, kita masih menyediakan telinga dan bahu untuk mendengarkan keluh kesah teman. Kita begitu pandai menenangkan hati orang lain, dan memastikan mereka tidak merasa sendirian.
Namun saat malam turun dan pintu kamar akhirnya tertutup rapat, keheningan itu menyadarkan kita pada satu hal: seharian ini kita menanyakan kabar semua orang, tapi lupa menanyakan kabar diri sendiri.
Bahkan ketika tubuh sudah rebahan di atas kasur, pikiran masih dipenuhi rasa bersalah. Kita merasa berdosa hanya karena ingin berhenti sejenak, seolah istirahat adalah sebuah kesalahan.
Mulai malam ini, letakkanlah beban yang bukan milikmu. Matikan sejenak kebisingan dunia, dan izinkan tubuh serta pikiranmu beristirahat tanpa sedikit pun rasa bersalah.
Karena sejauh apa pun kamu pergi membahagiakan orang lain, rumah paling pertama yang wajib kamu jaga dan peluk dengan hangat adalah dirimu sendiri.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/tempat_pulang_diri_narasi.mp3"
OUTPUT_SUBTITLES = "content/tempat-pulang-diri/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Tempat Pulang Diri voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-4%",
        pitch="-2Hz",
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
    total_frames = round(total_duration * 30) + 36
    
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
