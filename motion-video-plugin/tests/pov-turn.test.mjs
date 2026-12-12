import test from "node:test";
import assert from "node:assert/strict";
import { faceTurn, turnSquash, viewOf } from "../motion-kit/pov/proj.ts";

const deg = (d) => Math.cos((d * Math.PI) / 180);

test("viewOf keeps the rule actor() had: side below the threshold, else front or back", () => {
  for (let i = -100; i <= 100; i += 1) {
    const turn = i / 100;
    for (const side of [0.4, 0.45, 0.5]) {
      const old = Math.abs(turn) < side ? "side" : turn > 0 ? "front" : "back";
      assert.equal(viewOf(turn, side), old, `turn ${turn}, sideBelow ${side}`);
    }
  }
});

test("a cast that is not turning keeps its full width, wherever it faces", () => {
  for (let d = 0; d <= 180; d += 1) {
    assert.equal(turnSquash(deg(d), deg(d)), 1, `parked at ${d} degrees`);
    assert.equal(turnSquash(deg(d), null), 1, `no previous facing at ${d} degrees`);
  }
});

test("a turning cast is thinnest at the angle where the drawing swaps", () => {
  const swap = (Math.acos(0.45) * 180) / Math.PI; // front/side threshold, about 63 degrees
  const at = (d) => turnSquash(deg(d), deg(d - 15));
  assert.ok(at(swap) < 0.65, `width at the swap is ${at(swap)}`);
  assert.ok(at(swap - 12) > at(swap) && at(swap + 12) > at(swap));
  assert.equal(at(15), 1, "far from a swap the width is back to 1");
  // the back swap too
  assert.ok(turnSquash(deg(180 - swap), deg(180 - swap - 15)) < 0.65);
});

test("width is continuous across the swap, so the two drawings meet at the same width", () => {
  const swap = (Math.acos(0.4) * 180) / Math.PI;
  const before = turnSquash(deg(swap - 0.01), deg(swap - 20), 0.4);
  const after = turnSquash(deg(swap + 0.01), deg(swap - 20), 0.4);
  assert.ok(Math.abs(before - after) < 0.005, `${before} vs ${after}`);
  assert.notEqual(viewOf(deg(swap - 0.01), 0.4), viewOf(deg(swap + 0.01), 0.4));
});

test("a turn that jumps over the swap in one frame still narrows both frames", () => {
  // Lana pilot, frames 608 and 609: 101 -> 119 degrees, the side/back swap is at 113.6
  assert.ok(turnSquash(deg(101), deg(90), 0.4) < 0.9);
  assert.ok(turnSquash(deg(119), deg(101), 0.4) < 0.8);
});

test("a rig with only front and back (sideBelow 0) swaps and narrows at 90 degrees", () => {
  assert.equal(viewOf(0.01, 0), "front");
  assert.equal(viewOf(-0.01, 0), "back");
  assert.ok(turnSquash(deg(90), deg(75), 0) < 0.65);
});

test("faceTurn turns by angle at an even rate, the short way round", () => {
  const from = { x: 0, z: 1 };
  const to = { x: 1, z: 0 };
  const mid = faceTurn(from, to, 0.5);
  assert.ok(Math.abs(mid.x - Math.SQRT1_2) < 1e-9 && Math.abs(mid.z - Math.SQRT1_2) < 1e-9);
  assert.deepEqual(faceTurn(from, to, 0), from);
  const end = faceTurn(from, to, 1);
  assert.ok(Math.abs(end.x - 1) < 1e-9 && Math.abs(end.z) < 1e-9);
  const a = faceTurn({ x: 1, z: 0.2 }, { x: 1, z: -0.2 }, 0.5); // 22 degrees the short way, not 338
  assert.ok(a.x > 0.99);
});

test("a facing switched in one frame does not flash narrow", () => {
  for (const jump of [53, 90, 130]) {
    for (let d = jump; d <= 180; d += 1) assert.equal(turnSquash(deg(d), deg(d - jump), 0.4), 1, `${jump} degree jump landing at ${d}`);
  }
  // the fastest authored turn, 180 degrees in 8 frames, still narrows
  assert.ok(turnSquash(deg(66), deg(43.5), 0.4) < 0.7);
});
