# Creative Brief: Kopi Lalu Tidur

## 1. Project Specifications
- **Channel:** Akal dan Otak
- **Topic:** Tidur sebentar sesudah minum kopi (coffee nap) mengurangi kantuk pengemudi lebih kuat daripada kopi saja.
- **Formula:** Paradox Reveal, varian Cerita (`motion-scriptwriting/references/paradox-reveal-formula.md`)
- **Core conflict / misconception:** Orang menganggap kopi dan tidur saling meniadakan, jadi minum kopi lalu tidur terdengar bodoh. Riset simulator menunjukkan gabungan keduanya paling kuat menekan kantuk.
- **Target audience:** Dewasa Indonesia yang menyetir jarak jauh, pekerja yang mengantuk selepas makan siang, penikmat psikologi dan sains sehari-hari.
- **Platform:** YouTube Shorts, TikTok, Instagram Reels
- **Aspect ratio:** `9:16` Portrait
- **Resolution:** `1080x1920`
- **Safe zones:** `top >= 220px, bottom >= 320px, side >= 40px`
- **Target duration:** 55–65 seconds (~1800 frames @ 30fps)
- **Voiceover:** Ya, ElevenLabs Brian (`eleven_multilingual_v2`), fallback Edge-TTS `id-ID-ArdiNeural`
- **Target TTS WPM:** ~180 WPM (~3 kata/detik), ~180 kata. Dikalibrasi ulang dari audio nyata karena speed 1,15 baru tercatat 2,67 kata/detik.

## 2. Narrative Hook
- **Hook archetype:** Absurd Action
- **Opening line:** "Dia minum dua gelas kopi hitam, lalu langsung tidur."
- **Visual opportunity:** Pengemudi tanpa wajah menghabiskan kopi di warung rest area tol, menyetel timer 15 menit di HP, lalu bersandar di kursi mobil dan terlelap. Gelas kosong dan angka timer menjadi properti utama.
- **Curiosity anchor:** Kalau kopi dipakai buat melek, kenapa dia meminumnya tepat sebelum tidur?

## 3. Lolos Tes Topik
1. **Tindakan aneh terlihat kamera:** Ya. Minum kopi, lalu tidur.
2. **Sebab nyata dalam dua kalimat:** Ya. Kafein butuh waktu sebelum terasa, jadi ada jeda untuk tidur singkat. Saat bangun, efek tidur dan kafein datang bersamaan.
3. **Analogi sehari-hari Indonesia:** Ya. Calon analogi: parkiran penuh yang dikosongkan tukang parkir, lalu langsung diisi mobil lain.
4. **Konsekuensi yang bisa digambar:** Ya. Mobil tetap lurus di lajur selama dua jam, penghitung insiden menyusut.
5. **Fakta berdiri di sumber primer:** Ya, dengan batas di bawah.

### Fakta Awal (diperiksa ke PubMed, 2026-11-04)
- **Reyner & Horne 1997, *Psychophysiology*, DOI 10.1111/j.1469-8986.1997.tb02148.x:** 12 orang mengantuk, simulator mobil, 2 jam monoton pada sore hari. Gabungan 200 mg kafein dan tidur kurang dari 15 menit menekan insiden berkendara sampai 9% dari plasebo. Kafein saja 34% dari plasebo. Tidur ayam tanpa benar-benar pulas tetap efektif.
- **Hayashi dkk. 2003, *Clinical Neurophysiology*, DOI 10.1016/s1388-2457(03)00255-4:** 10 orang muda. Kafein 200 mg lalu tidur 20 menit paling efektif dibanding tidur saja, tidur plus cahaya terang, dan tidur plus cuci muka. Efeknya bertahan selama 1 jam pengukuran.
- **Horne & Reyner 1999, *Occup Environ Med*, DOI 10.1136/oem.56.5.289:** Satu-satunya penanggulangan aman saat mengantuk adalah berhenti menyetir, lalu istirahat 30 menit dengan tidur singkat dan kafein sekitar 150 mg.
- **Reyner & Horne 1998, *Sleep*:** Udara dingin dan radio hanya membantu sementara.

### Batas Bukti (dibawa ke Gate 2)
- Sampel kecil (12 dan 10 orang), simulator, bukan jalan raya. Tulis "cenderung", bukan "terbukti".
- Penjelasan adenosin belum diverifikasi ke sumber primer. Periksa di Gate 2 sebelum masuk naskah.
- Rekaan: tokoh, dialog, lokasi, dan penyetaraan "dua gelas" untuk 200 mg. Kesetaraan ini juga diperiksa di Gate 2.

## 4. Visual & Motion Intent (not final style selection)
- **Desired mood:** Lucu di awal, tegang saat kantuk naik, lega di akhir. Cahaya siang hangat, biru saat penjelasan, keemasan di payoff.
- **Motion package:** `explorer-2-5d`
- **Preferred camera presets:** `slow-push-in`, `parallax-2-5d`, `focus-dive`
- **Preferred object motion presets:** `puppet-sway`, `spring-pop`, `pulse-ripple`
- **Visual references:** Tidak ada referensi visual dari luar. Struktur mengikuti formula Paradox Reveal.
- **Must preserve:** Karakter tanpa wajah. Framing baru tiap 2–4 detik. Tiap angka jadi properti. Caption 1–2 kata per tampilan. Rujukan jurnal hanya sebagai properti kecil dan di deskripsi.
- **Must avoid:** Kesan bahwa kopi membuat aman terus menyetir saat mengantuk. Tokoh harus berhenti dulu. Tidak ada merek kopi atau nama perusahaan tol. Tidak ada nasihat penutup, outro, atau ajakan follow.

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 5. Sign-Off
- **Status:** APPROVED (Gate 1)
- **Date:** 2026-11-04
