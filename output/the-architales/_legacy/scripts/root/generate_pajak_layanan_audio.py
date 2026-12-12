import asyncio
import json
import os
import edge_tts

TEXT = """Di negeri ini, warga biasa dan pekerja harian selalu patuh membayar kewajiban. Mulai dari potongan pajak penghasilan, pajak kendaraan, hingga pajak belanja harian setiap kali ke kasir.
Semuanya dituntut serba tepat waktu. Sebab begitu tanggal jatuh tempo terlewat walau sehari saja, sistem langsung bekerja otomatis mengenakan denda dan sanksi tanpa kompromi.
Namun suasananya kerap berbalik ketika warga menantikan hak dasar dari uang yang telah terkumpul. Aspal jalan masih dibiarkan berlubang lama, sementara transportasi umum yang layak sering tersendat.
Saat mengurus berkas administrasi pun sama: alurnya berbelit-belit dari satu loket ke loket lain, antrean menumpuk berjam-jam, dan tak jarang diwarnai saling lempar tanggung jawab.
Kontrasnya terasa nyata: warga terlambat sehari langsung didenda, sedangkan saat layanan publik tertunda berbulan-bulan, hampir tak pernah ada denda keterlambatan bagi pihak pengelola.
Warga sesungguhnya siap patuh demi kemajuan bersama. Yang dirindukan hanyalah timbal balik yang adil: jika kewajiban warga ditagih tepat waktu, hak layanan publik pun semestinya hadir sama sigapnya.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/pajak_layanan_narasi.mp3"
OUTPUT_SUBTITLES = "content/pajak-tepat-layanan-terlambat/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Pajak & Layanan Publik voiceover with Edge-TTS...",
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
