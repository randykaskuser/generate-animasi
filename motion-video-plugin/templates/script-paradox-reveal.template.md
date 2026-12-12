# Paradox Reveal Script: {{TITLE}}

## 1. Narration Parameters
- **Variant:** {{VARIANT}} (Kisah Sejarah / Sejarah Dongeng / Cerita / Kamu)
- **Target Speech Rate:** ~2.7 words/sec for Kisah Sejarah, ~3 for Cerita and Kamu (`voice` in `channel-defaults.json`; calibrate from real audio)
- **Target Duration:** {{DURATION_SECONDS}}s
- **Total Word Budget:** {{MAX_WORDS}} words
- **Actual Word Count:** {{ACTUAL_WORDS}} words
- **Voiceover Engine / Voice ID:** {{VOICE_PROVIDER}}

## 2. Fakta & Sumber

| Klaim | Sumber | Kekuatan bukti | Dipakai sebagai |
| :--- | :--- | :--- | :--- |
| {{CLAIM_1}} | {{SOURCE_1}} | {{EVIDENCE_1}} | {{USE_1}} |

- **Rekaan:** {{INVENTED_PEOPLE_DIALOGUE_NUMBERS}}
- **Dibuang saat cek fakta:** {{DROPPED_CLAIMS}}

## 3. Narasi Utuh (Clean TTS Text)

{{FULL_NARRATION}}

## 3a. Naskah Suara v3

<!-- Only when the channel's voice.v3.enabled is true in channel-defaults.json. Delete otherwise. -->
voiceMode: solo
<!-- cast mode only: cast: IPAR=liam, MERTUA=laura (names from voice.voices) -->

NARATOR: [curious] <kalimat narator>
IPAR: [mocking, loud cocky voice] <kalimat tokoh>
NARATOR: [normal voice] <kalimat narator>

## 4. Beat Sheet

| # | Beat | Narasi | Kata | Gambar & framing | Properti/angka | Cahaya |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Hook | "..." | {{W1}} | ... | ... | Hangat |
| **2** | Konteks | "..." | {{W2}} | ... | ... | Hangat |
| **3** | Peragu | "..." | {{W3}} | ... | ... | Hangat |
| **4** | Eskalasi | "..." | {{W4}} | ... | ... | Hangat, makin turun |
| **5** | Titik balik | "..." | {{W5}} | ... | ... | Mulai mendingin |
| **6** | Penjelasan | "Soalnya, ..." | {{W6}} | ... | ... | Biru malam |
| **7** | Payoff | "..." | {{W7}} | ... | ... | Keemasan |

## Joke
- **Baris joke:** {{JOKE_LINES}} (wajib jika `humor.required` channel bernilai `true`; selain itu tulis "tidak ada")
- **Kalimat terakhir yang membalik hook:** {{FINAL_LINE}}

## 5. Pronunciation & Phonetic Glossary
- {{TERM_1}}: `[Phonetic: spelling]`

## 6. Checklist
Run section 10 of `skills/motion-scriptwriting/references/paradox-reveal-formula.md`.

## 7. Sign-Off
- **Status:** PENDING_APPROVAL (Gate 2)
- **Date:** {{DATE}}
