import asyncio
import json
import os
import edge_tts

TEXT = """Di pinggir jalan pagi, pedagang kecil dan pengendara motor harian langsung berhadapan dengan aturan super tegas. Sedikit saja melenceng, gerobak dagangan langsung ditertibkan dan sanksi seketika dijatuhkan.
Tidak ada ruang negosiasi panjang di tempat. Meski terjadi demi menyambung hidup keluarga hari itu, pasal aturan ditegakkan seketika tanpa celah seolah keadilan tak boleh ditawar sedikit pun.
Namun suasananya kerap berbalik saat menoleh ke lajur sebelah. Ketika mobil mewah menerobos jalur khusus di jalanan kota, penindakan mendadak tampak ragu, melambat, bahkan meloloskannya berlalu.
Begitu juga saat bangunan komersial menyerobot trotoar dan lahan publik bertahun-tahun. Bukan penertiban cepat yang hadir, melainkan proses lambat di ruang rapat yang penuh kompromi.
Parahnya lagi, kasus berskala besar yang merugikan orang banyak pun kerap menguap pelan, lalu sering kali berakhir dengan satu istilah sakti: penyelesaian kekeluargaan.
Masyarakat kecil sesungguhnya sangat menghormati ketertiban. Yang diharapkan hanyalah hukum yang berdiri tegak sama rata, bukan tajam menusuk ke bawah tetapi lentur ketika menghadap ke atas.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/aturan_tajam_narasi.mp3"
OUTPUT_SUBTITLES = "content/aturan-tajam-ke-bawah/subtitles.json"


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print(
        "Synthesizing Aturan Tajam ke Bawah voiceover with Edge-TTS...",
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
