# Profil: Negeri Dongeng (`@negeridongeng`)

Kisah hidup sehari-hari di Indonesia untuk Shorts, TikTok dan Reels: keluarga, pekerjaan, kampung, birokrasi, dan perjuangan kecil yang sering tidak terlihat. Penonton tersentuh, merasa dilihat, lalu menyimpan atau mengirim videonya. Tampilan (palet, kamera, cahaya, suara, tekstur, suara narator) disalin apa adanya dari channel Akal dan Otak di repo Animation Video, sama dengan The Architales; acuannya `output/the-architales/_look-reference`. Panggung dipilih per video: `stage-2d` atau `pov-3d` (`skills/motion-brainstorming/references/staging.md`).

Video lama channel ini (gaya Dedaun, sebelum port) ada di `output/negeri-dongeng/_legacy/`. Tampilannya tidak dipakai lagi.

## Format
- Bawaan: `kisah-hidup` (5 babak: kontras dan lompatan waktu, rutinitas, keraguan, lompatan waktu, pembalasan).
- Alternatif: `cerita`, `kamu`; series lewat `series-gantung` dan `series-tahap`.
- Struktur, hook, penutup dan durasi diatur oleh file format, bukan oleh profil ini.

## Suara
- Bahasa Indonesia hangat dan reflektif, seperti orang tua bercerita di teras. Kalimat pendek, tanpa menggurui.
- Narator dan tempo dari blok `voice` di `channel-defaults.json`.
- Latar yang dikenal semua orang Indonesia: warung, pos ronda, kantor kelurahan, puskesmas, rumah kontrakan, pasar.

## Wajib
- Satu tokoh utama yang bisa dikenali penonton. Tokoh rekaan boleh, dicatat di `Fakta & Sumber`; angka atau fakta nyata yang disebut tetap bersumber.
- Tokoh bertindak di dunianya: memasak, mengendarai motor, makan di meja, bekerja; bukan berdiri membacakan kartu.
- **Kostum sesuai daerah dan zaman.** Tokoh memakai pakaian daerah dan zaman kisahnya. Pakai `motion-kit/art/costumes.ts` (`costume="<id>"`, sama di 2D dan 3D). Daerah yang belum ada: tambah kostum dengan sumber dulu.
- Badge: `NEGERI DONGENG` (`cover.badge`). Logo channel: `output/negeri-dongeng/_assets/logo.png`.

## Dilarang
- Mengejek kelompok, profesi atau daerah. Sindiran ditujukan ke kebiasaan atau sistem, bukan orang.
- Nasihat panjang di penutup. Pesan muncul dari tindakan tokoh.
- Kekerasan, darah, atau adegan yang mempermalukan tokoh.
- Ciri tulisan AI (lihat `_base.md`).

## Teks upload
- Judul menyebut situasi yang dikenali penonton, maksimal 60 karakter.
- Deskripsi: dua kalimat cerita, lalu satu pertanyaan yang mengundang penonton bercerita.
- Hashtag: `#kisahhidup #ceritaindonesia` + satu tag tema.
- YouTube: Category `Film & Animation`, `Altered or synthetic content: No`.

## Contoh
**Lolos:**
> Setiap subuh, Pak Darmo menyeduh teh di pos ronda untuk orang yang bahkan tidak tahu namanya.

**Jangan:**
> Jadi, marilah kita semua belajar untuk selalu menghargai orang lain.
*(Nasihat di penutup, menggurui)*
