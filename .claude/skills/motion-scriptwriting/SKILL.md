---
name: motion-scriptwriting
description: Use when writing word-for-word voiceover scripts, calculating WPM word budgets, applying TTS directorial tags, and producing script.md
---

# Motion Scriptwriting (Open-Loop Narrative & TTS Engineering)

Transforms creative briefs into frame-accurate narration scripts with Dan Harmon open loops, strict word budgets, and directorial tags for Text-to-Speech (TTS) synthesis engines.

---

## When to Use

- After `.motion/creative-brief.md` is approved.
- When drafting or revising narration scripts for animated explainer videos.

---

## 1. Speed & Word Budget Formula

Speech rate dictates scene duration. Never write more words than the scene duration can physically accommodate:

| Format | Target WPM | Words / Second | Frames / Word (@ 30fps) |
| :--- | :--- | :--- | :--- |
| **Short-Form (`9:16`)** | 150 – 165 WPM | ~2.5 – 2.75 words/s | **11 – 12 frames / word** |
| **Long-Form (`16:9`)** | 125 – 140 WPM | ~2.1 – 2.3 words/s | **13 – 15 frames / word** |
| **Paradox Reveal (`9:16`)** | ~130 WPM (Kisah Sejarah, Sejarah Dongeng) to ~180 WPM (Cerita, Kamu); calibrate from real audio | ~2.2 – 3 words/s | **~10 – 14 frames / word** |

*Calculation Rule:*
`Max Words for Scene = Scene Duration (seconds) * Words Per Second - (0.5s pause allowance)`

---

## 2. Choose the Script Mode

- **Open-Loop (default):** explains a process or concept scene by scene.
- **Formats:** every other script follows one format file in `references/formats/`. Each starts with the same summary: when to use it, duration, hook, ending, and whether invented people are allowed.

  | Format | Use | Template |
  |---|---|---|
  | `kisah-sejarah` | The Architales default. Building, engineering or history explainer: the viewer's assumption is flipped, scale and threat build, then the engineering or ancestral secret answers it; real, sourced places and numbers | `templates/script-paradox-reveal.template.md` |
  | `kisah-hidup` | Negeri Dongeng default. One ordinary person's story: two fates compared, a time jump, then quiet dedication pays back; composite characters allowed and recorded | `templates/script-paradox-reveal.template.md` |
  | `cerita` | One person does something that sounds stupid; a hidden reason flips the judgment | `templates/script-paradox-reveal.template.md` |
  | `kamu` | A concept without a strong character; the viewer is "kamu" | `templates/script-paradox-reveal.template.md` |
  | `series-gantung` | One episode of a `cliffhanger` series | `templates/script-series-episode.template.md` |
  | `series-tahap` | One episode of a `stage` series | the base format's template |

  `kisah-sejarah`, `kisah-hidup`, `cerita` and `kamu` share the rules in `references/paradox-reveal-formula.md` (topic test, sentences, fact gate, tempo, visuals, captions). Follow them instead of sections 3 and 4 below where they conflict; a format file names any part it leaves out.

## Channel Profile

Read the channel's entry in `motion-video-plugin/style-library/channel-defaults.json` and its narration profile:

1. `motion-video-plugin/channel-profiles/_base.md`: rules for every channel.
2. The file in the channel's `narration` field: voice, limits, upload copy and examples.
3. The format: the brief's choice, else the channel's `formats.default`. It must be in `formats.allowed`. A series episode uses its series format.

Each concern has one owner. The format decides structure, hook, ending and duration; the channel profile decides voice, what is off limits, and upload copy; neither overrides the other. The user's explicit choice and the creative brief win over both.

When the channel has `realScene`, add `## Uji Adegan Nyata` to `.motion/script.md` before asking for Gate 2:

```markdown
## Uji Adegan Nyata

- **Jenis topik:** nyata | pengandaian
- **Tindakan:** <what one person on screen does>. Pernah lihat orang beneran begini? **ya**: <where real people do it>
```

One `Tindakan` line per action of a person on screen, including any joke. A `pengandaian` topic must use a format in `realScene.imaginedFormats` (`kamu`). Answer honestly: a **tidak** means change the scene or the topic, never the answer. Run `node motion-video-plugin/scripts/check-real-scene.mjs output/<channel-slug>/<project-slug>` and fix every error before Gate 2.

If a topic fails the formula's topic test, follow the formula's fallback (`kamu`) and tell the user. Apply the channel's `humor` rule: a required joke must be written into the narration and named when asking for Gate 2 approval.

---

## 3. Open-Loop Narrative Arc

Structure script beats so each scene resolves the prior question while immediately opening the next mystery:

1. **Scene 1: The Disruption & Hook (Detik 0 – 3):**
   - Immediate high-stakes question. Zero pleasantries (*No "Halo guys..."*).
2. **Scene 2: The Hidden Engine (Detik 3 – 8):**
   - Reveal the unseen driver (e.g. solar energy, molecular agitation).
   - *Open Loop:* "Tapi kenapa energi ini tidak hilang ke angkasa?"
3. **Scene 3: The Transformation (Detik 8 – 14):**
   - The physics turning point (cooling, density change, expansion).
   - *Open Loop:* "Kapan titik jenuhnya tercapai?"
4. **Scene 4: The Climax / Release (Detik 14 – 20):**
   - Gravity takes over, downpour occurs.
5. **Scene 5: The Return (Detik 20 – 24):**
   - Runoff to rivers and oceans.
6. **Scene 6: The Cosmic Payoff (Detik 24 – 27):**
   - Mind-expanding perspective shift (e.g. dinosaur molecules, eternal cycles).

---

## 4. Directorial TTS Tags

Annotate script lines with explicit tags for TTS engines (ElevenLabs, Edge-TTS, OpenAI Audio):

- `[Tone: Whispered curiosity / Thunderous / High energy / Conversational]`
- `[Pause: 0.3s]` for dramatic beats before key reveals
- `[Emphasis: KATA]` for words requiring acoustic stress
- `[Phonetic: spelling]` for technical acronyms or unusual pronunciations. Inline it goes right after the word (`PHK [Phonetic: pe-ha-ka]`), or in the glossary as ``- PHK: `[Phonetic: pe-ha-ka]` ``. The voice gets the spelling and the caption keeps the word. All-caps acronyms on Indonesian channels are already spelled in Indonesian letter names (`scripts/tts-text.mjs`). Add an override only for a word said whole (``- BULOG: `[Phonetic: BULOG]` ``), a different reading, or an all-caps word of 6+ letters. Without one, the TTS run stops.

### eleven_v3 (feature flag)

When the channel's `voice.v3.enabled` in `channel-defaults.json` is `true`, also write `## 3a. Naskah Suara v3` right after section 3 (template: `templates/script-paradox-reveal.template.md`). The TTS script reads only that section on v3. Section 3 stays as the clean text, and it is what plays when the flag is off.

- **Lines:** one line per speaker turn, `SPEAKER: text`. `NARATOR` is the narrator; others use short uppercase names (`PRAJURIT`, `SULTAN`, `NAKHODA`).
- **Tags:** v3 audio tags in square brackets, in English: `[curious]`, `[deadpan]`, `[playfully]`, `[laughs]`, `[whispers]`, `[sarcastic]`. In solo mode, open each character line with a mimic tag (`[mimicking a shrill old lady, sarcastic]`, `[mocking, whiny groaning voice]`) and the next narrator line with `[normal voice]`.
- **voiceMode solo (default):** the narrator acts every character. Use it when character lines are short and mocking, sarcastic or funny.
- **voiceMode cast:** add `cast: SPEAKER=voice` with names from `voice.voices`. Use it when a character line is serious or emotional, or one character has three or more long lines.
- **Word budget:** laughs and acted lines take time, so keep narrator words about 10 under the format's 60-second budget.

---

## Deliverable & Hard Gate

Write `.motion/script.md` using `templates/script.template.md`.

```markdown
<HARD-GATE 2: Script & TTS Approval>
Do not proceed to style direction until user approves .motion/script.md.
```

## Next Step Handoff
Upon user approval:
`Skill({ skill: "motion-style-direction" })`
