---
name: motion-remotion-bridge
description: Use when an approved production-spec.json must become Remotion code, be previewed in Remotion Studio or be rendered to MP4
---

# Motion Remotion Bridge (Integration & Delegation Layer)

The official gateway between creative planning and the Remotion engine. Enforces Remotion best practices, coordinates official Remotion skills, manages Studio preview, and executes deterministic renders.

---

## When to Use

- After `.motion/production-spec.json` is approved.
- When generating Remotion React code, setting up compositions, running Remotion Studio, or rendering final MP4 files.

---

## Integration Checklist

### 1. Environment Preflight Check
- Verify Remotion dependencies in `package.json` (`remotion`, `@remotion/cli`, `@remotion/transitions`, `@remotion/fonts`, `@remotion/media`). Every `@remotion/*` package has the same version as `remotion`.
- If no Remotion project exists: Delegate to `Skill({ skill: "remotion-create" })`.

### 2. Load Required Remotion Skills
- Before writing any code, invoke every skill in `requiredRemotionSkills` from `.motion/production-spec.json` with the Skill tool. Listing or verifying a skill does not count.
- Always invoke `remotion-best-practices`, `remotion-markup` and `remotion-render`.
- If `production-spec.json` has a `captions` block, invoke `remotion-captions`.
- If a required skill cannot be loaded, stop and tell the user. Do not substitute remembered guidance or code copied from another project.

### 3. Read Best Practices First
- Consult `remotion-best-practices` before authoring or modifying any code.
- Key invariants:
  - `useCurrentFrame()` only inside smallest descendant components.
  - Constant timing derived from `fps` via `useVideoConfig()`.
  - Zero CSS `transition`/`animation` or Tailwind animations; use `interpolate()` with `Easing.bezier()` or `Easing.spring()`, or `spring()`.
  - Use transform shorthands (`scale`, `translate`, `rotate`) over raw `transform`.

### 4. Code Implementation Delegation
- Read `.motion/production-spec.json`.
- Copy `motion-video-plugin/motion-kit/MotionKit.tsx` into `src/components/MotionKit.tsx` and use `<CameraRig>`, `<ParallaxLayer>`, `<MotionItem>`, `usePuppetMotion`, and `<PulseRippleSVG>` matching each scene's `cameraPreset` and `objectMotionPresets`.
- **Cinema channels (channel `components` = `motion-kit/cinema/Cinema.tsx`):** copy `Cinema.tsx` and `keyCurve.ts` into `src/components/` and build every camera plane with `<CineLayer keys={scene.cameraKeys} depth={...} drift={scene.drift} impacts={scene.impacts} dof={14}>` instead of `<Layer>` (same keys, plus `ease`/`roll`). Wrap each scene once at the root in `<CineScene keys={scene.cameraKeys} lighting={scene.lighting} camera={{ drift: scene.drift, impacts: scene.impacts }}>` and mount one `<FilmGrain amount={0.045} />` above the scenes, below badge and captions. Keep a far backdrop at depth 0.5–0.8 and a foreground at 1.1–1.3 so depth of field and parallax read. Reference: `motion-kit/README.md`, Cinema.
- **Depth stage (all channels, `depth` block):** copy `motion-kit/cinema/Cinema.tsx`, `keyCurve.ts` and `DepthStage.tsx` into `src/components/`. Two `glide` moves in a row that keep going the same way pass the key between them without stopping; add a hold key (same values a few frames later) where the camera must rest. Solve the camera once per frame with `depthCameraAt(keys, frame, { drift, impacts })`, pass it to `<DepthStage keys anchor cam dof={1.2}>` and draw each spec plane as `<DepthPlane k={...} anchor={...}>`, far to near (foreground `blur` about 2.5). Place labels and sparkles with `projectPoint(cam, x, y, k, anchor)` at the depth of their subject, and move objects between planes (a dish from a wall shelf to a hand) with `reproject`. Use `Rays`/`Glow`/`Flame` for the light sources, `Birds`/`Motes`/`Sway`/`flicker`/`twinkle` for ambient life, `<LandBloom>` on the land beat, and wrap the stage in `<CineScene keys={[]} lighting={{ mood, beats }}>`. Reference: `output/sejarah-nusantara/benteng-buton` and `motion-kit/README.md`, Depth stage.
- **2D figure rig (`stage-2d`, when the cast uses it):** copy `motion-video-plugin/motion-kit/art/Kit.tsx` into `src/art/Kit.tsx` and draw the characters with its `Figure` rig (theme passed as `t`; `toLocal`, `Chip`, `Mark` and `Outlined` come with it), never from another video. Per-video props go in the project copy; a fix to the rig itself goes into the kit file in the same commit.
- **Faceless person rig (when the cast uses it):** copy `motion-video-plugin/motion-kit/cast/GwiPerson.tsx` into `src/cast/GwiPerson.tsx` and draw every faceless person with its `Person`, `PersonSpec` and `handAt` (colours as props; stand, sit, kneel), never from another video. Per-video props go in the project copy; a fix to the rig itself goes into the kit file in the same commit.
- **3D POV (spec `"staging": "pov-3d"`, all channels):** copy `motion-kit/pov/proj.ts` and `engine.tsx` into `src/pov/`, then write `src/pov/host.tsx` from the project's theme (template: `motion-kit/pov/host.example.tsx`). Copy `Cinema.tsx`, `keyCurve.ts`, `DepthStage.tsx` and `Texture.tsx` into `src/components/`.
  - **Shot transitions:** when any shot in the spec has a `transition`, run `node motion-video-plugin/scripts/sync-motion-kit.mjs output/<channel-slug>/<project-slug> shot-cuts` and wrap the 3D frame (`<PovFrame>`, not the captions, badge or cards) in `<ShotCuts cuts={specShotCuts(shots, fps)} frame={storyFrame} matte={background}>` from `src/components/transitions/ShotCuts.tsx`. `shots` is every scene's `shots` in order, read from the spec; `frame` is story time in frames (the same value the 3D camera is sampled with, story seconds × fps); `matte` is the colour passed to `<PovFrame background>`. Pass `tokens` when the project has style tokens. Do not write cut frames or types in code. Reference: `motion-kit/README.md`, Transisi antar-scene.
  - **Cast:** give each character a `CastSpec` and place it with `actor()`. Side views reuse the video's art; front and back views are drawn new in the same units, keeping the channel's face rule. For a character that turns, turn the facing with `faceTurn` over 8+ frames and pass last frame's facing to `actor()` (last argument) for the card turn; `figure()` (the `Figure` rig) takes the same last argument; give `handAt` the width from `figureWidth` so hands stay on target during the turn.
  - **`Person` rig (soldiers and townsfolk, `staging.pov-3d.cast` in `channel-defaults.json`):** also copy `person.tsx` and `Figure.tsx`, plus `motion-kit/art/Kit.tsx` and `motion-kit/art/Stage.tsx` into `src/art/` (the one source of this rig: do not copy it from another video, and put a fix to the rig itself into the kit file in the same commit). Then use `figure`, `sitFor`, `hipAt` and `handAt`.
  - **Sets:** build each set as a function of `CamSpace` from `box`, `flat`, `cylinder` and `sprite`.
  - **Render:** read the shots from the spec into `makeCamera`, and render through `PovFrame` (mood, lights, rays, beats, depth of field, motion blur). Register it as its own composition with its own entry `src/pov/index.ts`.
  - **Required in every set:**
    - pass `tf={texTf(cs, worldPts)}` to every wall and floor `TexOver`;
    - use `daySky` for day skies and `affineTo` for flat text and reflections;
    - clip reflections to their glass;
    - clip anything rising out of a hole (a well, a pit) to the space above the hole's rim.
  - **Before the full render:** render stills of every shot, and check for:
    - a wall in front of the subject;
    - figures blocking the frame;
    - figures seen from straight above or straight below;
    - props cut at the frame edge;
    - cameras inside furniture.
  - **Reference:** `motion-video-plugin/skills/motion-brainstorming/references/staging.md` and `motion-kit/README.md`, 3D POV.
- **Storybook texture (all channels, `texture` block):** copy `motion-kit/cinema/Texture.tsx` into `src/components/`, give the composition a `texture` prop (default `true`) and wrap the depth stage in `<TextureProvider on={texture} ink={theme.outline}>`. Draw each `spec.texture.surfaces` target with `<TexOver shape={...} layers={...} />` (or `overlay` over shared art you must not edit), crowns and bushes with `<Foliage>`, big foreground grass with `<GrassTuft>`. Keep captions, badges, cards, text, faces and characters outside it, and leave `Rough` off. Render a still with `--props='{"texture":false}'` for the before/after QA. Reference: `motion-kit/README.md`, Tekstur buku cerita.
- Copy `motion-video-plugin/motion-kit/Camera.tsx` into `src/components/Camera.tsx`, and `motion-kit/cinema/keyCurve.ts` beside it (its camera curve: two moves in a row that keep going the same way do not stop at the key between them). For every scene with `cameraKeys`, drive `<Layer>` from the spec's keys. Do not retype keys in scene code, and do not copy camera code from another video.
- **For `painted-ai-layers` (S6):** copy `motion-video-plugin/motion-kit/series/PaintedStage.tsx` (`World`, `Backdrop`, `Paint`, `Ripple`) and `PaintedEffects.tsx`. Structure each scene using multi-plane `<World keys={cameraKeys} depth={...}>` (Backdrop ~0.55, Midground subject ~0.92 with subtle breath/ripple, Foreground subject ~1.25) so virtual camera pan and zoom produce true physical parallax depth.
- **Fonts (every video):** run `node motion-video-plugin/scripts/sync-motion-kit.mjs output/<channel-slug>/<project-slug> fonts transitions` and install any package it lists. In `Root.tsx`, at module level, call `loadTokenFonts({ ...styleTokens.tokens, ...styleTokens.projectExtensions })` from `src/components/fonts/Fonts.ts`, where `styleTokens` is the imported `.motion/style-tokens.json` (the tsconfig needs `resolveJsonModule`). No `await`: the loader holds the render itself. Pass the same merged map as `tokens` to the transitions. Scenes take `fontFamily` from the `type.family.*` tokens and never type a font name. If the render log prints `[motion-kit fonts] not bundled`, stop: add the family to `motion-kit/fonts/fonts.json` (file and licence) or change the token.
- **Scene transitions:** when any `scene.transition.type` is a kit id (`whip`, `iris`, `match-zoom`, `light-leak`), build the root timeline with `<TransitionSeries>` and get each cut from `specTransition(scene.transition, tokens)` (a scene's `transition` is the cut out of that scene, so it sits between that scene and the next) in `src/components/transitions/Transitions.tsx`. A result of kind `transition` goes in `<TransitionSeries.Transition>`, kind `overlay` in `<TransitionSeries.Overlay>`, and `null` (`cut`, `none`, `continuous-camera`) means no element. Check that each scene then starts on its `startFrame` in the spec; if it does not, the plan's durations are wrong, so fix the spec, not the code. A spec with only `fade`, `cut` or camera moves keeps the layout the project already uses. Do not name a transition, a length or a colour in `Root.tsx`. Composition length is `seriesFrames(sceneFrames, [specOverlapFrames(transitions, tokens)])`. Reference: `motion-kit/README.md`, Transisi antar-scene, and `examples/style-preview/src/KitShowcase.tsx`.
- Implement each `focusPulls` entry with `ease()` on the layers' `blur`, and each transition's `move` by continuing the camera through the fade with the same curve in both scenes (see `motion-kit/README.md`).
- Scaffold scene files under `src/scenes/` using `remotion-markup` conventions:
  - `src/scenes/Scene1_Hook.tsx`
  - `src/scenes/Scene2_Driver.tsx`
  - ...
- If the spec has a `captions` block, copy `motion-video-plugin/motion-kit/captions.ts` and `NarrationCaptions.tsx` into `src/components/`, and mount one `<NarrationCaptions>` at the composition root above the scenes. Build its input with `wordsToCaptions()` from `public/audio/narration-words.json`, and pass values from the spec and semantic tokens. A single narration track spans every scene, so one root overlay is correct here. A project with separate captioned clips keeps captions inside each clip's sequence, as `remotion-captions` describes. Do not copy a `Captions` component from another project.
- **Badge and cover title on every video:** copy `motion-video-plugin/motion-kit/CoverBadge.tsx` into `src/components/` and mount one `<CoverBadge>` at the composition root, above the scenes and below the captions. `label` is the channel's `cover.badge` in `channel-defaults.json`; a series episode uses `SeriesBadge` with the bible's badge text instead. `title` is a short cover title (2 to 7 words) that names who or what the story is about, so the cover alone tells the topic ("Rahasia Benteng Terluas di Buton", not "Hari yang Amat Sulit"), and doesn't give away the reveal. Pass `titleSize` when the title would wrap to three lines. Colors and font come from semantic tokens. After rendering, export `out/cover.png` with `npx remotion still <id> out/cover.png --frame=30`. See `motion-kit/README.md`, CoverBadge.
- **Time scenes from words, not numbers.** Read `public/audio/narration-words.json` in `src/world.ts` and export `at(word, nth)` that returns the frame a word starts. Write `scripts/build-spec.py` to compute scene starts, camera keys, cues and QA frames from the same words. A re-recorded narration then needs only `python3 scripts/build-spec.py`.
- **Light from the absolute frame:** when the palette changes across scenes, give `src/theme.ts` a `themeAt(abs)` that interpolates between light states, so a scene cut never jumps colour.
- **Deep zoom:** for a zoom past about 3×, use `motion-kit/View.tsx` instead of `Layer`, so the art stays sharp.
- Register master `<Composition>` in `src/Root.tsx` with dimensions and `durationInFrames` matching `production-spec.json`.
- Wire audio via `<Audio src={staticFile("audio/...")} />` from `@remotion/media`.

### 5. Studio Preview Coordination
- Launch interactive preview in background via `remotion-studio` (`npx remotion studio --no-open` or open browser).
- Give user local preview URL (e.g. `http://localhost:3000`).

### 6. Delegated Rendering Execution
- Render final video via official `remotion-render` skill:
  ```bash
  npx remotion render [composition-id] out/render-raw.mp4
  ```
- Master the audio. Every channel uses the same loudness target, and the script fails if the result misses it:
  ```bash
  node motion-video-plugin/scripts/master-audio.mjs out/render-raw.mp4 out/[video-name].mp4
  ```
- Export key QA stills for verification:
  ```bash
  npx remotion render [composition-id] out/qa-stills --frames=[qa_frame_list] --image-format=png
  ```

### 7. Error Handling & Interception
- If bundling or rendering fails:
  - Isolate the error to specific scene component.
  - Fix Remotion React syntax without mutating `.motion/` creative files.
  - Re-render.

---

## Next Step Handoff
Once render completes and files exist in `out/`:
`Skill({ skill: "motion-video-qa" })`
