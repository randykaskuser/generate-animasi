import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checkCameraPlan, checkJokeBeats, measurePovPlan, withShotKeys } from "../scripts/check-camera-plan.mjs";
import { channelLook } from "../scripts/channel-look.mjs";

const { channels } = JSON.parse(await readFile(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));
const sn = channels["sejarah-nusantara"];
// The channel's own camera block: an active, cinematic camera (the Akal dan Otak look).
const ado = sn.camera;
// Gate behaviour the shipped channel does not switch on is checked on copies of its camera block with the
// numbers of the calm channels the gate was built on:
// target: slow eased moves, focus pulls required, a whip between sets is not a pan, no separate accent limit.
const target = { ...sn.camera, maxSecondsPerMove: 5, maxPanSpeed: 40, minBigMovePan: 300, minFocusPulls: 1, whipBetweenSets: true, maxAccentSpeed: undefined, maxZoomPercentPerFrame: 8, maxStillSeconds: 8 };
// cerita: calm and breathing, with a tight accent, zoom and still limit.
const cerita = { ...sn.camera, maxSecondsPerMove: 6, maxPanSpeed: 40, minBigMovePan: 200, minFocusPulls: 0, maxAccentSpeed: 100, maxZoomPercentPerFrame: 12, maxStillSeconds: 6 };
const key = (at, cx, cy, zoom = 1) => ({ at, cx, cy, zoom });
const spec = (scenes) => ({ composition: { fps: 30 }, scenes });

const moving = {
  id: "Awal",
  durationInFrames: 197,
  cameraKeys: [key(0, 540, 900, 1.4), key(60, 540, 900, 1.04), key(132, 540, 900, 1.04), key(168, 680, 1690, 1.15), key(197, 680, 1690, 1.18)],
  focusPulls: [{ from: "anjing", to: "lelaki", at: [150, 182] }],
  transition: { type: "fade", durationInFrames: 24, move: "kamera naik keluar sumur" },
};

test("passes a plan like Sepatu dan Anjing", () => {
  assert.deepEqual(checkCameraPlan(spec([moving]), target).errors, []);
});

test("fails a plan like Jembatan Shirath", () => {
  const flat = { id: "Lintasan", durationInFrames: 266, cameraKeys: [key(0, 540, 1000, 1.15), key(266, 540, 960)], transition: { type: "fade", durationInFrames: 24 } };
  const errors = checkCameraPlan(spec([flat]), target).errors.join("\n");
  assert.match(errors, /transition needs/);
  assert.match(errors, /per real camera move/);
  assert.match(errors, /biggest pan/);
  assert.match(errors, /focus pulls/);
});

test("a static scene needs a reason and does not count against the key target", () => {
  assert.match(checkCameraPlan(spec([{ id: "Dalil", durationInFrames: 120 }]), target).errors.join(), /staticReason/);
  const quote = { id: "Dalil", durationInFrames: 900, staticReason: "kutipan dalil harus terbaca" };
  assert.deepEqual(checkCameraPlan(spec([moving, quote]), target).errors, []);
});

test("rejects camera keys typed in scene code", () => {
  const { errors } = checkCameraPlan(spec([moving]), target, { Awal: "const KEYS = [{ at: 0, cx: 540, cy: 900, zoom: 1 }];" });
  assert.match(errors.join(), /typed in the scene code/);
});

test("a user override or a channel without targets skips only the targets", () => {
  const flat = { id: "A", durationInFrames: 300, cameraKeys: [key(0, 540, 960), key(300, 540, 960)] };
  assert.equal(checkCameraPlan({ ...spec([flat]), cameraOverride: "user asked" }, target).targetsChecked, false);
  assert.deepEqual(checkCameraPlan(spec([flat])).errors, []);
});

test("hold keys do not count as camera moves", () => {
  const holds = { id: "A", durationInFrames: 300, cameraKeys: [0, 30, 60, 90, 300].map((at) => key(at, 540, 900)) };
  const { errors, stats } = checkCameraPlan(spec([moving, holds]), target);
  assert.equal(stats.moves, 2);
  assert.match(errors.join(), /per real camera move/);
});

test("a pan that is too fast fails, measured on screen", () => {
  const whip = { id: "A", durationInFrames: 60, cameraKeys: [key(0, 0, 900, 2), key(21, 980, 900, 2)] };
  const { errors, stats } = checkCameraPlan(spec([moving, whip]), target);
  assert.ok(stats.peakPanSpeed > 135 && stats.peakPanSpeed < 141, `peak ${stats.peakPanSpeed}: a glide peaks at about 1.5x its average of 93`);
  assert.match(errors.join(), /peak pan speed/);
});

// A channel that requires a staged joke (the rule shipped on Akal dan Otak; sejarah-nusantara allows humor but does not require it).
const jokeRequired = { required: true, rule: "Every variant has at least one written joke line." };

test("a required joke needs a pause, a sound and a picture", () => {
  const humor = jokeRequired;
  const beat = { line: "Kokoh nggak mempan.", at: 62, pauseSeconds: 1.15, sound: "bip", visual: "ember" };
  assert.match(checkJokeBeats(spec([]), humor).join(), /requires at least one/);
  assert.match(checkJokeBeats({ jokeBeats: [{ ...beat, sound: "" }] }, humor).join(), /"sound"/);
  assert.deepEqual(checkJokeBeats({ jokeBeats: [beat] }, humor), []);
  assert.deepEqual(checkJokeBeats(spec([]), sn.humor), []);
  assert.match(checkJokeBeats(spec([]), humor).join(), /staged joke/);
});

test("channel targets pass the channel's own reference video and fail a flat one", () => {
  const { reference } = ado;
  assert.ok(reference.biggestPan >= ado.minBigMovePan, `reference pan ${reference.biggestPan}`);
  assert.ok(reference.focusPulls >= ado.minFocusPulls, `reference focus pulls ${reference.focusPulls}`);
  // measured: the good Akal dan Otak video moved every 4.86 s, the flat one every 21.1 s
  assert.ok(4.86 <= ado.maxSecondsPerMove && 21.1 > ado.maxSecondsPerMove);
  assert.equal(sn.humor.required, false);
  // the moving plan passes; one slow drift with no big pan does not
  assert.deepEqual(checkCameraPlan(spec([moving]), ado).errors, []);
  const flat = { id: "Peta", durationInFrames: 300, cameraKeys: [key(0, 540, 960, 1), key(300, 560, 960, 1.05)] };
  const errors = checkCameraPlan(spec([flat]), ado).errors.join("\n");
  for (const pattern of [/per real camera move/, /biggest pan/]) assert.match(errors, pattern);
});

import { checkCinemaPlan } from "../scripts/check-camera-plan.mjs";

const cinema = sn.cinema;
const lit = (id, lighting, extra = {}) => ({ id, durationInFrames: 120, cameraKeys: [key(0, 540, 900), { ...key(60, 800, 900), ease: "whip" }], lighting, ...extra });

test("cinema: a lit, eased plan passes the cinema rules", () => {
  const scenes = [
    lit("A", { mood: "night", rays: [{ x: 300, y: 400, angle: 60, length: 1200, spread: 30, color: "#A9C8FF" }], beats: [{ at: 40, kind: "pulse" }] }),
    lit("B", { mood: [{ at: 0, mood: "night" }, { at: 60, mood: "aha" }], lights: [{ x: 1, y: 1, radius: 300, color: "#FFC46B" }, { x: 2, y: 2, radius: 300, color: "#FFC46B" }], beats: [{ at: 50, kind: "flash" }] }),
    lit("C", { mood: "gold" }, { drift: 4 }),
  ];
  assert.deepEqual(checkCinemaPlan(spec(scenes), cinema), []);
});

test("cinema: unlit scenes, bad moods, wild roll and too few beats fail", () => {
  const scenes = [
    { id: "A", durationInFrames: 60, cameraKeys: [key(0, 540, 900), { ...key(30, 540, 900), roll: 14, ease: "bounce" }] },
    lit("B", { mood: "noir" }, { drift: 20 }),
  ];
  const errors = checkCinemaPlan(spec(scenes), cinema).join("\n");
  for (const pattern of [/A: needs lighting.mood/, /unknown mood "noir"/, /unknown ease "bounce"/, /roll 14/, /drift 20/, /motivated lights/, /light beats/]) assert.match(errors, pattern);
});

test("channels without a cinema block, or a cinemaOverride, skip the cinema rules", () => {
  assert.deepEqual(checkCinemaPlan(spec([{ id: "A" }]), undefined), []);
  assert.deepEqual(checkCinemaPlan({ ...spec([{ id: "A" }]), cinemaOverride: "user asked" }, cinema), []);
});

import { checkDepthPlan } from "../scripts/check-camera-plan.mjs";

const PLANES = [{ id: "langit", k: 40 }, { id: "kota", k: 2.6 }, { id: "dinding", k: 1.2 }, { id: "tokoh", k: 1 }, { id: "tikar", k: 0.62 }];
const deep = (over = {}) => ({
  id: "Kisah",
  durationInFrames: 900,
  planes: PLANES,
  ambient: ["burung di atas kota", "pelepah bergoyang"],
  lighting: { rays: [{ x: 1055, y: 620, angle: 72, length: 820, spread: 26 }], lights: [{ x: 1842, y: 638, radius: 360, color: "#FFC872" }] },
  cameraKeys: [{ at: 0, cx: 650, cy: 1110, zoom: 1.3, lens: 1 }, { at: 24, cx: 650, cy: 1110, zoom: 1.3, lens: 2.4 }],
  namedMoves: [
    { move: "pull-back", at: 240, seconds: 2.1, beat: "Kisah" },
    { move: "dolly-zoom", at: 718, seconds: 0.8, beat: "jatuh" },
    { move: "land", at: 2100, seconds: 1.4, beat: "piring" },
  ],
  ...over,
});

// A calmer depth block (as shipped on Cerita Singkatku): no whip, and a dolly zoom capped at lens 1.6.
const gentleDepth = { ...sn.depth, moves: sn.depth.moves.filter((move) => move !== "whip"), maxLens: 1.6 };

test("depth: a plan like the approved piring-yang-pecah pilot passes, and a gentle lens passes a calm block", () => {
  assert.deepEqual(checkDepthPlan(spec([deep()]), sn.depth), []);
  const calm = deep({ cameraKeys: [{ at: 0, cx: 650, cy: 1110, zoom: 1.3, lens: 1 }, { at: 24, cx: 650, cy: 1110, zoom: 1.3, lens: 1.5 }] });
  assert.deepEqual(checkDepthPlan(spec([calm]), gentleDepth), []);
});

test("depth: a flat wall-and-floor scene fails", () => {
  const flat = deep({ planes: [{ id: "set", k: 1 }], ambient: [], namedMoves: [], lighting: {} });
  const errors = checkDepthPlan(spec([flat]), sn.depth).join("\n");
  assert.match(errors, /1 depth planes/);
  assert.match(errors, /far plane/);
  assert.match(errors, /foreground plane/);
  assert.match(errors, /ambient life/);
  assert.match(errors, /no "pull-back"/);
  assert.match(errors, /motivated lights/);
});

test("depth: a calm block has no whip and a gentle dolly zoom; a dolly zoom needs lens keys", () => {
  const depth = gentleDepth;
  const whip = deep({ namedMoves: [...deep().namedMoves, { move: "whip", at: 1200, seconds: 1, beat: "rumah" }] });
  assert.match(checkDepthPlan(spec([whip]), depth).join(), /"whip" is not allowed/);
  assert.match(checkDepthPlan(spec([deep()]), depth).join(), /lens 2.4 is past 1.6/);
  assert.match(checkDepthPlan(spec([deep({ cameraKeys: [] })]), sn.depth).join(), /needs camera keys with "lens"/);
  assert.deepEqual(checkDepthPlan({ ...spec([deep({ planes: [] })]), depthOverride: "user asked for flat" }, depth), []);
});

test("a whip between sets does not count as a pan to read", () => {
  const cross = { id: "A", durationInFrames: 120, cameraKeys: [key(0, 1450, 900, 0.8), { ...key(48, 3720, 1000, 0.55), ease: "whip" }] };
  // At this channel's 60 px/frame limit the whip would pass either way, so both halves use a 40 px/frame limit
  // (the calm channels'): with the exemption it passes, without it the same whip is too fast.
  const calm = target;
  assert.equal(calm.whipBetweenSets, true);
  assert.doesNotMatch(checkCameraPlan(spec([moving, cross]), calm).errors.join(), /peak pan speed/);
  assert.match(checkCameraPlan(spec([moving, cross]), { ...calm, whipBetweenSets: false }).errors.join(), /peak pan speed/);
});

test("texture: the channel plans texture on set surfaces, never on text or faces", async () => {
  const { checkTexturePlan } = await import("../scripts/check-camera-plan.mjs");
  const surfaces = [
    { target: "wall", layers: ["plaster", "slab"] },
    { target: "lawn", layers: ["grass", "patches"] },
    { target: "fence", layers: ["wood"] },
  ];
  {
    const texture = sn.texture;
    assert.equal(sn.style.traits.texture, "storybook-paper");
    assert.deepEqual(checkTexturePlan({ ...spec([]), texture: { surfaces } }, texture), []);
    assert.match(checkTexturePlan(spec([]), texture).join(), /0 textured surfaces/);
    const bad = [...surfaces, { target: "fact card", layers: ["paper2"] }];
    const errors = checkTexturePlan({ ...spec([]), texture: { surfaces: bad } }, texture).join("\n");
    assert.match(errors, /unknown layers paper2/);
    assert.match(errors, /texture is for the set only/);
    assert.deepEqual(checkTexturePlan({ ...spec([]), textureOverride: "user asked for flat" }, texture), []);
  }
});

test("texture: planned surfaces fail when src never mounts TextureProvider", async () => {
  const { checkTextureSource } = await import("../scripts/check-camera-plan.mjs");
  const texture = sn.texture;
  const planned = { ...spec([]), texture: { surfaces: [{ target: "wall", layers: ["plaster"] }] } };
  assert.match(checkTextureSource(planned, texture, "export const A = () => <Wall />;").join(), /never uses TextureProvider/);
  assert.deepEqual(checkTextureSource(planned, texture, "<TextureProvider paper={0.4}>"), []);
  assert.deepEqual(checkTextureSource({ ...planned, textureOverride: "flat on request" }, texture, ""), []);
  assert.deepEqual(checkTextureSource(planned, undefined, ""), []);
});

import { checkPovPlan } from "../scripts/check-camera-plan.mjs";

const pov = sn.staging["pov-3d"];
const shot = (pos, target, more = {}) => ({ keys: [{ at: 0, pos, target }, { at: 40, pos: [pos[0] + 0.2, pos[1], pos[2]], target, ease: "glide" }], ...more });

test("pov-3d: cuts that change height, angle and distance pass", () => {
  const spec = { scenes: [{ id: "S1", shots: [shot([3.3, 1.45, 3.0], [1.5, 1.3, 3.6]), shot([2.75, 1.42, 3.7], [2.9, 1.5, 4.72]), shot([0.45, 2.55, 1.5], [2.1, 0.35, 3.95])] }] };
  assert.deepEqual(checkPovPlan(spec, pov), []);
});

test("pov-3d: a straight-down shot needs a reason (seated figures read badly from above)", () => {
  const down = { scenes: [{ id: "S9", shots: [shot([0.02, 3.4, 6.3], [0, 0.76, 6.32])] }] };
  assert.match(checkPovPlan(down, pov).join(), /degrees down/);
  const reasoned = { scenes: [{ id: "S9", shots: [shot([0.02, 3.4, 6.3], [0, 0.76, 6.32], { topDownReason: "map of the maze" })] }] };
  assert.deepEqual(checkPovPlan(reasoned, pov), []);
});

test("pov-3d: looking straight up the well shaft at him fails too", () => {
  const up = { scenes: [{ id: "S1", shots: [shot([0, -5.2, 0], [0.02, 3, 0.3])] }] };
  assert.match(checkPovPlan(up, pov).join(), /degrees up/);
});

test("pov-3d: a cut that only nudges the camera fails, and a scene needs world shots", () => {
  const nudge = { scenes: [{ id: "S2", shots: [shot([2, 1.5, 1], [2, 1.4, 5]), shot([2.1, 1.55, 1.1], [2, 1.4, 5])] }, { id: "S3" }] };
  const errors = checkPovPlan(nudge, pov).join("\n");
  assert.match(errors, /changes 0 of height, angle and distance/);
  assert.match(errors, /S3: pov-3d needs "shots"/);
});


test("speed is replayed from the real curve: a snap is faster than the same glide", () => {
  const move = (ease) => ({ id: "A", durationInFrames: 60, cameraKeys: [key(0, 200, 900), { ...key(20, 900, 900), ease }, key(60, 900, 900)] });
  const glide = checkCameraPlan(spec([moving, move("glide")]), ado).stats;
  const snap = checkCameraPlan(spec([moving, move("snap")]), ado).stats;
  assert.ok(glide.peakAccentSpeed < 30, "a glide is not an accent move");
  assert.ok(snap.peakAccentSpeed > 2 * 35, `snap peaks at ${snap.peakAccentSpeed}; its average is 35`);
});

test("an accent move past the channel's accent limit fails, a glide limit does not apply to it", () => {
  const snap = { id: "A", durationInFrames: 40, cameraKeys: [key(0, 100, 900), { ...key(8, 900, 900), ease: "snap" }, key(40, 900, 900)] };
  const { errors, stats } = checkCameraPlan(spec([moving, snap]), cerita);
  assert.ok(stats.peakAccentSpeed > cerita.maxAccentSpeed);
  assert.match(errors.join("\n"), /A: snap or settle move peaks at/);
  assert.doesNotMatch(errors.join("\n"), /peak pan speed/);
});

test("a diagonal pan counts both directions", () => {
  const diag = { id: "A", durationInFrames: 60, cameraKeys: [key(0, 100, 300), { ...key(30, 700, 900), ease: "linear" }, key(60, 700, 900)] };
  const { stats } = checkCameraPlan(spec([diag]), ado);
  assert.ok(Math.abs(stats.peakPanSpeed - Math.hypot(600, 600) / 30) < 0.5, `peak ${stats.peakPanSpeed}`);
});

test("a zoom that is too fast fails", () => {
  const crash = { id: "A", durationInFrames: 60, cameraKeys: [key(0, 540, 900, 1), key(6, 540, 900, 4), key(60, 540, 900, 4)] };
  const { errors, stats } = checkCameraPlan(spec([moving, crash]), cerita);
  assert.ok(stats.peakZoomPercent > cerita.maxZoomPercentPerFrame);
  assert.match(errors.join("\n"), /A: zoom changes .* % in one frame/);
});

test("a camera that goes still for too long fails, unless the scene says why", () => {
  const dead = { id: "A", startFrame: 197, durationInFrames: 400, cameraKeys: [key(0, 540, 900), key(40, 800, 900), key(60, 820, 900)] };
  const { errors, stats } = checkCameraPlan(spec([moving, dead]), ado);
  assert.ok(stats.longestStillSeconds > 10, `longest still ${stats.longestStillSeconds}`);
  assert.match(errors.join("\n"), /A: camera is still for 11\.\d s/);
  assert.deepEqual(checkCameraPlan(spec([moving, { ...dead, holdReason: "kartu dalil dibaca" }]), ado).errors.filter((e) => /still for/.test(e)), []);
});

test("keys on the same frame or out of order are an error, not a silent skip", () => {
  const twin = { id: "A", durationInFrames: 60, cameraKeys: [key(0, 100, 900), key(20, 500, 900), key(20, 500, 900), key(60, 900, 900)] };
  const back = { id: "B", durationInFrames: 60, cameraKeys: [key(0, 100, 900), key(40, 500, 900), key(20, 900, 900)] };
  const { errors, stats } = checkCameraPlan(spec([moving, twin, back]), ado);
  assert.match(errors.join("\n"), /A: camera keys at 20 and 20 must be in rising order/);
  assert.match(errors.join("\n"), /B: camera keys at 40 and 20 must be in rising order/);
  assert.ok(Number.isFinite(stats.peakPanSpeed));
});

test("a cut move is not a pan, and a whip keeps its average-speed check", () => {
  const cut = { id: "A", durationInFrames: 60, cameraKeys: [key(0, 100, 900), { ...key(30, 3000, 900), ease: "cut" }, key(60, 3050, 900)] };
  assert.ok(checkCameraPlan(spec([moving, cut]), ado).stats.peakPanSpeed < 60);
  const whip = { id: "A", durationInFrames: 60, cameraKeys: [key(0, 100, 900), { ...key(10, 2100, 900), ease: "whip" }, key(60, 2100, 900)] };
  assert.match(checkCameraPlan(spec([moving, whip]), ado).errors.join("\n"), /peak pan speed/);
});

test("one continuous track (AmalKit SceneTrack) has no stop where one scene hands over to the next", () => {
  const a = { id: "A", startFrame: 0, durationInFrames: 60, cameraKeys: [key(0, 100, 900), key(60, 500, 900)] };
  const b = { id: "B", startFrame: 60, durationInFrames: 60, cameraKeys: [key(0, 500, 900), key(60, 900, 900)] };
  const perScene = checkCameraPlan(spec([a, b]), ado).stats;
  const joined = checkCameraPlan(spec([a, b]), ado, {}, { track: "continuous" }).stats;
  // per scene each glide runs rest to rest (peak 1.5x); joined, the camera flows through the hand-over
  assert.ok(joined.peakPanSpeed < perScene.peakPanSpeed - 0.5, `joined ${joined.peakPanSpeed}, per scene ${perScene.peakPanSpeed}`);
});

test("a channel without an accent limit still fails a too-fast snap, on its average", () => {
  const snap = { id: "A", durationInFrames: 40, cameraKeys: [key(0, 100, 900), { ...key(8, 900, 900), ease: "snap" }, key(40, 900, 900)] };
  const noAccent = { ...target, maxAccentSpeed: undefined };
  assert.match(checkCameraPlan(spec([moving, snap]), noAccent).errors.join("\n"), /peak pan speed is 150 px\/frame/);
});

test("a holdReason excuses the still camera only, not a move that is too fast", () => {
  const snap = { id: "A", durationInFrames: 400, holdReason: "kartu dibaca", cameraKeys: [key(0, 100, 900), { ...key(8, 900, 900), ease: "snap" }, key(40, 900, 900)] };
  const errors = checkCameraPlan(spec([moving, snap]), cerita).errors.join("\n");
  assert.match(errors, /A: snap or settle move peaks at/);
  assert.doesNotMatch(errors, /still for/);
});

test("a scene ends where the next one starts, even when its durationInFrames holds the end frame", () => {
  const a = { id: "A", startFrame: 0, durationInFrames: 100, cameraKeys: [key(0, 100, 900), key(100, 800, 900)] };
  const b = { id: "B", startFrame: 100, durationInFrames: 900, cameraKeys: [key(0, 800, 900), key(100, 100, 900)] };
  const c = { id: "C", startFrame: 200, durationInFrames: 300, cameraKeys: [key(0, 100, 900), key(100, 800, 900)] };
  const plan = { composition: { fps: 30, durationInFrames: 300 }, scenes: [a, b, c] };
  assert.ok(checkCameraPlan(plan, ado).stats.longestStillSeconds < 1);
});

test("2D keys under scene.shots are read: each shot is its own move list, a shot boundary is a cut", () => {
  const shots = {
    id: "A",
    durationInFrames: 120,
    shots: [
      { set: "yard", from: 0, to: 60, keys: [key(0, 100, 900), key(60, 700, 900)] },
      { set: "top", from: 60, to: 120, keys: [key(60, 3000, 300), { ...key(120, 3200, 300), ease: "linear" }] },
    ],
  };
  const { errors, stats } = checkCameraPlan(spec([moving, shots]), ado);
  assert.doesNotMatch(errors.join("\n"), /needs at least 2 cameraKeys/);
  assert.equal(stats.keys, moving.cameraKeys.length + 4);
  assert.ok(stats.biggestPan >= 600);
  // the jump from the yard (700) to the top view (3000) is a cut, not a 2300 px pan
  assert.ok(stats.peakPanSpeed < 60, `peak ${stats.peakPanSpeed}`);
  const one = { id: "B", durationInFrames: 60, shots: [{ from: 0, to: 60, keys: [key(0, 100, 900)] }] };
  assert.match(checkCameraPlan(spec([moving, one]), ado).errors.join("\n"), /B: needs at least 2 cameraKeys in every shot/);
  assert.equal(withShotKeys(spec([shots])).scenes[0].cameraKeys.length, 4);
});

const pkey = (at, pos, target, extra = {}) => ({ at, pos, target, f: 900, ...extra });
const povScene = (keys) => ({ scenes: [{ id: "S", shots: [{ keys }] }] });

test("pov-3d speed: an orbit, a truck and a dolly are all seen", () => {
  // orbit: 30 degrees around a fixed target in 30 frames, the aim point never leaves the centre
  const orbit = measurePovPlan(povScene([pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(30, [2, 1.5, -3.46], [0, 1.5, 0])])).stats;
  assert.ok(orbit.peakAimSpeed > 12 && orbit.peakAimSpeed < 20, `orbit ${orbit.peakAimSpeed}: 1 degree a frame at f 900 is about 15.7 px`);
  // truck: camera and target slide 1 m sideways together in 30 frames, the view direction never turns
  const truck = measurePovPlan(povScene([pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(30, [1, 1.5, -4], [1, 1.5, 0])])).stats;
  assert.ok(truck.peakAimSpeed > 6 && truck.peakAimSpeed < 9, `truck ${truck.peakAimSpeed}: 1/30 m at 4 m and f 900 is 7.5 px`);
  // dolly: straight in from 4 m to 2 m, nothing shifts but the subject doubles
  const dolly = measurePovPlan(povScene([pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(30, [0, 1.5, -2], [0, 1.5, 0])])).stats;
  assert.ok(dolly.peakAimSpeed < 0.01);
  assert.ok(dolly.peakZoomPercent > 2 && dolly.peakZoomPercent < 4.5, `dolly ${dolly.peakZoomPercent} % a frame`);
});

test("pov-3d speed: a key without an ease is linear, as in the engine; snap counts as an accent; limits fail", async () => {
  const engine = await readFile(new URL("../motion-kit/pov/engine.tsx", import.meta.url), "utf8");
  assert.match(engine, /ease: q\.ease \?\? "linear"/);
  const keys = [pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(30, [2, 1.5, -3.46], [0, 1.5, 0])];
  const linear = measurePovPlan(povScene(keys)).stats.peakAimSpeed;
  const glide = measurePovPlan(povScene([keys[0], { ...keys[1], ease: "glide" }])).stats.peakAimSpeed;
  assert.ok(glide > linear * 1.3, `glide ${glide} peaks above linear ${linear}`);
  const snap = measurePovPlan(povScene([keys[0], { ...keys[1], ease: "snap" }]), { maxAccentSpeed: 22, maxAimSpeed: 12 });
  assert.equal(snap.stats.peakAimSpeed, 0);
  assert.match(snap.errors.join("\n"), /S: snap or settle move shifts the picture/);
  assert.match(measurePovPlan(povScene(keys), { maxAimSpeed: 12 }).errors.join("\n"), /S: the picture shifts 1\d px\/frame/);
  assert.deepEqual(measurePovPlan(povScene(keys)).errors, []);
  assert.match(measurePovPlan(povScene([keys[1], keys[0]])).errors.join("\n"), /rising order/);
});

test("pov-3d limits fall back to the channel's 2D camera limits", async () => {
  const gate = await readFile(new URL("../scripts/check-camera-plan.mjs", import.meta.url), "utf8");
  assert.match(gate, /maxAimSpeed: rules\.maxAimSpeed \?\? channel\.camera\?\.maxPanSpeed/);
  assert.equal(sn.staging["pov-3d"].maxAimSpeed, undefined, "sejarah-nusantara sets no 3D number of its own yet");
  assert.ok(sn.camera.maxPanSpeed >= 40);
  // a 30 degree orbit in one second (15.7 px/frame) passes the 2D pan limit of 40
  const orbit = povScene([pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(30, [2, 1.5, -3.46], [0, 1.5, 0])]);
  assert.deepEqual(measurePovPlan(orbit, { maxAimSpeed: sn.camera.maxPanSpeed }).errors, []);
});

test("3D: a snap or settle has a limit of its own", () => {
  // The channel's pov-3d block sets no accent limit, so the gate uses its 2D one; a calm channel sets 100.
  assert.equal(sn.staging["pov-3d"].maxAccentSpeed, undefined);
  const snPov = { ...sn.staging["pov-3d"], maxAccentSpeed: cerita.maxAccentSpeed };
  // a 90 degree swing in 12 frames on a snap: far past the limit
  const fast = povScene([pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(12, [4, 1.5, 0], [0, 1.5, 0], { ease: "snap" })]);
  assert.match(measurePovPlan(fast, snPov).errors.join("\n"), /S: snap or settle move shifts the picture \d+ px\/frame/);
  // the approved Sepatu pilot's strongest accent (2.7 px/frame) and a gentle settle pass
  const gentle = povScene([pkey(0, [0, 1.5, -4], [0, 1.5, 0]), pkey(40, [0.6, 1.5, -3.9], [0, 1.5, 0], { ease: "settle" })]);
  assert.deepEqual(measurePovPlan(gentle, snPov).errors, []);
});
