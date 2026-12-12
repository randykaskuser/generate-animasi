import asyncio
import json
import os
import edge_tts

TEXT = """Pernahkah kamu ingin sekali mencoba peluang baru, entah berjualan kecil-kecilan, merintis karya, atau pindah jalur karier, namun langkahmu justru terhenti bahkan sebelum hari pertama dimulai?
Bukan karena kamu tidak punya niat, melainkan karena kepalamu terlalu ramai oleh suara orang lain: takut ditertawakan, takut dianggap tidak mampu, dan malu jika gagal di depan kenalan lama.
Akibatnya, tanpa sadar kita sudah kalah sebelum benar-benar mencoba. Peluang dibiarkan lewat begitu saja, hanya demi menjaga gengsi agar tidak menjadi bahan perbincangan sebentar saja.
Hingga suatu malam di depan meja rumah, datanglah kesadaran yang menampar pelan: saat tagihan bulanan dan kebutuhan hidup menumpuk, orang-orang yang kita takutkan komentarnya itu ternyata tak satu pun ikut menanggung biaya hidup kita.
Komentar sinis hanya berlangsung beberapa detik di mulut mereka, sedangkan masa depan kita bergantung pada keberanian kita sendiri. Saat suara bising itu berhenti didengarkan, langkah terasa jauh lebih ringan.
Berhentilah mengorbankan mimpimu demi persetujuan orang yang bahkan tidak membantu perjuanganmu. Mulailah melangkah hari ini, karena lebih baik mencoba dan belajar daripada selamanya kalah sebelum mulai.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/kalah_sebelum_mulai_narasi.mp3"
OUTPUT_SUBTITLES = "content/kalah-sebelum-mulai/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Kalah Sebelum Mulai voiceover with Edge-TTS...", flush=True)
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
