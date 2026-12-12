import asyncio
import json
import os
import edge_tts

TEXT = """Sejak pagi merekah, sudut pasar tradisional mulai hidup oleh sapaan hangat warga. Di balik lapak sayur sederhana penuh keranjang bambu, seorang pedagang kecil menata dagangan segarnya sambil tersenyum.
Laba bersih yang ia bawa pulang sesungguhnya tidak seberapa, hanya cukup memutar modal dan makan keluarga. Namun wajahnya tak pernah masam, apalagi berhitung terlalu kaku kepada sesama.
Saat pembeli langganan datang menimbang sayur, tangannya dengan ringan menambah segenggam lagi hingga jarum timbangan miring melewati angka pas. Baginya, melebihkan timbangan menjaga rasa tenang dan ikhlas.
Tak cukup di situ, ia langsung menyelipkan bonus seikat daun bawang dan beberapa cabai merah ke kantong belanja sambil tersenyum ramah. Bukan karena kaya raya, melainkan hati yang lapang.
Pembeli langganannya pun melangkah pulang dengan hati gembira dan kantong lebih penuh. Dari lapak kecil yang sederhana, tumbuh rasa percaya serta kehangatan tulus antarwarga pasar.
Kebaikan kecil tak pernah menunggu dompet penuh terlebih dahulu. Tangan yang ringan melebihkan timbangan dengan tulus justru sering mengundang pelanggan setia dan rezeki yang selalu terasa cukup.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/timbangan_pasar_narasi.mp3"
OUTPUT_SUBTITLES = "content/timbangan-pasar/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Timbangan Pasar Tradisional voiceover with Edge-TTS...",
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
