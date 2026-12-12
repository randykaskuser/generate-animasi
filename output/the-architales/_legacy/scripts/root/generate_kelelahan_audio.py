import asyncio
import json
import os
import edge_tts

TEXT = """Ada kelelahan yang tidak pernah terlihat di permukaan. Ia bersembunyi di balik sapaan ramah seorang pekerja saat melayani pelanggan di pagi hari, seolah semalam ia tidur dengan tenang tanpa beban.
Ia juga bersembunyi di balik anggukan tenang seseorang di ruang kerja. Tetap terlihat fokus, rapi, dan profesional menyelesaikan tumpukan tugas, padahal di dalam dadanya sedang gemuruh menahan kecewa dan rasa takut gagal.
Saat pintu rumah dibuka pada sore hari, topeng ketegaran itu kembali dipakai. Ia memilih berkata bahwa semuanya baik-baik saja di depan keluarga, hanya agar orang-orang yang ia sayangi tidak ikut cemas memikirkannya.
Barulah ketika malam turun dan tak ada lagi mata yang menatap, senyum itu perlahan runtuh. Di perjalanan pulang yang dingin atau di sudut kamar yang sunyi, semua lelah yang tak bisa diceritakan kepada siapa pun itu akhirnya tumpah.
Tidak apa-apa jika hari ini kamu merasa begitu habis. Menjadi sosok yang kuat bagi semua orang memang sering membuat kita lupa bahwa bahu kita sendiri juga butuh istirahat.
Untuk kamu yang sedang berjuang dalam diam tanpa seorang pun tahu betapa beratnya langkahmu: terima kasih sudah bertahan sejauh ini. Semoga malam ini, hatimu menemukan tenang yang sesungguhnya.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/kelelahan_tak_terlihat_narasi.mp3"
OUTPUT_SUBTITLES = "content/kelelahan-tak-terlihat/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    print("Synthesizing Kelelahan Tak Terlihat voiceover with Edge-TTS...", flush=True)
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
