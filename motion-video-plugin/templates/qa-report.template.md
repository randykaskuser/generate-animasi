# Remotion Video QA Report: {{TITLE}}

## 1. Render Output Verification
- **Output File:** `{{OUTPUT_PATH}}`
- **File Exists & Size:** {{FILE_SIZE_MB}} MB (> 0 MB)
- **Status:** {{STATUS}} (PASS / FAIL)

## 2. Technical Conformance
| Metric | Expected (production-spec) | Actual (Rendered Output) | Verdict |
| :--- | :--- | :--- | :--- |
| **Resolution** | {{EXPECTED_RES}} | {{ACTUAL_RES}} | {{RES_VERDICT}} |
| **FPS** | {{EXPECTED_FPS}} | {{ACTUAL_FPS}} | {{FPS_VERDICT}} |
| **Total Frames** | {{EXPECTED_FRAMES}} | {{ACTUAL_FRAMES}} | {{FRAMES_VERDICT}} |
| **Duration (s)** | {{EXPECTED_DURATION}}s | {{ACTUAL_DURATION}}s | {{DURATION_VERDICT}} |

## 3. Audio-Visual Synchronization
- **Audio Overlap / Cutoff:** {{AUDIO_DESYNC_DETECTED}} (None detected / Defect found)
- **Speech vs Scene Boundaries:** Audio completes before scene transition begins.

- **Captions:** {{CAPTION_AUDIT}} (`NarrationCaptions`, safe zones; or not applicable)
- **Caption sync vs STT:** {{CAPTION_SYNC}} (`stt-align-words.mjs --check`: match %, max and mean drift, worst word, PASS/FAIL; `wordTiming` from `tts-report.json`)

- **Camera plan:** {{CAMERA_CHECK_RESULT}} (`check-camera-plan.mjs`, run before render and pasted here: keys, real moves, seconds per move, biggest pan, peak pan speed, focus pulls, joke beats, depth planes, texture surfaces and TextureProvider in src; any error = FAIL)

- **Loudness:** {{LOUDNESS_RESULT}} (`master-audio.mjs --check`: target -14 LUFS, true peak at most -1 dB)

## 4. Skill Process Audit
| Skill | Invoked for this video | Notes |
| :--- | :--- | :--- |
| `{{REQUIRED_SKILL}}` | {{SKILL_INVOKED}} | {{SKILL_NOTES}} |

## 5. Visual Inspection of Key Stills
| Frame # | Scene | Visual Checks (Contrast, Clipping, Esthetics) | Status |
| :--- | :--- | :--- | :--- |
| `{{FRAME_1}}` | Hook | High contrast headline, no text cutoff | PASS |
| `{{FRAME_2}}` | Scene 2 | Fluid motion elements visible, clean gradient | PASS |

## 6. Final Recommendation
- **Verdict:** READY FOR DELIVERY (or DEFECTS IDENTIFIED)
- **Remediation Steps (if failed):** {{REMEDIATION_NOTES}}
