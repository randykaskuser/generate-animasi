# Profil dasar: semua channel 2D

Berlaku untuk setiap channel di repo ini. Profil channel (`<slug>.md`) menambah aturan di sini.

## Siapa memegang apa

Setiap urusan dipegang tepat satu lapisan, jadi tidak ada yang saling menimpa.

| Lapisan | File | Memegang |
|---|---|---|
| Dasar | file ini | bahasa, suara narator, gerbang fakta, larangan ciri tulisan AI |
| Channel | `channel-profiles/<slug>.md`, dan `channel-defaults.json` | suara channel, batas konten, format yang diizinkan, teks upload, teks badge, gaya visual dan bunyi |
| Format | `skills/motion-scriptwriting/references/formats/<format>.md` | struktur, hook, penutup, durasi, tokoh rekaan |
| Series | series bible (`motion-series`) | label badge, urutan episode, kalimat episode berikutnya |
| Video | `.motion/creative-brief.md` | pilihan untuk video ini |

Profil channel tidak boleh punya bagian Struktur, Hook, Penutup atau Durasi. Tes di `tests/channel-profiles.test.mjs` menolaknya. Pilihan eksplisit user dan creative brief menang atas semua lapisan.

## Suara
- Bahasa Indonesia. Istilah asing hanya kalau orang Indonesia memang memakainya ("rest area", "timer"). Kalau tidak, pakai kata Indonesianya.
- Narator: ElevenLabs Brian (`nPczCjzI2devNBz1zQrb`, `eleven_multilingual_v2`), speed 1,15. Cadangan: Edge-TTS `id-ID-ArdiNeural`.
- Tempo terukur 2,5–2,8 kata per detik. Hitung anggaran kata dari angka ini, lalu ukur ulang dari audio nyata.

## Wajib
- Semua yang rekaan dicatat di bagian `Fakta & Sumber`: tokoh, dialog, angka adegan, analogi buatan sendiri.
- Kata yang sulit dibaca TTS ditulis sesuai ucapannya di teks TTS. Caption dan layar menulis ejaan aslinya (contoh: "Erte" di TTS, "RT" di layar; "hape" di TTS, "HP" di layar).
- Angka diucapkan sebagai kata, dan ditulis sebagai angka di caption.
- Badge channel dan judul cover tampil dari frame 0 (`motion-kit/CoverBadge.tsx`, teks dari `cover.badge`).

## Dilarang
- Kata yang melebihi kekuatan bukti: "membuktikan", "pasti", "semua orang".
- Menyamaratakan satu kelompok ("pria itu…", "orang Indonesia selalu…"). Ceritakan satu orang.
- Ciri tulisan AI: pola "bukan X, tapi Y", deret tiga kata yang dipaksakan, pembuka "Tahukah kamu", kalimat yang hanya mengulang pesan.
- Nama peneliti, tahun, dan jurnal di narasi. Tempatnya di kartu layar dan deskripsi.

## Teks upload
Aturan umum ada di `skills/motion-upload-copy/SKILL.md`. Batas panjang caption dan cara menulis sumber ada di profil channel.
