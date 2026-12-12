# Painted AI Layers

**ID:** `painted-ai-layers` (S6)
**Family:** storytelling
**Visual intent:** Rich hand-painted storybook illustrations (gouache, watercolor, acrylic) generated with an image model and animated in Remotion via moving camera and atmospheric overlays.
**Reference productions:** none in this channel yet.

## Visual grammar

- **Texture & Lighting:** Rich gouache/watercolor texture with visible brush strokes. Can range from luminous warm daytime/golden sun to deep midnight teal with neon glow or dark cinematic low-key with embers (a siege at night).
- **Multi-Plane Layer Architecture (Parallax Depth):**
  - *Backdrop Plate (Depth ~0.55):* Scenery plate (9:16) with NO characters, animated with slow depth lag.
  - *Midground Plate (Depth ~0.90–1.0):* Primary environment creature/prop or sitting character, anchored in the world with gentle breathing (`scale: 1 1.01`) or SVG water displacement (`Ripple`).
  - *Foreground Plate (Depth ~1.20–1.30):* Moving or leaping subject with faster parallax travel and subtle rotational sway.
  - *Atmospheric Overlays:* Golden sun dust, fireflies, drifting fog, or embers rendered in between or over the depth planes.
- **Chroma Keying Rules:**
  - *Chroma Green (`#00FF00`):* Used for warm, red, or brown characters.
  - *Chroma Magenta (`#FF00FF`):* Mandatory for green, olive, or yellow-green subjects (reptiles, crocodiles, leaves, moss) to prevent color loss.
  - Run `python3 key-chroma.py <in> <out> --color [green|magenta]`.
- **Typography:** Storybook text integrated directly onto open areas of the composition with soft word-by-word highlight glow when spoken, preserving the illustrated book aesthetic.

## Motion

- **Parallax Navigation:** Virtual camera (`Camera.tsx` / `PaintedStage.tsx`) drives all layers simultaneously through `World` with distinct `depth` factors. Pan and zoom create physical spatial depth between foreground, subject, and background.
- **Easing:** Always smooth sine/bezier easing (`Easing.bezier(0.33, 0, 0.67, 1)`). Shake only for impacts or shockwaves, never on calm moments.

## Implementation

- Components: `motion-kit/series/PaintedStage.tsx` (`World`, `Paint`, `Backdrop`, `Ripple`) and `motion-kit/series/PaintedEffects.tsx` (`Atmosphere`, `Rain`, `Flash`, `Glow`, `Embers`, `Shaker`).
- Images: `motion-asset-production`, AI raster layers route.
- Colour per scene comes from light states in `style-tokens.json`, not from scene code.

## Constraints

- Do not copy a reference video's character designs, framing or title treatment.
- Keep a fixed description line per recurring character so episodes match.
- An image that breaks a character rule (a visible face where faces are hidden, a caricature of a real figure) is regenerated or cut. It is never shipped with a note.
