# Remotion Video QA Report: Kopi Lalu Tidur

## 1. Render Output Verification
- **Output File:** `out/kopi-lalu-tidur.mp4`
- **File Exists & Size:** 14,0 MB (14.712.758 byte)
- **Status:** PASS

## 2. Technical Conformance
| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | 1080x1920 | 1080x1920 | PASS |
| **FPS** | 30 | 30 | PASS |
| **Total Frames** | 1895 | 1895 | PASS |
| **Duration (s)** | 63,17 | 63,17 | PASS |

## 3. Audio-Visual Synchronization
- **Audio Overlap / Cutoff:** tidak ada. Kata terakhir selesai di frame 1868, video berakhir di frame 1895 (buffer 27 frame, dua frame di atas batas 15–25 agar dengkur akhir utuh).
- **Speech vs Scene Boundaries:** narasi adalah satu trek utuh. Batas scene dan crossfade 20 frame berpusat pada awal kalimat.
- **Level (terukur, belum didengar):**

| Bagian | Trek final, rata-rata | Narasi saja, rata-rata |
| :--- | :--- | :--- |
| Hook | -22,4 dB | -22,9 dB |
| Radio | -22,1 dB | -23,9 dB |
| Alarm | -21,4 dB | -23,5 dB |
| Mesin | -23,9 dB | -25,9 dB |
| Baris akhir | -22,9 dB | -23,1 dB |

- **Loudness keseluruhan:** -20,2 LUFS, puncak -2,8 dBFS. Lebih pelan daripada target umum Shorts sekitar -14 LUFS. Belum dinormalkan.

## 4. Visual Inspection of Key Stills

Still ada di `out/qa-stills/`. Diperiksa dengan membuka gambarnya.

| Frame # | Scene | Visual Checks | Status |
| :--- | :--- | :--- | :--- |
| `10` | S01 Hook | Gelas terangkat ke kepala polos, caption terbaca | PASS |
| `95` | S01 Hook | Kepala jatuh, "Zzz", dua gelas kosong | PASS |
| `215` | S02 Konteks | Papan "RUMAH 2 JAM" utuh, chip 14:00 tidak bertabrakan | PASS |
| `400` | S03 Peragu | HP 15:00 di tengah, tidak menabrak caption | PASS |
| `690` | S04 Menit 5 | Penjaga warung menunjuk, mobil oranye sudah keluar frame | PASS |
| `820` | S05 Menit 10 | Gelembung kopi mengalahkan "Zz", tanda tawa | PASS |
| `1090` | S06 Balik | Chip "15 MENIT" dan "SETENGAH PULAS", tanda tanya, kilau | PASS |
| `1250` | S07 Kafein | Kurva, puncak ± 40 menit, label "ilustrasi", sumber | PASS |
| `1460` | S08 Rice cooker | Meter kantuk, label "ilustrasi", teks "MATANG" muat di panel | PASS |
| `1640` | S09 Data | 100%, 34%, 9%, sumber, tidak ada teks terpotong | PASS |
| `1720` | S10 Payoff | Mobil lurus di lajur, chip 16:15, gerbang tol tidak menabrak chip | PASS |
| `1880` | S10 Payoff | Istri tertidur dengan "Zzz", tanpa warung di latar | PASS |

## 5. Defects Found and Fixed
1. **HP terlihat sebelum waktunya (S03):** posisi awal dipindah ke luar frame.
2. **Lingkaran kepala menabrak caption (S07):** kamera diatur ulang, judul dan label puncak dipisah.
3. **Gerbang tol menabrak chip jam (S10):** skala akhir diturunkan.
4. **Gelembung menempel pada chip (S05):** chip disembunyikan saat tawa mulai.
5. **Papan terpotong, "MATANG" melewati panel, gelas menabrak jendela:** posisi dan ukuran dikoreksi.
6. **SFX menutupi narasi:** dengkur dan mesin 10–15 dB di atas narasi, baris akhir tertutup. Volume dihitung ulang dan dengkur terakhir dipindah ke setelah kata "ngorok".
7. **Warung terlihat saat mobil sudah di jalan tol (S10):** dihapus dari latar.

## 6. Open Items
- **Belum didengar:** QA ini mengukur level audio, bukan mendengarkannya. Pelafalan "rest area" dan "rice cooker", kecocokan musik, dan rasa SFX perlu dinilai telinga manusia.
- **Gerak belum ditonton utuh:** yang diperiksa adalah still dan lembar kontak, bukan pemutaran penuh.
- **Pemeriksaan fakta:** berdasarkan abstrak PubMed, bukan teks lengkap.
- **Handle channel:** belum tercatat di repo.

## 7. Final Recommendation
- **Verdict:** READY FOR GATE 6 REVIEW. Spesifikasi teknis dan still lolos. Penilaian dengar dan tonton ada di tangan user.
- **Kalibrasi tempo:** Brian speed 1,15, 170 kata, 62,30 detik, 2,73 kata/detik.

## 8. Sign-Off
- **Status:** APPROVED (Gate 6, oleh user)
- **Date:** 2026-11-04
