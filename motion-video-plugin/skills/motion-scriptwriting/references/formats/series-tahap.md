# Format: Series Tahap

Satu tahap dari urutan yang tetap, misalnya tahap-tahap membangun sebuah benteng. Episode boleh dibuat dan dirilis tidak berurutan. Rencana series, badge dan timeline ada di skill `motion-series`, bagian Stage Series.

## Ringkasan

| | |
|---|---|
| **Kapan** | Episode series bertipe `stage` |
| **Durasi** | Seperti format dasarnya |
| **Hook** | Seperti format dasarnya |
| **Penutup** | Baris penutup cerita, lalu baris tahap dari series bible, misalnya "Ini tahap N <nama series>. Setelah ini, <tahap berikutnya>." atau "Kok bisa, nomor N. Berikutnya: <episode berikutnya sebagai pertanyaan>?" |
| **Tokoh rekaan** | Seperti format dasarnya |

## Struktur

Cerita satu tahap mengikuti format dasarnya. Setelah baris penutup cerita, tambahkan baris tahap. Kata pembuka baris tahap menandai centang episode ini, dan kata "Setelah ini" atau "Berikutnya" menandai saat episode berikutnya menyala di kartu penutup (`NextEpisodeCard`).

## Penutup

- Baris tahap dipakai di setiap episode, dengan nomor tahap (bukan urutan rilis) dan episode berikutnya sesuai series bible.
- Sebut episode berikutnya sebagai pertanyaan yang membuat penasaran, bukan sekadar judulnya.
- Labelnya hanya menjanjikan yang benar-benar diberikan setiap episode (lihat `motion-series`, Payoff per channel).
- Baris penutup cerita sebelum baris tahap mengikuti aturan penutup format dasarnya.
