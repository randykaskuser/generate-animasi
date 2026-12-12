import asyncio
import json
import os
import edge_tts

TEXT = """Pernahkah kita merasa hidup ini selalu kurang, padahal apa yang kita butuhkan sebenarnya sudah terpenuhi? Rasa gelisah itu sering kali muncul bukan karena kita kekurangan, melainkan karena mata kita tak henti membandingkan diri dengan standar hidup orang lain.
Saat satu target yang dulu kita doakan akhirnya tercapai, kita bahkan lupa merayakannya. Hanya karena melihat pencapaian teman di layar ponsel yang tampak lebih cepat dan lebih megah, seketika kita kembali merasa tertinggal.
Sudah punya satu rasanya ingin dua, sudah punya dua masih melirik yang berikutnya. Jika kebahagiaan terus digantungkan pada angka dan perbandingan, maka sampai kapan pun hati kita tidak akan pernah sampai di garis akhir.
Hingga suatu sore, langkah yang lelah itu tersadar pada satu kebenaran sederhana: bahwa ketenangan tidak ditemukan dengan terus berlari mengejar semua hal, melainkan dengan keberanian untuk berhenti sejenak.
Saat kita mematikan bisingnya perbandingan dan menatap apa yang sudah ada di genggaman hari ini, tubuh yang sehat, atap untuk berteduh, serta hidangan hangat di meja, kita sadar betapa banyak doa masa lalu yang sebenarnya sedang kita hidupi sekarang.
Belajarlah berkata cukup, bukan berarti berhenti berusaha, melainkan memberi ruang bagi hati untuk bersyukur. Karena orang yang paling kaya bukanlah yang memiliki segalanya, melainkan yang hatinya merasa cukup atas apa yang ia punya hari ini.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/seni_berkata_cukup_narasi.mp3"
OUTPUT_SUBTITLES = "content/seni-berkata-cukup/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Seni Belajar Berkata Cukup voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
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
