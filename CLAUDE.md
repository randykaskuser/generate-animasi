# Remotion Explainer Video Project

Repository untuk memproduksi video animasi edukasi & sejarah viral format vertikal (1080x1920 9:16 Shorts / TikTok / Reels @ 30 FPS) berbasis Remotion, React 19, dan SVG/2D Vector Stickman Animation bergaya komik aksi `@TimeForge_id`.

## Commands

- **Preview Studio:** `npm run dev` (starts Remotion Studio)
- **Render Video:** `npx remotion render <CompositionId> out/<output-name>.mp4`
- **Render Stills:** `npx remotion still <CompositionId> out/qa-stills/frame-<number>.png --frame=<number>`
- **Lint & Typecheck:** `npm run lint` (`eslint src && tsc`)
- **Generate Voiceover & Aligned Subtitles:** `.venv/bin/python scripts/generate_aligned_voiceover.py <script.md> public/audio/narasi.mp3 <out_cues.json>`
  - Default: Microsoft Edge TTS suara pria bariton `id-ID-ArdiNeural` dengan ekstraksi timestamp `WordBoundary` akurat (anti-drift)
- **QA & Verification Audit:** `.venv/bin/python scripts/qa_video.py <video.mp4> <CompositionId> <content_dir>`
  - Otomatis mengaudit container, subtitle drift, verbatim match, cover still, dan contact sheet.
- **Generate Voiceover (Simple):** `node scripts/generate_voiceover.mjs --script=path/to/script.md`
  - Default: Microsoft Edge TTS suara pria bariton `id-ID-ArdiNeural` (gratis)
  - Opsi suara wanita: `--voice=id-ID-GadisNeural`
  - Opsi ElevenLabs: `--provider=elevenlabs`

## ATURAN EMAS TEMPLATE: FULL-CANVAS IMMERSIVE ANIMATION (ANTI-PRESENTASI)

**BERLAKU MUTLAK UNTUK SEMUA GAYA (TIMEFORGE & DEDAUN):**

1. **Dilarang Layout Layar / Papan Presentasi:**
   - DILARANG membuat layout berupa kotak/papan/frame kecil di atas lalu karakter berdiri di bawah seperti presenter membacakan slide PowerPoint.
   - Kanvas 1080x1920 harus 100% dipenuhi oleh **dunia cerita / rekayasa hidup (_living in-world animated scene_)**.
2. **Karakter Masuk & Bertindak Nyata di Dunianya:**
   - **Gaya Dedaun (_Negeri Dongeng_)**: Karakter berinteraksi langsung di dalam lingkungannya (memasak di depan kompor wajan berasap, mengendarai motor melaju maju ke gerbang rumah, duduk langsung di kursi meja makan sambil makan & ngobrol, berbaring di kasur kos, berpelukan di ambang pintu).
   - **Gaya TimeForge (_The Architales_)**: Karakter/alat berat bekerja langsung dalam simulasi rekayasa (crane mengulur kabel dari atas tebing, rel jembatan melintasi lembah raksasa, lift katrol bawah tanah bergerak naik memunculkan hewan/beban, pekerja memahat dan memasang pasak kayu/batu kali langsung pada struktur bangunan).
3. **Arah Gerak Kendaraan & Logika Fisika Nyata:**
   - Kendaraan bergerak maju sesuai arah hadapnya (jika menghadap ke kiri, melaju maju ke kiri; roda berputar maju _counter-clockwise_). Dilarang keras bergerak mundur/terbalik.
   - Tiang penyangga, crane, dan pondasi harus menempel kokoh pada tanah/tebing (dilarang melayang).
4. **Integrasi BGM, SFX Audio Remotion & Simulasi Fisika Nyata (Template Dedaun & TimeForge):**
   - Seluruh komposisi baru (**Dedaun** & **TimeForge**) memakai template resmi dari `src/components/dedaun/DedaunTemplates.tsx` & `src/components/timeforge/TimeForgeTemplates.tsx` (dan audio shared di `src/components/shared/SceneAudio.tsx`).
   - **BGM Wajib:** Selalu pasang `<BackgroundBgm preset="dedaun_hangat" | "timeforge_epik" durationInFrames={DURATION_IN_FRAMES} />` (`public/audio/bgm_dedaun_hangat.wav` / `bgm_timeforge_epik.wav`, volume `0.12–0.16`).
   - **SFX Kontekstual (`<Sequence from={frame}>`):**
     - Adegan kendaraan/kapal melaju WAJIB menyertakan `<VehicleSfxCue kind="car_pass" | "motorcycle" | "horn" />` (`sfx_kendaraan_lewat.wav`, `sfx_motor_lewat.wav`, `klakson_motor.wav`).
     - Adegan simulasi gempa & bangunan/menara roboh WAJIB menggunakan animasi fisik nyata seperti `TajMahalExplainer` (`computeSeismicSimulation` + `SeismicFaultWave`, menara/struktur miring jatuh menjauh dari kubah utama + kepulan debu) dan `<SceneSfxCue sfx="earthquake" />` (`sfx_gempa_runtuh.wav`), serta `<SceneSfxCue sfx="construction" | "stamp" | "rain" />` untuk konstruksi palu, ketok stempel, atau hujan.
   - Efek suara audio SFX yang dimainkan pada frame tertentu WAJIB dibungkus dengan `<Sequence from={frame}>` di Remotion agar tidak terpotong hening (_silent_).
5. **Proporsi Skala Real-Life Mutlak (Real-World Proportional Scaling):**
   - Semua objek (manusia, kendaraan, pohon, pagar, gedung) WAJIB memiliki rasio ukuran yang proporsional sesuai dunia nyata.
   - Komponen `Stickman` memiliki ukuran dasar `1000×1600 px`, sehingga di dalam adegan WAJIB menggunakan `scale={0.12}` s.d. `scale={0.22}` (tinggi ~190–350 px) agar proporsional terhadap pagar dan bangunan. Dilarang keras menggunakan `scale >= 0.5` yang membuat karakter menjadi raksasa dan menutupi bangunan.
   - Adegan kerumunan (massa aksi, penonton, pekerja proyek) wajib menampilkan banyak karakter (8–15+ orang) dalam beberapa lapis kedalaman (_foreground_ & _midground_).
6. **Detail Visual Semirip Mungkin dengan Real-Life (Architectural & Environmental Realism):**
   - Setiap bangunan ikonik dan lingkungan wajib digambar dengan detail arsitektur yang akurat menyerupai wujud aslinya di dunia nyata (fasad, tekstur material, kisi-kisi jendela, tangga, kolam, jalan raya, trotoar belang hitam-putih, kendaraan pendukung seperti mobil komando/alat berat, serta interior ruangan yang autentik).
7. **Urutan `src/Root.tsx` & Lokasi Output File:**
   - Setiap `<Composition>` baru di `src/Root.tsx` WAJIB disisipkan di posisi **paling atas tepat di bawah `<>`** agar video terbaru selalu muncul di urutan `#1` di Remotion Studio.
   - Semua PNG pratinjau/QA (`cover-<CompositionId>.png` & `<slug>-scene*.png`) WAJIB disimpan ke `out/qa-stills/`, sedangkan video final `.mp4` tetap disimpan ke `out/`.

## Style & Composition Rules (TimeForge 2D Comic Engine)

1. **Visual Engine: 2D Vector Stickman & Graphic Novel:**
   - Karakter: Stick figure ekspresif (tubuh hitam tebal, kepala bulat putih dengan ekspresi mata kartun, aksesori peci/sorban/pedang).
   - Latar: Peta perkamen kuno (_aged parchment_), langit mendung perang, atau sunburst cahaya keemasan.
   - Efek Aksi: Manga speed lines, spotlight karakter di ruang gelap, garis getar emosi, tanda tanya `?` kartun.
   - Dilarang membuat 3D mesh kubus/silinder primitif jika targetnya adalah style TimeForge.

2. **Kamera & Motion:**
   - Gunakan `<Series>` dan `<Series.Sequence>` untuk memecah video shot-by-shot per 2.5–3.5 detik (~80–110 frame).
   - Selalu ada camera cut dramatis (zoom mendadak, pan cepat) menggunakan `interpolate()` atau `spring()`.

3. **Subtitle Kata-per-Kata Punchy (Kinetic Typography):**
   - Font: Ultra-bold uppercase 900, ukuran 42px – 56px.
   - Tampilan: Putih solid dengan stroke outline hitam pekat (3px – 5px).
   - Posisi: Tepat di tengah atau area sepertiga bawah, muncul 1–3 kata per hentakan suara narator dengan efek pop-in (`spring`).

4. **CoverBadge Detik 0 (Thumbnail / IG Grid Safe Zone):**
   - Pasang `<CoverBadge>` di root komposisi untuk detik 0 (frame 0–45).
   - Menampilkan label kategori dan judul hook besar dalam safe zone IG Grid 1:1 (`Y: 420–1500`) dan 4:5.
   - Judul memudar di frame 45, badge merapat halus (docking) ke pojok atas di frame 60.
   - Ekspor still frame 30 ke `out/qa-stills/cover-<CompositionId>.png` untuk verifikasi cover.

5. **Durasi & Audio Narasi (Wajib Minimal 1 Menit):**
   - Durasi Standar: Minimal 60 detik (60–70s @ 30 FPS = 1800–2100 frames, ~135–160 kata).
   - Naskah 5-Beat: Inversion Hook (0-6s) $\rightarrow$ Scale & Geography (6-20s) $\rightarrow$ Enemy Siege (20-35s) $\rightarrow$ Tactical Secret (35-48s) $\rightarrow$ Triumph & CTA (48-65s).
   - Kunci `durationInFrames = Math.ceil(audioDurationInSeconds * FPS)` langsung dari audio per topik `public/audio/<slug>_narasi.mp3`.
   - Pasang `<Audio />` di root `<AbsoluteFill>` di luar `<Series>`.

## Skills

- **`timeforge-2d-short`:** Master SOP & blueprint lengkap 2D Vector Stickman Comic Explainer (naskah 5-beat, artikulasi stickman, detik 0 cover badge, kinetic typography di dada).
- **`timeforge-qa`:** SOP Quality Assurance & verifikasi menyeluruh (audit subtitle drift, anti-hallucination, IG grid safe zone, contact sheet).
- **`channel-atm`:** Tool komputasi visual & audio frame-by-frame 30 FPS untuk reverse-engineering channel referensi.
