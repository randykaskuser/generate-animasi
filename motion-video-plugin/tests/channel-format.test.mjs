import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, switchFormat } from "../scripts/channel-format.mjs";

const text = await readFile(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8");
const slug = "sejarah-nusantara";

test("switching changes only that channel's default, and switching back restores the file", () => {
  const start = JSON.parse(text).channels[slug].formats.default;
  const other = start === "cerita" ? "kisah-sejarah" : "cerita";
  const out = switchFormat(text, slug, other);
  const expected = JSON.parse(text);
  expected.channels[slug].formats.default = other;
  assert.deepEqual(JSON.parse(out), expected);
  assert.equal(switchFormat(out, slug, start), text);
});

test("every channel can be switched to its own current default", () => {
  for (const [s, c] of Object.entries(JSON.parse(text).channels)) assert.equal(switchFormat(text, s, c.formats.default), text);
});

test("a wrong channel, a format that isn't allowed, and a series format are refused", () => {
  assert.throws(() => switchFormat(text, "nope", "cerita"), /Unknown channel/);
  assert.throws(() => switchFormat(text, slug, "amal-harian"), /not allowed/);
  assert.throws(() => switchFormat(text, slug, "series-tahap"), /belongs to a series/);
});

test("the listing marks the default", () => {
  assert.equal(describe("x", { formats: { default: "b", allowed: ["a", "b"] } }), "x: a  [b]");
});
