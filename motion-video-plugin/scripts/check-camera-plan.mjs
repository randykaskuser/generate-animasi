import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { channelLook } from "./channel-look.mjs";
import { cameraAt, povCameraAt, povFrameMotion } from "./camera-curve.mjs";

const DEFAULTS = new URL("../style-library/channel-defaults.json", import.meta.url);
const KIT_TRANSITIONS = JSON.parse(await readFile(new URL("../motion-kit/transitions/transitions.json", import.meta.url), "utf8")).transitions;
const REAL_MOVE_PAN = 50;
const REAL_MOVE_ZOOM = 0.2;
// A whip is a cut with motion blur: its speed is judged on its average, as a glide would be (peak = 1.5x average).
const EASE_PEAK = 1.5;
// The camera counts as still below this much change in one frame.
const STILL_PAN = 0.15;

/** A scene's 2D camera key lists: its `cameraKeys`, or one list per shot when the keys sit under `shots` (cx/cy keys). */
export const sceneKeyLists = (scene) => {
  if (scene.cameraKeys) return [{ keys: scene.cameraKeys }];
  return (scene.shots ?? [])
    .filter((shot) => (shot.keys ?? []).some((key) => key.cx != null))
    .map((shot) => ({ keys: shot.keys, from: shot.from, to: shot.to }));
};
/** A spec whose 2D shot keys also read as `cameraKeys`, for the rules that only look at ease, roll and lens. */
export const withShotKeys = (spec) => ({
  ...spec,
  scenes: spec.scenes.map((scene) => (scene.cameraKeys || !sceneKeyLists(scene).length ? scene : { ...scene, cameraKeys: sceneKeyLists(scene).flatMap((list) => list.keys) })),
});
const STILL_ZOOM = 0.0002;

/** The keys AmalKit renders: one track across all scenes (motion-kit/amal/SceneTrack.ts), in absolute frames. */
function continuousTrack(scenes) {
  const out = [];
  for (const scene of scenes) {
    for (const key of scene.cameraKeys ?? []) {
      const at = (scene.startFrame ?? 0) + key.at;
      const prev = out[out.length - 1];
      if (prev && Math.abs(prev.at - at) < 0.03) out[out.length - 1] = { ...key, at, ease: prev.ease };
      else out.push({ ...key, at });
    }
  }
  return out;
}

/**
 * Replays keys with the kit's own curve and measures what the viewer gets, frame by frame, between `from` and `to`.
 * `sceneAt(frame)` gives { id, hold } for the scene a frame belongs to, or null outside the judged scenes.
 */
function measureTrack(keys, from, to, sceneAt, fps, into) {
  let prev = cameraAt(keys, from);
  let run = 0;
  let runScene = null;
  let segment = 0;
  for (let frame = from + 1; frame <= to; frame += 1) {
    const now = cameraAt(keys, frame);
    while (segment < keys.length - 2 && frame > keys[segment + 1].at) segment += 1;
    const inside = frame > keys[0].at && frame <= keys[keys.length - 1].at;
    const ease = inside ? keys[segment + 1].ease ?? "glide" : "hold";
    const pan = Math.hypot(now.cx - prev.cx, now.cy - prev.cy) * now.zoom;
    const zoom = Math.abs(Math.log(now.zoom / prev.zoom));
    const { id: scene, hold } = sceneAt(frame) ?? {};
    prev = now;
    if (!scene) {
      run = 0;
      continue;
    }
    const worst = (into.scenes[scene] ??= { accent: 0, accentAt: 0, zoom: 0, zoomAt: 0, still: 0, stillFrom: 0 });
    if (ease === "glide" || ease === "linear") into.readable = Math.max(into.readable, pan);
    if ((ease === "snap" || ease === "settle") && pan > worst.accent) Object.assign(worst, { accent: pan, accentAt: frame });
    if (ease !== "whip" && ease !== "cut" && zoom > worst.zoom) Object.assign(worst, { zoom, zoomAt: frame });
    // a scene with a holdReason may sit still, but its moves are still judged
    if (!hold && pan < STILL_PAN && zoom < STILL_ZOOM) {
      run = runScene === scene ? run + 1 : 1;
      runScene = scene;
      if (run / fps > worst.still) Object.assign(worst, { still: run / fps, stillFrom: frame - run + 1 });
    } else run = 0;
  }
}

/**
 * Checks `shot.transition` in a scene's `shots` (pov-3d, or 2D shots that cut): the cut out of that shot into the
 * next. ShotCuts.tsx plays it half before and half after the cut, so it must be a kit id, have a next shot, and fit
 * inside both shots. `start` and `end` are seconds.
 */
export function shotCutErrors(scene, fps = 30, catalog = KIT_TRANSITIONS, overlapFrames = 15) {
  const errors = [];
  const shots = scene.shots ?? [];
  shots.forEach((shot, index) => {
    const t = shot.transition;
    if (!t) return;
    const name = `${scene.id} ${shot.id ?? `shot ${index + 1}`}`;
    if (!catalog[t.type]) {
      errors.push(`${name}: shot transition "${t.type}" is not a kit transition (${Object.keys(catalog).join(", ")})`);
      return;
    }
    errors.push(...kitTransitionErrors({ id: name, transition: t }, catalog));
    const next = shots[index + 1];
    if (!next) {
      errors.push(`${name}: the last shot of a scene has no cut to put a transition on`);
      return;
    }
    const half = (t.durationInFrames ?? overlapFrames * (t.type === "light-leak" ? 3 : 1)) / 2;
    const length = (s) => (typeof s.start === "number" && typeof s.end === "number" ? (s.end - s.start) * fps : Infinity);
    if (half > length(shot) / 2 || half > length(next) / 2) {
      errors.push(`${name}: transition "${t.type}" takes ${half} frames on each side of the cut, more than half of a shot it touches`);
    }
    if (t.type === "whip" && next.whipIn) errors.push(`${name}: the next shot already whips in with the camera; drop one of the two`);
  });
  return errors;
}

/**
 * Checks a `scene.transition` whose `type` is one of the kit's transitions (motion-kit/transitions/transitions.json).
 * Other types (fade, cut, continuous-camera, ...) are left to the rule above.
 */
export function kitTransitionErrors(scene, catalog = KIT_TRANSITIONS) {
  const t = scene.transition;
  const entry = t && catalog[t.type];
  if (!entry) return [];
  const errors = [];
  for (const field of entry.requires) {
    if (field === "origin") {
      const ok = Array.isArray(t.origin) && t.origin.length === 2 && t.origin.every((n) => typeof n === "number" && n >= 0 && n <= 1);
      if (!ok) errors.push(`${scene.id}: transition "${t.type}" needs origin [x, y] as shares of the frame (0 to 1)`);
    } else if (t[field] === undefined) errors.push(`${scene.id}: transition "${t.type}" needs ${field}`);
  }
  for (const [option, allowed] of Object.entries(entry.options)) {
    if (t[option] !== undefined && !allowed.includes(t[option])) {
      errors.push(`${scene.id}: transition "${t.type}" ${option} must be one of ${allowed.join(", ")}`);
    }
  }
  if (t.durationInFrames !== undefined && !(Number.isInteger(t.durationInFrames) && t.durationInFrames >= 1)) {
    errors.push(`${scene.id}: transition "${t.type}" durationInFrames must be a whole number of frames`);
  }
  return errors;
}

/**
 * Compares a production spec's camera plan with a channel's `camera` targets. `sources` maps scene id to its code.
 * Speeds, zoom rate and still stretches come from replaying the keys with the kit's curve (camera-curve.mjs), so
 * they describe a build with the current kit. `options.track`: "scene" (default; Cinema and the depth stage sample
 * each scene's keys) or "continuous" (AmalKit: one track across scenes).
 */
export function checkCameraPlan(spec, target, sources = {}, options = {}) {
  const errors = [];
  const fps = spec.composition?.fps ?? 30;
  let keys = 0;
  let moves = 0;
  let movingFrames = 0;
  let biggestPan = 0;
  let whipSpeed = 0;
  let focusPulls = 0;
  const measured = { readable: 0, scenes: {} };
  const judged = [];

  for (const scene of spec.scenes) {
    if (scene.transition && !scene.transition.move && !scene.transition.reason) {
      errors.push(`${scene.id}: transition needs a "move" or a "reason"`);
    }
    errors.push(...kitTransitionErrors(scene));
    errors.push(...shotCutErrors(scene, fps));
    focusPulls += scene.focusPulls?.length ?? 0;
    if (/\bcx:\s*-?\d/.test(sources[scene.id] ?? "")) {
      errors.push(`${scene.id}: camera keys are typed in the scene code; read them from the spec`);
    }
    if (scene.staticReason) continue;

    // one list for `cameraKeys`; one per shot when the 2D keys sit under `shots` (a shot boundary is a cut)
    const lists = sceneKeyLists(scene);
    if (!lists.length || lists.some((list) => list.keys.length < 2)) {
      errors.push(`${scene.id}: needs at least 2 cameraKeys${lists.length ? " in every shot" : ""} or a staticReason`);
      continue;
    }
    movingFrames += scene.durationInFrames;
    let ordered = true;
    for (const { keys: sceneKeys } of lists) {
    keys += sceneKeys.length;
    sceneKeys.slice(1).forEach((key, index) => {
      const previous = sceneKeys[index];
      if (!(key.at > previous.at)) {
        ordered = false;
        errors.push(`${scene.id}: camera keys at ${previous.at} and ${key.at} must be in rising order, one key per frame`);
        return;
      }
      const pan = Math.max(Math.abs(key.cx - previous.cx), Math.abs(key.cy - previous.cy));
      biggestPan = Math.max(biggestPan, pan);
      if (pan > REAL_MOVE_PAN || Math.abs(key.zoom - previous.zoom) > REAL_MOVE_ZOOM) moves += 1;
      // A whip between two sets (channel camera.whipBetweenSets) is a cut with motion blur, not a pan to read.
      if (key.ease === "whip" && target?.whipBetweenSets) return;
      // snap and settle have their own limit (maxAccentSpeed); a channel without one judges them like a whip
      const accent = key.ease === "snap" || key.ease === "settle";
      if (key.ease !== "whip" && !(accent && target?.maxAccentSpeed == null)) return;
      const onScreen = (Math.hypot(key.cx - previous.cx, key.cy - previous.cy) * (key.zoom + previous.zoom)) / 2;
      whipSpeed = Math.max(whipSpeed, (EASE_PEAK * onScreen) / (key.at - previous.at));
    });
    }
    if (ordered) judged.push(scene);
  }

  // A scene ends where the next one starts, whatever its durationInFrames says (some specs store the end frame there).
  const length = (scene) => {
    const next = spec.scenes[spec.scenes.indexOf(scene) + 1];
    const total = spec.composition?.durationInFrames ?? spec.composition?.totalDurationFrames;
    const own = total > scene.startFrame ? Math.min(scene.durationInFrames ?? 0, total - scene.startFrame) : scene.durationInFrames ?? 0;
    return next?.startFrame > scene.startFrame ? Math.min(own, next.startFrame - scene.startFrame) : own;
  };
  if (options.track === "continuous") {
    const track = continuousTrack(judged.filter((scene) => scene.cameraKeys));
    const windows = judged.map((scene) => ({ scene, from: scene.startFrame ?? 0, to: (scene.startFrame ?? 0) + length(scene) }));
    const sceneAt = (frame) => {
      const hit = windows.find((w) => frame > w.from && frame <= w.to);
      return hit ? { id: hit.scene.id, hold: Boolean(hit.scene.holdReason) } : null;
    };
    if (track.length >= 2) measureTrack(track, track[0].at, Math.max(track[track.length - 1].at, ...windows.map((w) => w.to)), sceneAt, fps, measured);
  } else {
    for (const scene of judged) {
      const lists = sceneKeyLists(scene);
      // Keys are written from the scene start (0) or in absolute frames (from startFrame); judge the whole scene either way.
      const origin = scene.startFrame > 0 && lists[0].keys[0].at >= scene.startFrame ? scene.startFrame : 0;
      lists.forEach(({ keys: list, from: shotFrom, to: shotTo }, index) => {
        // a scene's keys cover the scene; a shot's keys cover the shot (its from/to, in the same frames as its keys)
        const from = Math.min(shotFrom ?? (index === 0 ? origin : list[0].at), list[0].at);
        const to = Math.max(shotTo ?? (index === lists.length - 1 ? origin + length(scene) : list[list.length - 1].at), list[list.length - 1].at);
        measureTrack(list, from, to, () => ({ id: scene.id, hold: Boolean(scene.holdReason) }), fps, measured);
      });
    }
  }

  const perScene = Object.entries(measured.scenes);
  const peakPanSpeed = Math.max(measured.readable, whipSpeed);
  const peakAccentSpeed = Math.max(0, ...perScene.map(([, worst]) => worst.accent));
  const peakZoom = Math.max(0, ...perScene.map(([, worst]) => worst.zoom));
  const longestStill = Math.max(0, ...perScene.map(([, worst]) => worst.still));
  const percent = (logRate) => (Math.exp(logRate) - 1) * 100;
  const secondsPerMove = moves ? movingFrames / fps / moves : Infinity;
  const stats = {
    keys,
    moves,
    secondsPerMove: Number(secondsPerMove.toFixed(2)),
    biggestPan,
    peakPanSpeed: Number(peakPanSpeed.toFixed(1)),
    peakAccentSpeed: Number(peakAccentSpeed.toFixed(1)),
    peakZoomPercent: Number(percent(peakZoom).toFixed(1)),
    longestStillSeconds: Number(longestStill.toFixed(1)),
    focusPulls,
  };
  if (spec.cameraOverride || !target) return { errors, stats, targetsChecked: false };

  // null = no cadence target: the format moves elements, not the camera (set in a format override).
  if (target.maxSecondsPerMove != null && secondsPerMove > target.maxSecondsPerMove) {
    errors.push(`${stats.secondsPerMove} s per real camera move, target is at most ${target.maxSecondsPerMove}`);
  }
  if (peakPanSpeed > target.maxPanSpeed) {
    errors.push(`peak pan speed is ${stats.peakPanSpeed} px/frame, target is at most ${target.maxPanSpeed}`);
  }
  // Optional per-scene limits: an accent move (snap, settle), the zoom rate, and how long the camera sits still.
  for (const [id, worst] of perScene) {
    if (target.maxAccentSpeed != null && worst.accent > target.maxAccentSpeed) {
      errors.push(`${id}: snap or settle move peaks at ${worst.accent.toFixed(0)} px/frame at frame ${worst.accentAt}, target is at most ${target.maxAccentSpeed}; give it more frames or a shorter move`);
    }
    if (target.maxZoomPercentPerFrame != null && percent(worst.zoom) > target.maxZoomPercentPerFrame) {
      errors.push(`${id}: zoom changes ${percent(worst.zoom).toFixed(1)} % in one frame at frame ${worst.zoomAt}, target is at most ${target.maxZoomPercentPerFrame}`);
    }
    if (target.maxStillSeconds != null && worst.still > target.maxStillSeconds) {
      errors.push(`${id}: camera is still for ${worst.still.toFixed(1)} s from frame ${worst.stillFrom}, target is at most ${target.maxStillSeconds}; keep it moving or give the scene a holdReason`);
    }
  }
  if (biggestPan < target.minBigMovePan) {
    errors.push(`biggest pan is ${biggestPan} px, target is at least ${target.minBigMovePan}`);
  }
  if (focusPulls < target.minFocusPulls) {
    errors.push(`${focusPulls} focus pulls, target is at least ${target.minFocusPulls}`);
  }
  return { errors, stats, targetsChecked: true };
}

/**
 * Cinema rules (channel `cinema` block, when a channel sets one): every scene has a lighting mood, light comes from
 * sources in the set, beats land on words, and the camera uses the eased move vocabulary of Cinema.tsx.
 */
export function checkCinemaPlan(spec, cinema) {
  if (!cinema || spec.cinemaOverride) return [];
  const errors = [];
  let lights = 0;
  let beats = 0;
  let eased = 0;
  for (const scene of spec.scenes) {
    const lighting = scene.lighting;
    if (!lighting?.mood) {
      errors.push(`${scene.id}: needs lighting.mood (one of ${cinema.moods.join(", ")})`);
    } else {
      const moods = typeof lighting.mood === "string" ? [lighting.mood] : lighting.mood.map((key) => key.mood);
      for (const mood of moods) if (!cinema.moods.includes(mood)) errors.push(`${scene.id}: unknown mood "${mood}"`);
    }
    lights += (lighting?.lights?.length ?? 0) + (lighting?.rays?.length ?? 0);
    beats += lighting?.beats?.length ?? 0;
    for (const key of scene.cameraKeys ?? []) {
      if (key.ease && !cinema.eases.includes(key.ease)) errors.push(`${scene.id}: unknown ease "${key.ease}" at ${key.at}`);
      if (key.ease && key.ease !== "glide") eased += 1;
      if (Math.abs(key.roll ?? 0) > cinema.maxRoll) errors.push(`${scene.id}: roll ${key.roll} at ${key.at} is past ${cinema.maxRoll} degrees`);
    }
    if ((scene.drift ?? 0) > cinema.maxDrift) errors.push(`${scene.id}: drift ${scene.drift} is past ${cinema.maxDrift}`);
  }
  if (lights < cinema.minMotivatedLights) errors.push(`${lights} motivated lights or rays, target is at least ${cinema.minMotivatedLights}`);
  if (beats < cinema.minLightBeats) errors.push(`${beats} light beats, target is at least ${cinema.minLightBeats}`);
  if (eased < cinema.minEasedMoves) errors.push(`${eased} camera moves use snap/whip/settle/linear/cut, target is at least ${cinema.minEasedMoves}`);
  return errors;
}

/**
 * Depth stage rules (channel `depth` block, all channels since 8 Dec 2026): every moving scene is built from
 * depth planes with a far plane and a foreground, has ambient life, and the video uses the required named moves.
 * Spec fields per scene: `planes` [{ id, k }], `ambient` [text], `namedMoves` [{ move, at, seconds, beat }];
 * a dolly zoom needs a camera key with `lens`. A user-chosen flat look goes in `depthOverride`.
 */
export function checkDepthPlan(spec, depth) {
  if (!depth || spec.depthOverride) return [];
  const errors = [];
  const used = new Set();
  let lights = 0;
  for (const scene of spec.scenes) {
    lights += (scene.lighting?.lights?.length ?? 0) + (scene.lighting?.rays?.length ?? 0);
    for (const named of scene.namedMoves ?? []) {
      if (!depth.moves.includes(named.move)) {
        errors.push(`${scene.id}: named move "${named.move}" is not allowed here (${depth.moves.join(", ")})`);
        continue;
      }
      used.add(named.move);
      const [lo, hi] = depth.moveSeconds;
      if (!(named.seconds >= lo && named.seconds <= hi)) errors.push(`${scene.id}: ${named.move} lasts ${named.seconds} s, keep it ${lo}-${hi} s`);
      if (!named.beat) errors.push(`${scene.id}: ${named.move} needs the "beat" word it lands on`);
      if (named.move === "dolly-zoom") {
        const lensKeys = (scene.cameraKeys ?? []).filter((key) => key.lens != null);
        if (lensKeys.length < 2) errors.push(`${scene.id}: dolly-zoom needs camera keys with "lens" (same zoom, lens changes)`);
        const maxLens = Math.max(...lensKeys.map((key) => key.lens));
        if (depth.maxLens && maxLens > depth.maxLens) errors.push(`${scene.id}: lens ${maxLens} is past ${depth.maxLens} for this channel`);
      }
    }
    if (scene.staticReason) continue;
    const planes = scene.planes ?? [];
    if (planes.length < depth.minPlanes || planes.length > depth.maxPlanes) {
      errors.push(`${scene.id}: ${planes.length} depth planes, plan ${depth.minPlanes}-${depth.maxPlanes}`);
    }
    if (planes.length && !planes.some((plane) => plane.k >= 1.5)) errors.push(`${scene.id}: needs a far plane (k >= 1.5)`);
    if (planes.length && !planes.some((plane) => plane.k < 1)) errors.push(`${scene.id}: needs a foreground plane (k < 1) so the bottom of the frame is not empty`);
    if ((scene.ambient?.length ?? 0) < depth.minAmbientPerScene) errors.push(`${scene.id}: needs ambient life (birds, dust, sway, flicker)`);
  }
  for (const move of depth.requiredMoves) if (!used.has(move)) errors.push(`no "${move}" in namedMoves; each video needs ${depth.requiredMoves.join(", ")}`);
  if (lights < depth.minMotivatedLights) errors.push(`${lights} motivated lights or rays, target is at least ${depth.minMotivatedLights}`);
  return errors;
}

/**
 * Storybook texture (channel `texture` block, all channels since Dec 2026): the spec declares which set
 * surfaces get which kit layers in `texture.surfaces` [{ target, layers }]. Texture is for the set only, never
 * for text, cards, badges or faces. A user-chosen flat look goes in `textureOverride`.
 */
export function checkTexturePlan(spec, texture) {
  if (!texture || spec.textureOverride) return [];
  const surfaces = spec.texture?.surfaces ?? [];
  const errors = [];
  if (surfaces.length < texture.minSurfaces) {
    errors.push(`texture: ${surfaces.length} textured surfaces, plan at least ${texture.minSurfaces} (${texture.requiredSurfaces.join(", ")}) with ${texture.kit}`);
  }
  for (const surface of surfaces) {
    const bad = (surface.layers ?? []).filter((layer) => !texture.layers.includes(layer));
    if (bad.length) errors.push(`texture: "${surface.target}" uses unknown layers ${bad.join(", ")}`);
    const banned = texture.never.find((word) => String(surface.target).toLowerCase().includes(word));
    if (banned) errors.push(`texture: "${surface.target}" is ${banned}; texture is for the set only`);
  }
  return errors;
}

/**
 * The plan alone is not enough: hemat-air and berbagi-kapur (Dec 2026) shipped flat because nobody ran the plan
 * check. When texture is planned, the project code must render it through the kit's TextureProvider.
 */
export function checkTextureSource(spec, texture, srcText) {
  if (!texture || spec.textureOverride || !(spec.texture?.surfaces?.length)) return [];
  if (/\bTextureProvider\b/.test(srcText)) return [];
  return [`texture: src/ never uses TextureProvider from ${texture.kit}, so the planned surfaces render flat`];
}

/**
 * 3D POV staging (channel `staging` block, spec `"staging": "pov-3d"`, kit motion-kit/pov/). The camera stands
 * inside a world built in metres, so the 2D pan and depth-plane targets do not apply. Each moving scene lists
 * `shots` [{ keys: [{ at, pos: [x, y, z], target: [x, y, z], ease?, roll? }] }]. Rules come from the first 3D
 * review (biarkan-waktu-menang, 9 Dec 2026): every cut changes at least two of height, angle and distance, and
 * no shot looks straight down (seated billboard figures read badly from above) unless it gives a topDownReason.
 */
export function checkPovPlan(spec, pov) {
  const errors = [];
  const shots = [];
  // A 3D spec keeps fps at the top level; the 2D scene loop that also runs shotCutErrors does not run for pov-3d.
  const fps = spec.fps ?? spec.composition?.fps ?? 30;
  for (const scene of spec.scenes) {
    errors.push(...shotCutErrors(scene, fps));
    if (scene.staticReason) continue;
    const list = scene.shots ?? [];
    if (!list.length) errors.push(`${scene.id}: pov-3d needs "shots" with world camera keys (pos, target)`);
    list.forEach((shot, index) => {
      const keys = shot.keys ?? [];
      const name = `${scene.id} shot ${index + 1}`;
      if (keys.length < 2) errors.push(`${name}: needs at least 2 keys (a shot that never moves is a still)`);
      for (const key of keys) {
        if (!Array.isArray(key.pos) || !Array.isArray(key.target)) {
          errors.push(`${name}: key at ${key.at} needs pos [x, y, z] and target [x, y, z] in metres`);
          continue;
        }
        const [dx, dy, dz] = key.target.map((value, axis) => value - key.pos[axis]);
        const pitch = (Math.atan2(dy, Math.hypot(dx, dz)) * 180) / Math.PI;
        if (pitch < -pov.maxDownPitch && !shot.topDownReason) {
          errors.push(`${name}: looks ${Math.round(-pitch)} degrees down at ${key.at}; keep it under ${pov.maxDownPitch} or give a topDownReason`);
        }
        // straight up flattens billboards the same way (the well pilot, 9 Dec 2026)
        if (pitch > pov.maxDownPitch && !shot.topDownReason) {
          errors.push(`${name}: looks ${Math.round(pitch)} degrees up at ${key.at}; keep it under ${pov.maxDownPitch} or give a topDownReason`);
        }
      }
      if (keys.length) shots.push({ name, key: keys[0] });
    });
  }
  shots.slice(1).forEach(({ name, key }, index) => {
    const prev = shots[index].key;
    if (!Array.isArray(key.pos) || !Array.isArray(prev.pos) || !Array.isArray(key.target) || !Array.isArray(prev.target)) return;
    const yaw = (k) => Math.atan2(k.target[0] - k.pos[0], k.target[2] - k.pos[2]);
    const dist = (k) => Math.hypot(...k.target.map((value, axis) => value - k.pos[axis]));
    let turn = Math.abs(yaw(key) - yaw(prev)) * (180 / Math.PI);
    if (turn > 180) turn = 360 - turn;
    const changes = [
      Math.abs(key.pos[1] - prev.pos[1]) >= pov.minCutHeight,
      turn >= pov.minCutTurn,
      Math.max(dist(key), dist(prev)) / Math.max(0.01, Math.min(dist(key), dist(prev))) >= pov.minCutDistanceRatio,
    ].filter(Boolean).length;
    if (changes < 2) errors.push(`${name}: the cut changes ${changes} of height, angle and distance; change at least 2`);
  });
  return errors;
}

/**
 * Replays the 3D shots with the engine's own curve and measures the picture frame by frame: how far it shifts
 * (turn, orbit or truck) on glide and linear moves and on snap or settle moves, and how fast the subject changes
 * size (dolly, lens). Whip and cut moves are not judged. Limits are optional fields of the channel's pov-3d block.
 */
export function measurePovPlan(spec, pov = {}) {
  const errors = [];
  let aim = 0;
  let accent = 0;
  let zoom = 0;
  for (const scene of spec.scenes) {
    if (scene.staticReason) continue;
    const worst = { accent: 0, accentAt: 0, aim: 0, aimAt: 0, zoom: 0, zoomAt: 0 };
    (scene.shots ?? []).forEach((shot, index) => {
      const keys = (shot.keys ?? []).filter((key) => Array.isArray(key.pos) && Array.isArray(key.target));
      if (keys.length < 2) return;
      const bad = keys.slice(1).find((key, i) => !(key.at > keys[i].at));
      if (bad) {
        errors.push(`${scene.id} shot ${index + 1}: camera keys must be in rising order, one key per frame (at ${bad.at})`);
        return;
      }
      let before = povCameraAt(keys, keys[0].at);
      let segment = 0;
      for (let frame = keys[0].at + 1; frame <= keys[keys.length - 1].at; frame += 1) {
        const now = povCameraAt(keys, frame);
        while (segment < keys.length - 2 && frame > keys[segment + 1].at) segment += 1;
        const ease = keys[segment + 1].ease ?? "linear";
        const motion = povFrameMotion(before, now);
        before = now;
        if (ease === "whip" || ease === "cut") continue;
        if ((ease === "snap" || ease === "settle") && motion.shift > worst.accent) Object.assign(worst, { accent: motion.shift, accentAt: frame });
        if ((ease === "glide" || ease === "linear") && motion.shift > worst.aim) Object.assign(worst, { aim: motion.shift, aimAt: frame });
        if (motion.zoom > worst.zoom) Object.assign(worst, { zoom: motion.zoom, zoomAt: frame });
      }
    });
    const percent = (Math.exp(worst.zoom) - 1) * 100;
    if (pov.maxAimSpeed != null && worst.aim > pov.maxAimSpeed) errors.push(`${scene.id}: the picture shifts ${worst.aim.toFixed(0)} px/frame at frame ${worst.aimAt} on a glide or linear move, target is at most ${pov.maxAimSpeed}`);
    if (pov.maxAccentSpeed != null && worst.accent > pov.maxAccentSpeed) errors.push(`${scene.id}: snap or settle move shifts the picture ${worst.accent.toFixed(0)} px/frame at frame ${worst.accentAt}, target is at most ${pov.maxAccentSpeed}`);
    if (pov.maxZoomPercentPerFrame != null && percent > pov.maxZoomPercentPerFrame) errors.push(`${scene.id}: the subject changes size ${percent.toFixed(1)} % in one frame at frame ${worst.zoomAt}, target is at most ${pov.maxZoomPercentPerFrame}`);
    aim = Math.max(aim, worst.aim);
    accent = Math.max(accent, worst.accent);
    zoom = Math.max(zoom, worst.zoom);
  }
  return { errors, stats: { peakAimSpeed: Number(aim.toFixed(1)), peakAccentSpeed: Number(accent.toFixed(1)), peakZoomPercent: Number(((Math.exp(zoom) - 1) * 100).toFixed(1)) } };
}

/** The pov-3d keys in the shape the cinema rules read (ease and roll per key). */
export const povCameraKeys = (scene) => (scene.shots ?? []).flatMap((shot) => shot.keys ?? []);

/** A required joke must be staged, not only written: each beat needs its pause, sound and picture. */
export function checkJokeBeats(spec, humor) {
  if (!humor?.required) return [];
  const beats = spec.jokeBeats ?? [];
  if (!beats.length) return ["jokeBeats: this channel requires at least one staged joke"];
  return beats.flatMap((beat, index) =>
    ["line", "at", "pauseSeconds", "sound", "visual"]
      .filter((field) => !beat[field])
      .map((field) => `jokeBeats[${index}]: needs "${field}"`),
  );
}

async function readSources(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true }).catch(() => []);
  const files = entries.filter((entry) => entry.isFile() && /\.(tsx?|jsx?)$/.test(entry.name));
  const texts = await Promise.all(files.map((entry) => readFile(path.join(entry.parentPath ?? entry.path, entry.name), "utf8")));
  return texts.join("\n");
}

async function main(projectArg) {
  const project = path.resolve(projectArg);
  const spec = JSON.parse(await readFile(path.join(project, ".motion/production-spec.json"), "utf8"));
  const { channels } = JSON.parse(await readFile(DEFAULTS, "utf8"));
  // The format's camera targets win when the channel has formatOverrides for it.
  const channel = channelLook(channels[path.basename(path.dirname(project))], spec.format);
  const sources = {};
  for (const scene of spec.scenes) {
    if (scene.componentPath) {
      sources[scene.id] = await readFile(path.join(project, scene.componentPath), "utf8").catch(() => "");
    }
  }
  // Staging: absent or "stage-2d" is the 2D stage (all checks as before); "pov-3d" swaps the 2D camera and depth
  // targets for the 3D shot rules and must be allowed by the channel's staging block.
  const pov = spec.staging === "pov-3d";
  const srcText = await readSources(path.join(project, "src"));
  // AmalKit renders one camera track across scenes (amal/SceneTrack.ts buildCamTrack); a remake keeps that look
  // without the format name, so the project code decides too.
  const track = /AmalKit/.test(channel?.components ?? "") || /\bbuildCamTrack\b/.test(srcText) ? "continuous" : "scene";
  const result = pov ? { errors: [], stats: {}, targetsChecked: false } : checkCameraPlan(spec, channel?.camera, sources, { track });
  if (spec.staging && !(channel?.staging?.allowed ?? ["stage-2d"]).includes(spec.staging)) {
    result.errors.push(`staging "${spec.staging}" is not allowed for this channel (${(channel?.staging?.allowed ?? ["stage-2d"]).join(", ")})`);
  } else if (pov) {
    const rules = channel.staging["pov-3d"];
    if (rules.notForFormats?.includes(spec.format)) result.errors.push(`staging pov-3d is not used for format "${spec.format}" on this channel; keep it stage-2d`);
    if (spec.theme && rules.notForThemes?.includes(spec.theme)) result.errors.push(`staging pov-3d is not used with the "${spec.theme}" theme; keep it stage-2d`);
    result.errors.push(...checkPovPlan(spec, rules));
    // The picture's shift per frame is the same on-screen quantity as a 2D pan, so the channel's 2D camera limits
    // apply unless the pov-3d block sets its own.
    const measured = measurePovPlan(spec, {
      maxAimSpeed: rules.maxAimSpeed ?? channel.camera?.maxPanSpeed,
      maxAccentSpeed: rules.maxAccentSpeed ?? channel.camera?.maxAccentSpeed,
      maxZoomPercentPerFrame: rules.maxZoomPercentPerFrame ?? channel.camera?.maxZoomPercentPerFrame,
    });
    result.errors.push(...measured.errors);
    result.stats = measured.stats;
  }
  if (!channel && !spec.cameraOverride) {
    result.errors.push(`channel "${path.basename(path.dirname(project))}" has no entry in channel-defaults.json, so camera targets cannot be checked; add one (motion-brainstorming, New channel)`);
  }
  result.errors.push(...checkJokeBeats(spec, channel?.humor));
  result.errors.push(...checkCinemaPlan(pov ? { ...spec, scenes: spec.scenes.map((scene) => ({ ...scene, cameraKeys: povCameraKeys(scene) })) } : withShotKeys(spec), channel?.cinema));
  if (!pov) result.errors.push(...checkDepthPlan(withShotKeys(spec), channel?.depth));
  result.errors.push(...checkTexturePlan(spec, channel?.texture));
  result.errors.push(...checkTextureSource(spec, channel?.texture, srcText));
  console.log(JSON.stringify(result, null, 2));
  process.exitCode = result.errors.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) {
    console.error("Usage: node check-camera-plan.mjs output/<channel-slug>/<project-slug>");
    process.exitCode = 2;
  } else {
    await main(process.argv[2]);
  }
}
