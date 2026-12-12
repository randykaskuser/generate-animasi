# Style Library

A reusable, data-driven visual system for Remotion productions. The library separates visual identity, scene information composition, reusable assets and renderer capabilities. Do not hardcode a visual style into workflow skills or scene components.

## System model

1. **Content intent**: storytelling, technical explanation, product demonstration or data explanation.
2. **Style preset**: visual identity (palette, typography, geometry, texture, lighting, motion character and constraints).
3. **Scene archetype**: information composition for a single scene (cutaway, process flow, timeline, comparison, UI walkthrough, etc.).
4. **Composable asset**: reusable character, environment, technical, UI, data or effect component.
5. **Renderer capability**: SVG, HTML/CSS, Canvas or Three.js implementation capability.

These concepts are independent. An architectural cutaway is a style preset; a cutaway archetype describes the scene's information structure; SVG is a renderer. A preset may support multiple renderers without making them mandatory dependencies.

## Catalogs

- `catalog.json`: stable preset IDs, family, supported renderer IDs and compatible archetypes.
- `presets/<family>/<preset-id>/preset.json`: machine-readable preset contract.
- `presets/<family>/<preset-id>/style.md`: visual grammar and constraints.
- `presets/<family>/<preset-id>/color-palette.json`: semantic token overrides.
- `presets/<family>/<preset-id>/composition.md`: composition guidance.
- `scene-archetypes/`: scene information composition contracts.
- `components/asset-catalog.json`: reusable asset metadata and dependencies.
- `renderers/catalog.json`: renderer capabilities and supported source formats.
- `default-tokens.json`: library-wide semantic token defaults.
- `tokens/required-tokens.json`: minimum cross-style token contract.
- `schemas/`: JSON Schema contracts for presets, tokens, archetypes and assets.
- `previews/<preset-id>.svg`: representative visual specimens for each preset.

## Initial preset catalog

### Storytelling (S1–S6)

| Code | ID | Visual language | Typical use |
|---|---|---|---|
| **S1** | `faceless-2d-cutout` | Modular faceless characters, organic outlines, layered 2D environments | Human stories, education, history |
| **S2** | `watercolor-flat` | Soft washes, organic edges, atmospheric backgrounds | Reflective and warm narrative |
| **S3** | `night-cinematic` | Motivated lighting, deep shadows, atmospheric depth | Dramatic or reflective moments |
| **S4** | `paper-collage` | Layered paper shapes, torn edges, tactile texture | Artistic editorial storytelling |
| **S5** | `minimal-line` | Sparse linework, restrained fills, negative space | Simple concepts and focused messages |
| **S6** | `painted-ai-layers` | Rich hand-painted storybook illustrations from an image model (gouache/watercolor/acrylic), animated via Remotion multi-plane parallax camera & atmospheric overlays | Hand-painted characters & scenes separated into depth planes (backdrop plate ~0.55, midground creature/subject ~0.92, foreground subject ~1.25) keyed with green/magenta chroma. |

### Technical (T1–T5)

| Code | ID | Visual language | Typical use |
|---|---|---|---|
| **T1** | `clean-motion-graphics` | Geometric shapes, connectors, icons and labels | Process and system explanation |
| **T2** | `blueprint-engineering` | Grids, construction lines, dimensions and annotations | Engineering and technical structure |
| **T3** | `ui-product-demo` | Interface panels, cursor states and focus highlights | Software walkthroughs |
| **T4** | `data-visualization` | Charts, scales, legends and staged data reveals | Metrics, benchmarks and analytics |
| **T5** | `architectural-cutaway` | 2D vector building sections, interior layers and callouts | Buildings, rooms and construction systems |

## Scene archetypes

Initial archetypes: `establishing-shot`, `close-up-detail`, `cutaway`, `exploded-view`, `process-flow`, `timeline`, `comparison`, `split-screen`, `data-reveal`, `ui-walkthrough`, `kinetic-interlude`.

A preset's `compatibleArchetypes` is an explicit allow-list. Compatibility is many-to-many; do not assume every archetype works with every preset.

## Token resolution

Precedence (highest wins): scene override > project override > preset token > library default.

Use semantic token names, not raw renderer-specific styles. Unknown override keys and missing required tokens must be reported. Character-, data-, lighting- and texture-specific tokens are optional unless required by the selected preset.

## Renderer strategy

- **SVG**: primary for vector illustration, diagrams, blueprint and architectural cutaway.
- **HTML/CSS**: UI, typography, panels and interaction overlays.
- **Canvas**: optional procedural effects, particles and texture-heavy visuals.
- **Three.js**: optional 3D geometry, spatial camera and lighting.

Remotion remains the timeline and composition engine. A renderer listed in metadata is a capability declaration, not proof that a production adapter or dependency is installed. The initial preview app intentionally uses SVG and HTML/CSS only.

## Validation and preview

From repository root:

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

Render the overview and both representative demos with `npm run render:overview` and `npm run render:demos`.

### Preview Renders

- **Style Library Overview:** `../../docs/style-library-preview-renders/style-library-overview.gif`
- **Storytelling Demo:** `../../docs/style-library-preview-renders/storytelling-demo.gif`
- **Technical Demo:** `../../docs/style-library-preview-renders/technical-demo.gif`

![Style Library Overview](../../docs/style-library-preview-renders/style-library-overview.gif)

## Adding a preset

1. Add a stable ID and preset entry to `catalog.json`.
2. Add `preset.json`, `style.md`, `color-palette.json` and `composition.md`.
3. Declare required semantic tokens, compatible archetypes and renderer capabilities.
4. Add a representative SVG specimen in `previews/` and mirror it to the preview app's `public/previews/`.
5. Validate the preset and render at least one representative scene.
6. Update style-direction guidance and evaluation cases if the workflow changes.

## Non-goals

- The library does not mandate Three.js or replace Remotion.
- A preset is not a scene template and must not dictate identical composition across scenes.
- A metadata-only asset catalog entry is not finished production artwork.
- References are inspiration, not tracing targets. Do not reproduce a source image's distinctive layout, typography or exact palette arrangement.
