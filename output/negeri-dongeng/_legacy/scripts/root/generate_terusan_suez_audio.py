import asyncio
import json
import os
import edge_tts

TEXT = """Digali selama sepuluh tahun pada tahun seribu delapan ratus lima puluh sembilan hingga seribu delapan ratus enam puluh sembilan, inilah Terusan Suez di Mesir! Sepanjang seratus sembilan puluh tiga kilometer, kanal ini menghubungkan Laut Mediterania dan Laut Merah tanpa perlu memutar Benua Afrika.
Berbeda dari Terusan Panama, Terusan Suez dibangun tanpa pintu air atau locks! Mengapa bisa? Karena ketinggian permukaan Laut Mediterania dan Laut Merah relatif sama, sehingga jalur air terbuka mulus sejajar permukaan laut.
Meski tanpa pintu air, penggaliannya tergolong ekstrem. Lebih dari tujuh puluh lima juta meter kubik pasir harus dikeruk menggunakan pengeruk uap raksasa serta kerja jutaan tenaga pekerja di tengah teriknya gurun Mesir.
Hingga pada tahun dua ribu empat belas hingga dua ribu lima belas, Mesir membangun proyek ekspansi New Suez Canal. Jalur paralel baru digali bersebelahan demi mempercepat lalu lintas kapal kontainer secara dua arah.
Dari pengeruk uap abad kesembilan belas hingga jalur ganda abad dua puluh satu, Terusan Suez tetap menjadi urat nadi maritim dunia. Keajaiban rekayasa dunia mana lagi nih yang wajib kita bedah di Architales?
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/terusan_suez_narasi.mp3"
OUTPUT_SUBTITLES = "content/terusan-suez/subtitles.json"
OUTPUT_KINETIC = "content/terusan-suez/kinetic_subtitles.json"

EMPHASIS_KEYWORDS = {
    "TERUSAN",
    "SUEZ",
    "MESIR",
    "MEDITERANIA",
    "MERAH",
    "BENUA",
    "AFRIKA",
    "PANAMA",
    "PINTU",
    "LOCKS",
    "PERMUKAAN",
    "SEJAJAR",
    "PASIR",
    "METER",
    "KUBIK",
    "PENGERUK",
    "UAP",
    "RAKSASA",
    "PEKERJA",
    "GURUN",
    "NEW",
    "CANAL",
    "EKSPANSI",
    "PARALEL",
    "DUA",
    "ARAH",
    "KONTAINER",
    "MARITIM",
    "ARCHITALES",
}

BREAK_BEFORE_WORDS = {
    "INILAH",
    "SEPANJANG",
    "MENGHUBUNGKAN",
    "TANPA",
    "BERBEDA",
    "TERUSAN",
    "MENGAPA",
    "KARENA",
    "SEHINGGA",
    "MESKI",
    "LEBIH",
    "MENGGUNAKAN",
    "SERTA",
    "HINGGA",
    "PROYEK",
    "JALUR",
    "DEMI",
    "URAT",
    "KEAJAIBAN",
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
    "ATAU",
    "AGAR",
    "INI",
    "ITU",
    "NIH",
}


def clean_word(w):
    return w.strip(".,!?:;\"'()…—")


async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)

    print("Synthesizing Terusan Suez voiceover with Edge-TTS...", flush=True)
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
