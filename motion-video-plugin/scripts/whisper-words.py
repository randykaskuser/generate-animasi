"""Prints word timings for an audio file as JSON, using local faster-whisper (no API, no key).

Called by stt-align-words.mjs. Usage:
  python3 whisper-words.py <audio> [--model small] [--language id]
Output on stdout: {"model": "faster-whisper-<model>", "words": [{"text", "start", "end"}, ...]}
Exit 2 when faster-whisper is not installed for this Python.
"""
import argparse
import json
import sys


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("audio")
    parser.add_argument("--model", default="small")
    parser.add_argument("--language", default="id")
    args = parser.parse_args()
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        print("faster-whisper is not installed for this Python", file=sys.stderr)
        sys.exit(2)
    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(args.audio, language=args.language, word_timestamps=True)
    words = [
        {"text": w.word.strip(), "start": round(float(w.start), 3), "end": round(float(w.end), 3)}
        for segment in segments
        for w in segment.words
        if w.word.strip()
    ]
    json.dump({"model": f"faster-whisper-{args.model}", "words": words}, sys.stdout)


if __name__ == "__main__":
    main()
