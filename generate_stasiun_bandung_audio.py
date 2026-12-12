import asyncio
import json
import os
import edge_tts

TEXT = """Dibangun sejak tahun seribu delapan ratus delapan puluh empat sebagai penghubung utama jalur kereta Priangan, inilah Stasiun Kereta Api Bandung! Pada tahun seribu sembilan ratus dua puluh delapan, arsitek Belanda F.J.L. Ghijsels merenovasinya besar-besaran bergaya Art Deco tropis yang ikonik.
Karena dikepung pegunungan berhujan lebat, area peronnya memakai atap kanopi baja bentang lebar atau overkapping. Struktur baja melengkung ini melindungi banyak rel sekaligus agar penumpang tetap kering saat hujan pegunungan turun deras.
Di aula utamanya, sistem sirkulasi udara tinggi mengalirkan hawa gerah keluar secara alami di iklim tropis, berpadu indah dengan ornamen kaca patri geometris berwarna yang membiaskan cahaya siang.
Memasuki era baru, penataan kawasan modern menambahkan skybridge penumpang serta integrasi kereta cepat dan kereta feeder yang serba cepat tanpa merusak bangunan cagar budaya utamanya.
Stasiun Bandung membuktikan cagar budaya tahun seribu sembilan ratus dua puluh delapan mampu berpadu mulus dengan transportasi masa depan. Stasiun ikonik Nusantara mana lagi nih yang wajib kita bedah di Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/stasiun_bandung_narasi.mp3"
OUTPUT_SUBTITLES = "content/stasiun-bandung/subtitles.json"
OUTPUT_KINETIC = "content/stasiun-bandung/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "PRIANGAN",
    "STASIUN",
    "KERETA",
    "API",
    "BANDUNG",
    "BELANDA",
    "GHIJSELS",
    "ART",
    "DECO",
    "TROPIS",
    "PEGUNUNGAN",
    "HUJAN",
    "LEBAT",
    "KANOPI",
    "BAJA",
    "BENTANG",
    "LEBAR",
    "OVERKAPPING",
    "SIRKULASI",
    "UDARA",
    "TINGGI",
    "KACA",
    "PATRI",
    "GEOMETRIS",
    "SKYBRIDGE",
    "CEPAT",
    "FEEDER",
    "CAGAR",
    "BUDAYA",
    "ARCHITALES",
}

BREAK_BEFORE_WORDS = {
    "SEBAGAI",
    "INILAH",
    "PADA",
    "ARSITEK",
    "KARENA",
    "AREA",
    "STRUKTUR",
    "AGAR",
    "SISTEM",
    "BERPADU",
    "MEMASUKI",
    "PENATAAN",
    "SERTA",
    "TANPA",
    "MEMBUKTIKAN",
    "MAMPU",
}

PREPOSITIONS = {
    "DI",
    "KE",
    "DARI",
    "DAN",
    "YANG",
    "PUN",
    "PADA",
    "UNTUK",
    "ATAS",
    "BAWAH",
    "OLEH",
    "DENGAN",
    "SERTA",
    "ADA",
    "INI",
    "ITU",
    "NIH",
}


def clean_word(w):
    return w.strip(".,!?:;\"'()…—")


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Stasiun Bandung voiceover with Edge-TTS...", flush=True)
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+0%",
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
    total_frames = round(total_duration * 30) + 30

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

    phrases = []
    curr_chunk = []
    curr_start = None

    for idx, w in enumerate(words):
        raw_text = clean_word(w["text"]).upper()
        next_word = words[idx + 1] if idx + 1 < len(words) else None

        if curr_chunk and raw_text in BREAK_BEFORE_WORDS:
            phrase_text = " ".join([c[0] for c in curr_chunk])
            end_frame = curr_chunk[-1][1]
            has_emph = any(k in phrase_text for k in EMPHASIS_KEYWORDS)
            phrases.append(
                {
                    "text": phrase_text,
                    "startFrame": curr_start,
                    "endFrame": end_frame,
                    "emphasis": has_emph,
                }
            )
            curr_chunk = []
            curr_start = None

        if not curr_chunk:
            curr_start = w["startFrame"]

        curr_chunk.append((raw_text, w["endFrame"]))

        gap_to_next = (
            (next_word["startFrame"] - w["endFrame"]) if next_word else 999
        )
        next_raw = clean_word(next_word["text"]).upper() if next_word else ""

        should_break = False

        if raw_text not in PREPOSITIONS:
            if len(curr_chunk) >= 3:
                should_break = True
            elif len(curr_chunk) >= 2 and gap_to_next >= 6:
                should_break = True
            elif next_raw in BREAK_BEFORE_WORDS:
                should_break = True

        if should_break:
            phrase_text = " ".join([c[0] for c in curr_chunk])
            end_frame = curr_chunk[-1][1]
            has_emph = any(k in phrase_text for k in EMPHASIS_KEYWORDS)
            phrases.append(
                {
                    "text": phrase_text,
                    "startFrame": curr_start,
                    "endFrame": end_frame,
                    "emphasis": has_emph,
                }
            )
            curr_chunk = []
            curr_start = None

    if curr_chunk:
        phrase_text = " ".join([c[0] for c in curr_chunk])
        end_frame = curr_chunk[-1][1]
        has_emph = any(k in phrase_text for k in EMPHASIS_KEYWORDS)
        phrases.append(
            {
                "text": phrase_text,
                "startFrame": curr_start,
                "endFrame": end_frame,
                "emphasis": has_emph,
            }
        )

    for i in range(len(phrases) - 1):
        next_start = phrases[i + 1]["startFrame"]
        if phrases[i]["endFrame"] < next_start:
            phrases[i]["endFrame"] = min(phrases[i]["endFrame"] + 3, next_start)

    with open(OUTPUT_KINETIC, "w", encoding="utf-8") as f:
        json.dump(phrases, f, indent=2, ensure_ascii=False)

    print(
        f"Done! Audio: {len(audio_data)} bytes, {len(words)} words, "
        f"{total_duration:.2f}s ({total_frames} frames), {len(phrases)} kinetic chunks",
        flush=True,
    )


if __name__ == "__main__":
    asyncio.run(main())
