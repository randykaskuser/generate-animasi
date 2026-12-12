---
name: motion-production-planning
description: Use when the creative brief, script, storyboard and audio are approved and must be merged into .motion/production-spec.json before any Remotion code is written
---

# Motion Production Planning (The Master Spec)

Synthesizes the creative brief, narrative script, storyboard, audio durations, and visual assets into a single deterministic blueprint: `.motion/production-spec.json`.

---

## When to Use

- After storyboard and audio/assets are prepared.
- Before writing any Remotion React code or creating compositions.

---

## Directorial Synthesis Rules

1. **Deterministic Frame Alignment:**
   - Every scene's `durationInFrames` must be explicitly calculated based on:
     `durationInFrames = Math.max(audioDurationFrames + Math.max(15, transitionFrames), storyboardMinFrames)`
   - `transitionFrames` is the length of this scene's outgoing `whip`, `iris` or `match-zoom`, and 0 for everything else (`fade`, `cut`, `light-leak`, the last scene), so a scene that fades out is `audioDurationFrames + 15` as before. With a kit transition the pause after speech is never shorter than the transition, so narration ends before the picture changes. It is not added on top of the 15.
2. **Transition Overlap Budget:**
   - `transition.type` is `fade`, `cut`, or a kit id from `motion-video-plugin/motion-kit/transitions/transitions.json` (`whip`, `iris`, `match-zoom`, `light-leak`). `iris` and `match-zoom` need `origin: [x, y]` as shares of the frame (0 to 1), placed on the object named in the storyboard; `whip` takes `direction`.
   - A scene's `transition` is the cut out of that scene into the next. A kit transition still needs a `move` or a `reason`, like any other.
   - Write `durationInFrames` on every `fade`, `whip`, `iris` and `match-zoom`, so the arithmetic below can be read from the spec alone. A `fade` keeps the length the channel already uses (default 20 frames); a kit transition uses the `motion.transition.overlapFrames` token unless the storyboard asks for another length.
   - These four play two scenes at once. Rule 1 sets the scene length; add nothing more here.
   - `light-leak` is an overlay centred on a hard cut. It adds no frames to any scene; leave its `durationInFrames` out (it runs three times the overlap token) unless the storyboard asks for another length.
   - `startFrame` of a scene = previous scene's `startFrame` + its `durationInFrames` − the frames of the previous scene's `fade`, `whip`, `iris` or `match-zoom` (0 after `light-leak`, `cut` or none).
   - `totalDurationFrames = sum(scenes.durationInFrames) - sum(frames of fade, whip, iris and match-zoom)`, which equals the last scene's `startFrame` + its `durationInFrames`.
   - **Shot cuts (`pov-3d`, or any scene that lists `shots`):** copy a shot's `transition` from the storyboard onto that shot in the spec. It plays half before and half after the cut into the next shot of the same scene and adds or removes no frames, so none of the arithmetic above applies to it. `durationInFrames` is optional on a shot transition (default: the overlap token, three times it for `light-leak`). Shot `start` and `end` stay as they are: seconds on the video's story clock. The camera gate rejects a type that is not a kit id, a missing `origin`, a transition on the last shot of a scene, one longer than half of a shot it touches, and a `whip` into a shot with `whipIn`.
3. **Caption Contract:**
   - If the brief or script formula calls for burned-in captions, add a `captions` block with `maxWordsPerGroup`, `mergeWordsUpToChars`, `centerY` and optional `replacements`, and list `remotion-captions` as required.
4. **Sound Contract:**
   - Build the `audio` block and `sfx` cues from the approved brief and storyboard. When they keep the channel default, use `sound` in `motion-video-plugin/style-library/channel-defaults.json`: the music setting, about one cue per `secondsPerCue` seconds, and volumes inside each role's `cueVolumes.range`.
   - The volumes assume sounds from the channel's `sfxGenerator`. Copy it into the project's `scripts/`, then change only the sounds this story needs. Measure any other source and match its level before using these volumes.
   - The sound rules apply whichever formula the brief chose. A video drops them only if the user asked for that.
5. **Camera Contract:**
   - Copy each scene's `cameraKeys`, `focusPulls`, and `staticReason` from the storyboard into the spec, retimed to real audio. Give every `transition` a `move` or a `reason`. The camera gate also rejects a kit transition that lacks its `origin` or has an unknown `direction`.
   - Run `node motion-video-plugin/scripts/check-camera-plan.mjs output/<channel-slug>/<project-slug>` and fix the plan before Gate 5. It replays the keys with the kit's own curve, so its numbers are what a build with the current kit shows: pan speed of glide and linear moves (both directions counted), the peak of each `snap` or `settle` move, zoom change per frame, and how long the camera sits still, including before the first key and after the last. A scene where the camera must hold (a card being read) takes `"holdReason"`. Keys must be in rising `at` order, one per frame. 2D keys kept under `shots` are read shot by shot (a shot boundary is a cut). For `"staging": "pov-3d"` it replays the 3D shots too and reports how far the picture shifts per frame and how fast the subject changes size, against the limits in the channel's `staging.pov-3d` block. The script takes the camera targets of the spec's `format` when the channel has `formatOverrides` for it. If the user chose a different camera style, record it in `cameraOverride`.
   - **Cinema (channels with a `cinema` block):** give every scene a `lighting` block — `mood` (a mood id or `[{ at, mood }]` keys), `lights` (`{ x, y, radius, color, intensity?, flicker?, kind: "glow"|"pool", on? }` placed on real sources in the set: window, door, lamp, phone screen, sun), `rays` (`{ x, y, angle, length, spread, count?, color, intensity?, on? }` for god rays through windows and doors) and `beats` (`{ at, kind: "flash"|"sweep"|"pulse" }` on the key spoken word). Add `ease` (`snap`, `whip`, `settle`, `cut`) and `roll` to the camera keys that carry a beat, `drift` (px, handheld) to emotional scenes and `impacts` (frames) to big physical actions. The same script checks the channel's `cinema` targets; a user-chosen plain look goes in `cinemaOverride`.
   - **Depth stage (all channels, `depth` block):** copy each scene's `planes` (`{ id, k, anchor? }`), `ambient` and `namedMoves` (`{ move, at, seconds, beat }`) from the storyboard, retimed to the words. Camera keys keep the `CineKey` shape and may add `lens`: a key that changes only `zoom` is a physical dolly, a key that keeps `zoom` and changes `lens` is a dolly zoom (lens at most the channel's `depth.maxLens` when it sets one). Put light sources in `lighting.lights` / `lighting.rays` on every channel. The same script checks the `depth` targets; a user-chosen flat look goes in `depthOverride`.
   - **Texture (all channels, `texture` block):** add `texture: { surfaces: [{ target, layers }] }` from the storyboard, with layers from the channel's `texture.layers` and at least `texture.minSurfaces` surfaces. The same script rejects a target that is text, a card, a badge or a face; a user-chosen flat look goes in `textureOverride`.
   - If the channel's `humor.required` is `true`, stage each joke in `jokeBeats` as `{ line, at, pauseSeconds, sound, visual }`. The same script checks it.
6. **Series Contract:**
   - For a series episode, add `"series": { "id", "episode", "total", "previous", "next" }`, with project slugs or `null`, and the next episode's title from the bible as `nextTitle`. QA compares these with the recap and the next card.
7. **Required Remotion Skills Checklist:**
   - Explicitly list which official Remotion skills the implementation stage will need (e.g. `remotion-markup`, `remotion-captions`, `remotion-render`).

---

## Deliverable & Hard Gate

Write `.motion/production-spec.json` using `templates/production-spec.template.json`.

```markdown
<HARD-GATE 5: Production Specification Approval>
Do not proceed to Remotion implementation until user approves .motion/production-spec.json.
```

## Next Step Handoff
Upon user approval:
`Skill({ skill: "motion-remotion-bridge" })`
