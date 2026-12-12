# Faceless 2D Cutout

**ID:** `faceless-2d-cutout`  
**Status:** Stable starter preset  
**Visual intent:** Human, approachable narrative illustration with simple puppet-like characters and layered environments.

## Visual grammar

- Characters use simplified geometric silhouettes, rounded joints and readable body language.
- Faces are intentionally blank: no eyes, eyebrows, nose, mouth or facial marks. Emotion is communicated through posture, spacing, gesture, head angle, lighting and staging.
- Use organic dark outlines with consistent visual weight. Avoid overly perfect CAD-like geometry.
- Prefer restrained, earthy or context-specific palettes. Palette values live in `color-palette.json` and can be overridden per project.
- Use flat fills with selective soft shading. Texture is optional and must remain subtle.
- Backgrounds use distinct planes and atmospheric separation. Depth must support the story, not become decoration.

## Composition

Do not default to centered characters or a fixed title card. Choose framing per scene:
- Establishing wide shot for location and context.
- Medium shot for group interactions.
- Close-up/detail shot for a meaningful object or gesture.
- Cutaway or cross-section for unseen spaces.
- Negative-space composition for narration or a key statement.
- Editorial typography scene for citations, facts or transitions.

## Character rules

- Keep head/body/limb proportions consistent within a production.
- Use a reusable character construction system; costume, body shape and props distinguish roles.
- No facial features, including tiny decorative dots.
- Character identity must remain recognizable through silhouette, clothing, accessories and movement.

## Motion

- Use cutout-puppet articulation with pivot points at shoulders, elbows, hips, knees and neck.
- Prefer restrained secondary motion: body bob, cloth sway, small head tilt and weight shifts.
- Walking must show alternating limbs and believable contact/weight transfer.
- Avoid continuous idle motion on every object. Motion should direct attention.

## Implementation

- Preferred source format: layered SVG or React SVG components.
- Keep body parts as independent named groups when animation is required.
- Expose palette, outline width, proportions and motion parameters as props/tokens.
- Remotion owns frame timing and rendering. Do not assume a Three.js runtime.

## Characters

- **Ordinary people:** always drawn when they act in the story, with the faceless rig. A head is a plain circle. Never swap them for objects (a ledger, a bag, a sandal): the scene then feels empty.
- **Real historical figures:** follow the channel profile. In `sejarah-nusantara` a ruler or national hero is never a caricature face; show them by clothing and a title card or `NameTag`.
- **Use a physical trait** (height, build, clothing, headwear) only when the script's source table records where it comes from. An infographic is not a source. Keep traits dignified, never a caricature.
- Check wide shots for shapes that read as a face, such as two round hands side by side on a body. Use sleeves or move the hands.
