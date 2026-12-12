---
name: timeforge-2d-short
description: Master SOP for creating vertical animated 2D vector stickman explainer shorts (1080x1920 9:16, 30 FPS) in the style of @TimeForge_id. Use when writing 5-beat scripts, composing scenes with dynamic stick figures, configuring Detik 0 cover badges, syncing baritone voiceovers, or rendering comic explainer shorts for historical and educational topics.
---

# TimeForge 2D Short (Master Production Skill)

Proven production pipeline for generating 2D comic stickman explainer videos in the style of `@TimeForge_id` (1080x1920 9:16 vertical, 30 FPS, durasi minimal 60 detik / 60–70s).

Reference materials and measurements are in `references/` (`STYLE_BIBLE.md`, `channel-profile.json`, `frames/`).
Templates and reusable code are in `templates/` and `src/components/timeforge/`.

---

## Directorial Rules & Golden Laws
1. **Full-Canvas Living Scene & Real-Life Architectural Realism (Anti-Presentasi):**
   - Dilarang membuat kotak presentasi di atas dengan karakter berdiri di bawah seperti membaca slide.
   - Bangunan ikonik, jembatan, jalan raya, dan interior wajib digambar semirip mungkin dengan wujud aslinya di dunia nyata (detail fasad, warna kubah/atap asli, tangga, kolam, trotoar kanstin, kendaraan, dan lanskap sekitar).
2. **Proporsi Skala Real-World (`Stickman` Scale `0.12` – `0.22`):**
   - `Stickman` memiliki kanvas dasar `1000×1600 px`. Di dalam adegan bersama bangunan/pagar/kendaraan, WAJIB gunakan `scale={0.12}` s.d. `scale={0.22}` agar proporsional. Dilarang menggunakan `scale >= 0.5` yang membuat karakter raksasa menutupi gedung.
   - Untuk adegan massa/pekerja/pasukan, tampilkan **8–15+ karakter** dalam beberapa baris kedalaman (*multi-row crowd*).
3. **Durasi Wajib: Minimal 60 Detik (60–70s / ~135–160 kata):**
   - Video explainer edukasi & sejarah harus memiliki durasi minimal 1 menit (60 detik) untuk memenuhi standar monetisasi, algoritma retensi Shorts/Reels, dan bobot cerita yang mendalam.
4. **Engine 100% 2D Vector (Anti-3D):**
   - Dilarang membuat mesh Three.js, box geometry, atau render 3D primitif. Seluruh visual dibangun dari SVG beranimasi dan canvas di Remotion.
5. **Detik 0 Wajib CoverBadge:**
   - Setiap video wajib memasang `<CoverBadge />` di root komposisi (frame 0–45) di dalam safe zone IG Grid (`Y: 420–1500`).
   - Ekspor `out/cover-<CompositionId>.png` pada frame 30 sebagai aset thumbnail resmi.
6. **Kaki Stickman Asimetris & Lutut Artikulasi:**
   - Gunakan pose lunge dinamis atau bertolak pinggang gagah dengan sendi lutut fleksibel dan bayangan pijakan terpisah. Dilarang menggambar kaki jangka segitiga kaku.
7. **Kinetic Subtitle di Dada (Y: 56–58%):**
   - Subtitle 42–56px (default 54px) font Impact weight 900 stroke 3–5px (default 5px) tepat di area dada/perut karakter. Dilarang menaruh subtitle di footer layar.
8. **Kunci Durasi dari File Audio:**
   - `durationInFrames = Math.ceil(audioDurationInSeconds * 30)`.

---

## Production Pipeline (6-Step Workflow)

```
[1. Scriptwriting] ──> [2. Voiceover] ──> [3. Shot Plan] ──> [4. Assembling] ──> [5. QA Stills] ──> [6. Render]
   Formula 60 Detik      Edge-TTS Baritone   Series 2.5-3.5s    2D Stickman +     Cover frame 30      1080x1920 MP4
   templates/SCRIPT      id-ID-ArdiNeural    Camera Dynamics    CoverBadge        out/cover.png       H.264
```

### Langkah 1: Naskah 60 Detik (~135–160 kata)
Gunakan template naskah di `templates/SCRIPT_template.md`:
- **Beat 1: The Inversion Hook (0–6s / ~15 kata):** Mematahkan asumsi umum.
- **Beat 2: The Scale & Conflict (6–20s / ~35 kata):** Skala bahaya, rintangan geografis, dan ketegangan.
- **Beat 3: The Enemy Siege (20–35s / ~35 kata):** Serangan musuh membabi buta.
- **Beat 4: The Tactical Secret (35–48s / ~35 kata):** Senjata/material rahasia leluhur.
- **Beat 5: Historical Triumph & CTA (48–62s / ~30 kata):** Rekor dunia, warisan sejarah, dan pertanyaan pemantik komentar.

### Langkah 2: Voiceover & Durasi Audio
Generate audio voiceover menggunakan Edge TTS pria bariton:
```bash
.venv/bin/python scripts/generate_aligned_voiceover.py path/to/script.md public/audio/<slug>_narasi.mp3 content/<slug>/subtitles_aligned.json
```
Kunci durasi frame:
```ts
export const DURATION_IN_FRAMES = Math.ceil(audioDurationInSeconds * 30);
```

### Langkah 3: Shot Planning & Komposisi
Pecah video ke dalam shot 80–110 frame (2.7–3.7 detik) menggunakan `<Series>` dan `<Series.Sequence>`.
Untuk beat naratif yang lebih panjang, bungkus isi `<Series.Sequence durationInFrames={N}>` dengan `<CameraShots durationInFrames={N} offset={k}>`: komponen ini memecah beat menjadi sub-shot 80–110 frame dengan camera cut (push-in, punch-in, pan, pull-out, dutch tilt). `N` harus bisa dibagi dalam rentang itu (contoh: 230 tidak bisa, 240 bisa); kalau tidak, render melempar error.

### Langkah 4: Perakitan Scene (`src/components/timeforge/` & `templates/SCENE_template.tsx`)
WAJIB memakai template resmi (`TimeForgeSceneShell`, `TimeForgeTopInfoCard`, `computeSeismicSimulation`, `SeismicFaultWave`, `VehicleSfxCue`, `SceneSfxCue`) agar **BGM (`bgm_timeforge_epik.wav`)**, **SFX `<Sequence>`**, **CoverBadge**, **Watermark**, dan **simulasi fisika nyata (seperti menara miring jatuh menjauh keluar saat gempa pada `TajMahalExplainer`)** selalu aktif dan tidak berubah-ubah:
```tsx
import { Series } from "remotion";
import {
  SceneSfxCue,
  TimeForgeSceneShell,
  VehicleSfxCue,
} from "./components/timeforge";

export const MyComposition: React.FC = () => {
  return (
    <TimeForgeSceneShell
      narrationFile="audio/<slug>_narasi.mp3"
      subtitleWords={CUES}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="BENTENG KUNO"
      badgeTitle="TAK PERNAH JEBOL!"
      sfxLayer={
        <>
          <SceneSfxCue from={180} durationInFrames={105} sfx="earthquake" volume={0.55} />
          <VehicleSfxCue from={60} durationInFrames={84} kind="car_pass" volume={0.34} />
        </>
      }
    >
      <Series>
        {/* Adegan full-canvas dunia nyata (Anti-PowerPoint), Stickman scale 0.12-0.22 */}
      </Series>
    </TimeForgeSceneShell>
  );
};
```
Lihat contoh penuh siap salin di `templates/SCENE_template.tsx`.

### Langkah 5: Compliance Audit, QA Stills & Verifikasi Cover Frame 30
Jalankan cek template otomatis dan ekspor frame cover untuk verifikasi:
```bash
python scripts/check_template_compliance.py src/<CompositionId>.tsx
npx remotion still <CompositionId> out/cover-<CompositionId>.png --frame=30
```
Periksa dengan mata kepala sendiri:
- Apakah CoverBadge dan Judul terbaca jelas di safe zone IG Grid?
- Apakah karakter tidak bertabrakan dengan elemen penting?

### Langkah 6: Final Render
```bash
npx remotion render <CompositionId> out/<output-name>.mp4
```

---

## Quick Reference: Stickman Props & Accessories

| Karakter Tipe | Pose | Face | Accessory | Prop |
|---|---|---|---|---|
| **Pejuang Kemerdekaan** | `point_forward` \| `lunge_action` | `determined` | `headband` | `flag` \| `keris` |
| **Pangeran Diponegoro / Ulama** | `proud` \| `hold_weapon` | `confident` | `turban` | `keris` \| `sword` |
| **Komandan Kolonial Belanda** | `shocked` | `shivering_cry` | `colonial_hat` | `sword` \| `none` |
| **Tokoh Bangsa (WR Supratman)** | `lunge_action` | `determined` | `none` | `violin` |

Untuk detail token visual, palet warna, dan metrik luma/contrast, baca `references/STYLE_BIBLE.md`.
