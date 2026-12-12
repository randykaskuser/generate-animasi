---
name: motion-render-and-qa
description: Use when rendering an existing Remotion motion video, exporting MP4 and QA stills, and performing automated visual/audio quality audits
---

# Motion Render & QA Workflow

Coordinates deterministic rendering of the final `.mp4` video, exports keyframe stills, audits technical metrics against `production-spec.json`, and compiles a comprehensive QA report.

---

## When to Use

- When code implementation is complete and the video is ready to be exported to disk.
- When verifying whether an existing project conforms to its production specification.

---

## Workflow Steps

1. **Verify Prerequisites:**
   - Confirm `.motion/production-spec.json` exists.
   - Confirm Remotion CLI is available (`npx remotion --version`).
   - **Hard gate:** run `node motion-video-plugin/scripts/check-camera-plan.mjs output/<channel-slug>/<project-slug>`. Do not render while it prints any error: fix the spec or the code first. It checks camera, depth and storybook texture, including that `src/` mounts `TextureProvider`. For `"staging": "pov-3d"` it checks the 3D shot rules instead of the 2D pan and depth targets. A look the user chose (flat, static) goes in `textureOverride` or `cameraOverride`, never a skipped check. hemat-air and berbagi-kapur (Dec 2026) skipped it and shipped flat next to textured videos.

2. **Trigger Delegated Rendering:**
   - Delegate rendering to `motion-remotion-bridge` which calls the official `remotion-render` skill:
     ```bash
     npx remotion render [composition-id] out/[video-name].mp4
     ```
   - Export keyframe stills for automated QA:
     ```bash
     npx remotion render [composition-id] out/qa-stills --frames=[key_frames] --image-format=png
     ```

3. **Execute Quality Audit:**
   - Invoke `motion-video-qa` to:
     - Check `.mp4` file existence, file size (> 0 MB), and playback readiness.
     - Verify frame count, duration, FPS, and resolution against `production-spec.json`.
     - Inspect exported still frames for contrast, clipping, and readability.
     - Check audio-visual synchronization across scene transitions.
     - Check the badge and `out/cover.png` (cover audit).

4. **Compile Report & Delivery Gate:**
   - Write `.motion/qa-report.md`.
   - If defects found: Return defect list to `motion-remotion-bridge` for code adjustment.
   - If all checks pass: Invoke `motion-upload-copy` to write `UPLOAD.md`, then present delivery sign-off `<HARD-GATE 6>` to user with links to `out/[video-name].mp4` and `UPLOAD.md`.
