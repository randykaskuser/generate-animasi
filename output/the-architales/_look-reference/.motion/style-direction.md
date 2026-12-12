# Style Direction: Kopi Lalu Tidur

## 1. Selected Preset & Traits
- **Base preset ID:** `faceless-2d-cutout`
- **Composition trait:** `editorial-illustration`
- **Depth trait:** `layered-2d`
- **Texture trait:** `none`
- **Typography trait:** `rounded-caption`
- **Motion trait:** `cutout-puppet`
- **Why this preset:** formula Paradox Reveal meminta karakter tanpa wajah. Dua video psikologi sebelumnya di repo juga memakai preset ini.

## 2. Character & Environment Grammar
- **Character construction:** satu rig untuk semua tokoh, dibedakan lewat warna baju dan penutup kepala. Kepala polos: tanpa mata, alis, hidung, mulut, atau titik.
- **Tokoh:** pengemudi (kemeja gelap, aksen kuning), istri (kerudung oranye), penjaga warung (topi), sopir mobil sebelah (hanya siluet di mobil).
- **Emosi:** lewat postur dan tanda 2D: kepala jatuh untuk kantuk, garis gelisah untuk belum pulas, tanda tanya, "Zzz".
- **Outline & stroke rules:** outline gelap dengan ketebalan dari token `stroke.width.*`.
- **Environment & depth rules:** tiga bidang (langit, rest area, kabin atau lajur). Lokasi utama adalah kabin mobil tampak samping.
- **Tidak ada merek:** gelas, warung, mobil, dan gerbang tol polos.

## 3. Light States

Disimpan sebagai scene override bernama di `.motion/style-tokens.json` (`lightStates`).

| State | Beat | Suasana |
|---|---|---|
| `warm` | Hook sampai titik balik | Siang tropis: langit teal, cakrawala krem |
| `night` | Penjelasan | Biru malam, tanpa hitam pekat |
| `gold` | Payoff | Sore keemasan |

## 4. Type & Text
- **Caption:** `type.family.display` (Nunito) tebal, `type.size.caption`, warna `color.text.primary`, outline tipis `color.surface.panel`. 1–2 kata per tampilan, pusat di y ≈ 1344.
- **Properti angka:** timer dan jam memakai Nunito tebal, ukuran `type.size.hero`.
- **Kartu sumber:** `type.family.body`, `type.size.body`, panel `color.surface.panel`.

## 5. Originality & Reference Deviations
- **Reference summary:** struktur Paradox Reveal dan dua video faceless di repo. Tidak ada referensi visual dari luar.
- **Deliberate deviations:**
  1. Palet teal dan krem siang, berbeda dari palet pasir `sepatu-dan-anjing` dan palet malam `pria-bengong-masuk-rumah`.
  2. Lokasi utama kabin mobil tampak samping yang terbuka seperti potongan, bukan dunia 3D dengan kartu karakter.
  3. Humor datang dari properti dan timing (timer, gelas kosong, "Zzz" berpindah), bukan ekspresi wajah.

## 6. Token Resolution Summary
- **Selection source:** `.motion/style-selection.yaml`
- **Resolved token file:** `.motion/style-tokens.json`
- **Precedence applied:** `scene override > project override > preset token > library default`
- **Project-level token overrides:** warna latar, lingkungan, aksen, panel, dan teks; font display Nunito; ukuran caption 60 dan body 30; safe zone 220/320/40; transisi 20 frame.

## 7. Sign-Off
- **Status:** APPROVED (Gate 3, lewat "approve all" user, 2026-11-04)
- **Date:** 2026-11-04
