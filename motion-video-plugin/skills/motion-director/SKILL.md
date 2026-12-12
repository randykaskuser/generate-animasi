---
name: motion-director
description: Use when starting any animated video, explainer, or Remotion motion graphics production task to orchestrate workflows and enforce quality gates
---

# Motion Director

The entrypoint for motion video production. Preserve the required creative approvals and route new video requests through the style-aware production pipeline.

## Golden Law

Never write Remotion code, scaffold scenes or render video before the required creative and pre-production gates are approved.

## Routing

| User situation | Action |
|---|---|
| New video from idea/topic | Invoke `motion-new-video` |
| Series, parts, episodes, "bersambung", "gantung", or the next episode of a series | Invoke `motion-series` first; it runs `motion-new-video` per episode |
| Existing video revision | Invoke `motion-revision` |
| Render and audit | Invoke `motion-render-and-qa` |
| Upload text for a finished video | Invoke `motion-upload-copy` |

## Directorial Rules

1. Remotion remains the mandatory production engine unless explicitly changed by the user.
2. Delegate implementation to official Remotion skills.
3. Never bypass an approval gate.
4. Persist decisions in project `.motion/` artifacts.
5. New-video workflow must invoke `motion-style-direction` after script approval and before storyboarding.
6. Use style presets and semantic tokens; do not hardcode visual identity in scene components.
7. Final delivery requires a rendered MP4, inspected QA stills and `UPLOAD.md`.
8. Channel defaults live in `motion-video-plugin/style-library/channel-defaults.json`: formula, motion package, style, sound, camera and humor. They are the recommendation at every choice. Staging is the exception: there is no default. The agent picks `stage-2d` or `pov-3d` per video from the idea and the reference (`motion-video-plugin/skills/motion-brainstorming/references/staging.md`), and the user decides at Gate 1.
9. A channel with no entry in `channel-defaults.json` gets one before its first Gate 1, copied from the existing channel the user names as its base (see `motion-brainstorming`, New channel). Never produce a video for a channel without an entry.
10. A series episode inherits style, characters, sound, recap and ending from its series bible (`output/<channel-slug>/series-<series-slug>/series.md`). Do not ask about them again; the bible wins over channel defaults, and the user's explicit choice wins over the bible.
11. When the user says "approve all" or "setujui semua", that is their approval of the gates they named. Fill every choice they left open with the channel default, without another question, and record it in `.motion/`. It does not skip source checks, QA or the formula's review rules. If the channel is unknown, ask for it first.
