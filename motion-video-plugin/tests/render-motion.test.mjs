import test from "node:test";
import assert from "node:assert/strict";
import { analyseMotion, frameDiffs, plannedJumps } from "../scripts/check-render-motion.mjs";

const steady = (n, level = 1) => Array.from({ length: n }, (_, i) => (i === 0 ? 0 : level + 0.1 * Math.sin(i)));

test("a steady move lists nothing and passes", () => {
  const { errors, inspect } = analyseMotion(steady(300));
  assert.deepEqual(errors, []);
  assert.deepEqual(inspect, []);
});

test("a single-frame pop is listed with its frame", () => {
  const diffs = steady(300);
  diffs[140] = 4.3;
  const { errors, inspect } = analyseMotion(diffs);
  assert.deepEqual(errors, []);
  assert.equal(inspect.length, 1);
  assert.equal(inspect[0].frame, 140);
  assert.match(inspect[0].kind, /single-frame jump/);
});

test("a planned cut is not listed; the same jump without a plan is", () => {
  const diffs = steady(300);
  diffs[120] = 60;
  assert.deepEqual(analyseMotion(diffs, { planned: [121] }).inspect, []);
  const { inspect } = analyseMotion(diffs);
  assert.equal(inspect[0].frame, 120);
  assert.match(inspect[0].kind, /hard jump/);
});

test("frames next to a cut are not pops, and a whip over several frames is listed once", () => {
  const diffs = steady(300);
  diffs[118] = 5;
  diffs[120] = 60;
  diffs[121] = 40;
  diffs[122] = 30;
  const { inspect } = analyseMotion(diffs);
  assert.deepEqual(inspect.map((item) => item.frame), [120]);
});

test("a frozen picture fails after 3 seconds, a short hold does not", () => {
  const diffs = steady(600);
  for (let i = 200; i < 260; i += 1) diffs[i] = 0;
  assert.deepEqual(analyseMotion(diffs).errors, []);
  for (let i = 200; i < 300; i += 1) diffs[i] = 0;
  const { errors, stats } = analyseMotion(diffs);
  assert.match(errors.join(), /frozen from frame 200 for at least 3 s/);
  assert.equal(errors.length, 1);
  assert.equal(stats.longestFrozenSeconds, 3.3);
});

test("planned jumps come from scene starts, shot starts, cut and whip keys and flash beats", () => {
  const spec = {
    scenes: [
      { id: "A", startFrame: 0, cameraKeys: [{ at: 0 }, { at: 40, ease: "cut" }, { at: 90 }] },
      { id: "B", startFrame: 100, cameraKeys: [{ at: 100 }, { at: 130, ease: "whip" }], lighting: { beats: [{ at: 150, kind: "flash" }, { at: 160, kind: "sweep" }] } },
      { id: "C", startFrame: 200, shots: [{ keys: [{ at: 0 }, { at: 30 }] }, { keys: [{ at: 30 }, { at: 60 }] }] },
    ],
  };
  const planned = plannedJumps(spec);
  for (const frame of [0, 40, 100, 130, 150, 200, 230]) assert.ok(planned.includes(frame), `frame ${frame} missing`);
  assert.ok(planned.includes(115), "the middle of the whip");
  assert.ok(!planned.includes(160) && !planned.includes(90));
});

test("without ffmpeg the check is an error, never a pass", () => {
  assert.throws(() => frameDiffs("x.mp4", { ffmpeg: "ffmpeg-that-is-not-installed" }), /ffmpeg is needed/);
});

test("planned jumps: the key base is decided once per scene, so a late shot is not read as absolute", () => {
  // scene starts at 100; its shots are written from the scene start; the second shot's first key (150) is past 100
  const spec = { scenes: [{ id: "A", startFrame: 100, shots: [{ keys: [{ at: 0 }, { at: 150 }] }, { keys: [{ at: 150 }, { at: 200 }] }] }] };
  const planned = plannedJumps(spec);
  assert.ok(planned.includes(250), "second shot starts at 100 + 150");
  assert.ok(!planned.includes(150));
});
