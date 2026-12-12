import wave
import struct
import math

sample_rate = 44100
f1, f2 = 420.0, 500.0

out = wave.open("public/audio/klakson_motor.wav", "w")
out.setnchannels(1)
out.setsampwidth(2)
out.setframerate(sample_rate)

def beep(dur, gap):
    frames = []
    num_samples = int(sample_rate * dur)
    for i in range(num_samples):
        t = float(i) / sample_rate
        # Dual frequency horn sound
        s = 0.55 * math.sin(2 * math.pi * f1 * t) + 0.45 * math.sin(2 * math.pi * f2 * t)
        # Envelope attack and release
        attack = min(1.0, i / (sample_rate * 0.02))
        release = min(1.0, (num_samples - i) / (sample_rate * 0.03))
        env = attack * release
        val = int(s * env * 22000)
        frames.append(struct.pack("<h", val))
    for _ in range(int(sample_rate * gap)):
        frames.append(struct.pack("<h", 0))
    return b"".join(frames)

# Dua kali bunyi klakson: "TIN... TIN!"
sound = beep(0.16, 0.10) + beep(0.24, 0.3)
out.writeframes(sound)
out.close()
print(f"Generated horn sound: public/audio/klakson_motor.wav ({len(sound)} bytes)")
