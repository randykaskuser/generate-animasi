---
name: motion-brainstorming
description: Use when brainstorming video concepts, interrogating premises via Grill Me protocol, engineering hooks, and producing creative-brief.md
---

# Motion Brainstorming (Socratic Interrogation & Hook Engineering)

Acts as an uncompromising Creative Director. Probes raw topics, rejects academic clichés, stress-tests opening hooks, and formalizes project constraints into `creative-brief.md`.

---

## Series

If the user wants a series (parts, episodes, "bersambung", "gantung"), invoke `motion-series` first. Brainstorm once for the whole series, and record the result in the series bible, not in each episode's brief.

## The Rule of Grilling

**Do not accept a generic topic or bland hook.** Ask **ONE question at a time**. Challenge the user until the concept has emotional stakes and an irresistible curiosity gap.

---

## The 4 Directorial Grilling Rounds

### Round 1: The Stakes & The Core Conflict
- *"Kenapa penonton harus peduli sekarang? Apa musuh utama dalam video ini (apakah kesalahpahaman umum, fakta mengejutkan, atau fenomena yang sering diabaikan)?"*
- **Rejection criteria:** Reject passive textbook topics (*"Saya ingin menjelaskan fotosintesis"*). Push for active conflict (*"Kenapa daun makan cahaya tapi tidak terbakar?"*).

### Round 2: Platform & Constraint Locking
- *"Di mana penonton akan melihat video ini? Di TikTok/Reels (9:16 vertikal, 1080x1920) atau di YouTube layar penuh (16:9 horizontal, 1920x1080)?"*
- Lock the channel first (ask if the request does not name one). It sets the folder `output/<channel-slug>/<project-slug>/`.
- Read the channel's entry in `motion-video-plugin/style-library/channel-defaults.json`. From here on, its formula, motion package, style, sound, camera and humor are the recommended option at every choice: name them first and label them as the default. Ask only about what the user wants to change. A channel with no entry follows **New channel** below first.
- Lock: Aspect ratio (`16:9` vs `9:16`), pixel resolution, safe-zone margins (default `9:16`: `top >= 220px, bottom >= 320px, side >= 40px`), target duration, and target audience persona.

### New channel
If the channel has no entry in `channel-defaults.json`, set one up before Round 3:
1. Ask one question: which existing channel should the new one look and sound like, or none. Name each existing channel with its reference video.
2. **With a base channel:** copy its whole entry under the new slug, add `"basedOn": "<base-slug>"`, and change `name`, `handle` and only the parts the user wants different. The copy carries style, light states, formula, sound, humor and the `camera` targets. Keep the base's `referenceVideo` and camera `reference` until the new channel has its own approved video, then point both to that video.
3. **Without a base:** go through the normal questions, then write a complete entry from the answers, including `camera` and `sound`. `check-camera-plan.mjs` fails a channel with no entry.
4. Create `output/<channel-slug>/README.md` from `templates/channel-index.template.md`, add the channel to the channel table in the root `CLAUDE.md`, and run `cd motion-video-plugin && npm test`.
5. At Gate 1, show the new entry and list what differs from the base.

### Round 3: The 3-Second Hook Torture Test
- *"Hook kamu masih terlalu biasa jika orang bisa scroll lewat tanpa berpikir. Apa paradoks atau fakta gila di 3 detik pertama?"*
- Select 1 of 5 proven hook weapons:
  1. **Paradox:** Pitting two real facts together (*"Bumi punya miliaran ton air, kenapa tidak runtuh menimpa kita?"*).
  2. **Micro-Scale Wonder:** Normal everyday item with cosmic roots (*"Air yang kamu minum hari ini diminum T-Rex 70 juta tahun lalu"*).
  3. **Counter-Intuitive Challenge:** Debunking common knowledge (*"90% yang kamu ketahui soal hujan itu keliru"*).
  4. **Ticking Clock / High-Stakes:** Measurable scale of danger (*"Awan di atas kotamu menahan air setara 500.000 gajah"*).
  5. **Absurd Action:** One person does something that sounds stupid, stated as plain fact with the reason withheld (*"Dia sudah sampai rumah sepuluh menit lalu, tapi belum juga turun dari mobil"*). For a channel with `realScene` the action must be one real people actually do, and a "bagaimana kalau" topic uses `kamu` (pengandaian), never `cerita`: only the premise is imagined, the viewer meets it in an ordinary moment, and nobody does anything odd (`check-real-scene.mjs` enforces it). Run the 5-question topic test and pick a variant from `motion-scriptwriting/references/paradox-reveal-formula.md`. Use only the formats the channel allows (`formats.allowed`; files in `motion-scriptwriting/references/formats/`). Recommend the channel's `formats.default` from `channel-defaults.json`. For a channel with `themes`, record the theme in the brief, default `themes.default`.

### Round 4: Visual Intent, Motion Package & Reference Constraints
- *"Suasana visual (mood) dan paket gerakan kamera/objek apa yang ingin dibangun? Apakah ada referensi gaya visual, hal yang wajib dipertahankan, atau elemen klise yang harus dihindari?"*
- **Staging (2D stage or 3D POV):** read the channel's `staging` block and `motion-video-plugin/skills/motion-brainstorming/references/staging.md`. When `staging.allowed` has both values, score the idea and the reference against the guide's two lists. Recommend one with a one-sentence reason that names the matches, show the other as the alternative, and let the user decide. Neither is the default, so choose from the story. Record `Staging:` and its reason in the brief. A channel with only `stage-2d` skips the question. When the staging is `pov-3d`, write `Preferred camera presets: none (pov-3d, world shots at Gate 4)`. The `motion-catalog.json` camera presets move a 2D stage and do not apply in 3D.
- Offer the 4 reusable **Motion & Camera Packages** from `style-library/motion-catalog.json` (or allow custom preset combinations):
  1. **`calm-documentary` (Paket A · Calm Documentary):** `slow-push-in` camera + `staggered-cascade` cards + `puppet-sway` character joints. Ideal for education and history.
  2. **`explorer-2-5d` (Paket B · 2.5D Explorer):** `focus-dive` subterranean/detail dive + `parallax-2-5d` multi-plane layers + `spring-pop` physics. Ideal for cutaways and spatial exploration.
  3. **`dramatic-cinematic` (Paket C · Dramatic Cinematic):** `seismic-handheld` camera shake + `kinetic-whip` typography + `pulse-ripple` shockwaves. Ideal for high-stakes climaxes and cosmic scale.
  4. **`clean-technical` (Paket D · Clean Technical):** `static-locked` camera + `staggered-cascade` + `spring-pop`. Ideal for process flows, UI walkthroughs, and charts.
- Capture high-level visual intent (`Desired mood`, `Motion package`, `Preferred camera presets`, `Preferred object motion presets`, `Visual references`, `Must preserve`, `Must avoid`) without hardcoding final hex palettes in `creative-brief.md`. Record the channel default `formula` and `sound.rule` in the brief, or the user's replacement if they chose one. Preset selection and semantic tokens are resolved at Gate 3 via `motion-style-direction`.

---

## Deliverable & Hard Gate

Once all 4 rounds are agreed, write `.motion/creative-brief.md` based on `templates/creative-brief.template.md`.

```markdown
<HARD-GATE 1: Creative Brief Approval>
Do not proceed to scriptwriting until user approves .motion/creative-brief.md.
```

## Next Step Handoff
Upon user approval:
`Skill({ skill: "motion-scriptwriting" })`
