---
name: motion-style-direction
description: Use when selecting, resolving, adapting or validating a visual style preset for a new or existing motion video project
---

# Motion Style Direction

Resolve a reusable visual style before storyboarding. This skill prevents visual decisions from being hardcoded into individual scenes and keeps style choices reproducible across episodes.

## Inputs

- Approved `.motion/creative-brief.md`
- Approved `.motion/script.md`
- User-provided visual references (if any)
- Preset catalog in `motion-video-plugin/style-library/`
- Library baseline defaults in `motion-video-plugin/style-library/default-tokens.json`
- Optional project preferences and constraints

## Series Episodes

For an episode of a series with an approved bible, copy `shared/style-selection.yaml`, `shared/style-direction.md` and `shared/style-tokens.json` from the series folder into `.motion/`, note "inherited from series bible" in the sign-off, and skip the selection steps below. Add a light state or deviation only when the episode needs it, and tell the user.

For the series itself, run this workflow once from `motion-series` and save the result in the series folder's `shared/`.

## Workflow

1. Read `motion-video-plugin/style-library/README.md` and inspect candidate preset documentation.
2. Select one base preset by ID. Do not invent a preset ID. If the channel has an entry in `motion-video-plugin/style-library/channel-defaults.json` and the user has not asked for something else, recommend its `style` block and use it as is: preset, traits, overrides, `projectExtensions` and `lightStates`. When the channel has `formatOverrides` for the brief's format, use the resolved look instead: `node motion-video-plugin/scripts/channel-look.mjs <channel> <format>` prints the merged `style`, `camera`, `sound` and the `components` file to copy. A channel with `themes` takes the brief's theme as a third argument, else its `themes.default`; the output adds `theme`, `themeComponents` and `imageStyle` (the image style file for `motion-asset-production`).
3. Choose optional traits (composition, depth, texture, typography, lighting, motion) only when supported by the library, listed in the channel defaults, or explicitly specified by the user.
4. Create `.motion/style-selection.yaml` using `motion-video-plugin/templates/style-selection.template.yaml`.
5. Resolve selected preset + traits + overrides (falling back to `motion-video-plugin/style-library/default-tokens.json`) into:
   - `.motion/style-direction.md`: human-readable rules for this project (using `motion-video-plugin/templates/style-direction.template.md`).
   - `.motion/style-tokens.json`: semantic tokens (color, typography, stroke/outline, spacing, motion/easing) consumed by scene components.
6. If references are supplied, record at least three original deviations in `.motion/style-direction.md`.
7. Present the style direction for approval before storyboard production.

## Depth stack (all channels)

Every channel has a `depth` block in `channel-defaults.json`. Record in `.motion/style-direction.md`, per set: the planes far to near with their `k`, the light sources and how they change with the mood, the ambient life, and how the foreground fills the lower third. The plane list, both depth scales (`k` for `DepthStage`, `depth` for `PaintedStage`/`Layer`), the values and the channel tone limits are in `motion-storyboarding`, Depth Stage; use them from there.

## Storybook texture (all channels)

Every channel has a textured `style.traits.texture` (Sejarah Nusantara: `storybook-paper`) and a `texture` block in `channel-defaults.json` (kit `motion-kit/cinema/Texture.tsx`). Record in `.motion/style-direction.md` which set surfaces get which layers, for example walls `plaster` or `stucco`, ground `sand`, `grass` or `patches`, wood `wood`/`woodV`, cloth `fabric`, trees and bushes `Foliage`, big foreground grass `GrassTuft`. Paper tooth (0.4) and the hand-drawn offset line (0.32) are on by default. Texture is for the set only: never captions, badges, cards, text, characters or faces. A user-chosen flat look goes in `textureOverride`.

## Painted AI layers

Choose `painted-ai-layers` when the user wants richer drawn characters, a darker or scarier mood, or images from an image model. Its image style prompts (`image-style-bg.txt`, `image-style-cutout.txt`) are part of the style: write them at this gate, with the character rules from the preset's `character.md`, and keep them with the style files.

## Resolution precedence

Scene override > project override > preset token > library default (`motion-video-plugin/style-library/default-tokens.json`).

Do not copy palette hex values into scene components. Components receive semantic tokens through a theme/config object. If a token is missing after checking library defaults, report it; do not silently guess.

## Constraints

- Keep style identity consistent while allowing scene composition to vary.
- Never trace or recreate a reference's distinctive composition, exact title treatment, poses or palette arrangement.
- Respect preset invariants (e.g. faceless means no facial marks).
- The library is renderer-agnostic. Remotion remains the timeline/composition engine; SVG, HTML/CSS, Canvas and Three.js are optional scene-level renderer capabilities.
- Do not create a new preset for a one-off scene. Use project or scene overrides instead.


## Modular decision model

Keep these decisions independent; never treat them as synonyms:

1. **Content intent** describes what the video must communicate (story, technical explanation, product demo, data explanation).
2. **Style preset** defines the visual identity: palette roles, typography, geometry, texture, lighting, motion character and visual constraints.
3. **Scene archetype** defines the information composition for one scene (cutaway, process flow, timeline, comparison, UI walkthrough, etc.).
4. **Renderer capability** defines the implementation path (SVG, HTML/CSS, Canvas or Three.js).

Read `style-library/catalog.json` and the selected preset's `preset.json`. Do not invent preset IDs, renderer capabilities or archetype IDs. A preset may support multiple renderers; that does not mean all renderers are installed or implemented. The current production engine remains Remotion.

The preset's `compatibleArchetypes` is the allow-list for storyboard scene archetypes. The preset's `rendererCapabilities` and the selected archetype's `rendererCapabilities` must both support the chosen implementation. Prefer SVG and HTML/CSS for the initial 2D presets. Canvas and Three.js remain optional; never add a dependency solely because metadata lists a capability.

## Token resolution

Use `style-library/default-tokens.json`, the selected preset's `color-palette.json`, and `tokens/required-tokens.json`. Resolve precedence exactly: scene override > project override > preset token > library default. Unknown override keys are likely misspellings and must be reported. Missing required tokens must be reported; do not invent values.

Persist the selected preset and project overrides in `.motion/style-selection.yaml`. Keep scene archetype and renderer requirements in the storyboard scene records, not in the style selection file.

## Deliverables and gate

Write `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

```markdown
<HARD-GATE 3: Style Direction Approval>
Do not proceed to storyboarding until user approves .motion/style-direction.md and .motion/style-tokens.json.
```

## Next Step Handoff

Upon user approval:
`Skill({ skill: "motion-storyboarding" })`
