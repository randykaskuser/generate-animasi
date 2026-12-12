# Formula Paradox Reveal

Cerita 60 detik: seseorang melakukan hal yang terdengar bodoh, lalu alasan tersembunyinya membalik penilaian penonton.

Diadaptasi dari analisis 20 Shorts RicksClips3000 untuk produksi bahasa Indonesia di repo ini. Yang ditiru adalah struktur. Topik, naskah, karakter, dan shot referensi tidak boleh disalin.

---

## 1. Pilih Varian

Setiap varian adalah satu format dengan file sendiri di `formats/`: struktur, hook, penutup dan durasinya ada di sana. File ini memuat aturan yang sama untuk keempat varian: tes topik, aturan kalimat, gerbang fakta, tempo, visual dan caption.

| Format | File |
|---|---|
| Kisah Sejarah | `formats/kisah-sejarah.md` |
| Kisah Hidup | `formats/kisah-hidup.md` |
| Cerita | `formats/cerita.md` |
| Kamu | `formats/kamu.md` |

Ringkasan:

| Jenis konten | Varian | Tokoh rekaan | Peragu yang melucu | Penutup |
|---|---|---|---|---|
| Benteng, kerajaan, senjata, pertempuran, teknologi kuno | **Kisah Sejarah** (60–70 dtk, ~165–190 kata) | Tidak boleh untuk tokoh bernama | Tidak | Warisan hari ini + satu pertanyaan pemantik komentar |
| Kisah orang biasa: keluarga, kerja, kampung (Negeri Dongeng) | **Kisah Hidup** (60–90 dtk, ~165–240 kata) | Boleh sebagai tokoh komposit, wajib dicatat di bagian fakta | Tidak | Penutup hangat, tanpa nasihat |
| Sejarah, sains, sebab-akibat | **Cerita** (55–65 dtk, ~180 kata) | Boleh, wajib dicatat di bagian fakta | Ya | Berhenti di gambar payoff |
| Konsep tanpa tokoh yang kuat | **Kamu** (30–45 dtk, ~120 kata; pengandaian 40–90 dtk, lihat `formats/kamu.md`) | Penonton sebagai "kamu" | Tidak wajib | Satu baris payoff |

---

## 2. Tes Topik

Topik lolos jika semua jawabannya "ya":

1. Ada satu tindakan aneh yang bisa dilihat kamera?
2. Tindakan itu punya sebab nyata yang bisa dijelaskan dalam dua kalimat?
3. Sebab itu punya analogi dari kehidupan sehari-hari di Indonesia?
4. Ada konsekuensi yang bisa digambar untuk payoff?
5. Faktanya masih berdiri setelah dicek ke sumber primer?

Jika nomor 1 gagal, pakai varian Kamu atau pilih topik lain.

---

## Joke Wajib per Channel

Cek `humor` di `style-library/channel-defaults.json`. Jika `required` bernilai `true`, berlaku untuk varian apa pun, termasuk Kamu yang tanpa peragu:

1. Minimal satu baris joke tertulis di narasi. Mood "lucu" di brief tidak dihitung.
2. Kalimat terakhir membalik hook dengan cara lucu. Menggemakan kata saja belum cukup. Contoh: "Yang mengejek, sudah ngorok."
3. Tanpa peragu, sasaran joke boleh penonton sendiri atau keadaan di hook.
4. Tulis baris joke di bagian `Joke` naskah, dan sebutkan saat minta persetujuan Gate 2.
5. Joke harus dipanggungkan, bukan hanya ditulis: tiap joke punya jeda, bunyi, dan gambar, dicatat di `jokeBeats` pada spec.

---

## 4. Aturan Kalimat

1. **Hook berupa pernyataan.** Hook pertanyaan ("Kenapa…?") memberi tahu bahwa ini video penjelasan. Pernyataan aneh membuat penonton bertanya sendiri. Pengecualian: topik pengandaian dibuka "Gimana kalau …?" lalu langsung satu akibat konkret (`formats/kamu.md`).
2. **Tanpa pembuka.** Tidak ada "Halo", judul, atau logo. Suara mulai di frame pertama.
3. **Satu ide per kalimat.** Sambung dengan "lalu", "tapi", "jadi", "dan".
4. **Pakai kata transisi Indonesia.** "Soalnya," atau "Ternyata," menggantikan "You see,". Sapaan "Nah," boleh, secukupnya.
5. **Sebutkan pertanyaan penonton lalu jawab.** "Tunggu, kok dia…?"
6. **Peragu dapat dialog lucu, tokoh utama hampir diam.** Tokoh utama bicara 1–4 kata.
7. **Angka konkret.** "Sepuluh menit", "tiga kali", bukan "lama" atau "beberapa". Tiap angka jadi properti di layar.
8. **Tiap kalimat bisa digambar.** Coret kalimat abstrak yang tidak punya gambar.
9. **Jangan menarasikan yang sudah terlihat.**
10. **Tanpa nama peneliti di narasi.** Nama, tahun, dan jurnal muncul sebagai properti kecil di layar dan di deskripsi video.
11. **Register percakapan.** "Nggak", "kok", "buat" boleh pada varian Cerita dan Kamu.

---

## 5. Gerbang Fakta

Isi bagian `Fakta & Sumber` di naskah sebelum menulis narasi.

1. Tiap klaim punya sumber primer (DOI, arsip, naskah kuno, atau dokumen resmi).
2. Cek status replikasi temuan sains populer.
3. Tulis sesuai kekuatan bukti. Korelasi ditulis "cenderung". "Membuktikan" hanya untuk bukti yang memang setara itu.
4. Jangan menyamaratakan satu kelompok tanpa data. Ceritakan satu orang.
5. Catat semua yang rekaan: tokoh, dialog, angka adegan.
6. Jika mitos populer gugur saat dicek, ganti penjelasannya atau ganti topiknya.

---

## 6. Tempo dan Audio

- **Target Cerita dan Kamu:** ~3 kata/detik (~180 WPM), ~10 frame per kata.
- **Target Kisah Sejarah dan Kisah Hidup:** ~2,7 kata/detik (~160 WPM, `voice.v3.targetWpm`), ~11 frame per kata.
- **Status target:** asumsi awal. Kalibrasi dari durasi audio nyata dan catat hasilnya di bagian 9.
- **Jeda:** paling banyak satu `[Pause]`, tepat sebelum payoff. Jeda untuk joke wajib tidak dihitung.
- **Audio:** satu trek narasi utuh. Framing yang berganti tidak butuh jeda napas.
- **Buffer akhir:** 15–25 frame setelah kata terakhir, pada gambar payoff.
- **Musik:** bed rendah, naik di titik balik dan payoff. SFX di tiap aksi fisik.

---

## 7. Visual di Dalam Sistem Repo Ini

Style preset dipilih tetap lewat `motion-style-direction`. Formula ini bukan style dan tidak menambah Three.js.

| Aturan | Penerapan |
|---|---|
| Framing baru tiap 2–4 detik | Pakai `slow-push-in`, `parallax-2-5d`, dan `focus-dive`. Hindari potongan keras kecuali lompatan tempat. |
| Transisi kamera | Eased, 18–40 frame. |
| Angka jadi properti | Jam dasbor, penghitung, papan, kartu. |
| Cahaya mengikuti cerita | Hangat di awal, biru malam saat penjelasan, keemasan di payoff. Nilai warna lewat semantic tokens. |
| Tanpa hitam pekat | Bayangan berwarna. |
| Karakter tanpa wajah | Ekspresi diganti gestur, siluet, tanda 2D (keringat, uap, tanda tanya), dan properti. |
| Akhir | Tahan gambar payoff sebentar, lalu selesai. Tanpa outro atau ajakan follow. |

---

## 8. Caption

- 1–2 kata per tampilan, berganti tepat pada kata yang diucapkan.
- Tengah horizontal, pusat di ~70% tinggi frame (y ≈ 1344 pada `1080x1920`). Posisi ini berada di dalam safe zone default.
- Sans tebal membulat, putih, outline gelap tipis. Ukuran dan warna lewat semantic tokens.
- Tanpa warna sorotan, animasi pop, atau emoji.
- Implementasi: panggil skill `remotion-captions`, lalu pakai `NarrationCaptions` dari `motion-kit`. Timing per kata berasal dari `public/audio/narration-words.json`.

---

## 9. Catatan Kalibrasi

| Tanggal | Video | Suara | Kata | Durasi audio | Kata/detik |
|---|---|---|---|---|---|
| Pra-formula | Produksi lama A (`script.md`, dengan jeda) | Brian | 183 | 73,18 dtk | 2,50 |
| 2026-11-04 | Produksi lama B, percobaan pertama | Brian, speed default | 130 | 60,84 dtk | 2,14 |
| 2026-11-04 | Produksi lama B, final | Brian, speed 1,15 | 130 | 48,72 dtk | 2,67 |
| 2026-11-04 | Produksi lama C, final | Brian, speed 1,15 | 170 | 62,30 dtk | 2,73 |
| 2026-11-04 | Produksi lama D, final | Brian, speed 1,15 | 147 | 58,78 dtk | 2,50 |

---

## 10. Checklist Sebelum Gate 2

- [ ] Varian sesuai jenis konten
- [ ] Topik lolos 5 tes
- [ ] Fakta dan bagian rekaan tercatat
- [ ] Kalimat pertama berupa pernyataan aneh, bukan pertanyaan (pengandaian: "Gimana kalau …?" lalu satu akibat konkret)
- [ ] Alasan baru terbuka setelah beat 5
- [ ] Ada analogi sehari-hari
- [ ] Tiap angka punya properti
- [ ] Tiap kalimat bisa digambar
- [ ] Kalimat terakhir menggemakan hook
- [ ] Tidak ada nasihat penutup
- [ ] Jika channel mewajibkan joke: baris joke tertulis, dan kalimat terakhir membalik hook dengan cara lucu
- [ ] Jumlah kata sesuai anggaran
