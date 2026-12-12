---
name: motion-revision
description: Use when revising an existing motion video project, analyzing downstream impact and re-running only affected production stages
---

# Motion Revision Workflow

Performs downstream impact analysis on user feedback, invalidates only affected artifacts in `.motion/`, and selectively executes relevant skills without restarting the entire production pipeline.

---

## When to Use

- User asks to tweak a hook, change narration, modify scene colors, adjust aspect ratio, or fix an animation defect in an existing video project.

---

## Downstream Invalidation Matrix

Read the existing `.motion/` artifacts and identify the earliest point of change:

| Change Category | Earliest Invalidation Point | Downstream Path to Re-execute | Unaffected Stages (DO NOT RE-RUN) |
| :--- | :--- | :--- | :--- |
| **Hook Revision** | `.motion/creative-brief.md` (Hook section) | `motion-brainstorming` (Hook only) ➔ `motion-scriptwriting` (Scene 1) ➔ `motion-voice-production` (Scene 1) ➔ `motion-remotion-bridge` (Scene 1) ➔ `motion-video-qa` | Scenes 2–N storyboards, script, style tokens, and assets |
| **Narration Tweak** | `.motion/script.md` | `motion-scriptwriting` ➔ `motion-voice-production` ➔ `motion-production-planning` ➔ `motion-remotion-bridge` ➔ `motion-video-qa` | `creative-brief.md`, `style-direction.md`, `storyboard.md`, `asset-manifest.json` |
| **Style / Palette / Preset Revision** | `.motion/style-selection.yaml` | `motion-style-direction` ➔ `motion-asset-production` / `motion-storyboarding` ➔ `motion-production-planning` ➔ `motion-remotion-bridge` ➔ `motion-video-qa` | `creative-brief.md`, `script.md`, `audio-manifest.json` |
| **Visual / Layout Tweak** | `.motion/storyboard.md` | `motion-storyboarding` ➔ `motion-production-planning` ➔ `motion-remotion-bridge` ➔ `motion-video-qa` | `creative-brief.md`, `script.md`, `style-direction.md`, `audio-manifest.json` |
| **Aspect Ratio Change** | `.motion/creative-brief.md` | `motion-storyboarding` (Re-layout) ➔ `motion-production-planning` ➔ `motion-remotion-bridge` ➔ `motion-video-qa` | `script.md`, TTS audio files |
| **Code / Animation Bug** | Remotion code (`src/scenes/*.tsx`) | `motion-remotion-bridge` ➔ `motion-video-qa` | All creative and pre-production artifacts |
| **Series Bible Change** (episode title, split, shared style) | `output/<channel-slug>/series-<series-slug>/series.md` | `motion-series` ➔ the affected episodes only: the previous episode's next card and `UPLOAD.md`, the next episode's recap, and every episode using a changed shared style file ➔ `motion-video-qa` | Episodes the change does not touch |

---

## Revision Protocol

1. Read current `.motion/production-spec.json` and relevant `.motion/*.md` files.
2. Determine affected stages using the matrix above.
3. State the impact analysis to the user in 2 lines:
   *"Changes detected in [Stage]. Re-running [Affected Skills], keeping [Unaffected Skills] intact."*
4. Apply edits to the invalidated artifact.
5. Seek user sign-off at the corresponding Hard Gate before executing downstream updates.
6. Re-render and re-verify through `motion-video-qa`.
