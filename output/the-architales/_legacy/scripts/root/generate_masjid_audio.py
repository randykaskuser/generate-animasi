import asyncio
import json
import os
import socket
import sys
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "-4%"
PITCH = "-1Hz"
FPS = 30

def check_network():
    try:
        s = socket.create_connection(("speech.platform.bing.com", 443), timeout=5)
        s.close()
        return True
    except Exception as e:
        print(f"Network error: {e}", file=sys.stderr)
        return False

async def main():
    if not check_network():
        print("Network check failed. Cannot connect to TTS server.", file=sys.stderr)
        sys.exit(1)

    script_path = "content/kursi-teras-masjid/script.md"
    audio_out = "public/audio/masjid_maghrib_narasi.mp3"
    json_out = "content/kursi-teras-masjid/subtitles.json"

    with open(script_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    clean_lines = []
    for line in lines:
        stripped = line.strip()
        if not stripped or stripped.startswith("#") or stripped.startswith("Pilar:") or stripped.startswith("Gaya:"):
            continue
        clean_lines.append(stripped)

    full_text = " ".join(clean_lines)
    print(f"Generating audio for text ({len(full_text)} chars)...")

    communicate = edge_tts.Communicate(full_text, VOICE, rate=RATE, pitch=PITCH, boundary="WordBoundary")

    audio_chunks = []
    raw_words = []

    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio_chunks.append(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_sec = chunk["offset"] / 10_000_000
            dur_sec = chunk["duration"] / 10_000_000
            end_sec = start_sec + dur_sec
            w = chunk["text"].strip()
            if w:
                raw_words.append({
                    "text": w,
                    "startSec": round(start_sec, 3),
                    "endSec": round(end_sec, 3),
                    "startFrame": int(round(start_sec * FPS)),
                    "endFrame": int(round(end_sec * FPS)),
                })

    os.makedirs(os.path.dirname(audio_out), exist_ok=True)
    with open(audio_out, "wb") as f:
        for c in audio_chunks:
            f.write(c)

    audio_size = os.path.getsize(audio_out)
    last_word_end = raw_words[-1]["endFrame"] if raw_words else 0
    total_frames = last_word_end + 30
    duration_sec = round(total_frames / FPS, 2)

    subtitles_data = {
        "voice": VOICE,
        "fps": FPS,
        "durationSeconds": duration_sec,
        "durationFrames": total_frames,
        "text": full_text,
        "words": raw_words
    }

    os.makedirs(os.path.dirname(json_out), exist_ok=True)
    with open(json_out, "w", encoding="utf-8") as f:
        json.dump(subtitles_data, f, indent=2, ensure_ascii=False)

    print(f"SUCCESS: Audio saved to {audio_out} ({audio_size} bytes)")
    print(f"SUCCESS: Subtitles saved to {json_out} ({len(raw_words)} words, {total_frames} frames, {duration_sec}s)")

if __name__ == "__main__":
    asyncio.run(main())
