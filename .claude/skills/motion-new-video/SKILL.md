---
name: motion-new-video
description: Use when orchestrating an end-to-end motion video production pipeline from raw concept to final rendered Remotion MP4
---

# Motion New Video Workflow

Orchestrates the sequential production pipeline from initial concept to rendered, QA-verified Remotion video.

## Series Episodes

If the video is part of a series, `motion-series` must have an approved series bible first. Then:

- Gate 1 is a short brief built from the bible's episode row.
- Gate 3 copies the bible's `shared/` style files into `.motion/` and is marked "inherited from series bible". Ask again only for a new light state or a deviation.
- Gates 2, 4, 5 and 6 run as usual, with the recap, ending and `series` spec block described in `motion-series`.

## The 6 Mandatory Hard Gates

Every new video project MUST pass through these sequential approval checkpoints:

1. **Gate 1 — Creative Brief:** Hook, audience, aspect ratio, duration and narrative concept.
2. **Gate 2 — Script & TTS:** Story beats, word budget and voiceover approval.
3. **Gate 3 — Style Direction:** Selected preset, style traits, semantic tokens and reference deviations.
4. **Gate 4 — Storyboard:** Scene composition, visual metaphor, camera and motion approval.
5. **Gate 5 — Production Spec:** Frame budgets, transitions and audio synchronization.
6. **Gate 6 — Final Delivery:** Rendered playable MP4 and QA report sign-off.

## Execution Pipeline

### Stage 1: Creative Development
1. Confirm the channel, then create the project at `output/<channel-slug>/<project-slug>/` with a `.motion/` folder. Never create a project directly under `output/`. Link secrets with `ln -s ../../../.env.local .env.local`.
2. Activate `motion-brainstorming`.
3. **STOP at Gate 1:** Write and approve `.motion/creative-brief.md`.
4. Activate `motion-scriptwriting`.
5. **STOP at Gate 2:** Approve `.motion/script.md` and WPM budget.

### Stage 2: Visual Direction
6. Activate `motion-style-direction` before storyboarding.
7. Read the preset catalog in `motion-video-plugin/style-library/README.md`. Select a real preset ID; do not invent one.
8. Write `.motion/style-selection.yaml`, resolve it into `.motion/style-direction.md` and `.motion/style-tokens.json`.
9. **STOP at Gate 3:** Present style selection, character rules, palette, composition principles and at least three deviations from supplied references. Wait for explicit approval.
10. Activate `motion-storyboarding` using the approved style direction and tokens.
11. **STOP at Gate 4:** Approve `.motion/storyboard.md`.

### Stage 3: Pre-Production
12. If voiceover is required, activate `motion-voice-production`; otherwise set visual durations directly.
13. If external assets are needed, activate `motion-asset-production`. It must consume the approved style tokens.
14. Activate `motion-production-planning` to create `.motion/production-spec.json`. This step is required, even when the spec looks simple to write by hand.
15. **STOP at Gate 5:** Present frame timing and scene breakdown for approval.

### Stage 4: Implementation & Delivery
16. Activate `motion-remotion-bridge` and delegate implementation to official Remotion skills. This step is required: loading Remotion skills directly does not replace it.
17. Activate `motion-video-qa` to inspect still frames, audio sync and technical conformance.
18. Activate `motion-upload-copy` to write `UPLOAD.md`.
19. **STOP at Gate 6:** Deliver verified MP4, QA report and upload text.


## Modular visual system rules

At Gate 3, resolve content intent and a style preset only. Do not confuse style preset selection with scene archetype or renderer selection.

Before Gate 4:
- Read `style-library/catalog.json` and the selected preset's `preset.json`.
- Confirm each planned scene archetype is listed in that preset's `compatibleArchetypes`.
- Record scene-level `archetypeId`, `rendererRequirements` and `assetIds` in the storyboard.
- Confirm the selected renderer is supported by the preset, archetype and assets.
- Resolve semantic tokens using scene > project > preset > library-default precedence.
- Prefer SVG/HTML/CSS for 2D styles. Canvas and Three.js are optional capabilities, not mandatory dependencies.

Do not hardcode style-specific values into scene components. A style preset defines visual identity; archetypes define scene information structure; assets provide reusable visual parts; renderers implement them.

## Scalability Invariants

- Never hardcode palette, typography, outline width, spacing or motion constants into individual scenes when they belong in style tokens.
- Components receive resolved theme/style props. Scene-specific overrides are explicit and local.
- Precedence: scene override > project override > preset token > library default.
- Keep the style library renderer-agnostic; Remotion remains the production engine.
- Do not create a new preset for a one-off scene. Compose traits or use project overrides.
- Persist all choices in `.motion/`; never rely on conversational memory alone.
