# Format: Kisah Sejarah

Explainer sejarah 60–70 detik: asumsi penonton dibalik, skala dan ancaman dibangun, lalu rahasia leluhur menjawabnya. Aturan bersama (tes topik, kalimat, gerbang fakta, tempo, visual, caption) ada di `../paradox-reveal-formula.md`; tokoh, tempat dan angka di sini wajib nyata dan bersumber.

## Ringkasan

| | |
|---|---|
| **Kapan** | Benteng, kerajaan, senjata, pertempuran, teknologi kuno: satu tempat atau benda nyata dengan rahasia yang bisa digambar |
| **Durasi** | 60–70 dtk, ~165–190 kata, ~2,7 kata/detik |
| **Hook** | Inversion Hook: membalik asumsi umum ("Bukan di Eropa…"), tempatnya disebut, rahasianya ditahan |
| **Penutup** | Warisan hari ini (rekor, bangunan yang masih berdiri) + satu pertanyaan pemantik komentar |
| **Tokoh rekaan** | Tidak boleh untuk tokoh bernama. Prajurit atau rakyat tanpa nama boleh sebagai figur, tanpa dialog rekaan yang dikutip |

## Struktur Lima Beat

| Beat | Waktu | Kata | Tugas |
|---|---|---|---|
| **1. Inversion Hook** | 0–6 dtk | ~16 | Patahkan asumsi umum, sebut tempat/benda. Rahasia ditahan. |
| **2. Skala & Geografi** | 6–20 dtk | ~38 | Peta perkamen: di mana, seberapa besar, angka konkret (luas, panjang, jumlah). |
| **3. Ancaman** | 20–35 dtk | ~40 | Kekuatan yang menekan: musuh, laut, gempa, persaingan kerajaan. Hanya yang bersumber. |
| **4. Rahasia Taktik** | 35–48 dtk | ~35 | Material, senjata atau strategi leluhur. Mekanisme nyata dalam dua kalimat. |
| **5. Warisan & CTA** | 48–65 dtk | ~45 | Apa yang tersisa hari ini, lalu pertanyaan ke penonton. |

## Kerangka Isian

```text
HOOK      Bukan di [tempat yang diduga], [hal luar biasa] justru ada di [tempat Nusantara]!
SKALA     Inilah [nama] di [kota, provinsi]. [Angka 1]. [Angka 2]. [Detail fisik].
ANCAMAN   [Kekuatan yang menekan] pada [tahun]. [Apa yang dipertaruhkan].
RAHASIA   Rahasianya? [Material/strategi]. [Mekanisme nyata]. [Tradisi lisan dengan "konon"].
WARISAN   [Berapa lama bertahan], [pengakuan yang bersumber].
CTA       Menurut kalian, [pertanyaan terbuka]?
```

## Visual

- Kamera, cahaya, suara dan tekstur mengikuti blok channel (`camera`, `cinema`, `sound`, `depth`, `texture` di `channel-defaults.json`) dan aturan visual di `../paradox-reveal-formula.md` bagian 7.
- Beat 2 selalu memakai peta atau kartu lokasi sebagai properti (angka jadi properti: papan, kartu, penanda di peta).
- Kata kunci caption (angka, nama tempat) memakai `color.accent.primary`.
