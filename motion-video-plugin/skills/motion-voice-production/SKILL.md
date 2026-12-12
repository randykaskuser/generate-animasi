---
name: motion-voice-production
description: Use when generating or preparing TTS voiceover audio with ElevenLabs or Edge-TTS, handling API key onboarding, calibrating exact duration in frames, and producing audio-manifest.json
---

# Motion Voice Production (Dual-Engine TTS & Audio Timing)

Handles end-to-end voiceover production for Remotion videos. Dynamically routes between **ElevenLabs** (premium neural voice) and **Edge-TTS** (instant zero-cost fallback), enforces API tier compatibility, measures exact audio frame lengths, and generates `audio-manifest.json`.

---

## When to Use

- When voiceover narration is enabled in `.motion/creative-brief.md`.
- After `.motion/script.md` has been approved at `<HARD-GATE 2>`.

---

## 1. Provider Routing & Decision Tree

Evaluate the TTS engine based on environment and user preference:

```
                  [TTS Engine Selection]
                            │
               Apakah ELEVENLABS_API_KEY ada?
                  /                  \
               (YA)                  (TIDAK)
                │                       │
      ElevenLabs Engine                 ▼
      - Cek Voice Category:        Edge-TTS Engine (Fallback)
        • Premade (Free & Paid)    - 100% Free, No API Key, No Sign-up
        • Library (Starter+ only)  - id-ID-ArdiNeural / id-ID-GadisNeural
```

### Server runs: OmniRoute

When `OMNIROUTE_BASE_URL` and `OMNIROUTE_API_KEY` are set, as on the automation server, make the whole narration from the project folder with:

```bash
node ../../../motion-video-plugin/scripts/generate-omniroute-tts.mjs
```

- **Output:** `public/audio/narration.mp3`, `public/audio/narration-words.json` and `.motion/tts-report.json`. The report's `engine` is the record of what was used.
- **Routes:** `TTS_PROVIDER=omniroute` (default) tries OmniRoute first, then Randy's premium key `ELEVENLABS_PREMIUM_API_KEY` (direct to ElevenLabs, engine `elevenlabs-premium`). `TTS_PROVIDER=elevenlabs` swaps the order. A route without its settings is skipped. Only the premium key may go direct; never put a free key there.
- **Fallback:** when every ElevenLabs route fails, the script switches the whole track to Edge-TTS and prints a `WARNING`. Tell the reviewer when that happens.
- **Options:** `--voice`, `--model`, `--speed` (default 1.15), `--gap`, `--text-file`. Free keys return `402` for library voices, so use premade voice IDs.
- **Channel voice:** the script reads the channel's `voice` block in `channel-defaults.json` (channel = the folder two levels up, or `--channel`). Explicit `--voice`, `--model`, `--speed` still win.
- **eleven_v3 flag:** when `voice.v3.enabled` is `true`, or with `--v3 on`, the script reads `## 3a. Naskah Suara v3`, uses `eleven_v3` with `voice.v3.narrator` (`--narrator <name>` for one run), and sends one request per run of same-voice lines. v3 ignores speed, so the whole track gets `atempo` until narrator lines reach `voice.v3.targetWpm` (160). `--v3 off` goes back to the default (Brian, v2, 1.15). The report adds `v3`, `voiceMode`, `narrator`, `voices`, `narratorWpmRaw`, `tempoFactor`; `WARNING: tempo factor clamped` means listen before QA.
- **Cast risk:** cast mode sends short clips per voice. Short clips can get read as English or Malay, so listen to every character line.
- **Whole text:** the narration goes to ElevenLabs in one request. Short clips sent alone get read as English or Malay, so never synthesize sentence by sentence.
- **Timing:** after the track is built, the script measures word times with speech-to-text (`scripts/stt-align-words.mjs`). The default engine is local faster-whisper (`scripts/whisper-words.py`, model `small`, Indonesian, no API and no key). It uses `~/venvs/studio/bin/python` when that exists, else `python3`; set `WHISPER_PYTHON` or `WHISPER_MODEL` to change them. `STT_ENGINE=elevenlabs` uses ElevenLabs `scribe_v1` with the `ELEVENLABS_API_KEY_<n>` keys instead; don't use that while those keys are the free pool ElevenLabs flagged on 12 Nov 2026. Caption text stays the script's text; only the times come from STT. The raw STT words go to `public/audio/stt-raw.json`.
- **Timing fallback:** when STT fails (whisper not installed, or every ElevenLabs key fails), or matches under 60% of the script words, word times are estimated as before (sentence edges from pauses, words spread evenly) and the script prints `WARNING: word times are estimated`. The estimate drifted up to 2.4 s in `hari-yang-amat-sulit`, so tell the reviewer and re-run the alignment before QA.
- **Report:** `wordTiming` is `stt-aligned` or `whole-text-pause-aligned`; `sttFallbackReason` says why STT was not used; `sttMatch` counts exact, fuzzy, merged, substituted and interpolated words; `estimateDriftSeconds` shows how far the estimate was off.
- **Quota:** a quota failure is HTTP `401` with "exceeds your quota". The script retries because OmniRoute may pick another key.
- **Acronyms:** on an Indonesian channel (`language: "id"` in `channel-defaults.json`), every all-caps word goes to the voice in Indonesian letter names: PHK as "pe-ha-ka", KTP as "ka-te-pe". Captions keep "PHK". Words said whole (NASA, ASEAN, COVID) and own spellings (OK as "oke", TV as "tivi") are in `ID_ACRONYMS` in `scripts/tts-text.mjs`. A project overrides one word with a glossary line in the script, ``- PHK: `[Phonetic: pe-ha-ka]` ``, or with an inline tag, `PHK [Phonetic: pe-ha-ka]`. If an all-caps word is still in the final text, the run stops before the first request and names the word. Fix it with an override; don't lowercase the script.

Don't use the direct ElevenLabs SDK with an OmniRoute key.

### Option A: ElevenLabs Engine

#### 1. Onboarding Protocol (If key is missing)
- Run the official CLI onboarding:
  ```bash
  npx -y @elevenlabs/cli@latest onboard init
  ```
- **Security Invariant:** Never open, print, or cat `.env.local`. Never ask or accept API keys in chat.

#### 2. Tier & Voice Category Rules (Critical Constraint)
- **Free Tier Constraint:** ElevenLabs API restricts Community Library voices with `Error 402: Free users cannot use library voices via the API`.
  - **Free Tier via API:** MUST use **Premade Voices** only:
    - `nPczCjzI2devNBz1zQrb` (Brian - Deep, Resonant, Authoritative)
    - `JBFqnCBsd6RMkjVDRZzb` (George - Warm, Captivating Storyteller)
    - `TX3LPaxmHKxFdv7VOQHJ` (Liam - Energetic, Social Media Creator)
    - `Xb7hH8MSUJpSbSDYk0k2` (Alice - Clear, Engaging Educator)
    - `onwK4e9ZLuTAKqWW03F9` (Daniel - Steady Broadcaster)
  - **Paid Tier (Starter+):** Can access any Community Library voice ID (e.g. `1k39YpzqXZn52BgyLyGO` - Bian).
  - **Workaround for Free Users desiring Library Voices:** Free users can generate audio for free on the ElevenLabs Web UI (`elevenlabs.io/app/speech-synthesis`) and place the resulting MP3 files into `public/audio/`.

#### 3. Hand-run CLI: send the TTS-ready text, never the raw script
When audio is made by hand (`npx @elevenlabs/cli text-to-speech`, the web UI, or any path outside `generate-omniroute-tts.mjs`), first print the text the pipeline would send:

```bash
node motion-video-plugin/scripts/tts-text.mjs output/<channel>/<slug>          # text, one block per request
node motion-video-plugin/scripts/tts-text.mjs output/<channel>/<slug> --json   # with voice id and lang per request
```

Send exactly that output. Never paste section 3 or 3a from `script.md`: on 3 Dec 2026, `paradoks-beban` sent the raw "PHK" and Harry read it "pi-eich-key". The command exits 1, prints nothing to stdout and names the word when an acronym has no Indonesian reading. Add an override before you go on.

#### 4. Recommended Model
- For Indonesian and non-English multi-language projects: Use **`eleven_multilingual_v2`** for maximum pronunciation accuracy and stability.

---

### Option B: Edge-TTS Engine (Instant Zero-Cost Fallback)

Use Edge-TTS whenever:
- User has no ElevenLabs account or wants instant local generation without credit limits.
- Quick prototyping or offline testing is needed.

#### Voice Recommendations:
- **Indonesian:**
  - `id-ID-ArdiNeural` (Male, deep, informative)
  - `id-ID-GadisNeural` (Female, clear, friendly)
- **English:**
  - `en-US-ChristopherNeural` (Male, documentary)
  - `en-US-JennyNeural` (Female, natural narrative)

#### Generation Command:
```bash
edge-tts --voice id-ID-ArdiNeural --text "Naskah narasi..." --write-media public/audio/scene_1.mp3
```

---

## 2. Narration Sanitization

Before sending text to any TTS engine:
1. Strip directorial bracket tags:
   - Remove `[Tone: ...]`, `[Pause: ...]`, `[Emphasis: ...]`.
   - `[Phonetic: ...]` is not just removed: `scripts/tts-text.mjs` puts its spelling in place of the word before it (see **Acronyms** above). The scripts do this; by hand, use `tts-text.mjs`.
2. Convert pauses into natural punctuation:
   - Short pause `[Pause: 0.2s]` ➔ Ellipsis (`...`) or comma (`,`).
   - Strong beat `[Pause: 0.5s]` ➔ Period (`.`).

---

## 3. Exact Duration Measurement

Audio durations must be measured deterministically to match Remotion timeline frames (@ 30 fps):

### Native macOS Measurement (Fastest, No FFmpeg Required):
```bash
afinfo "public/audio/scene_1.mp3" | grep "estimated duration"
```

### Cross-Platform Measurement (FFprobe):
```bash
ffprobe -i "public/audio/scene_1.mp3" -show_entries format=duration -v quiet -of csv="p=0"
```

### Convert to Frames (@ 30 fps):
```javascript
const durationInFrames = Math.ceil(durationInSeconds * 30);
```

---

## 4. Post-Speech Breathing Room Rule

**Rule:** Always add **+15 to +25 frames (0.5s – 0.8s)** of visual hold after speech finishes before the scene transition begins:
```javascript
const recommendedSceneFrames = audioDurationFrames + 20;
```
*Why:* Prevents audio abruptly cutting off at the start of a cross-dissolve/fade transition and lets the audience absorb key takeaways and CTAs.

---

## 5. Word Timings for Captions

If the video has burned-in captions, generate one continuous narration track and write `public/audio/narration-words.json` as `[{ "text": "Dia", "start": 0, "end": 0.163 }]` in seconds. Times must be measured from the audio: from a timestamp-capable endpoint (ElevenLabs `convertWithTimestamps`) or from speech-to-text. Never ship times spread evenly across a sentence.

**Measuring word times with STT.** From the project folder, after the final narration exists (after inserted pauses or `atempo`, so times match the track the video plays):

```bash
node ../../../motion-video-plugin/scripts/stt-align-words.mjs
```

- It reads the script words from `narration-words.json`, transcribes `public/audio/narration.mp3` (`--audio` for another file), and writes the measured times back with the script's text unchanged. It also updates `wordTiming` in `.motion/tts-report.json` when the report exists.
- A sequence match pairs script and STT words, so spelling variants ("Baubau" / "Bau-Bau"), abbreviations read in full ("VOC" / "fe o ce"), and words split or joined differently still line up. Words STT missed are interpolated between their neighbours.
- It refuses to write when under 60% of the words match: the audio is probably not this script.
- After new times, re-time scenes, cards and sound cues that are tied to words, then re-render.
- `generate-omniroute-tts.mjs` runs this step itself; run it by hand for audio made another way, or after editing the audio, or after a run with `--no-stt`.
- Local whisper takes about 15–20 s for 60 s of audio on the Mac. The first run on a machine downloads the model (`small`, about 460 MB).

---

## 5b. Pauses, Fit and Sound Effects

- **Pauses for story beats:** record the whole narration in one take, then insert silence after given word pairs (for example `("sekali lagi.", 2.6)`) with `scripts/insert-pauses.py`, which also shifts `narration-words.json`. A key of two words avoids hitting the wrong repeat of a common word.
- **Light compression:** the same script runs `acompressor=threshold=0.08:ratio=3:attack=5:release=90:makeup=2.2,alimiter=limit=0.84` so speech stays clear over sound effects and the -14 LUFS master has room.
- **Fitting a duration limit:** when a take runs a few seconds over the brief's maximum, speed it up with `atempo` up to 1.04 in the same script and scale the word timings by the same factor, instead of cutting a sentence. Above 1.04, shorten the script.
- **Sound effects from ElevenLabs:** `textToSoundEffects.convert({ text, durationSeconds, promptInfluence: 0.6 })` with the same key pool. End every prompt with "no music, no intelligible words", normalize with `loudnorm=I=-20:TP=-3`, and keep one generator script per project. Screams and whispers made this way are illustration; disclose them in `UPLOAD.md` and list them for review.

## 6. Deliverable

Write `.motion/audio-manifest.json`:
```json
{
  "provider": "ElevenLabs",
  "voiceId": "nPczCjzI2devNBz1zQrb",
  "modelId": "eleven_multilingual_v2",
  "scenes": [
    {
      "sceneId": "Scene01_Hook",
      "file": "public/audio/scene_1.mp3",
      "audioDurationSeconds": 5.20,
      "audioDurationFrames": 156,
      "recommendedSceneFrames": 176
    }
  ]
}
```

---

## Next Step Handoff

Once all audio files exist and `.motion/audio-manifest.json` is generated:
`Skill({ skill: "motion-production-planning" })`
