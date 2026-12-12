"""SFX for Biarkan Waktu Menang (synthesized, no samples). Base: paradoks-beban / kopi-lalu-tidur generator.
Adds the freeze set: `freeze` (a cold downward whoomp with a tick that stops), `thaw` (rising shimmer when time
runs again), plus crash, pins, cheer, swish, roulette rattle and chips. The bed is a slow music-box loop that lifts
at the hospital and at the last line; length follows the narration plus the silent end card."""
import json
import os
import subprocess
import sys
import wave

import numpy as np

SR = 44100
OUT = "public/sfx"
rng = np.random.default_rng(23)
TAIL = float(sys.argv[1]) if len(sys.argv) > 1 else 4.0

try:
    from scipy.signal import lfilter

    def lowpass(x, a):
        return lfilter([a], [1, -(1 - a)], x)
except ImportError:  # pragma: no cover

    def lowpass(x, a):
        out = np.zeros_like(x)
        y = 0.0
        for i, s in enumerate(x):
            y += a * (s - y)
            out[i] = y
        return out


def save(name, samples):
    path = f"{OUT}/{name}.wav"
    peak = max(1e-6, np.max(np.abs(samples)))
    if peak > 0.98:
        samples = samples / peak * 0.98
    data = (np.clip(samples, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-b:a", "128k", f"{OUT}/{name}.mp3"], check=True)
    os.remove(path)


def t(seconds):
    return np.arange(int(SR * seconds)) / SR


def noise(seconds):
    return rng.uniform(-1, 1, int(SR * seconds))


def pluck(freq, seconds, decay):
    x = t(seconds)
    return (np.sin(2 * np.pi * freq * x) + 0.3 * np.sin(4 * np.pi * freq * x)) * np.exp(-x * decay)


def mix(length, parts):
    out = np.zeros(int(SR * length))
    for at, sig in parts:
        s = int(at * SR)
        if s >= len(out):
            continue
        e = min(len(out), s + len(sig))
        out[s:e] += sig[: e - s]
    return out


def pop():
    x = t(0.25)
    return np.sin(2 * np.pi * (300 + 700 * np.minimum(x / 0.06, 1)) * x) * np.exp(-x * 22) * 0.8


def whoosh():
    x = t(0.7)
    return lowpass(noise(0.7), 0.1) * np.sin(np.pi * x / 0.7) ** 2 * 2.2


def ding():
    x = t(1.2)
    return (np.sin(2 * np.pi * 1320 * x) + 0.4 * np.sin(2 * np.pi * 2640 * x)) * np.exp(-x * 5) * 0.55


def freeze():
    """Time stops: a low falling whoomp, a glassy shimmer and three clock ticks that slow down and stop."""
    x = t(1.4)
    whoomp = np.sin(2 * np.pi * (180 - 120 * x / 1.4) * x) * np.exp(-x * 3) * 0.7
    glass = np.sin(2 * np.pi * 2350 * x) * np.exp(-x * 4) * 0.12 + np.sin(2 * np.pi * 3130 * x) * np.exp(-x * 5) * 0.08
    ticks = mix(1.4, [(a, np.sin(2 * np.pi * 2200 * t(0.04)) * np.exp(-t(0.04) * 120) * 0.5) for a in (0.0, 0.32, 0.75)])
    return whoomp + glass + ticks


def thaw():
    """Time runs again: a rising shimmer and a soft swell."""
    x = t(1.0)
    f = 400 + 1400 * x
    return np.sin(2 * np.pi * f * x) * np.sin(np.pi * x) * 0.25 + lowpass(noise(1.0), 0.08) * np.sin(np.pi * x) * 1.2


def crash():
    """Tower hitting the street: long low rumble with debris."""
    x = t(3.0)
    rumble = lowpass(noise(3.0), 0.01) * np.exp(-x * 1.2) * 6.0
    debris = (noise(3.0) - lowpass(noise(3.0), 0.4)) * np.exp(-x * 2.5) * 0.5
    thump = np.sin(2 * np.pi * 48 * x) * np.exp(-x * 4) * 0.9
    return rumble + debris + thump


def pins():
    """Bowling pins clattering."""
    parts = []
    for i in range(7):
        x = t(0.12)
        c = (np.sin(2 * np.pi * (900 + 130 * i) * x) * 0.4 + lowpass(noise(0.12), 0.5) * 0.6) * np.exp(-x * 40)
        parts.append((i * 0.045 + rng.uniform(0, 0.02), c))
    return mix(0.8, parts)


def cheer():
    """Crowd cheer: band-passed noise swelling and fading."""
    x = t(2.4)
    n = noise(2.4)
    band = lowpass(n, 0.25) - lowpass(n, 0.03)
    wobble = 1 + 0.3 * np.sin(2 * np.pi * 5 * x) * np.sin(2 * np.pi * 0.7 * x)
    return band * wobble * np.minimum(x / 0.25, 1) * np.exp(-np.maximum(0, x - 1.2) * 2) * 2.4


def swish():
    """Ball through the net."""
    x = t(0.4)
    n = noise(0.4)
    return (n - lowpass(n, 0.3)) * np.sin(np.pi * x / 0.4) * 0.8


def rattle():
    """Roulette ball clicking around the wheel and settling."""
    hits = [(i * (0.04 + 0.006 * i), np.sin(2 * np.pi * 2600 * t(0.03)) * np.exp(-t(0.03) * 150) * 0.45) for i in range(14)]
    return mix(2.0, hits)


def chips():
    """Casino chips stacking."""
    return mix(0.7, [(i * 0.08, (np.sin(2 * np.pi * (1700 + 60 * i) * t(0.06)) * 0.4 + lowpass(noise(0.06), 0.6) * 0.5) * np.exp(-t(0.06) * 70)) for i in range(6)])


def page():
    x = t(0.3)
    return lowpass(noise(0.3), 0.5) * np.exp(-x * 14) * 1.2


def cloth():
    x = t(0.35)
    return lowpass(noise(0.35), 0.25) * np.sin(np.pi * x / 0.35) * 1.3


def sparkle():
    x = t(0.7)
    f = 1200 + 1600 * x / 0.7
    return np.sin(2 * np.pi * f * x) * np.exp(-x * 4) * 0.3 + (noise(0.7) - lowpass(noise(0.7), 0.6)) * np.exp(-x * 6) * 0.2


def clink():
    """Ring landing on a glass bottle."""
    x = t(0.8)
    return (np.sin(2 * np.pi * 1760 * x) + 0.5 * np.sin(2 * np.pi * 2490 * x)) * np.exp(-x * 7) * 0.45


def thud():
    """Books falling on the floor."""
    return mix(0.8, [(i * 0.07, lowpass(noise(0.2), 0.12) * np.exp(-t(0.2) * 25) * 2.0) for i in range(5)])


def heartbeat():
    out = []
    for k in range(3):
        for at, amp in [(0.0, 1.0), (0.22, 0.7)]:
            x = t(0.18)
            out.append((k * 0.9 + at, np.sin(2 * np.pi * (70 - 20 * x / 0.18) * x) * np.exp(-x * 18) * amp))
    return mix(2.8, out)


def bed(words):
    seconds = words[-1]["end"] + TAIL
    norm = lambda s: "".join(c for c in s.lower() if c.isalnum())
    start = lambda text, after=0: next(w["start"] for w in words if norm(w["text"]) == text and w["start"] >= after)
    sick = start("sakit", start("lalu") + 60)
    last = start("terakhirnya")
    n = int(SR * seconds)
    out = np.zeros(n)
    beat = 60 / 66 / 2
    chords = [[220, 262, 330, 440], [196, 247, 294, 392], [175, 220, 262, 349], [196, 247, 294, 392]]
    i = 0
    while i * beat < seconds:
        chord = chords[(i // 8) % 4]
        note = pluck(chord[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]] * 2, 1.4, 3.5) * 0.22
        if i % 8 == 0:
            note = note + pluck(chord[0] / 2, 1.4, 2.2) * 0.4
        s = int(i * beat * SR)
        e = min(n, s + len(note))
        out[s:e] += note[: e - s]
        i += 1
    x = np.arange(n) / SR
    env = np.interp(x, [0, sick - 0.5, sick + 1.0, last - 0.5, last + 1.0, seconds - 3.0, seconds], [0.55, 0.55, 0.75, 0.75, 0.95, 0.95, 0])
    return lowpass(out, 0.3) * env


os.makedirs(OUT, exist_ok=True)
words = json.load(open("public/audio/narration-words.json"))
cues = {
    "pop": pop, "whoosh": whoosh, "ding": ding, "freeze": freeze, "thaw": thaw, "crash": crash, "pins": pins,
    "cheer": cheer, "swish": swish, "rattle": rattle, "chips": chips, "page": page, "cloth": cloth,
    "sparkle": sparkle, "clink": clink, "thud": thud, "heartbeat": heartbeat, "bed": lambda: bed(words),
}
durations = {}
for name, fn in cues.items():
    sig = fn()
    save(name, sig)
    durations[name] = int(np.ceil(len(sig) / SR * 30)) + 2
json.dump(durations, open("src/sfx-durations.json", "w"), indent=2)
print(durations)
