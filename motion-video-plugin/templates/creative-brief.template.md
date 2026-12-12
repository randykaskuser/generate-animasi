# Creative Brief: {{TITLE}}

## 1. Project Specifications
- **Channel:** {{CHANNEL_NAME}} (`output/{{CHANNEL_SLUG}}/`)
- **Topic:** {{TOPIC}}
- **Formula:** {{FORMULA_AND_VARIANT}} (default from `style-library/channel-defaults.json`)
- **Core conflict / misconception:** {{ENEMY_OR_MISCONCEPTION}}
- **Target audience:** {{AUDIENCE}}
- **Platform:** {{PLATFORM}}
- **Aspect ratio:** {{ASPECT_RATIO}} (e.g. `9:16` Portrait or `16:9` Landscape)
- **Resolution:** {{RESOLUTION}} (Default `9:16`: `1080x1920`; Default `16:9`: `1920x1080`)
- **Safe zones:** {{SAFE_ZONES}} (Default `9:16`: `top >= 220px, bottom >= 320px, side >= 40px`)
- **Target duration:** {{DURATION_SECONDS}} seconds (~{{TOTAL_FRAMES}} frames @ {{FPS}}fps)
- **Voiceover:** {{HAS_VOICEOVER}}
- **Target TTS WPM:** {{TARGET_WPM}}
- **Burned-in captions:** {{HAS_CAPTIONS}}

## 2. Narrative Hook
- **Hook archetype:** {{HOOK_ARCHETYPE}}
- **Opening line:** {{HEADLINE_TEXT}}
- **Visual opportunity:** {{VISUAL_STUNT}}
- **Curiosity anchor:** {{CURIOSITY_QUESTION}}

## 3. Visual & Motion Intent (not final style selection)
- **Desired mood:** {{MOOD}}
- **Staging:** `{{STAGING}}` (`stage-2d` | `pov-3d`), because {{STAGING_REASON}}
- **Motion package:** `{{MOTION_PACKAGE_ID}}` (`calm-documentary` | `explorer-2-5d` | `dramatic-cinematic` | `clean-technical`)
- **Preferred camera presets:** `{{CAMERA_PRESET_IDS}}` (`static-locked`, `slow-push-in`, `focus-dive`, `parallax-2-5d`, `seismic-handheld`)
- **Preferred object motion presets:** `{{OBJECT_MOTION_PRESET_IDS}}` (`spring-pop`, `staggered-cascade`, `puppet-sway`, `kinetic-whip`, `pulse-ripple`)
- **Sound:** {{SOUND_RULE}} (default from `style-library/channel-defaults.json`)
- **Visual references:** {{REFERENCES}}
- **Must preserve:** {{IDENTITY_CONSTRAINTS}}
- **Must avoid:** {{VISUAL_ANTI_GOALS}}

Style preset selection and token values are resolved separately in `.motion/style-selection.yaml`, `.motion/style-direction.md`, and `.motion/style-tokens.json`.

## 4. Sign-Off
- **Status:** {{STATUS}}
- **Date:** {{DATE}}
