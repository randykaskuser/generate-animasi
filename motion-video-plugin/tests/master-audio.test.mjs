import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checkLoudness, parseLoudness } from "../scripts/master-audio.mjs";

const { loudness } = JSON.parse(await readFile(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));

test("reads the summary of an ebur128 log", () => {
  const log = "t: 1 I: -40.0 LUFS\n[Parsed_ebur128_0] Summary:\n  Integrated loudness:\n    I:         -14.5 LUFS\n  True peak:\n    Peak:       -1.4 dBFS\n";
  assert.deepEqual(parseLoudness(log), { integratedLufs: -14.5, truePeakDb: -1.4 });
});

test("passes a level at the target and fails a level far below it", () => {
  assert.deepEqual(checkLoudness({ integratedLufs: -14.5, truePeakDb: -1.4 }, loudness), []);
  assert.match(checkLoudness({ integratedLufs: -19.9, truePeakDb: -2.9 }, loudness).join(), /LUFS/);
});

test("fails a clipped peak and an unreadable measurement", () => {
  assert.match(checkLoudness({ integratedLufs: -14, truePeakDb: -0.2 }, loudness).join(), /true peak/);
  assert.equal(checkLoudness({ integratedLufs: NaN, truePeakDb: NaN }, loudness).length, 2);
});
