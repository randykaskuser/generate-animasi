---
name: motion-storyboarding
description: Use when decomposing scripts into visual scenes, defining visual metaphors, camera movement, composition layers, and producing storyboard.md
---

# Motion Storyboarding (Visual Metaphors & Choreography)

Translates narrative scripts into scene-by-scene visual blueprints. Uses the approved project style direction as a constraint system, not as a fixed scene template.

## Inputs

- Approved `.motion/script.md`
- Approved `.motion/style-direction.md`
- Resolved `.motion/style-tokens.json`
- Selected preset documentation in `motion-video-plugin/style-library/`
- The channel's `sound` block in `motion-video-plugin/style-library/channel-defaults.json`, unless the brief replaced it

## Directorial Composition Rules

1. **Single focal point:** Every scene has one dominant focal element; supporting information has lower visual weight.
2. **Composition follows narrative:** Choose an establishing wide, medium, close-up, silhouette, cutaway, split-plane, detail or typographic interlude as appropriate. Do not repeat a fixed layout.
3. **Depth is built, not optional:** every moving scene is a stack of depth planes from the channel `depth` block (see Depth Stage below). Do not force a HUD layer into every scene.
4. **Style consistency:** Preserve the approved character grammar, outline logic, semantic palette and motion character.
5. **Visual variation:** Across consecutive scenes, vary at least two composition dimensions (shot scale, focal position, camera angle, depth arrangement, dominant shape, negative space or transition direction), unless continuity requires otherwise.
6. **Originality:** Never trace the reference composition, title placement, character pose or exact palette arrangement. Follow deviations documented in style direction.
7. **Camera tells the story:** Use the channel's `camera` block in `motion-video-plugin/style-library/channel-defaults.json` and open its `referenceVideo` scenes as the benchmark. Plan at least one big move and meet its density and focus targets. Do not collapse scenes into a summary table or a global "fade everywhere" rule. A scene stays still only with a written `staticReason`, such as a quotation that must be readable.
8. **Motion supports meaning:** Use camera movement, environmental motion and character gestures only when they direct attention or clarify story.
9. **Every figure has a name on screen:** when a figure is a real historical person (shown by clothing, never a caricature face), is not drawn, or is drawn only as a stand-in (light, a banner, a ship, footprints, a faceless army), give it a name tag (`motion-kit/NameTag.tsx`) in world coordinates from its first appearance, so it moves with the camera: "Pasukan VOC" on the fleet, "Sultan Buton" on the robed figure. Without tags viewers cannot tell who is who. Keep the reveal in the narration, not by hiding who is who. List each stand-in and its tag text in the storyboard's style contract, and keep tags clear of the caption band, the cards and the docked badge.
10. **The story reads from the pictures alone:** for each scene, write who is in it and what changes, in one line a viewer could say with the sound off. If the line needs the narration to make sense, add a tag, a prop or a clearer action.

## Depth Stage (all channels)

The one place for the depth stack; `motion-style-direction` records it per set and points here. Reference: `output/sejarah-nusantara/benteng-buton`. A flat wall plus a floor turns every zoom into zooming a picture.

**Two depth scales, never mixed:**

| Scale | Used by | 1 = | Farther | Nearer |
|---|---|---|---|---|
| `k` (distance) | `DepthStage` / `DepthPlane` (`motion-kit/cinema/DepthStage.tsx`) | actors | bigger (wall ~1.2, far land 2.5–7, sky 40) | smaller (foreground ~0.6) |
| `depth` (parallax factor) | `World` / `Backdrop` (`motion-kit/series/PaintedStage.tsx`), `Layer`, `CineLayer` | actors | smaller (backdrop ~0.55) | bigger (foreground ~1.25) |

The channel `depth` block in `channel-defaults.json` is the setting for the `k` stage. For each scene record:

1. **`planes`:** 4 to 7 planes `{ id, k, content }`, far to near: sky (time-of-day gradient, sun or moon, cloud bands), far land (hills, sea, city skyline), mid (houses, trees), a wall or set back with real openings (door, window) so far art shows through and the dolly zoom has something to swell, the actors' plane, and a foreground (near floor band of mat, grass or rug, plus props). At least one far plane (k >= 1.5) and one foreground (k < 1). Two sets in one video (a fortress and a harbour) each get their own anchor.
2. **`namedMoves`:** camera moves of about 2 s that land on a spoken beat, `{ move, at, seconds, beat }`. Each video has at least a **pull back** that reveals the set, a **dolly zoom** on the key moment (subject keeps its size, background swells), and a **land** with a bloom on the closing line. Add a **crane** and **truck** where they tell the story. Keep the dolly zoom clear of cards (the top third is often a card).
3. **Light as story:** name each light source in the set and when it changes (window rays come in with the story, a cold dip at the break, gold at the payoff, a lamp coming on at home).
4. **`ambient`:** at least one thing that keeps moving (birds, sway, dust, flicker, blinking windows).
5. **Fill 9:16:** the foreground plane holds the lower third. Check it against the caption band and the card zone at the closest and the widest framing.

Channel tone wins: follow the channel's `camera` block (whip only between sets when `whipBetweenSets` is set, shakes only where the camera rule allows them) and a theme that asks for calm (`dongeng`) drops the whip and the shake. Far land and buildings match the period: no anachronisms (`channel-profiles/sejarah-nusantara.md`, Dilarang).

**Texture (all channels, `texture` block):** per set, list the textured surfaces and their kit layers (wall, ground or floor, wood, cloth, plants), at least the channel's `texture.minSurfaces`. Mark what stays untextured: text, cards, badges, characters and faces.

## 3D POV staging (brief `Staging: pov-3d`)

The camera stands inside a world built in metres (`motion-kit/pov/`), so this replaces the Depth Stage plan above (planes, `k`, 2D `cameraKeys`). Read the **Rules for pov-3d** section of `motion-video-plugin/skills/motion-brainstorming/references/staging.md` and open `motion-kit/pov/host.example.tsx` as the template (no pov-3d pilot yet in this channel).

1. **Sets first:** for each place, list its size in metres, its walls, its windows and doors, its furniture with heights (seat 0.45 m, bed mattress 0.62 m, table 0.76 m), its light sources, and where each figure stands or sits.
2. **Shots:** each scene lists `shots`, each with `keys` `{ at, pos: [x, y, z], target: [x, y, z], ease, roll }`, plus `drift`, `focus` and `dof`. Cut on the beat minus 4 frames.
3. **Camera grammar:** walls at 3/4, never square-on. Every cut changes at least two of camera height, angle and distance. Figures are seen from the front and the back. Over-the-shoulder, low, high three-quarter, macro and wide shots all appear in the video.
4. **No straight-down or straight-up shots** (steeper than 70°) without a `topDownReason`. Each character needs front and back art (see the guide). Seated figures sit at the real seat height (`sitFor`). Text on a table, sign or screen lies flat on it. Day skies use `daySky`.
5. **Shot transitions:** a cut between shots is a hard cut unless a shot carries `transition` (the cut out of that shot): `{ "type": "whip", "direction": "left" }` for a change of place, `{ "type": "iris", "origin": [x, y] }` for a memory or a reveal, `{ "type": "match-zoom", "origin": [x, y] }` when the next shot is a close view of the object at that point, `{ "type": "light-leak" }` for time passing. `origin` is the object's place in the frame as shares (0 to 1). It changes no timing. Use at most two per part and not `whip` into a shot that already has a camera `whipIn`. The last shot of a scene (a part) takes no transition.
6. The cinema layer is planned from the start: a lighting mood per scene, at least 3 motivated lights, at least 2 light beats, at least 3 non-glide eases, roll at most 8°, drift at most 10.

## Painted AI Layers (S6) Multi-Plane Storyboarding

When producing a video in `painted-ai-layers`:
1. **Never storyboard as a single flat composite painting.** Every scene must explicitly decompose into planes on the `depth` parallax scale (bigger = nearer, see the table above):
   - **Backdrop Plate (`depth ~0.55`):** Wide scenery with no characters/text.
   - **Midground Subject (`depth ~0.90–1.0`):** Sitting/floating characters or focal scenery props with organic life (breathing scale, ripple displacement).
   - **Foreground Subject (`depth ~1.20–1.30`):** Dynamic moving/leaping characters, branches, or framing foliage that travel faster across the lens.
   - **Atmospheric Particles:** Golden sun dust, fireflies, drifting fog, or embers floating between planes.
2. **Camera keys must motivate depth:** Include at least two camera keys (`{ at, cx, cy, zoom }`) with smooth bezier curves so camera moves reveal physical parallax between planes.

## Series Episodes

For a series episode, also plan:

- **Recap shot (episode 2 on):** right after the hook, 3–5 s, reusing the previous episode's last layers and camera end position, with a `RecapTag`.
- **Ending:** the dilemma scene with `Choices`, then the `NextCard` naming the bible's next title. The last episode closes the series without a `NextCard`.
- **Reused layers:** list which layers come from earlier episodes and which are new.

## Aspect Ratio & Safe Zones

Read dimensions and safe zones from the approved creative brief. Do not duplicate fixed pixel assumptions in this skill. All essential content must remain legible in the target output.


## Caption Zone

If the video has burned-in captions, keep each scene's focal element clear of the caption band from the brief or formula, and record that band in `.motion/storyboard.md`.

## Archetype and renderer selection

For each scene, choose an `archetypeId` from `style-library/scene-archetypes/`. The ID must appear in the selected preset's `compatibleArchetypes`; otherwise choose a compatible archetype or revisit the style direction through Gate 3. Do not create a new archetype to fit a one-off scene.

Each scene must record:
- `archetypeId`: one registered scene archetype ID.
- `rendererRequirements`: renderer capability/capabilities required by the planned assets and composition.
- `assetIds`: known reusable asset IDs from `style-library/components/asset-catalog.json`, plus explicitly marked new asset requirements.
- `cameraPreset`: one registered camera preset ID from `style-library/motion-catalog.json` (`static-locked`, `slow-push-in`, `focus-dive`, `parallax-2-5d`, `seismic-handheld`).
- `shots`: the numbered shots in this scene, each with what the camera looks at and how it moves to the next shot. A preset name alone is not a camera plan.
- `cameraKeys`: planned camera positions as `{ at, cx, cy, zoom }`, at least 2, unless the scene has a `staticReason`.
- `focusPulls`: any planned focus change, as `{ from, to, at }`.
- `transition`: how the camera carries the viewer into the next scene (`move`). A plain fade needs a written `reason`. When the story gives a cause, name a kit transition as `type` instead of a fade: `whip` (change of place or person, with `direction`), `iris` (a reveal: the next scene is a new place that opens from one object in this scene), `match-zoom` (the same object is drawn at the same spot in both scenes) or `light-leak` (time passing, payoff). For `iris` and `match-zoom` write which object the cut centres on and its `origin` as `[x, y]` shares of the frame, measured from the object's centre in the outgoing scene's layout, two decimals (x = px / width, y = px / height). Use at most two kit transitions in a short video, and none where the camera `move` already carries the cut. The list and what each is for: `motion-video-plugin/motion-kit/transitions/transitions.json`.
- `objectMotionPresets`: one or more registered object motion preset IDs from `style-library/motion-catalog.json` (`spring-pop`, `staggered-cascade`, `puppet-sway`, `kinetic-whip`, `pulse-ripple`).
- `tokenOverrides`: only scene-level semantic overrides, when needed.

Renderer selection is a technical implementation decision, not a new visual style. The selected renderer must be supported by both the preset and archetype, and by every selected asset. Prefer SVG/HTML for 2D illustration, diagrams and UI. Do not default to Three.js for isometric-looking or cutaway artwork; SVG may be the more appropriate implementation.

## Deliverable & Hard Gate

Write `.motion/storyboard.md` using `templates/storyboard.template.md`. Every scene must specify:
- composition archetype and focal point
- environment/subject arrangement
- camera and transition
- planned sound: which objects or actions get a cue, and whether music or ambient plays
- relevant style tokens or scene-level overrides
- required assets and animation needs

```markdown
<HARD-GATE 4: Storyboard Approval>
Do not proceed to production planning until user approves .motion/storyboard.md.
```

## Next Step Handoff

After approval, route to voice production if enabled, asset production if required, then production planning.
