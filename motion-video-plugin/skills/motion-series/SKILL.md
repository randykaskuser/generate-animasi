---
name: motion-series
description: Use when the user asks for a video series, a multi-part story, "bersambung", "part 1 dari N", "episode", "series", "gantung" or a cliffhanger set of videos, asks for series ideas, a series name or topic brainstorming for a series, wants the next episode of an existing series, or revises episodes of a series.
---

# Motion Series

Plans a series once, then produces each episode with the normal six-gate pipeline. The series bible decides what every episode shares, so the user does not choose style, characters or the ending again each time.

Reference production: no series in this channel yet; the first approved series becomes the reference.

## When to Use

- The user asks for a series, parts, episodes, "bersambung", "gantung", or "biar penasaran nonton part selanjutnya".
- The user asks for the next episode of a series that already has a bible.
- The user asks for series ideas, a series name, or "brainstorm topik series": start at Gate S0.
- A single video is not a series. Use `motion-new-video` directly.

## Series Types

| Type | Each episode | Ending | Example |
|---|---|---|---|
| `cliffhanger` | One part of one continuous story, released in order | Stops on an open question, then a choice and a "Lanjut Episode N" card | A 7-part siege story |
| `stage` | One stage of a fixed sequence; can be released out of order | A stage timeline that lights the next stage | The stages of building a fortress (`motion-kit/series/NextEpisodeCard.tsx`) |

Ask which type when the request does not make it clear. For a `stage` series, also follow "Stage Series" below. A `cliffhanger` series uses the script format `motion-scriptwriting/references/formats/series-gantung.md`, a `stage` series `formats/series-tahap.md`.

## Gate S0: Series Idea

Before the bible, write `output/<channel-slug>/series-ideas/<date>-<theme-slug>.md` with these parts, in this order:

1. **Themes:** 3–5 candidate themes. For each: one line on why this audience would care, the series type that fits (`stage` or `cliffhanger`), and 8–12 candidate episode topics, each scored with the channel's topic test (table below) and one line on its payoff.
2. **Names:** for the theme you recommend, 3–5 series names, each with its badge text.
3. **Label:** 2–3 label options for the episode counter ("RAHASIA BENTENG N/10", "BAGIAN N DARI 7", "TAHAP N"), each with its promise and which candidate episodes fail that promise.
4. **Recommendation:** theme, name, label, type and episode count, in one paragraph.

```markdown
<HARD-GATE S0: Series Idea>
The user picks theme, name, label, type and episode count. Do not choose them yourself, and do not write the bible before the user answers.
```

### Payoff per channel

Every episode delivers one payoff of its channel's kind. The label promises that payoff, so it must be true of every episode.

| Channel | Topic test | Payoff of one episode | Closing | Label promise |
|---|---|---|---|---|
| Sejarah Nusantara | the format's topic test plus the fact gate (two sources, one academic or primary; `channel-profiles/sejarah-nusantara.md`, Wajib), no overlap with older videos | One sourced place, weapon, person or turn of history made clear | Per format; no joke required (`humor.required` is false). `cliffhanger`: open question or dilemma, then the next-part card. `stage`: the stage line with the next episode | "Bagian N dari M" or "Tahap N"; name only what every episode delivers |
| Other channels | the channel profile's topic test | Per channel profile | Per format | Name what each episode delivers |

## Gate S: Series Bible

Before episode 1, write the bible with `motion-video-plugin/templates/series-bible.template.md` to `output/<channel-slug>/series-<series-slug>/series.md`. Episodes live next to it as `output/<channel-slug>/<series-slug>-0N-<episode-slug>/`.

The bible records:

1. **Episode table:** number, slug, title, content, payoff (one line), hook sentence, closing beat, where it stops, and its source. No two episodes share a hook pattern, a payoff line, a wrong guess or dilemma, or a closing beat. Every row lists what is held back for a later episode.
2. **Framing:** the viewpoint (for example "kamu" in the place of a group in the source), what may be invented (bridge narration only), and what must never be invented.
3. **Recap rule:** from episode 2 on, a "Sebelumnya" shot of the previous episode's last image, 3–5 seconds, right after the hook.
4. **Ending rule:** the dilemma pattern and the next-episode card for `cliffhanger`, or the timeline for `stage`. The last episode closes the series and has no next card.
5. **Style:** preset ID, traits, overrides and light states. Save them as `shared/style-selection.yaml`, `shared/style-direction.md` and `shared/style-tokens.json` in the series folder.
6. **Characters and assets:** a fixed description line for every recurring character, the image style prompts (`shared/image-style-*.txt`), and which layers are reused across episodes.
7. **Sound:** music or drone, cue volumes, and the narration voice and speed. Every episode uses the same values.
8. **Badge text and label promise:** for example "SERIES MAJAPAHIT · BAGIAN N DARI 7". Write what the label promises and confirm each episode row delivers it.
9. **Open review items:** fact review, image routes, and anything not yet checked.

Run `motion-brainstorming` once for the series, not once per episode, to settle hook style, audience, format and the episode split. Resolve the style with `motion-style-direction` at this point too, so the shared files exist before episode 1.

```markdown
<HARD-GATE S: Series Bible Approval>
Do not start episode 1 until the user approves series.md and the shared style files.
```

Before Gate S, generate one test image with each planned image route (`motion-asset-production`, AI raster layers). Report which routes work. A series that runs out of image credit halfway looks inconsistent.

## Per-Episode Flow

Each episode is a normal project. Invoke `motion-new-video` with these inherited decisions:

| Gate | In a series |
|---|---|
| 1. Creative Brief | Write a short brief from the bible row: hook, stop point, source, duration. Approval is about this episode's content only. |
| 2. Script | Written and approved per episode. |
| 3. Style Direction | Copy the bible's `shared/` files into `.motion/` and state "inherited from series bible". Ask again only if this episode needs a new light state or a deviation. |
| 4. Storyboard | Per episode. Plan the recap shot and the ending scenes from the bible. |
| 5. Production Spec | Per episode. Add a `series` block: `{ "id", "episode", "total", "previous", "next" }`, where `previous` and `next` are project slugs or `null`. |
| 6. Final Delivery | Per episode, with the series checks in `motion-video-qa`. |

"Approve all" for a series approves the gates the user named for the episodes they named. Fill open choices from the bible first, then from the channel defaults.

## Variety Check

Viewers notice a series that repeats its sentences more than one that repeats its characters. The cast, badge, recap and card repeat on purpose; the narration must not.

1. **Before recording:** with all approved scripts in place, run
   `python motion-video-plugin/scripts/series/repetition-review.py "output/<channel>/<series-slug>-*" --scripts --ignore "<character names>" --skip "<stage line>"`.
   For every phrase it lists that opens the same beat in most episodes (study intro, question line, closing gag), vary the wording in the scripts before recording.
2. **After recording or a revision:** run it again without `--scripts`, and copy its output into the last episode's QA report.

## Continuity Rules

1. **Copy, don't redraw.** Copy the previous episode's `scripts/`, `src/components/`, `src/theme.ts` and the layers that recur. Record copied layers in `asset-manifest.json` with `reusedFrom`.
2. **Recap from the real file.** The recap shot reuses the previous episode's final layers and camera end position, not a new drawing.
3. **One narrative question per episode.** Each episode answers the previous cliffhanger, then opens one new question. The last sentence opens it; it does not echo the hook.
4. **The next card names the bible's next title exactly.** If the bible changes, update the card and `UPLOAD.md` of the episode before it.
5. **Shared components:** copy `motion-kit/series/*`, `motion-kit/SeriesBadge.tsx` and `motion-kit/CoverBadge.tsx` into `src/components/` (see `motion-kit/series/README.md`). Do not copy overlay code from an older episode when the kit has it.

## Batch Revision

When feedback touches several episodes (a new label, a closing line, a shared card), use `motion-revision`, then:

1. Edit section 3 and 3a of each script; check they hold the same words.
2. Re-record each narration (`motion-voice-production`).
3. Move word anchors to the new take: `python motion-video-plugin/scripts/series/remap-anchors.py <project> --write`. Fix every anchor it prints as REVIEW by hand.
4. Re-anchor the closing scene: `python motion-video-plugin/scripts/series/fix-closing.py <project> --check "<stage line words>" --next "<teaser word>"`.
5. Rebuild, render, master and re-export the cover: `bash motion-video-plugin/scripts/series/rebuild-episode.sh <project> <CompositionId> <series>/shared`.
6. Run the variety check and `motion-video-qa` per episode.

## Stage Series

Reference production: no stage series in this channel yet. Episodes may be made out of order.

1. **Stage list:** a `<series>-stages.json` file in `src/components/` holds the stage ids and labels, passed to `NextEpisodeCard` as `stages` (see `NextEpisodeScene.example.tsx`). Add a stage only when its episode is made.
2. **Badge and cover:** mount `SeriesBadge` with `stage={n} total={N}` and a short cover title. Number by stage, not by release order. Every video exports `out/cover.png` at frame 30 (`motion-remotion-bridge`).
3. **Ending:** the script follows `motion-scriptwriting/references/formats/series-tahap.md`. The closing card is `motion-kit/series/NextEpisodeCard.tsx` (finished episodes ticked, the next one glowing with its bible title; the last episode shows every stage ticked), mounted as in `NextEpisodeScene.example.tsx`. Set `nextTag`, `footer` and `showRoad` to the channel's tone. Never show a stage after `nextId`.
4. **One visual bridge per neighbour:** carry one image across from the stage before or after, by copying its art code: for example the same wall half-built in one stage and finished in the next. The bridge is illustration, never a claim from the source.
5. **Topic overlap:** before the brief, search older scripts in the channel for the same event, place or source (`grep -l "<name>" output/<channel-slug>/*/.motion/script.md`). Name each overlap and its YouTube slot in the brief.
6. **Mood per stage:** the user picks it. A tense stage may ask for "mencekam": tense sound effects, shaking camera, `cameraOverride` in the spec. Calm stages use `calm-documentary`.
7. **Characters:** the user wants characters on screen where the rules allow it. Follow the character rules in the selected preset's `style.md`.

## Delivery and Index

- Add every episode row to `output/<channel-slug>/README.md` with the episode number in the title, for example "Majapahit 3: <judul episode>".
- `UPLOAD.md` follows the series rules in `motion-upload-copy`.
- Update the bible's episode table status (draft, rendered, uploaded) after each Gate 6.

## Next Step Handoff

After Gate S0: run `motion-brainstorming` and `motion-style-direction` for the chosen series, then write the bible (Gate S).
After Gate S: `Skill({ skill: "motion-new-video" })` for episode 1, with the bible path.
