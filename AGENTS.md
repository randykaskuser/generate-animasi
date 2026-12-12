# Remotion Explainer Video Project — Master Rules (AGENTS.md & CLAUDE.md)

## ATURAN EMAS WAJIB: FULL-CANVAS IMMERSIVE ANIMATION & REAL-LIFE PROPORTIONAL DETAIL

**BERLAKU OTOMATIS & MUTLAK UNTUK SEMUA VIDEO BARU (GAYA TIMEFORGE & DEDAUN):**

1. **Dilarang Keras Layout Papan / Kotak Presentasi (Anti-PowerPoint):**
   - DILARANG membuat kotak/layar kecil di bagian atas lalu menaruh karakter di bawahnya seperti orang sedang presentasi (termasuk dua kotak perbandingan bertumpuk di tengah kanvas atau papan grafik melayang di dinding kosong).
   - Seluruh kanvas `1080×1920` WAJIB berupa **adegan dunia nyata yang hidup (_full-canvas living scene_)** ujung ke ujung tanpa bingkai slide presentasi.

2. **Proporsi Skala Objek Sesuai Dunia Nyata (Real-World Proportional Scaling):**
   - Semua objek di dalam adegan (manusia, motor/mobil, pohon, pagar, jalan raya, jembatan, gedung) WAJIB memiliki rasio ukuran yang proporsional satu sama lain seperti di dunia nyata.
   - Komponen `Stickman` memiliki kanvas dasar `1000×1600 px`. Oleh karena itu, ketika berada di dekat bangunan, pagar, kendaraan, atau ruangan:
     - Gunakan **`scale={0.12}` s.d. `scale={0.22}`** (tinggi ~190–350 px).
     - **DILARANG KERAS** menggunakan `scale >= 0.5` atau `scale={1.0}` yang membuat manusia berukuran raksasa setinggi gedung.
   - Untuk adegan kerumunan (aksi demo, warga, pekerja konstruksi, pasukan), tampilkan **8–15+ karakter** yang disusun berlapis (_foreground_ dan _background_) dengan variasi skala, pose, dan atribut.

3. **Detail Arsitektur & Lingkungan Semirip Mungkin dengan Real-Life (Anti-Latar Polos):**
   - **DILARANG KERAS latar belakang polos satu warna / gradien kosong** (seperti biru polos, ungu polos, atau krem polos). Setiap adegan **TimeForge** dan **Dedaun** WAJIB memiliki latar belakang lingkungan hidup (`<LivingBackdrop preset="outdoor_day" | "outdoor_sunset" | "indoor_room" | "maritime_coast" />` atau detail lingkungan setara):
     - **Luar ruangan**: langit berlapis, awan, pegunungan/alam, pepohonan rindang di sekitar bangunan, jalan raya beraspal dengan marka & trotoar.
     - **Dalam ruangan**: dinding berpanel kayu, jendela dengan pemandangan luar, rak buku/tanaman hias, serta lantai kayu/ubin yang detail.
   - Setiap gedung ikonik, jembatan, rumah, atau interior ruangan WAJIB digambar secara spesifik menyerupai wujud aslinya di dunia nyata (bukan kotak generik).
   - Sertakan elemen-elemen lingkungan nyata secara lengkap: tekstur dan warna atap/fasad asli, kisi-kisi jendela (_brise-soleil_), tangga monumental, kolam air mancur, menara pendamping, jalan raya beraspal dengan marka jalan, trotoar kanstin belang hitam-putih, barikade beton/pagar besi, kendaraan pendukung (mobil komando, truk, motor), serta interior yang autentik (seperti bilah kayu jati, lambang Garuda, kursi berjenjang, dan lampu _cove lighting_).

4. **Karakter Beraktivitas Langsung di Dalam Adegan & Gaya Storytelling Dedaun:**
   - **Gaya Dedaun (_Negeri Dongeng_) — Cerita Dulu, Penjelasan di Belakang & Minim Teks:**
     - **Alur Cerita**: Awali video dengan **cerita / adegan sehari-hari terlebih dahulu** secara visual, baru masuk ke **penjelasan ilmiah/psikologis di bagian belakang**.
     - **Minim Teks di Layar**: DILARANG menaruh banyak kotak teks, kartu info panjang, atau paragraf penjelasan di dalam adegan Dedaun. Biarkan **visual adegan yang bercerita** dan **subtitle bicara** menjadi satu-satunya teks utama di layar (kecuali label sangat singkat/angka hitung mundur bila benar-benar diperlukan).
     - Ibu memasak langsung di dapur lengkap (kompor menyala, wajan berasap, rak bumbu, kulkas, jendela), Bapak mengendarai motor melaju maju di jalan menuju pagar rumah, keluarga duduk bersama di kursi meja makan sambil menyantap hidangan dan mengobrol.
   - **Gaya TimeForge (_The Architales_)**: Arsitek, insinyur, pekerja, atau massa berinteraksi langsung dengan struktur bangunan, cetak biru meja gambar, derek katrol, atau barikade jalan raya.

5. **Fisika Gerak Maju & Audio SFX `<Sequence>`:**
   - Kendaraan (motor/mobil/kereta) WAJIB bergerak maju sesuai arah hadapnya (lampu depan dan kemudi menghadap ke arah tujuan, roda berputar maju). Dilarang bergerak mundur.
   - Efek suara (SFX seperti klakson) WAJIB dibungkus di dalam `<Sequence from={frame}>` dengan volume yang jelas terdengar.

6. **Tata Letak Header Atas (`CoverBadge` & `Watermark`), Proporsi Pijakan Bawah & Z-Order Kartu Informasi:**
   - **Jangan selalu menampilkan kotak komentar (`@username bertanya...`) di setiap awal video** kecuali diminta secara eksplisit di dalam prompt.
   - Posisi `CoverBadge` (kapsul kategori di kiri atas setelah _docking_) **WAJIB sejajar horizontal (`left: 45px`, `top: 94px` center / `top: 65px` box)** dengan `Watermark` (`The Architales` / `Negeri Dongeng` di kanan atas pada `top: 65px`, `right: 45px`).
   - **Proporsi Jalan/Pijakan Bawah**: Area jalan/lantai/pijakan di bagian bawah kanvas tidak boleh terlalu tebal/kosong (cukup `Y = 1700–1920` / tinggi `180–220px`) agar posisi gedung/monumen/jembatan bisa turun lebih rendah (`Y >= 540`) sehingga **monumen tidak tertutup dan container informasi di atas (`Y = 168–438`) juga tidak tertutup**.
   - **Z-Order Container Informasi**: Setiap container/kartu informasi WAJIB di-render di lapisan paling depan (_urutan akhir SVG / z-index tertinggi_) agar teks informasi di dalamnya **100% terlihat jelas dan tidak pernah tertutup oleh bangunan/menara**.
   - **Z-Order Meja / Mimbar / Loket di Depan Karakter (_Natural Occlusion_)**:
     - Jika karakter berdiri **di depan meja** (misal menyapa di depan warung), meja di-render di latar belakang (_sebelum_ karakter) sehingga karakter menutupi meja.
     - Jika karakter duduk atau berdiri **di belakang meja (meja warung, meja cetak biru, meja kerja, meja makan)**, maka meja WAJIB di-render di lapisan depan (_setelah_ komponen karakter) dengan panel penutup depan sampai ke lantai, dan **posisi `top` karakter WAJIB ditinggikan (`top = tableY - 390` untuk `DedaunCharacter` dengan `scale={0.72}`, karena `DedaunCharacter` menggunakan `transformOrigin: "bottom center"` dengan tinggi dasar `440px`)** agar seluruh kepala, bahu, dada, dan lengan karakter terlihat jelas di atas daun meja seolah sedang duduk di kursi, sementara bagian pinggang ke bawah tertutup penuh oleh badan meja (kaki tidak nongol di bawah meja).

7. **Template Resmi Terpadu (Dedaun & TimeForge), BGM, SFX & Simulasi Fisik Nyata:**
   - **Komponen Template Dedaun (`./components/dedaun`):** Gunakan `DedaunSceneShell`, `DedaunTopInfoCard`, `DedaunForegroundDesk`, `DedaunForwardBus`, beserta `BackgroundBgm`, `VehicleSfxCue`, dan `SceneSfxCue`.
   - **Komponen Template TimeForge (`./components/timeforge`):** Gunakan `TimeForgeSceneShell`, `TimeForgeTopInfoCard`, `computeSeismicSimulation`, `SeismicFaultWave`, beserta `BackgroundBgm`, `VehicleSfxCue`, dan `SceneSfxCue`.
   - **BGM Wajib di Setiap Video:** Pasang `<BackgroundBgm preset="dedaun_hangat" | "timeforge_epik" durationInFrames={DURATION_IN_FRAMES} />` (`public/audio/bgm_dedaun_hangat.wav` / `bgm_timeforge_epik.wav`) pada volume halus (`0.12–0.16`) agar narasi utama tetap dominan.
   - **SFX Sinkron Wajib Sesuai Adegan (`<Sequence>`):**
     - Jika ada **kendaraan / kapal melintas** (mobil, bus, motor, kereta, kapal kontainer), WAJIB sertakan `<VehicleSfxCue from={frame} kind="car_pass" | "motorcycle" | "horn" />` (`sfx_kendaraan_lewat.wav`, `sfx_motor_lewat.wav`, `klakson_motor.wav`).
     - Jika ada **guncangan gempa, menara jatuh, konstruksi palu, hujan, atau ketok stempel**, WAJIB buat animasi fisika nyata (seperti `TajMahalExplainer` menara miring jatuh menjauh keluar + gelombang gempa + debu tumbukan lewat `computeSeismicSimulation` & `SeismicFaultWave`) disertai `<SceneSfxCue from={frame} sfx="earthquake" | "construction" | "stamp" | "rain" />`.

8. **Registrasi `src/Root.tsx` (Terbaru di Paling Atas) & Lokasi Output File (`out/` vs `out/qa-stills/`):**
   - **Urutan Komposisi Terbaru di `#1`:** Setiap video baru yang didaftarkan di `src/Root.tsx` WAJIB disisipkan di **baris paling atas tepat di bawah `<>`** (sebelum komposisi sebelumnya), agar video terbaru selalu muncul di urutan **#1 paling atas** pada sidebar Remotion Studio.
   - **PNG Pratinjau / QA (`out/qa-stills/`):** Seluruh *still frame* pratinjau dan verifikasi visual (termasuk `cover-<CompositionId>.png` dan `<slug>-scene1..5.png`) WAJIB disimpan ke dalam folder `out/qa-stills/`.
   - **Video Render Final (`out/`):** Seluruh video final hasil render `.mp4` tetap disimpan langsung di `out/` (`out/<CompositionId>.mp4`).

Lihat detail teknis lebih lanjut di `CLAUDE.md`.
