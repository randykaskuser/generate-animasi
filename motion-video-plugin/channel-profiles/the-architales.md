# Profil: The Architales (`@thearchitales`)

Arsitektur, rekayasa dan sejarah bangunan untuk Shorts, TikTok dan Reels: jembatan, bendungan, terowongan, gedung, candi, benteng dan stasiun, di Indonesia dan dunia. Bangunan dan alat berat bekerja di layar: crane, pondasi, struktur yang diuji gempa atau beban. Tampilan (palet, kamera, cahaya, suara, tekstur, suara narator) disalin apa adanya dari channel Akal dan Otak di repo Animation Video; acuannya `output/the-architales/_look-reference`. Panggung dipilih per video: `stage-2d` atau `pov-3d` (`skills/motion-brainstorming/references/staging.md`).

Data ukur channel lama (TimeForge, Dedaun Sore) di `references/channel-profiles/` hanya catatan riset. Tampilannya tidak dipakai lagi.

## Format
- Bawaan: `kisah-sejarah` (5 beat: hook, skala, ancaman, rahasia teknik, warisan). Dipakai juga untuk bangunan modern: "ancaman" bisa gempa, beban, arus, atau medan.
- Alternatif: `cerita` (satu tokoh dengan tindakan aneh yang alasannya teknik atau sejarah), `kamu`; series lewat `series-gantung` dan `series-tahap`.
- Struktur, hook, penutup dan durasi diatur oleh file format, bukan oleh profil ini.

## Suara
- Bahasa Indonesia yang tegas dan bercerita, seperti pemandu museum yang bersemangat. Kalimat pendek, kata kerja kuat.
- Narator dan tempo dari blok `voice` di `channel-defaults.json` (v3, Harry, 160 WPM; cadangan Brian v2).
- Nama tempat diucapkan lengkap sekali ("Kota Baubau, Sulawesi Tenggara"), lalu disingkat.
- Tahun diucapkan sebagai kata ("tahun enam belas tiga belas"), ditulis sebagai angka di caption dan kartu.

## Wajib
- Setiap klaim sejarah lolos gerbang fakta: minimal dua sumber, satu di antaranya akademis atau primer. Bagian `Fakta & Sumber` di naskah mencatat sumber dan status tiap klaim (TERVERIFIKASI, LEMAH, TRADISI LISAN).
- Tradisi lisan disebut dengan penanda ("konon", "menurut tradisi setempat").
- Rekor ditulis sesuai lembaga yang benar-benar mencatatnya (contoh: MURI, bukan Guinness, untuk Benteng Buton).
- Peta atau kartu lokasi muncul sekali di awal agar penonton tahu di mana bangunan berdiri.
- Angka teknik (panjang, tinggi, beban, tahun selesai) jadi properti di layar, dan skala bangunan dibandingkan dengan tokoh atau benda sehari-hari dengan proporsi nyata.
- Logo channel: `output/the-architales/_assets/logo.png`.
- **Kostum sesuai daerah dan zaman.** Tokoh memakai pakaian daerah dan zaman kisahnya; adegan perang memakai pakaian perang daerah itu. Pakai `motion-kit/art/costumes.ts` (`costume="<id>"`, sama di 2D dan 3D). Daerah yang belum ada: tambah kostum dengan sumber dulu. Kostum berstatus `rekonstruksi` dicatat di `Fakta & Sumber`.
- Badge: `THE ARCHITALES` (`cover.badge`).

## Dilarang
- Klaim superlatif tanpa sumber ("terkuat di dunia", "tak pernah kalah").
- Anakronisme: senjata, bendera, pakaian atau peta yang belum ada di zamannya.
- Menjelekkan suku, agama atau daerah. Musuh adalah pasukan atau kebijakan, bukan kelompok orang hari ini.
- Wajah karikatur tokoh nyata (sultan, raja, pahlawan nasional). Tokoh nyata dikenali dari pakaian dan kartu nama.
- Darah, luka, atau kekerasan grafis. Pertempuran digambar lewat asap, kilat meriam dan siluet.

## Teks upload
- Judul memuat nama tempat atau tokoh dan satu fakta mengejutkan, maksimal 60 karakter.
- Deskripsi: dua kalimat ringkasan, lalu daftar sumber singkat (judul + lembaga), lalu satu pertanyaan pemantik komentar.
- Hashtag: `#sejarahindonesia #nusantara` + satu tag tempat.
- YouTube: Category `Education`, `Altered or synthetic content: No` (animasi ilustrasi, bukan rekaman palsu).

## Contoh
**Lolos:**
> Bukan di Eropa atau Tiongkok, benteng terluas versi rekor MURI justru berdiri di Indonesia.

**Jangan:**
> Benteng ini resmi dinobatkan Guinness sebagai benteng terkuat yang tak pernah ditaklukkan.
*(Lembaga rekor salah, superlatif tanpa sumber)*
