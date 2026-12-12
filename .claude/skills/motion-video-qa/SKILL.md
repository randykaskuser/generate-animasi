---
name: motion-video-qa
description: Use when validating rendered Remotion MP4 videos, inspecting exported still frames, checking audio-visual sync, and compiling qa-report.md
---

# Motion Video QA (Verification & Delivery Gate)

Performs comprehensive technical, visual, and auditory quality assurance on the rendered Remotion video output. Ensures the deliverable is a playable, high-standard `.mp4` before final sign-off.

---

## When to Use

- After `motion-remotion-bridge` completes rendering to `out/[video-name].mp4`.
- When diagnosing defects, timing desync, or visual clipping in an existing export.

---

## The 7-Point QA Audit Checklist

### 1. File & Playability Integrity
- Check that output file exists: `test -s out/[video-name].mp4`.
- Confirm file size is greater than 0 bytes.
- Inspect container metadata via `ffprobe` (or node check):
  ```bash
  ffprobe -v error -show_entries format=duration,size,bit_rate -show_streams out/[video-name].mp4
  ```

### 2. Specification Conformance
- Compare actual output metrics against `.motion/production-spec.json`:
  - Resolution: Exactly matches expected width and height.
  - Frame Rate: Exactly matches target FPS (e.g. 30 fps).
  - Total Duration: Actual duration matches spec `totalDurationFrames / fps` within 0.05s tolerance.

### 3. Visual Still Frame Audit
- Read and visually inspect exported frames in `out/qa-stills/*.png` using Read tool:
  - **Hook Frame (e.g. frame 45):** Is headline typography high contrast? Is it free of cutoff/clipping?
  - **Climax Frame:** Are visual motion elements rendered without graphic artifacts?
  - **Closing Infographic:** Are diagrams and labels readable on phone screens?
  - **Painted AI Layers (S6) Audit:**
    - **No Flat Still Images:** Ensure the scene is not a single composite painting with a uniform CSS scale. Verify distinct multi-plane parallax between background, midground, and foreground.
    - **No Chroma Edge Fringe:** Inspect subject outlines at full resolution (e.g. `Read`) for colored green or magenta halos/fringing from incomplete keying or poor despill.
    - **Clean Transparent Alpha:** Confirm cutout edges are smooth with feathering/min-filter, without jagged rectangular fringes or background remnants.

### 4. Audio-Visual Synchronization
- When the video has captions, the caption sync check in section 5 is part of this audit.
- Verify that narration audio completes at least 6 frames before scene transitions.
- Ensure no audio cuts off abruptly or overlaps into subsequent scenes.
- When the video keeps the channel's `sound` default in `motion-video-plugin/style-library/channel-defaults.json`, compare the spec with it: music setting, cue count against `secondsPerCue`, and volumes against `cueVolumes`. Report any gap. Say plainly if the audio was not listened to.

### 4a. Narration Over the Bed
- When the video has sound effects under the narration, measure each loud section in the speech band. For the mix (`out/render-raw.mp4`) and the narration alone, run `ffmpeg -ss <s> -t <d> -i <file> -af "highpass=f=300,lowpass=f=3500,volumedetect" -f null -`. The bed is `10·log10(10^(mix/10) − 10^(narration/10))`.
- Narration should sit at least 5 dB above the bed. Lower a cue or move it into a pause when it does not. Report the numbers and say they are measured, not heard.
- Check every planned silence with `volumedetect` on the master. It should read below -70 dB.

### 4b. Camera Audit
- Run `node motion-video-plugin/scripts/check-camera-plan.mjs output/<channel-slug>/<project-slug>` and copy its result into the QA report. Any error is a defect.
- Run `node motion-video-plugin/scripts/check-render-motion.mjs <rendered.mp4> output/<channel-slug>/<project-slug> --strips <qa folder>/jumps` on the final MP4. It reads the pixels: it fails when the picture is frozen for 3 s or more, and lists every frame where the picture jumps without a planned cut (the caption band is ignored). Open the strip of each listed frame: a planned beat is fine; a figure or prop that jumps, turns or appears in one frame is a defect to fix in the scene code. Always pass the project folder, or every cut is listed. Copy the result into the QA report.
- The script measures the plan only. It cannot judge whether motion feels smooth, so say plainly if playback was not watched.

### 4b1. 3D POV Audit (spec `"staging": "pov-3d"`)
Check stills at every cut and in the middle of every camera move, using the rules in `motion-video-plugin/skills/motion-brainstorming/references/staging.md`. Each finding is a defect:
1. A seated figure sinks into its seat or floats above it, or legs stick out of a bed.
2. A shot looks straight down or straight up at figures, or a character only ever shows its profile.
3. Text stands upright on a surface, or labels overlap.
4. Texture slides across a wall or floor while the camera moves (compare two frames 10 apart).
5. A day sky is one flat colour.
6. A wall or prop sits between the camera and the subject, or a prop is cut at the frame edge.

### 4b2. Real-Scene Audit (channels with `realScene`)
- Run `node motion-video-plugin/scripts/check-real-scene.mjs output/<channel-slug>/<project-slug>` and copy its result into the QA report. Any error is a defect.
- Then judge the rendered stills yourself: does any person on screen do or carry something no real person would? Record each action and your answer. The script checks only what the script.md section claims.

### 4c. Loudness Audit
- Run `node motion-video-plugin/scripts/master-audio.mjs --check out/[video-name].mp4` and copy its result into the QA report. Any error is a defect. Every channel uses the same target, so do not compare only against an older video.

### 5. Caption Audit (when the spec has a `captions` block)
- Confirm the composition uses `NarrationCaptions` from the motion kit, with timing from `public/audio/narration-words.json`.
- **Safe area:** overlay `motion-video-plugin/style-library/safe-area-1080x1920.png` on stills of the hook, a caption, the source or fact card and every text card. Any text in the red area is a defect.
- In stills, confirm captions are readable, inside safe zones, and do not cover the focal element.
- **Caption sync against STT (required):** run `node ../../../motion-video-plugin/scripts/stt-align-words.mjs --check` from the project folder. It transcribes the final `public/audio/narration.mp3` with local faster-whisper (default; `STT_ENGINE=elevenlabs` for ElevenLabs `scribe_v1`), measures the pauses with ffmpeg, and moves each STT word start that sits in a pause (or up to 0.1 s before one) to the pause end, because whisper stretches words back into the pause before them. It compares only words STT heard; interpolated and substituted words are counted, not measured. PASS needs a word match of at least 60%, every heard word within 0.3 s, at most 3% over 0.15 s, and no caption that starts more than 0.15 s before the end of a pause (that part needs no STT, so it also catches captions taken from the same transcription). Exit 1 is a FAIL; exit 2 means the check could not run, which is not a pass. A word STT never heard (interpolated) that still starts inside a pause is not moved by re-aligning: set its start to the pause end by hand in `narration-words.json`. Copy its summary and the listed words into the QA report. A FAIL is a defect, never a "whisper artefact": re-run the script without `--check` (it re-times the words and anchors them to pauses), re-time word-tied scenes and cues, re-render, and check again. The runner repeats this check after the run and puts a FAIL at the top of the review message.
- Read `wordTiming` in `.motion/tts-report.json`. `whole-text-pause-aligned` means the times are estimated; the check above will usually fail.
- If STT cannot run (no key works), say so in the report, and do not mark caption sync PASS.
- In the final MP4, export stills about 0.12 s after the STT start of at least 10 words spread from start to end, and confirm each shows the word being spoken. Say plainly if playback was not watched.

### 5a1. Who-is-who Audit (every video with figures that are not drawn)
- List every figure shown only as a stand-in (light, banner, ship, footprints, faceless army). Each must carry its name tag from its first appearance (see `motion-storyboarding`, rule 9).
- From the stills alone, with no narration, name every figure in each scene. A figure you cannot name is a defect.
- Tags must not cover captions, cards or the docked badge in any still.

### 5a. Cover Audit (every video)
- The composition mounts one `CoverBadge` (or `SeriesBadge`) at the root. Its label is the channel's `cover.badge`, or the series label for a series episode.
- `out/cover.png` exists and is frame 30. The badge, the cover title and the hook image are readable in it and inside the centre 3:4 crop (y 240–1680). The title fits in two lines and names the story's subject.
- A missing badge or cover is a defect: Gate 6 does not pass.

### 5b. Series Audit (when the spec has a `series` block)
- **Badge:** the episode number and total in the badge match `series.episode` and `series.total`.
- **Recap (episode 2 on):** export a still of the recap shot and the previous episode's last frame. Compare them by eye and say whether they match.
- **Next card:** its title matches `series.nextTitle` and the next row of the series bible. The last episode has no next card.
- **Narration:** the narration file contains no script headings or notes. Read the last 10 words in `narration-words.json`.
- **Character rules:** check every new painted layer at full size for visible faces where faces are hidden and for real historical figures drawn as caricature faces. Report a failure as a defect; do not mark it fixed until a new still shows the fix.
- **Accidental faces:** in faceless SVG art, look at wide and small views for shapes that read as a face: two round hands side by side on a body, or a pale hole where a head path and a body path overlap with opposite winding. Draw all subpaths of one shape in the same direction.

### 5c. Final Stills
- Take the last set of stills from the final MP4 (`ffmpeg -ss <t> -i out/<video>.mp4 -frames:v 1`), not only from the bundle, after the last visual change. Tile them into one sheet with `ffmpeg -i %03d.jpg -vf tile=CxR` to compare scenes side by side.

### 6. Skill Process Audit
- List in `.motion/qa-report.md` whether each skill in `requiredRemotionSkills`, plus `motion-voice-production` when there is a voiceover, was invoked for this video.
- Also list `motion-production-planning` and `motion-remotion-bridge`. Both are always required for a new video.
- A required skill that was not invoked is a defect: invoke it, check the code against it, and fix any mismatch before Gate 6.

### 7. Defect Logging & Routing
- If any audit item fails:
  - Log specific defects with timestamps/frame numbers into `.motion/qa-report.md`.
  - Return to `motion-remotion-bridge` with targeted fix instructions.
- If all audit items pass:
  - Log status as PASSED.

---

## Deliverable & Hard Gate

Write `.motion/qa-report.md` using `templates/qa-report.template.md`.

```markdown
<HARD-GATE 6: Final Delivery Sign-Off>
Video is verified, playable, and ready for release. Invoke motion-upload-copy, then present out/[video-name].mp4 and UPLOAD.md to the user.
```
