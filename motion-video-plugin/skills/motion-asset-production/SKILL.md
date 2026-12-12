---
name: motion-asset-production
description: Use when discovering, creating, or validating visual assets (SVG, PNG, color tokens, icons) and generating asset-manifest.json
---

# Motion Asset Production (Visual Assets & Vector Curation)

Prepares and validates visual assets required by the approved storyboard and style direction.

## Inputs

- Approved `.motion/storyboard.md`
- `.motion/style-direction.md`
- `.motion/style-tokens.json`
- Selected preset character and asset rules

## Directorial Rules

1. **Vector-first:** Prefer layered SVG or React SVG for crisp scaling.
2. **Token-driven:** Consume semantic tokens from `.motion/style-tokens.json`. Do not introduce arbitrary hex colors, font names, outline widths or spacing values in individual assets.
3. **Reusable assets:** Prefer parameterized components and named variants over duplicated assets.
4. **Character rigging:** For articulated characters, expose named groups and explicit pivot points; respect the preset's character invariants.
5. **Asset directory:** Store local assets in `public/assets/` and reference via `staticFile("assets/...")`.
6. **Self-contained SVG:** Include explicit viewBox and stable IDs. Avoid embedded raster data unless justified.
7. **Reference discipline:** Do not trace reference images. Follow the approved style direction and documented original deviations.


## Asset catalog and renderer compatibility

Read `style-library/components/asset-catalog.json` and `style-library/renderers/catalog.json` before creating assets. Reuse a catalog asset when its purpose and renderer compatibility fit the storyboard. For each selected asset, validate every token dependency against resolved style tokens and ensure the selected renderer is included in the asset's `supportedRenderers`.

The asset manifest must preserve stable asset IDs, token dependencies and renderer compatibility. New assets must declare their category, source format, purpose, supported renderers and token dependencies before implementation. Do not claim metadata-only catalog entries are finished artwork; add a source file and representative preview before treating them as production-ready.

Renderer rules:
- SVG: default for vector illustration, diagrams, blueprint and architectural cutaway.
- HTML/CSS: UI, typography, cards and interaction overlays.
- Canvas: optional procedural effects and particles.
- Three.js: only when actual 3D geometry, spatial camera or lighting is required.

## AI raster layers (`painted-ai-layers`)

Use this route when the style is `painted-ai-layers` or the user asks for images from an image model.

1. **Check the routes first.** Generate one test image before planning the rest. Report which models worked. If a route answers with a policy or terms-of-service error, stop and ask the user before using it again. If every route fails, stop and tell the user; do not switch to vector art silently.
2. **Generate** from the project folder:
   ```bash
   node ../../../motion-video-plugin/scripts/generate-omniroute-image.mjs public/images/raw/bg-biara.png "<scene>" --style scripts/image-style-bg.txt
   ```
   The script tries each model in `IMAGE_MODELS` (comma separated) or its default list. The default list holds only routes the user approved: `antigravity/gemini-3.1-flash-image` first (approved 26 Nov 2026, when OpenRouter ran out of credits), then the OpenRouter Gemini routes. Keep the style files in `scripts/`.
3. **Backgrounds** fill the whole 9:16 canvas with NO animals, NO characters, NO text. Save as PNG or JPEG in `public/images/layers/bg-*.png`.
4. **Characters and props** must be isolated on flat solid chroma backgrounds:
   - Use **Chroma Green (`#00FF00`)** for warm, red, or brown subjects (e.g. human robes, mouse deer/kancil, wooden props).
   - Use **Chroma Magenta (`#FF00FF`)** for green, olive, or yellow-green subjects (e.g. crocodiles/buaya, frogs, snakes, moss, leaves/foliage) so green details are never keyed away.
   - Run the universal keyer with automated despill:
     ```bash
     python3 ../../../motion-video-plugin/scripts/key-chroma.py public/images/raw/lay-x.png public/images/layers/lay-x.png --color green
     # or for reptilian/green subjects:
     python3 ../../../motion-video-plugin/scripts/key-chroma.py public/images/raw/lay-x.png public/images/layers/lay-x.png --color magenta
     ```
5. **Check every layer at full size** against the character rules: hidden faces where required, no text, no colored fringe/halos. Regenerate a failing layer. If it still fails, cut the shot or redesign it, and say so in the QA report.
6. **Record** each layer in the manifest with `assetId` (`painted-backdrop-plate` or `painted-cutout-layer`), the prompt, the model that made it, and `reusedFrom` for layers copied from another episode.

## Deliverable

Write `.motion/asset-manifest.json` with asset IDs, paths, types, purpose, token dependencies and optional rig/pivot metadata.

## Next Step Handoff

Proceed to production planning after assets are prepared and validated.
