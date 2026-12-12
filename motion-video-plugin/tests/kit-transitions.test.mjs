import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checkCameraPlan, kitTransitionErrors } from "../scripts/check-camera-plan.mjs";

const kit = (file) => new URL(`../motion-kit/transitions/${file}`, import.meta.url);
const { transitions } = JSON.parse(await readFile(kit("transitions.json"), "utf8"));
const source = await readFile(kit("Transitions.tsx"), "utf8");

test("the transition list and Transitions.tsx name the same ids", () => {
  const union = source.match(/export type KitTransitionId = ([^;]+);/)[1].match(/"([^"]+)"/g).map((id) => id.slice(1, -1));
  const listed = Object.entries(transitions);
  assert.deepEqual(listed.filter(([, entry]) => entry.kind === "transition").map(([id]) => id).sort(), union.sort());
  for (const [id, entry] of listed) {
    assert.match(source, new RegExp(`"${id}"`), `${id} is not built in Transitions.tsx`);
    assert.equal(entry.shortensTimeline, entry.kind === "transition", `${id}: only a transition shortens the timeline`);
    assert.ok(entry.useFor.length > 10, `${id} needs a useFor line`);
  }
});

const scene = (transition) => ({ id: "S1", transition });

test("a kit transition must carry what it needs", () => {
  assert.deepEqual(kitTransitionErrors(scene({ type: "iris", origin: [0.5, 0.4], move: "x" })), []);
  assert.match(kitTransitionErrors(scene({ type: "iris", move: "x" })).join("\n"), /needs origin/);
  assert.match(kitTransitionErrors(scene({ type: "match-zoom", origin: [540, 960] })).join("\n"), /needs origin/);
  assert.match(kitTransitionErrors(scene({ type: "whip", direction: "sideways" })).join("\n"), /direction must be one of left, right, up, down/);
  assert.match(kitTransitionErrors(scene({ type: "light-leak", durationInFrames: 12.5 })).join("\n"), /whole number/);
  assert.deepEqual(kitTransitionErrors(scene({ type: "whip" })), []);
});

test("older transition types are left alone", () => {
  for (const type of ["fade", "cut", "dissolve", "continuous-camera", "none"]) assert.deepEqual(kitTransitionErrors(scene({ type })), []);
  assert.deepEqual(kitTransitionErrors({ id: "S1" }), []);
});

test("the camera gate reports a bad kit transition", () => {
  const spec = {
    composition: { fps: 30, durationInFrames: 120 },
    scenes: [{ id: "S1", startFrame: 0, durationInFrames: 120, staticReason: "card", transition: { type: "iris", reason: "reveal" } }],
  };
  const result = checkCameraPlan(spec, {});
  assert.match(JSON.stringify(result), /S1: transition \\"iris\\" needs origin/);
});

// ---------------------------------------------------------------- shot cuts (pov-3d)
const { shotCutErrors } = await import("../scripts/check-camera-plan.mjs");
const shotCutsSource = await readFile(kit("ShotCuts.tsx"), "utf8");
const shots = (transition, extra = {}) => ({
  id: "S1",
  shots: [
    { id: "a", start: 0, end: 4, transition },
    { id: "b", start: 4, end: 8, ...extra },
  ],
});

test("ShotCuts builds every id in the transition list", () => {
  const known = shotCutsSource.match(/const KNOWN: ShotCutType\[\] = \[([^\]]+)\]/)[1].match(/"([^"]+)"/g).map((id) => id.slice(1, -1));
  assert.deepEqual(known.sort(), Object.keys(transitions).sort());
  assert.doesNotMatch(shotCutsSource, /@remotion\/transitions"/, "ShotCuts.tsx must run without @remotion/transitions");
});

test("a shot transition must be a kit id that fits its cut", () => {
  assert.deepEqual(shotCutErrors(shots({ type: "iris", origin: [0.5, 0.4] })), []);
  assert.deepEqual(shotCutErrors(shots(undefined)), []);
  assert.match(shotCutErrors(shots({ type: "fade" })).join("\n"), /not a kit transition/);
  assert.match(shotCutErrors(shots({ type: "iris" })).join("\n"), /needs origin/);
  assert.match(shotCutErrors(shots({ type: "whip", durationInFrames: 200 })).join("\n"), /more than half of a shot/);
  assert.match(shotCutErrors(shots({ type: "whip" }, { whipIn: { frames: 8 } })).join("\n"), /already whips in/);
  const last = { id: "S1", shots: [{ id: "a", start: 0, end: 4, transition: { type: "whip" } }] };
  assert.match(shotCutErrors(last).join("\n"), /last shot/);
});

test("the 3D gate (checkPovPlan) reports a bad shot transition", async () => {
  const { checkPovPlan } = await import("../scripts/check-camera-plan.mjs");
  const key = (at) => ({ at, pos: [0, 1.5, 3], target: [0, 1, 0], f: 1000 });
  const spec = (transition) => ({
    staging: "pov-3d",
    fps: 30,
    scenes: [{ id: "part-1", shots: [{ id: "a", start: 0, end: 4, keys: [key(0), key(120)], transition }, { id: "b", start: 4, end: 8, keys: [key(120), key(240)] }] }],
  });
  const rules = { maxDownPitch: 70, minCutHeight: 0, minCutTurn: 0, minCutDistanceRatio: 1 };
  const bad = checkPovPlan(spec({ type: "iris" }), rules).join("\n");
  assert.match(bad, /part-1 a: transition "iris" needs origin/);
  const good = checkPovPlan(spec({ type: "iris", origin: [0.5, 0.45] }), rules).join("\n");
  assert.doesNotMatch(good, /transition/);
});
