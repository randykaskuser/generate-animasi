import asyncio
import json
import os
import edge_tts

TEXT = """Masih ingatkah masa-masa awal kita bekerja dulu? Saat itu gaji memang pas-pasan dan hidup serba sederhana, namun langkah kaki saat pulang ke rumah selalu terasa ringan tanpa beban yang menghantui pikiran.
Di meja makan sederhana, kita masih punya banyak waktu untuk tertawa lepas bersama keluarga. Dan saat malam tiba, mata langsung terpejam dalam tidur yang begitu nyenyak hingga pagi.
Bertahun-tahun kemudian, doa tentang kenaikan gaji akhirnya terkabul. Jabatan meningkat, angka di rekening bertambah berkali-kali lipat, dan barang-barang impian mulai terbeli satu per satu.
Namun tanpa disadari, naiknya penghasilan ikut membawa beban baru yang jauh lebih berat. Pikiran kini dipenuhi daftar cicilan rumah dan kendaraan, tuntutan target yang makin tinggi, serta gengsi yang menguras energi.
Ironisnya, di atas kasur yang jauh lebih empuk dan kamar ber-AC yang mewah, kita justru kehilangan kemampuan untuk tidur nyenyak. Waktu istirahat habis direnggut oleh cemas dan pesan pekerjaan tengah malam.
Karena pada akhirnya, kemewahan paling mahal bukanlah seberapa besar angka gaji yang kita kejar, melainkan hati yang merasa cukup, pikiran yang tenang, dan waktu hangat bersama orang-orang tersayang.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/gaji_naik_tenang_hilang_narasi.mp3"
OUTPUT_SUBTITLES = "content/gaji-naik-tenang-hilang/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Gaji Naik Tapi Rasa Tenangnya Hilang voiceover with Edge-TTS...", flush=True)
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
