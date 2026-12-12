import asyncio
import json
import os
import edge_tts

TEXT = """Setiap pagi sebelum matahari naik tinggi, selalu ada momen sunyi namun penuh kehangatan di dalam rumah. Di saat anggota keluarga mulai bersiap menjalani rutinitas masing-masing, ada detak kasih sederhana yang diam-diam menjaga langkah kita.
Di dapur yang masih sejuk, Ibu sibuk menata kotak bekal hangat di atas meja sambil menyiapkan minuman hangat. Sementara itu, Ayah mulai merapikan pakaiannya dan memastikan semua perlengkapan kerja sudah tersimpan rapi di tas.
Sebelum berangkat, mereka berdiri sejenak di teras rumah yang teduh. Tidak ada pidato panjang, hanya obrolan singkat tentang cuaca hari ini, pesan agar tidak telat makan siang, serta doa tulus memohon keselamatan di jalan.
Ibu dan sang anak ikut melangkah mengantar hingga ke depan pintu pagar rumah. Lambaian tangan hangat dan senyum tulus dari balik pagar mengiringi laju motor Ayah yang melintas menuju jalanan pagi.
Di luar rumah, padatnya jalanan dan tekanan pekerjaan sering kali menguras tenaga serta pikiran. Namun di tengah lelahnya hari, ingatan akan obrolan singkat dan doa pagi di teras rumah kembali memberi kekuatan bagi hati.
Hal-hal kecil yang terasa rutin setiap pagi memang sering terasa biasa saja. Padahal dari teras rumah sederhana itulah kita melangkah lebih kuat, karena tahu ada doa keluarga yang menanti kita pulang dengan selamat.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/obrolan_teras_pagi_narasi.mp3"
OUTPUT_SUBTITLES = "content/obrolan-teras-pagi/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Obrolan Teras Rumah Pagi voiceover with Edge-TTS...", flush=True)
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
