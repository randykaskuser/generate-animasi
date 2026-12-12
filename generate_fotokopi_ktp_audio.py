import asyncio
import json
import os
import edge_tts

TEXT = """Sejak awal, warga sudah patuh merekam sidik jari hingga iris mata demi kartu identitas digital seumur hidup. Slogan serba modern pun digaungkan bahwa data kini tersimpan terpadu.
Namun begitu tiba di loket pelayanan, kenyataannya bikin geleng kepala. Meski kartu asli sudah disodorkan, petugas tetap meminta satu syarat klasik: fotokopi berkas kertas berlapis-lapis.
Warga pun terpaksa menyeberang jalan menuju warung fotokopi seberang untuk mencetak kartu sendiri, lalu mengurus surat pengantar berjenjang agar seluruh berkas lengkap sesuai checklist meja.
Tak heran warung fotokopi depan kantor selalu ramai tak pernah sepi. Semua terjadi karena sistem antarinstansi masih berjalan sendiri dan belum saling terhubung secara nyata.
Di era serba aplikasi dan layar canggih, map fotokopian warga justru tetap menumpuk di ruang arsip, seolah transformasi digital baru sebatas kartu di dalam dompet.
Digitalisasi sejati hadir untuk memutus kerumitan, bukan membebani warga mencetak ulang datanya sendiri. Saat sistem antarkantor benar-benar terhubung, cukup satu identitas tanpa antre fotokopi lagi.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/fotokopi_ktp_narasi.mp3"
OUTPUT_SUBTITLES = "content/fotokopi-ktp/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Fotokopi KTP Era Digital voiceover with Edge-TTS...",
        flush=True,
    )
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-4%",
        pitch="-1Hz",
        boundary="WordBoundary",
    )

    words = []
    audio_data = bytearray()

    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            start_sec = event["offset"] / 10_000_000
            end_sec = start_sec + (event["duration"] / 10_000_000)
            words.append(
                {
                    "text": event["text"],
                    "startFrame": round(start_sec * 30),
                    "endFrame": round(end_sec * 30),
                    "startSec": round(start_sec, 3),
                    "endSec": round(end_sec, 3),
                }
            )

    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)

    total_duration = words[-1]["endSec"] if words else 0.0
    total_frames = round(total_duration * 30) + 36

    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump(
            {
                "words": words,
                "totalWords": len(words),
                "durationSec": total_duration,
                "durationFrames": total_frames,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(
        f"Done! Audio: {len(audio_data)} bytes, {len(words)} words, "
        f"{total_duration:.2f}s ({total_frames} frames)",
        flush=True,
    )


if __name__ == "__main__":
    asyncio.run(main())
