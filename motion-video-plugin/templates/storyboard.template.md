# Storyboard: {{TITLE}}

## Project Style Contract
- **Preset ID:** {{STYLE_PRESET_ID}}
- **Resolved direction:** `.motion/style-direction.md`
- **Resolved tokens:** `.motion/style-tokens.json`
- **Reference deviations:** {{REFERENCE_DEVIATIONS}}

## Scene Breakdown

For each scene, choose a composition archetype based on narrative intent. Do not reuse a fixed layout automatically.

### Scene {{SCENE_NUMBER}}: {{SCENE_NAME}}
- **Frame range:** {{START_FRAME}}–{{END_FRAME}}
- **archetypeId:** `{{REGISTERED_ARCHETYPE_ID}}` (must be compatible with the selected preset)
- **rendererRequirements:** `{{SVG_HTML_CSS_CANVAS_OR_THREEJS}}` (must be supported by preset, archetype and assets)
- **assetIds:** `{{REUSABLE_ASSET_IDS}}` (or mark a new asset requirement explicitly)
- **Composition intent:** {{COMPOSITION_INTENT}}
- **Focal point:** {{FOCAL_POINT}}
- **Environment and subject arrangement:** {{ARRANGEMENT}}
- **Depth layers (only when useful):** {{BACKGROUND_MIDGROUND_FOREGROUND}}
- **cameraPreset:** `{{CAMERA_PRESET_ID}}` (`static-locked` | `slow-push-in` | `focus-dive` | `parallax-2-5d` | `seismic-handheld`)
- **objectMotionPresets:** `{{OBJECT_MOTION_PRESET_IDS}}` (`spring-pop`, `staggered-cascade`, `puppet-sway`, `kinetic-whip`, `pulse-ripple`)
- **Shots:**
  1. {{SHOT_AND_CAMERA_MOVE}}
  2. {{NEXT_SHOT_AND_CAMERA_MOVE}}
- **cameraKeys:** `{{AT_CX_CY_ZOOM_LIST}}` (at least 2)
- **focusPulls:** {{FOCUS_PULLS_OR_NONE}}
- **staticReason:** {{ONLY_IF_THE_CAMERA_STAYS_STILL}}
- **Transition:** {{CAMERA_MOVE_INTO_NEXT_SCENE_OR_REASON_FOR_PLAIN_FADE}}
- **tokenOverrides (if any):** {{SCENE_TOKEN_OVERRIDES}}
- **Assets / rig requirements:** {{ASSET_NEEDS}}
- **Animation notes:** {{MOTION_NOTES}}

## Composition Variation Audit
Across consecutive scenes, identify at least two dimensions that change (shot scale, focal position, camera angle, depth arrangement, dominant shape, negative space or transition direction), unless continuity is intentional.

## Audio
- **Rule:** {{SOUND_RULE}}
- **Music / ambient:** {{MUSIC_OR_AMBIENT}}
- **Planned cues:** {{SFX_CUES_BY_OBJECT_OR_ACTION}}

## Motion & Timing
- **Frame rate:** {{FPS}}
- **Easing / motion tokens:** Read from `.motion/style-tokens.json`.
- **Safe zones:** Read from approved creative brief.
