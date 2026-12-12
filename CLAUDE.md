# The Architales & Negeri Dongeng — Workspace Guidelines & Agent Harness

Repository produksi video animasi dua channel, The Architales (arsitektur, rekayasa, sejarah bangunan) dan Negeri Dongeng (kisah hidup sehari-hari), format vertikal (1080x1920 9:16 Shorts / TikTok / Reels @ 30 FPS) berbasis Remotion, React, dan Dual-Engine AI TTS (powered by Hybrid Harness Engineering + `ai-memory`). Sistem produksi (gate, style library, motion-kit, skill) mengikuti repo Animation Video; niche dan channel milik repo ini sendiri.

## Startup Workflow

Before writing code or producing a video:

1. **Confirm working directory** with `pwd`
2. **Read this file** completely
3. **Check `ai-memory` context & handoffs**: Review the injected `ai-memory` startup brief, claim any pending cross-agent handoff, or search `ai-memory` MCP tools for prior architectural decisions, channel voice/style notes, failed approaches, and open questions
4. **Read `feature_list.json`** (`active_context` + `features`) to see the portable cross-machine checkpoint (`current_feature_id`, `summary`, `blockers`, `next_step`) and feature verification statuses
5. **Run `./init.sh`** to verify the style library and plugin tests are healthy
6. **Review recent commits** with `git log --oneline -5`

If baseline verification (`./init.sh`) is failing, repair that first before adding new scope.

## Working Rules

- **One feature at a time**: Pick the active feature/video task in `feature_list.json` (`active_context.current_feature_id` or the next unfinished feature)
- **Verification required**: Don't claim done without running verification commands (`./init.sh`, plus `npx tsc --noEmit` inside the active video project)
- **Update feature state & `active_context`**: Before ending session, update `feature_list.json` (`features` status/evidence AND `active_context` summary/blockers/next_step so git-pulling on another PC preserves handoff state)
- **Memory & handoff via `ai-memory`**: Do NOT create separate `progress.md`, `claude-progress.md`, or `session-handoff.md` files in the repository; detailed session observations are captured automatically by `ai-memory` lifecycle hooks, while `feature_list.json#active_context` carries the lightweight git-tracked checkpoint across machines
- **Stay in scope**: Don't modify files unrelated to the current feature or video channel
- **Leave clean state**: Next session must be able to run `./init.sh` immediately

## Hard Constraint — Never Test ElevenLabs Keys Directly

Datacenter IPs trigger `401 detected_unusual_activity` on ElevenLabs free-tier and lock the account for hours. Any TTS test MUST route through OmniRoute, which applies the key's 1-to-1 Webshare proxy automatically.

**The OmniRoute endpoint depends on where you are running:**

| Location | `OMNIROUTE_BASE_URL` to use |
|---|---|
| Inside Proxmox CT 107 (loopback) | `http://127.0.0.1:20128` |
| Mac / Windows / Linux automation (anywhere outside CT 107) | Cloudflare public tunnel: `https://omniroute.lapakai.my.id` |

**Do NOT hardcode the URL.** Read `OMNIROUTE_BASE_URL` from `.env.local` at the repo root (git-ignored, synced via `./motion-video-plugin/scripts/sync-omniroute-env.sh`). Never override it in the shell with `127.0.0.1:20128` just because an older note mentioned that value — that address only resolves inside CT 107 and silently fails everywhere else (HTTP 000, connect refused).

If `.env.local` is missing or `OMNIROUTE_BASE_URL` is empty on this machine, run the sync script before proceeding — do not guess a URL.

**Forbidden:** bare `curl https://api.elevenlabs.io/...`, direct `fetch` from any script, running `voice_server.py` or `generate-omniroute-tts.mjs` without `OMNIROUTE_BASE_URL` set to the correct endpoint for this host.

**Only exception: Randy's premium key.** `ELEVENLABS_PREMIUM_API_KEY` holds Randy's own paid ElevenLabs account, and only that key may go to `api.elevenlabs.io` directly, through `generate-omniroute-tts.mjs` (`TTS_PROVIDER=elevenlabs` tries it first; the default `omniroute` keeps it as OmniRoute's backup). Be sure a key is the premium one before any direct call: never put a free or harvested key in `ELEVENLABS_PREMIUM_API_KEY`, never send `ELEVENLABS_API_KEY*` keys direct, and if unsure, don't call.

**Allowed test paths and the full rule set:** `~/.claude/skills/omniroute-sync-keys/SKILL.md` (canonical reference, see the top-of-file warning block).

## Required Artifacts

- `feature_list.json` — Feature/video backlog (`features`) + portable cross-machine checkpoint (`active_context`) + verification evidence tracker (repo source of truth)
- `init.sh` — Standard startup and verification entrypoint
- `ai-memory` — Persistent git-backed markdown wiki memory & claim-once cross-agent handoff engine (managed via lifecycle hooks + MCP)

## Commands

| Tujuan | Path / Perintah |
|---|---|
| Verifikasi Harness & Repo | `./init.sh` |
| Pindah ke project | `cd "output/<channel-slug>/<project-name>"` |
| Studio Preview | `npx remotion studio` |
| Render MP4 | `npx remotion render <CompositionId> out/<output-name>.mp4` |
| Export QA stills | `npx remotion still <CompositionId> out/qa-stills/frame-<number>.png --frame=<number>` |
| Typecheck (di project video) | `npx tsc --noEmit` |
| TTS (OmniRoute/ElevenLabs/Edge) | `node ../../../motion-video-plugin/scripts/generate-omniroute-tts.mjs` (lihat skill `motion-voice-production`) |
| Edge-TTS Audio | `edge-tts --voice id-ID-ArdiNeural --text "<naskah>" --write-media public/audio/<file>.mp3` |

## Skills

Skills in this repository are the source of truth and must always be up to date. Edit `motion-video-plugin/skills/`, copy the change to `.claude/skills/`, then commit and push it to `main`. Do not add copies or symlinks to `~/.claude/skills/`.

## Output per Channel

Every project lives at `output/<channel-slug>/<project-name>/`, never directly under `output/`. Each channel folder has a `README.md` that lists its videos, MP4 links, upload text and upload status per platform.

| Channel | Folder |
|---|---|
| The Architales (`@thearchitales`) | `output/the-architales/` |
| Negeri Dongeng (`@negeridongeng`) | `output/negeri-dongeng/` |

Repo ini tidak punya tool publish. Unggah dilakukan manual dari `UPLOAD.md` tiap video; status unggah dicatat di `output/<channel>/README.md`.

When the shared checkout is on another session's branch, commit a video from a temporary worktree: `git worktree add -b draft/<slug> <tmp> <base>`, copy the project in with `rsync -a --exclude '*.mp4' --exclude node_modules --exclude .env.local` (quote the patterns in zsh), commit, then `git worktree remove <tmp>`.

Default per channel (format, gerak, style, suara, volume cue, kamera, joke, teks badge) ada di `motion-video-plugin/style-library/channel-defaults.json`. Gaya narasi per channel ada di `motion-video-plugin/channel-profiles/` (`_base.md` dan `<slug>.md`). Struktur, hook, penutup dan durasi ada di file format `motion-video-plugin/skills/motion-scriptwriting/references/formats/`. Profil channel tidak boleh mengatur keempatnya; `npm test` menolaknya. Default ini direkomendasikan saat brainstorming dan dipakai saat user menjawab "approve all". Pilihan eksplisit user selalu menang.

## Mandatory Workflow Gates

Every new video must pass six sequential approvals:
1. **Gate 1 — Creative Brief:** Hook, audience, format, resolution, safe zones, duration and visual intent (`.motion/creative-brief.md`).
2. **Gate 2 — Script & TTS:** Narrative, WPM budget and voiceover (`.motion/script.md`).
3. **Gate 3 — Style Direction:** Preset, traits, semantic tokens and reference deviations (`.motion/style-selection.yaml`, `.motion/style-direction.md`, `.motion/style-tokens.json`).
4. **Gate 4 — Storyboard:** Scene composition, visual metaphor, camera and motion (`.motion/storyboard.md`).
5. **Gate 5 — Production Spec:** Frame timing, transitions and audio sync (`.motion/production-spec.json`).
6. **Gate 6 — Final Delivery:** Rendered MP4 with the channel badge and cover title from frame 0 (`motion-kit/CoverBadge.tsx`), cover still (`out/cover.png`), QA report (`.motion/qa-report.md`) and upload text (`UPLOAD.md`).

Use `motion-style-direction` between script approval and storyboarding. Select a preset from `motion-video-plugin/style-library/`; persist choices in `.motion/style-selection.yaml`, `.motion/style-direction.md` and `.motion/style-tokens.json`. Never hardcode palette, typography, outline or motion constants into individual scenes when they belong in semantic tokens.

Token precedence: scene override > project override > preset token > library default (`motion-video-plugin/style-library/default-tokens.json`). Keep style identity consistent but vary composition according to each scene's narrative purpose.

## Modular Visual System

Keep five decisions separate: content intent, style preset, scene archetype, composable asset and renderer capability. Style presets define visual identity; archetypes define per-scene information composition; assets declare token dependencies and renderer compatibility. Do not treat a renderer as a style.

Read `motion-video-plugin/style-library/catalog.json` and the selected preset's `preset.json`. Storyboard scenes must record a registered `archetypeId`, `rendererRequirements` and `assetIds`. The archetype must be in the preset's `compatibleArchetypes`; selected renderers must be supported by the preset, archetype and assets.

Renderer guidance: SVG for vector illustration, diagrams, blueprint and architectural cutaway; HTML/CSS for UI and typography; Canvas for optional procedural effects; Three.js only when actual 3D geometry, spatial camera or lighting is required. Remotion remains the timeline engine. Do not add Three.js as a default dependency.

Validate the style system with `cd motion-video-plugin && npm test && npm run validate`. The preview app lives in `motion-video-plugin/examples/style-preview` and includes the preset specimens and storytelling/technical demos.

## Dual-Engine TTS

### ElevenLabs
- **Onboarding:** Use `npx -y @elevenlabs/cli@latest onboard init` to connect without pasting API keys in chat.
- **Secret Hygiene:** Key is stored in `.env.local` as `ELEVENLABS_API_KEY` or multiple fallback pool keys (`ELEVENLABS_API_KEY_1` through `ELEVENLABS_API_KEY_11`). Dilarang membuka, mencetak, atau membaca isi `.env.local` secara langsung.
- **Multi-Key Fallback Pool:** Scripts try keys sequentially (`_1`, `_2`, ... `_11`). If a key hits quota or rate limits, it automatically switches to the next key before falling back to Edge-TTS.
- **Free Tier Constraint:** ElevenLabs API blocks Community Library voices on the free plan with `Error 402 (paid_plan_required)`. Free-tier API runs must use **Premade Voices** (`Brian` `nPczCjzI2devNBz1zQrb`, `George` `JBFqnCBsd6RMkjVDRZzb`, `Liam` `TX3LPaxmHKxFdv7VOQHJ`, etc.).
- **Model:** Use `eleven_multilingual_v2` or `eleven_v3` per channel profile.

### Edge-TTS
- Zero-cost fallback when `ELEVENLABS_API_KEY` is unavailable or quota is exhausted.
- Male: `id-ID-ArdiNeural`; female: `id-ID-GadisNeural`.

### Audio-Visual Synchronization
- Measure real audio duration via `afinfo` (macOS) or `ffprobe`.
- Frames = `Math.ceil(durationInSeconds * fps)`.
- Add a 15–25 frame breathing buffer after speech completes before scene transition so narration is never clipped during crossfade.

## Remotion & Design Invariants

- **Dimensions & Safe Zones:** Read aspect ratio, pixel resolution and safe zones from `.motion/creative-brief.md`. Default 9:16 (`1080x1920`) safe zones: Top margin `>= 220px`, Bottom margin `>= 320px`, Side margin `>= 40px`.
- **Pure Frame-Driven Animation:** Forbidden to use CSS `@keyframes` or CSS `transition`. Use `useCurrentFrame()`, `interpolate()`, `Easing.spring()` and `Easing.bezier()`.
- **Transform Shorthands:** Prefer CSS shorthands `scale`, `translate`, `rotate` over raw `transform` strings.
- **Performance:** Place `useCurrentFrame()` in the smallest leaf components, not the root composition.
- **Rendering architecture:** Remotion remains the timeline/composition engine. Use SVG and HTML/CSS by default; introduce Three.js inside Remotion only when actual 3D geometry, spatial camera or lighting is required and supported by the selected preset/archetype/assets.

## Definition of Done

A feature or video milestone is done only when ALL of the following are true:

- [ ] Target behavior or video gate (Gates 1–6) is implemented within scope
- [ ] Required verification actually ran (`./init.sh`, plus `npx tsc --noEmit` for video projects)
- [ ] Verification Evidence (command and output summary) is recorded in `feature_list.json`
- [ ] `active_context` in `feature_list.json` is updated with the next feature/step
- [ ] Repository remains clean and restartable from standard startup path

## End of Session

Before ending a session:

1. Run `./init.sh` to confirm the repository tests and style library validation pass
2. Update `feature_list.json`:
   - Update `features` with the new feature status and verification `evidence`
   - Update `active_context` (`current_feature_id`, `last_updated`, `summary`, `blockers`, `next_step`) for cross-PC git portability
3. If work is incomplete or handing off to another agent on the same machine/server, also publish a typed handoff in `ai-memory`
4. Commit code and `feature_list.json` with a descriptive message once work is in a safe, restartable state

## Verification Commands

```bash
# Full verification (recommended)
./init.sh
```

Required checks:
- `(cd motion-video-plugin && npm test && npm run validate)`

## Channel The Architales & Negeri Dongeng

- Default per channel: `motion-video-plugin/style-library/channel-defaults.json` (`the-architales`, `negeri-dongeng`). Profil narasi: `motion-video-plugin/channel-profiles/<slug>.md`. Logo: `output/<channel>/_assets/logo.png`.
- **Tampilan:** sama untuk kedua channel, disalin apa adanya dari channel Akal dan Otak (repo Animation Video): preset `faceless-2d-cutout`, kit `motion-kit/cinema/Cinema.tsx`, blok `style`, `camera`, `cinema`, `sound`, `voice`, `depth`, `texture`. Acuan tampilan dan tempo: `output/the-architales/_look-reference` (video referensi channel itu; topiknya bukan niche repo ini).
- **Panggung 2D atau 3D:** setiap video memilih `stage-2d` atau `pov-3d` di Gate 1 (`motion-video-plugin/skills/motion-brainstorming/references/staging.md`). Tidak ada default; run tanpa user memakai `stage-2d`. 3D memakai proyeksi sendiri di `motion-kit/pov/` (SVG/HTML), tanpa dependensi Three.js. Tokoh 2D dan 3D digambar oleh rig yang sama (`motion-kit/art/Kit.tsx`), jadi gayanya sama.
- **Kostum:** tokoh memakai pakaian daerah dan zaman kisahnya, adegan perang memakai pakaian perang daerah itu (`motion-kit/art/costumes.ts`, prop `costume`). Kostum baru wajib bersumber.
- **Format:** The Architales `kisah-sejarah` (bawaan), Negeri Dongeng `kisah-hidup` (bawaan); keduanya juga `cerita`, `kamu`, `series-gantung`, `series-tahap`.
- **Video lama (163 video sebelum port):** `output/the-architales/_legacy/` (gaya TimeForge) dan `output/negeri-dongeng/_legacy/` (gaya Dedaun). Masing-masing satu project Remotion apa adanya (`npm i && npx remotion studio`); naskah pembuat audio lama ada di `scripts/` dan `scripts/root/`. Tampilannya bertentangan dengan tampilan channel sekarang: jangan jadikan acuan tampilan atau kode. Video baru dibuat di `output/<channel>/<slug>/` lewat `motion-new-video`.
- **Data ukur lama:** `references/channel-profiles/` (TimeForge dan Dedaun Sore) hanya catatan riset; tampilannya tidak dipakai.
