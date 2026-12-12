import asyncio
import json
import os
import edge_tts

TEXT = """Sebelum kota terjaga dan layar ponsel ramai oleh kisah sukses, ada langkah-langkah sunyi yang bekerja lebih dulu, dari petugas kebersihan subuh hingga penjaga toko yang membuka pintu lebih pagi.
Di jam yang sama, pekerja administrasi merapikan berkas di balik meja agar urusan banyak orang lancar, sementara kurir menembus terik dan macet demi mengantar paket sampai tujuan.
Pekerjaan mereka jarang terdengar megah. Tanpa panggung, tanpa tepuk tangan, dan hampir tak pernah masuk unggahan pujian di media sosial yang gemar merayakan pencapaian besar.
Namun bayangkan jika satu pagi saja mereka berhenti serentak: jalanan kotor, toko tutup, berkas terbengkalai. Dari ketekunan sunyi merekalah roda kehidupan kota tetap berjalan rapi setiap hari.
Di situlah kita belajar seni menerima, bahwa tidak semua perjuangan harus kelihatan hebat. Menuntaskan tanggung jawab setiap hari tanpa banyak keluhan adalah keberanian yang diam-diam luar biasa.
Jadi, bila perjuanganmu hari ini terasa biasa saja dan sepi tepuk tangan, jangan berkecil hati. Dunia ini justru ditopang oleh jutaan orang biasa yang setia menjalankan perannya.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/seni_menerima_perjuangan_narasi.mp3"
OUTPUT_SUBTITLES = "content/seni-menerima-perjuangan/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Seni Menerima Perjuangan voiceover with Edge-TTS...",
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
