import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { EASES, bezier, cameraAt, curveAt, rampIn } from "../scripts/camera-curve.mjs";
import { curveAt as kitCurveAt, rampIn as kitRampIn } from "../motion-kit/cinema/keyCurve.ts";

const read = (file) => readFile(new URL(`../motion-kit/${file}`, import.meta.url), "utf8");

test("the gate's curve is the kit's curve, for every ease and any keys", () => {
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const names = [undefined, "glide", "snap", "whip", "settle", "linear", "cut"];
  for (let run = 0; run < 300; run += 1) {
    const ats = [0];
    const vals = [rnd() * 500];
    const eases = [undefined];
    for (let i = 0; i < 5; i += 1) {
      ats.push(ats[i] + 1 + Math.floor(rnd() * 70));
      vals.push(rnd() < 0.2 ? vals[i] : vals[i] + (rnd() - 0.4) * 900);
      eases.push(names[Math.floor(rnd() * names.length)]);
    }
    for (let f = -2; f <= ats[5] + 2; f += 0.5) {
      assert.equal(curveAt(ats, vals, eases, f), kitCurveAt(ats, vals, eases, f, EASES), `run ${run}, frame ${f}`);
    }
  }
  for (let i = 0; i <= 100; i += 1) assert.equal(rampIn(i / 100, 0.15), kitRampIn(i / 100, 0.15));
});

test("the gate's ease constants are the ones in Cinema.tsx and AmalKit.tsx", async () => {
  const cinema = await read("cinema/Cinema.tsx");
  const numbers = (name) => cinema.match(new RegExp(`${name}: Easing\\.bezier\\(([^)]*)\\)`))?.[1].split(",").map(Number);
  const same = (fn, c) => [0.1, 0.25, 0.5, 0.8].every((t) => Math.abs(fn(t) - bezier(...c)(t)) < 1e-12);
  for (const name of ["glide", "snap", "whip"]) assert.ok(same(EASES[name], numbers(name)), `${name} differs from Cinema.tsx`);
  assert.match(cinema, /const settleCurve = Easing\.bezier\(0\.22, 1\.3, 0\.36, 1\);/);
  assert.match(cinema, /settle: \(t\) => settleCurve\(rampIn\(t, 0\.15\)\),/);
  const amal = await read("amal/AmalKit.tsx");
  assert.match(amal, /const glide = Easing\.bezier\(0\.33, 0, 0\.67, 1\);/);
});

test("the bezier port: ends, the middle of a symmetric curve, and smoothstep", () => {
  const glide = bezier(1 / 3, 0, 2 / 3, 1);
  assert.equal(glide(0), 0);
  assert.equal(glide(1), 1);
  for (const t of [0.1, 0.37, 0.5, 0.9]) assert.ok(Math.abs(glide(t) - t * t * (3 - 2 * t)) < 1e-9);
  assert.ok(Math.abs(EASES.snap(0.5) - 0.5) > 0.05, "snap is not symmetric");
  assert.ok(EASES.settle(0.5) > 1, "settle is past its target halfway");
});

test("cameraAt runs zoom in log space", () => {
  const keys = [{ at: 0, cx: 0, cy: 0, zoom: 1 }, { at: 10, cx: 0, cy: 0, zoom: 4, ease: "linear" }];
  assert.ok(Math.abs(cameraAt(keys, 5).zoom - 2) < 1e-12);
});
