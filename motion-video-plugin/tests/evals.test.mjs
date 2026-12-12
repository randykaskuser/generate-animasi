import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const evals = JSON.parse(await readFile(new URL("../evals/evals.json", import.meta.url), "utf8"));

test("contains modular visual-system regression scenarios", () => {
  const scenarios = new Map(evals.evals.map(item => [item.id, item]));
  for (const id of [8, 9, 10, 11]) assert.ok(scenarios.has(id), `missing eval scenario ${id}`);
  assert.match(scenarios.get(10).expected_checkpoint, /Rejects|rejects/);
  assert.match(scenarios.get(11).expected_checkpoint, /legacy|existing selection/i);
});

test("contains series routing scenarios", () => {
  const scenarios = new Map(evals.evals.map(item => [item.id, item]));
  assert.ok(scenarios.get(14).expected_flow.includes("motion-series"));
  assert.match(scenarios.get(14).expected_checkpoint, /HARD-GATE S/);
  assert.match(scenarios.get(15).expected_checkpoint, /does not ask for style/);
});
