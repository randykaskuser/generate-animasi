# Visual Design Principles

## 1. Consistency without repetition

Keep identity-level properties stable (character grammar, outline logic, palette roles, typography family and motion character). Vary shot size, camera angle, negative space, focal placement and visual metaphor to serve each scene.

## 2. Originality and reference handling

- Extract abstract qualities from references: shape language, density, contrast, material, pacing and mood.
- Do not copy a reference's exact composition, title treatment, character poses, iconography or distinctive color arrangement.
- Every storyboard must propose its own visual hierarchy and scene blocking.
- When a reference is supplied, document at least three deliberate deviations.

## 3. Semantic tokens, not hardcoded styling

Use semantic names such as `color.background.primary`, `color.accent.primary`, `color.character.outline`, `type.family.display`, and `color.surface.panel`. Scene components consume resolved tokens through props or a theme object. Do not scatter raw hex values, font names, stroke widths or timing constants through scene files.

## 4. Scene composition is contextual

Select a composition archetype per scene (establishing, wide, medium, close-up, over-shoulder, silhouette, split-space, cutaway, detail, typographic interlude). Avoid a fixed title location or fixed three-layer layout when story intent requires something else.

## 5. Accessibility and mobile legibility

- Preserve strong foreground/background contrast.
- Keep essential text inside platform-safe zones.
- Validate at actual 9:16 output size, not only in a desktop preview.
- Avoid conveying meaning through color alone.

## 6. Animation discipline

All animation remains deterministic and frame-driven under Remotion. Define reusable motion tokens (durations, easing, amplitude) and allow scene-specific overrides. Do not introduce CSS keyframes or CSS transitions.
