import asyncio
import json
import os
import edge_tts

TEXT = """Di tengah riuhnya jam pulang kerja saat semua orang berpacu dengan waktu, langit sore mendadak gelap dan menurunkan hujan yang begitu deras. Pengendara motor dan pejalan kaki yang tadinya terburu-buru terpaksa menepi mencari tempat berteduh.
Sebuah warung kopi tenda sederhana di pinggir jalan pun menjadi penyelamat. Di bawah terpal biru yang diterangi satu lampu bohlam kuning hangat, orang-orang yang basah kuyup berkumpul menyelamatkan diri dari dinginnya hujan.
Di ruang yang sempit itu, batas antara orang asing perlahan mencair. Seseorang menggeser duduknya di bangku kayu panjang, mempersilakan orang lain yang baru datang untuk ikut duduk berdampingan.
Ditemani kepulan uap kopi hitam panas dan sepiring gorengan hangat buatan ibu penjual, obrolan ringan pun mengalir begitu saja. Dari keluh kesah macetnya jalanan, hingga tawa hangat yang membuat lelah seharian terasa luruh.
Tanpa disadari, hujan sore itu sedang memaksa kita semua untuk berhenti sejenak dari kerasnya perlombaan hidup, dan mengingatkan betapa hangatnya sapaan tulus antar sesama manusia.
Saat rintik hujan akhirnya reda dan masing-masing kembali melanjutkan perjalanan pulang, ada rasa hangat yang tertinggal di dalam dada: bahwa di tengah dinginnya dunia, kebaikan sederhana selalu punya tempat untuk berbagi.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/hujan_warung_kopi_narasi.mp3"
OUTPUT_SUBTITLES = "content/hujan-warung-kopi/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Suara Hujan & Warung Kopi voiceover with Edge-TTS...", flush=True)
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
