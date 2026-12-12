# Motion Video Production Plugin (Remotion-Native)

A modular, composable motion video production plugin following the architecture and workflow philosophy of [obra/superpowers](https://github.com/obra/superpowers), with official [Remotion](https://remotion.dev) integration.

## Installation & Setup

### 1. Clone
```bash
git clone git@github.com:randykaskuser/animation-video.git "Animation Video"
```

### 2. Use the project-scoped skills
Open Claude Code in the repository root. It loads skills from `.claude/skills/`, so nothing needs to be installed in `~/.claude/skills/`. A skill there with the same name can override the repository version, so do not add copies or symlinks.

Edit a motion skill in `motion-video-plugin/skills/`, then copy it to `.claude/skills/` so that both stay identical:
```bash
diff -r motion-video-plugin/skills/motion-director .claude/skills/motion-director
```

### 3. Verify official Remotion skills
```bash
npx remotion add @remotion/cli
```

## Architecture

```
User Request
  -> motion-director
  -> motion-new-video
  -> motion-brainstorming       -> Gate 1: creative-brief.md
  -> motion-scriptwriting      -> Gate 2: script.md
  -> motion-style-direction    -> Gate 3: style-direction.md
  -> motion-storyboarding      -> Gate 4: storyboard.md
  -> motion-voice-production / motion-asset-production
  -> motion-production-planning -> Gate 5: production-spec.json
  -> motion-remotion-bridge
  -> motion-video-qa
  -> motion-upload-copy        -> Gate 6: MP4 + qa-report.md + UPLOAD.md
```

A series adds one step before the first episode:

```
User Request ("series", "bersambung", "gantung", "episode N")
  -> motion-director
  -> motion-series             -> Gate S: series.md + shared style (once)
  -> motion-new-video per episode, with Gate 3 inherited from the bible
```

## Style Library

The `style-library/` is a modular visual system that separates five decisions:

1. Content intent: storytelling, technical, product demo or data explanation.
2. Style preset: visual identity and design constraints.
3. Scene archetype: information composition for an individual scene.
4. Composable asset: reusable visual parts with explicit token dependencies.
5. Renderer capability: SVG, HTML/CSS, Canvas or Three.js.

Initial catalog: five storytelling presets and five technical presets. See [style library documentation](style-library/README.md) for the complete catalog and compatibility rules.

### Project artifacts

- `.motion/style-selection.yaml`: selected preset, traits and project overrides.
- `.motion/style-direction.md`: approved visual identity and constraints.
- `.motion/style-tokens.json`: resolved semantic tokens.
- `.motion/storyboard.md`: per-scene `archetypeId`, `rendererRequirements`, `assetIds` and optional scene token overrides.
- `.motion/asset-manifest.json`: selected assets, token dependencies and renderer compatibility.

Token precedence: scene override > project override > preset token > library default.

### Renderer strategy

Remotion remains the timeline/composition engine. SVG is the default for 2D illustration, diagrams and architectural cutaways; HTML/CSS is preferred for UI and typography. Canvas and Three.js are optional capabilities, not mandatory dependencies. A style preset is not a renderer and an isometric/cutaway visual does not automatically require Three.js.

### Validation and previews

```bash
cd motion-video-plugin
npm install
npm test
npm run validate
cd examples/style-preview
npm install
npm test
npm run typecheck
npm run studio
```

The preview app includes all ten preset specimens and representative storytelling and technical compositions.

## Skill Inventory

### Workflow
- `motion-director`: entrypoint and routing.
- `motion-new-video`: end-to-end orchestrator and approval gates.
- `motion-series`: series bible, shared style and per-episode inheritance.
- `motion-revision`: downstream impact analysis.
- `motion-render-and-qa`: render and audit workflow.

### Creative
- `motion-brainstorming`: concept, audience and hook.
- `motion-scriptwriting`: narrative and TTS.
- `motion-style-direction`: select and resolve style presets.
- `motion-storyboarding`: scene-level visual blueprint.

### Production
- `motion-voice-production`: TTS and frame calibration.
- `motion-asset-production`: token-driven SVG and asset preparation.
- `motion-production-planning`: deterministic production spec.
- `motion-remotion-bridge`: Remotion implementation integration.
- `motion-video-qa`: technical and visual QA.
- `motion-upload-copy`: titles, captions, hashtags and platform settings for upload.

## Persistent Project Artifacts

`.motion/` stores the creative brief, script, style selection, resolved style direction, style tokens, storyboard, audio/asset manifests, production spec and QA report.

## Hard Gates

Every stage requires explicit human approval. Style direction is approved before storyboard creation so downstream assets and scenes use a stable visual contract.

## Official Remotion Skills

Delegate implementation and rendering to the official Remotion skills for best practices, project creation, markup, captions, maps, multimedia, Studio and rendering.
