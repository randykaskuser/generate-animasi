import test from "node:test";
import assert from "node:assert/strict";
import { channelAt, curveAt, rampIn } from "../motion-kit/cinema/keyCurve.ts";

// Stand-ins for Cinema.tsx EASES (the real glide is a remotion bezier; any function works for these rules).
const fns = {
  glide: (t) => t * t * (3 - 2 * t),
  snap: (t) => t * t,
  linear: (t) => t,
};
const old = (ats, vals, eases, frame) => {
  if (frame <= ats[0]) return vals[0];
  if (frame >= ats[ats.length - 1]) return vals[vals.length - 1];
  let i = 0;
  while (i < ats.length - 2 && frame >= ats[i + 1]) i += 1;
  const p = fns[eases[i + 1] ?? "glide"]((frame - ats[i]) / (ats[i + 1] - ats[i]));
  return vals[i] + (vals[i + 1] - vals[i]) * p;
};
const speed = (ats, vals, eases, frame) => Math.abs(curveAt(ats, vals, eases, frame + 0.5, fns) - curveAt(ats, vals, eases, frame - 0.5, fns));
const frames = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

test("a glide through a key that keeps going does not stop there", () => {
  const ats = [0, 40, 80];
  const vals = [0, 400, 800];
  assert.ok(speed(ats, vals, [], 40) > 5, `speed at the middle key is ${speed(ats, vals, [], 40)}, average is 10`);
  for (const [i, at] of ats.entries()) assert.equal(curveAt(ats, vals, [], at, fns), vals[i]);
});

test("a slow glide into a fast glide passes the key at a speed between the two", () => {
  const ats = [0, 60, 90];
  const vals = [0, 120, 720];
  const s = speed(ats, vals, [], 60);
  assert.ok(s > 2 && s < 20, `speed at the key is ${s}; the moves average 2 and 20`);
});

test("moves that end the run keep the old curve exactly", () => {
  const cases = [
    { ats: [0, 30], vals: [100, 500], eases: [] },
    { ats: [0, 30, 60], vals: [100, 500, 500], eases: [] }, // hold after the move
    { ats: [0, 30, 60], vals: [100, 500, 200], eases: [] }, // reversal
    { ats: [0, 30, 60], vals: [100, 500, 900], eases: [undefined, "glide", "snap"] }, // accent next
    { ats: [0, 30, 60], vals: [100, 500, 900], eases: [undefined, "linear", "glide"] }, // accent before
    { ats: [10, 10, 40], vals: [0, 300, 600], eases: [] }, // two keys on one frame (a cut)
  ];
  for (const c of cases) {
    for (const f of frames(c.ats[0] - 2, c.ats[c.ats.length - 1] + 2)) {
      assert.equal(curveAt(c.ats, c.vals, c.eases, f, fns), old(c.ats, c.vals, c.eases, f), `frame ${f} of ${JSON.stringify(c.vals)}`);
    }
  }
});

test("a channel that holds or turns back still rests at the key", () => {
  assert.ok(speed([0, 30, 60, 90], [0, 300, 300, 600], [], 30) < 0.5);
  assert.ok(speed([0, 30, 60], [0, 300, 100], [], 30) < 0.5);
});

test("a flowing run never overshoots a key and never beats 1.5x its fastest move", () => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let run = 0; run < 200; run += 1) {
    const ats = [0];
    const vals = [0];
    for (let i = 0; i < 4; i += 1) {
      ats.push(ats[i] + 8 + Math.floor(rnd() * 80));
      vals.push(vals[i] + 5 + rnd() * 900);
    }
    const fastest = Math.max(...ats.slice(1).map((at, i) => (vals[i + 1] - vals[i]) / (at - ats[i])));
    let prev = curveAt(ats, vals, [], 0, fns);
    for (let f = 0.25; f <= ats[4]; f += 0.25) {
      const now = curveAt(ats, vals, [], f, fns);
      assert.ok(now >= prev - 1e-9, `run ${run}: value goes back at frame ${f}`);
      assert.ok((now - prev) / 0.25 <= fastest * 1.5 + 1e-6, `run ${run}: speed ${(now - prev) / 0.25} at frame ${f}, fastest move averages ${fastest}`);
      prev = now;
    }
  }
});

test("channelAt reads a channel from keys, in log space when asked", () => {
  const keys = [{ at: 0, zoom: 1 }, { at: 30, zoom: 2, ease: "linear" }, { at: 60, zoom: 4 }, { at: 90, zoom: 8 }];
  const zoom = (f, log) => channelAt(keys, f, fns, (k) => k.zoom, log);
  assert.ok(Math.abs(zoom(15, true) - Math.SQRT2) < 1e-12, "a linear move in log space passes the geometric middle");
  assert.equal(zoom(15, false), 1.5);
  assert.equal(zoom(60, true), 4);
  // 2 -> 4 -> 8 are two glides that keep going: the middle key is passed at speed in log space too
  assert.ok(zoom(60.5, true) - zoom(59.5, true) > 0.03, "zoom keeps growing through the key");
});

test("rampIn starts a move from rest and leaves the rest of it even", () => {
  assert.equal(rampIn(0, 0.15), 0);
  assert.ok(Math.abs(rampIn(1, 0.15) - 1) < 1e-12);
  assert.ok(rampIn(0.01, 0.15) / 0.01 < 0.05, "almost no speed in the first hundredth");
  let prev = 0;
  for (let i = 1; i <= 200; i += 1) {
    const now = rampIn(i / 200, 0.15);
    assert.ok(now > prev, `goes back at ${i}`);
    prev = now;
  }
  // even speed after the ramp, and no jump in speed where the ramp ends
  const slope = (t) => (rampIn(t + 1e-4, 0.15) - rampIn(t - 1e-4, 0.15)) / 2e-4;
  assert.ok(Math.abs(slope(0.5) - slope(0.9)) < 1e-6);
  assert.ok(Math.abs(slope(0.149) - slope(0.151)) < 0.02);
  assert.equal(rampIn(0.4, 0), 0.4);
});
