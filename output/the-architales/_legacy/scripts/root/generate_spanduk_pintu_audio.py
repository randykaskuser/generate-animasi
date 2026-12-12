import asyncio
import json
import os
import edge_tts

TEXT = """Saat masa kampanye sebelum jabatan diraih, wajah para pemangku kepentingan begitu akrab ditemui. Senyum lebar menghiasi spanduk ramah di pinggir jalan, sambil menyalami para pedagang pasar dengan penuh hangat.
Mereka bahkan rela duduk lesehan di warung warga tanpa sekat, mendengar keluhan rakyat kecil sembari berjanji bahwa pintu kantornya akan selalu terbuka lebar kapan saja.
Namun setelah kursi jabatan resmi diraih, suasana langsung berbalik seratus delapan puluh derajat. Pintu kantor yang dulu dijanjikan terbuka kini tertutup rapat dan dijaga ketat berlapis-lapis.
Warga yang ingin mengadu tak lagi mudah masuk. Semua harus melewati surat izin berjenjang yang rumit, antre disposisi panjang di berbagai meja, hingga akhirnya lelah menunggu jawaban.
Pertemuan dengan rakyat pun kini hanya terjadi lewat acara seremonial berpagar protokol ketat, di mana senyum ramah muncul sebatas di depan sorot kamera acara resmi.
Memasang spanduk janji memang mudah, namun ketulusan mendengar tanpa batas jarak jauh lebih berharga. Rakyat tidak butuh janji terbuka di baliho, melainkan pintu pengabdian yang tetap rendah hati setelah berkuasa.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/spanduk_pintu_narasi.mp3"
OUTPUT_SUBTITLES = "content/spanduk-janji-pintu-kantor/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Spanduk Janji vs Pintu Kantor voiceover with Edge-TTS...",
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
