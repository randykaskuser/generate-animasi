import asyncio
import json
import os
import edge_tts

TEXT = """Bayangkan ada dua negeri kembar di sebuah lembah subur.
Luas wilayahnya sama, kekayaan alamnya setara, dan modal awal kas negerinya pun persis serupa.
Di Negeri A, kejujuran ditegakkan lewat aturan yang sangat ketat bagi seluruh rakyatnya.
Mengurus izin, uji kelayakan bangunan, hingga sertifikat tanah harus melewati prosedur resmi yang disiplin.
Tidak ada jalan pintas, tidak ada uang pelicin, dan tidak ada orang dalam. Awalnya, warga merasa aturan ini kaku dan merepotkan.
Sebaliknya di Negeri B, aturannya serba longgar.
Segala urusan rakyat terasa begitu mudah karena bisa dipelicin dengan uang rokok dan kompromi di balik meja.
Izin bangunan cepat keluar tanpa syarat rumit, dan pelanggaran hukum selalu bisa dinegosiasikan asal sama-sama untung.
Awalnya, rakyat Negeri B merasa hidup mereka jauh lebih praktis.
Namun tahun demi tahun, jalan pintas ini bermutasi menjadi racun sistemik.
Bangunan berdiri tanpa standar keselamatan, dan truk muatan berlebih bebas melintas karena menyuap petugas timbangan.
Dua puluh tahun kemudian, nasib keduanya bagai bumi dan langit.
Negeri A yang dulu terasa kaku, kini menikmati jalan mulus puluhan tahun, sekolah kokoh aman gempa, dan warga yang hidup damai.
Sementara di Negeri B, jembatan ambruk, jalanan hancur penuh kubangan, proyek rumah sakit mangkrak, dan rakyat hidup dalam ketakutan.
Aturan yang ketat dan jujur mungkin terasa melelahkan di awal, namun ia menjaga keselamatan masa depan.
Sementara kemudahan lewat uang pelicin, adalah jebakan manis yang menghancurkan peradaban.
"""

VOICE = "id-ID-ArdiNeural"
OUTPUT_AUDIO = "public/audio/simulasi_dua_negeri_narasi.mp3"
OUTPUT_SUBTITLES = "content/simulasi-dua-negeri/subtitles.json"
OUTPUT_SCRIPT = "content/simulasi-dua-negeri/script.md"

async def main():
    os.makedirs(os.path.dirname(OUTPUT_AUDIO), exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_SUBTITLES), exist_ok=True)
    
    # Simpan naskah
    with open(OUTPUT_SCRIPT, "w", encoding="utf-8") as f:
        f.write("# Naskah Animasi: Simulasi Dua Negeri Kembar (Jujur vs Bohong & Korup)\n\n")
        f.write(TEXT)
    
    communicate = edge_tts.Communicate(
        text=TEXT,
        voice=VOICE,
        rate="-6%",
        pitch="-2Hz",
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
