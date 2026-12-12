import math
import os
import random
import struct
import wave

SAMPLE_RATE = 22050
OUT_DIR = "public/audio"


def save_wav(filename: str, samples: list[float], peak: float = 0.82) -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    path = os.path.join(OUT_DIR, filename)
    max_val = max((abs(s) for s in samples), default=1.0)
    scale = (peak * 32767.0 / max_val) if max_val > 0 else 1.0

    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            val = max(-32767, min(32767, int(s * scale)))
            frames.extend(struct.pack("<h", val))
        wf.writeframes(frames)
    print(f"Saved {path} ({len(samples) / SAMPLE_RATE:.2f}s, {len(frames)} bytes)")


def add_note(
    buf: list[float],
    start_sec: float,
    dur_sec: float,
    freq: float,
    amp: float = 0.4,
    warm: bool = True,
) -> None:
    start_idx = int(start_sec * SAMPLE_RATE)
    length = int(dur_sec * SAMPLE_RATE)
    for i in range(length):
        idx = start_idx + i
        if idx >= len(buf):
            break
        t = i / SAMPLE_RATE
        attack = min(1.0, t / 0.025)
        decay = math.exp(-t * (2.6 if warm else 1.4))
        tone = (
            math.sin(2 * math.pi * freq * t)
            + 0.28 * math.sin(4 * math.pi * freq * t)
            + (0.08 * math.sin(6 * math.pi * freq * t) if not warm else 0.0)
        )
        buf[idx] += amp * attack * decay * tone


def build_bgm_dedaun() -> None:
    # 16s cozy acoustic kalimba & warm bass loop (C -> Am -> F -> G7)
    dur = 16.0
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    chords = [
        (130.81, [261.63, 329.63, 392.00, 523.25]),  # C
        (110.00, [220.00, 261.63, 329.63, 440.00]),  # Am
        (87.31, [174.61, 220.00, 261.63, 349.23]),   # F
        (98.00, [196.00, 246.94, 293.66, 392.00]),   # G
    ]
    for rep in range(2):
        for ci, (bass, arp) in enumerate(chords):
            base_t = rep * 8.0 + ci * 2.0
            add_note(buf, base_t, 1.9, bass, amp=0.45, warm=True)
            add_note(buf, base_t + 1.0, 0.9, bass * 1.5, amp=0.22, warm=True)
            for ni, f in enumerate(arp):
                add_note(buf, base_t + ni * 0.5, 0.85, f, amp=0.26, warm=True)
    # Seamless crossfade edge taper
    fade = int(0.08 * SAMPLE_RATE)
    for i in range(fade):
        w = i / fade
        buf[i] *= w
        buf[n - 1 - i] *= w
    save_wav("bgm_dedaun_hangat.wav", buf, peak=0.72)


def build_bgm_timeforge() -> None:
    # 16s cinematic documentary pulse + rhythmic architectural marimba (Dm -> C -> Bb -> A)
    dur = 16.0
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    chords = [
        (73.42, [293.66, 349.23, 440.00, 349.23]),  # Dm
        (65.41, [261.63, 329.63, 392.00, 329.63]),  # C
        (58.27, [233.08, 293.66, 349.23, 293.66]),  # Bb
        (55.00, [220.00, 277.18, 329.63, 277.18]),  # A
    ]
    for rep in range(2):
        for ci, (bass, arp) in enumerate(chords):
            base_t = rep * 8.0 + ci * 2.0
            add_note(buf, base_t, 1.95, bass, amp=0.52, warm=True)
            for step in range(8):
                f = arp[step % len(arp)]
                add_note(buf, base_t + step * 0.25, 0.35, f, amp=0.20, warm=False)
                if step % 2 == 0:
                    add_note(buf, base_t + step * 0.25, 0.14, bass * 2.0, amp=0.16, warm=True)
    fade = int(0.08 * SAMPLE_RATE)
    for i in range(fade):
        w = i / fade
        buf[i] *= w
        buf[n - 1 - i] *= w
    save_wav("bgm_timeforge_epik.wav", buf, peak=0.75)


def build_sfx_vehicle_pass() -> None:
    # 2.8s realistic passing bus/car engine + Doppler shift + tire air whoosh
    dur = 2.8
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    random.seed(42)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        # Smooth bell envelope peaking at midpoint 1.35s
        env = math.exp(-((t - 1.35) ** 2) / 0.38) * min(1.0, t / 0.12) * min(1.0, (dur - t) / 0.15)
        doppler_freq = 92.0 - 24.0 * math.tanh((t - 1.35) * 2.2)
        phase += 2 * math.pi * doppler_freq / SAMPLE_RATE
        engine = (
            0.55 * math.sin(phase)
            + 0.32 * math.sin(phase * 2.01)
            + 0.18 * math.sin(phase * 3.03)
        )
        noise = random.uniform(-1.0, 1.0)
        lp = 0.88 * lp + 0.12 * noise
        buf[i] = env * (0.65 * engine + 0.85 * lp)
    save_wav("sfx_kendaraan_lewat.wav", buf, peak=0.80)


def build_sfx_motorcycle() -> None:
    # 2.4s commuter motorcycle throttle rumble + crisp passing whoosh
    dur = 2.4
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    random.seed(77)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-((t - 1.15) ** 2) / 0.32) * min(1.0, t / 0.08) * min(1.0, (dur - t) / 0.12)
        freq = 148.0 - 38.0 * math.tanh((t - 1.15) * 2.5)
        phase += 2 * math.pi * freq / SAMPLE_RATE
        engine = 0.6 * math.sin(phase) + 0.45 * math.sin(phase * 2.0) + 0.25 * math.sin(phase * 4.0)
        noise = random.uniform(-1.0, 1.0)
        lp = 0.82 * lp + 0.18 * noise
        buf[i] = env * (0.72 * engine + 0.55 * lp)
    save_wav("sfx_motor_lewat.wav", buf, peak=0.80)


def build_sfx_earthquake() -> None:
    # 3.5s deep seismic rumble + crack + heavy stone thud at 2.1s
    dur = 3.5
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    random.seed(99)
    lp1 = 0.0
    lp2 = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        fade_in = min(1.0, t / 0.25)
        fade_out = min(1.0, (dur - t) / 0.45)
        # Low-frequency tectonic rumble
        noise = random.uniform(-1.0, 1.0)
        lp1 = 0.96 * lp1 + 0.04 * noise
        lp2 = 0.90 * lp2 + 0.10 * noise
        sub = math.sin(2 * math.pi * (38.0 + 6.0 * math.sin(t * 7.0)) * t)
        tremor = 0.55 + 0.45 * abs(math.sin(t * 9.5))
        sample = fade_in * fade_out * (0.45 * sub * tremor + 1.45 * lp1 + 0.55 * lp2 * tremor)
        # Masonry impact thud when tower falls (~2.0s)
        if 1.95 <= t <= 2.75:
            dt = t - 1.95
            thud = math.exp(-dt * 5.2) * (math.sin(2 * math.pi * 54.0 * dt) + 0.7 * lp2)
            sample += 1.2 * thud
        buf[i] = sample
    save_wav("sfx_gempa_runtuh.wav", buf, peak=0.88)


def build_sfx_construction() -> None:
    # 2.2s 4 rhythmic metallic/masonry hammer strikes
    dur = 2.2
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    random.seed(15)
    for hit_t in [0.15, 0.65, 1.15, 1.65]:
        start = int(hit_t * SAMPLE_RATE)
        for i in range(int(0.42 * SAMPLE_RATE)):
            idx = start + i
            if idx >= n:
                break
            t = i / SAMPLE_RATE
            clank = (
                0.55 * math.sin(2 * math.pi * 620.0 * t) * math.exp(-t * 18.0)
                + 0.40 * math.sin(2 * math.pi * 1140.0 * t) * math.exp(-t * 24.0)
                + 0.50 * math.sin(2 * math.pi * 145.0 * t) * math.exp(-t * 14.0)
                + 0.25 * random.uniform(-1.0, 1.0) * math.exp(-t * 32.0)
            )
            buf[idx] += clank
    save_wav("sfx_konstruksi_palu.wav", buf, peak=0.82)


def build_sfx_stamp_pop() -> None:
    # 1.0s crisp warm bell ding + tactile stamp thump
    dur = 1.0
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        pop = 0.55 * math.sin(2 * math.pi * 180.0 * t) * math.exp(-t * 22.0)
        chime = 0.48 * math.sin(2 * math.pi * 880.0 * t) * math.exp(-t * 5.5)
        chime2 = 0.32 * math.sin(2 * math.pi * 1320.0 * max(0.0, t - 0.06)) * math.exp(-max(0.0, t - 0.06) * 6.0) if t >= 0.06 else 0.0
        buf[i] = pop + chime + chime2
    save_wav("sfx_stempel_notif.wav", buf, peak=0.78)


def build_sfx_rain() -> None:
    # 6.0s smooth filtered rain ambience
    dur = 6.0
    n = int(dur * SAMPLE_RATE)
    buf = [0.0] * n
    random.seed(2026)
    b0 = b1 = b2 = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        white = random.uniform(-1.0, 1.0)
        b0 = 0.99 * b0 + white * 0.05
        b1 = 0.92 * b1 + white * 0.14
        b2 = 0.72 * b2 + white * 0.28
        env = min(1.0, t / 0.35) * min(1.0, (dur - t) / 0.35)
        buf[i] = env * (b0 + 0.6 * b1 + 0.35 * b2)
    save_wav("sfx_hujan_rintik.wav", buf, peak=0.65)


if __name__ == "__main__":
    build_bgm_dedaun()
    build_bgm_timeforge()
    build_sfx_vehicle_pass()
    build_sfx_motorcycle()
    build_sfx_earthquake()
    build_sfx_construction()
    build_sfx_stamp_pop()
    build_sfx_rain()
    print("All audio library assets generated cleanly!")
