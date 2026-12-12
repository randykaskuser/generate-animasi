import os, subprocess, wave
import numpy as np

SR = 44100
OUT = "public/sfx"
rng = np.random.default_rng(7)


def save(name, samples):
    path = f"{OUT}/{name}.wav"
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


def lowpass(x, a):
    out = np.zeros_like(x)
    y = 0.0
    for i, s in enumerate(x):
        y += a * (s - y)
        out[i] = y
    return out


def noise(seconds):
    return rng.uniform(-1, 1, int(SR * seconds))


def cup_clink():
    x = t(0.35)
    return (np.sin(2 * np.pi * 2300 * x) + 0.6 * np.sin(2 * np.pi * 3700 * x)) * np.exp(-x * 26) * 0.6


def pop():
    x = t(0.25)
    return np.sin(2 * np.pi * (300 + 700 * np.minimum(x / 0.06, 1)) * x) * np.exp(-x * 22) * 0.8


def tap():
    x = t(0.12)
    return lowpass(noise(0.12), 0.3) * np.exp(-x * 60) * 1.6


def whoosh():
    x = t(0.7)
    return lowpass(noise(0.7), 0.1) * np.sin(np.pi * x / 0.7) ** 2 * 2.2


def seat():
    x = t(0.7)
    return lowpass(noise(0.7), 0.05) * np.exp(-x * 5) * 3 + np.sin(2 * np.pi * 90 * x) * np.exp(-x * 12) * 0.6


def snore():
    x = t(2.0)
    pitch = 62 + 26 * np.sin(np.pi * x / 2.0)
    tone = np.sign(np.sin(2 * np.pi * np.cumsum(pitch) / SR))
    return lowpass(tone * 0.7 + noise(2.0) * 0.5, 0.05) * np.sin(np.pi * x / 2.0) ** 2 * 3.2


def snore_short():
    x = t(0.85)
    pitch = 58 + 30 * np.sin(np.pi * x / 0.85)
    tone = np.sign(np.sin(2 * np.pi * np.cumsum(pitch) / SR))
    return lowpass(tone * 0.7 + noise(0.85) * 0.5, 0.05) * np.sin(np.pi * x / 0.85) ** 2 * 3.2


def car_go():
    x = t(2.0)
    freq = 70 + 90 * x
    tone = np.sin(2 * np.pi * np.cumsum(freq) / SR) + 0.5 * np.sin(4 * np.pi * np.cumsum(freq) / SR)
    return (tone * 0.4 + lowpass(noise(2.0), 0.08) * 1.5) * np.minimum(x / 0.2, 1) * np.minimum((2.0 - x) / 0.8, 1)


def engine():
    x = t(1.4)
    start = np.sign(np.sin(2 * np.pi * 14 * x)) * (x < 0.55) * 0.5
    run = np.sin(2 * np.pi * 62 * x) * (x >= 0.55) * 0.6
    return lowpass(start + run + noise(1.4) * 0.25, 0.1) * 2 * np.minimum((1.4 - x) / 0.4, 1)


def alarm():
    x = t(1.8)
    gate = (np.mod(x, 0.3) < 0.17).astype(float)
    return np.sin(2 * np.pi * 1760 * x) * gate * 0.5


def sparkle():
    x = t(0.8)
    return sum(np.sin(2 * np.pi * f * x) * np.exp(-np.maximum(x - d, 0) * 9) * (x >= d) for f, d in [(1760, 0), (2349, 0.08), (2637, 0.16)]) * 0.25


def ding():
    x = t(1.2)
    return (np.sin(2 * np.pi * 1320 * x) + 0.4 * np.sin(2 * np.pi * 2640 * x)) * np.exp(-x * 5) * 0.55


def pluck(freq, seconds, decay):
    x = t(seconds)
    return (np.sin(2 * np.pi * freq * x) + 0.3 * np.sin(4 * np.pi * freq * x)) * np.exp(-x * decay)


def radio():
    x = t(2.5)
    out = np.zeros_like(x)
    melody = [392, 440, 523, 587, 523, 440, 392, 349]
    step = int(SR * 0.156)
    for i in range(16):
        note = pluck(melody[i % 8], 0.3, 12)
        start = i * step
        end = min(len(out), start + len(note))
        out[start:end] += note[: end - start] * 0.5
    drum = np.zeros_like(x)
    for i in range(0, 16, 2):
        hit = lowpass(noise(0.1), 0.25) * np.exp(-t(0.1) * 40) * 1.5
        start = i * step
        end = min(len(out), start + len(hit))
        drum[start:end] += hit[: end - start]
    return (out + drum) * np.minimum((2.5 - x) / 0.4, 1)


def bed(seconds=63.2):
    """Low plucked loop. It rises at the turning point and at the payoff."""
    n = int(SR * seconds)
    out = np.zeros(n)
    beat = 60 / 92 / 2
    chords = [[262, 330, 392, 523], [220, 262, 330, 440], [175, 262, 349, 440], [196, 247, 392, 494]]
    i = 0
    while i * beat < seconds:
        chord = chords[(i // 8) % 4]
        note = pluck(chord[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]], 0.9, 6) * 0.3
        if i % 8 == 0:
            note = note + pluck(chord[0] / 2, 0.9, 3) * 0.5
        start = int(i * beat * SR)
        end = min(n, start + len(note))
        out[start:end] += note[: end - start]
        i += 1
    x = np.arange(n) / SR
    env = np.interp(x, [0, 29, 31, 37, 38.5, 54.5, 56, 61.5, seconds], [0.55, 0.55, 0.95, 0.95, 0.5, 0.5, 1.0, 1.0, 0])
    return lowpass(out, 0.35) * env


os.makedirs(OUT, exist_ok=True)
for name, fn in {
    "cup-clink": cup_clink,
    "pop": pop,
    "tap": tap,
    "whoosh": whoosh,
    "seat": seat,
    "snore": snore,
    "snore-short": snore_short,
    "car-go": car_go,
    "engine": engine,
    "alarm": alarm,
    "sparkle": sparkle,
    "ding": ding,
    "radio": radio,
    "bed": bed,
}.items():
    save(name, fn())
