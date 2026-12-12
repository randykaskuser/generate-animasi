import asyncio
import json
import os
import edge_tts

TEXT = """Apa jadinya kalau gedung pencakar langit megah puluhan lantai... ternyata berdiri di atas SALAH HITUNG FATAL yang siap merobohkannya seketika?
Inilah drama nyata di balik bencana rekayasa konstruksi paling menegangkan di dunia!
Saat badai menghantam, insinyur baru menyadari cacat mematikan: angin diagonal melipatgandakan titik beban tegangan hingga seratus enam puluh persen!
Parahnya lagi, sambungan vital yang seharusnya dilas kuat, demi hemat biaya malah diganti baut biasa!
Sedikit lagi badai datang, seluruh gedung terancam ambruk ke jalanan!
Tak cuma itu, fondasi tanah di bawah beban ratusan ribu ton mulai amblas tak rata, memicu retakan dahsyat yang menjalar di dasar struktur!
Tapi apakah gedungnya dirobohkan?
TENTU TIDAK!
Dimulailah operasi penyelamatan ekstrem!
Alat berat mengebor menembus tanah, menyuntikkan ribuan ton beton cair bertekanan tinggi langsung ke lapisan batuan dasar!
Ratusan kabel kawat baja prategang ditarik hidrolik berkekuatan raksasa, sementara tim mekanik mengelas pelat baja tebal tanpa henti tiap malam!
Hasilnya? Struktur kembali terkunci sempurna dan kebal dari badai dahsyat!
Menurut kalian, kegagalan teknik atau operasi penyelamatan ekstrem mana lagi yang paling bikin merinding?
Tulis di kolom komentar ya!
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/engineering_rescues_narasi.mp3"
OUTPUT_SUBTITLES = "content/engineering-rescues/subtitles.json"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="+8%",
        pitch="+0Hz",
        boundary="WordBoundary"
    )
    
    words = []
    audio_data = bytearray()
    
    async for event in communicate.stream():
        if event["type"] == "audio":
            audio_data.extend(event["data"])
        elif event["type"] == "WordBoundary":
            offset = event["offset"]
            duration = event["duration"]
            text = event["text"]
            
            start_sec = offset / 10000000.0
            end_sec = (offset + duration) / 10000000.0
            
            words.append({
                "text": text,
                "startFrame": round(start_sec * 30),
                "endFrame": round(end_sec * 30),
                "startSec": round(start_sec, 3),
                "endSec": round(end_sec, 3)
            })
            
    with open(OUTPUT_AUDIO, "wb") as f:
        f.write(audio_data)
        
    with open(OUTPUT_SUBTITLES, "w", encoding="utf-8") as f:
        json.dump({"words": words}, f, indent=2, ensure_ascii=False)
        
    total_sec = words[-1]["endSec"] if words else 0
    total_frames = words[-1]["endFrame"] if words else 0
    print(f"Audio generated successfully: {OUTPUT_AUDIO}")
    print(f"Total words: {len(words)}")
    print(f"Duration: {total_sec}s ({total_frames} frames @ 30 FPS)")

if __name__ == "__main__":
    asyncio.run(main())

