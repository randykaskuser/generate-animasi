import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolveStyleTokens, resolveStyleTokensFromLibrary } from "../scripts/resolve-style-tokens.mjs";

const defaults = {
  tokens: {
    "color.background.primary": "#000000",
    "color.surface.panel": "#111111",
    "color.text.primary": "#FFFFFF",
    "color.accent.primary": "#00AAFF",
    "type.family.display": "Inter",
    "type.family.body": "Inter",
    "motion.easing.enter": "spring",
    "motion.easing.steady": "linear",
    "motion.easing.exit": "ease-out"
  }
};

test("resolves scene > project > preset > default precedence", () => {
  const result = resolveStyleTokens({
    defaults,
    preset: { tokens: { "color.background.primary": "#222222", "color.text.primary": "#EEEEEE" } },
    projectOverrides: { "color.background.primary": "#333333" },
    sceneOverrides: { "color.background.primary": "#444444" },
    requiredTokens: ["color.background.primary", "color.surface.panel"]
  });
  assert.equal(result.tokens["color.background.primary"], "#444444");
  assert.equal(result.tokens["color.text.primary"], "#EEEEEE");
  assert.equal(result.tokens["color.surface.panel"], "#111111");
  assert.deepEqual(result.missingRequired, []);
});

test("falls back to the current library defaults for legacy faceless preset tokens", async () => {
  const defaultsFile = JSON.parse(await readFile(new URL("../style-library/default-tokens.json", import.meta.url), "utf8"));
  const presetFile = JSON.parse(await readFile(new URL("../style-library/presets/faceless-2d-cutout/color-palette.json", import.meta.url), "utf8"));
  const result = resolveStyleTokens({
    defaults: defaultsFile,
    preset: presetFile,
    requiredTokens: ["color.background.primary", "type.family.display", "motion.easing.exit"]
  });
  assert.equal(result.tokens["color.background.primary"], presetFile.tokens["color.background.primary"]);
  assert.equal(result.tokens["motion.easing.exit"], defaultsFile.tokens["motion.easing.exit"]);
  assert.deepEqual(result.missingRequired, []);
});

test("reports missing required tokens instead of inventing values", () => {
  const result = resolveStyleTokens({
    defaults: { tokens: { "color.background.primary": "#000" } },
    preset: {},
    requiredTokens: ["color.background.primary", "type.family.body"]
  });
  assert.deepEqual(result.missingRequired, ["type.family.body"]);
});

test("rejects unknown project or scene override keys", () => {
  assert.throws(() => resolveStyleTokens({
    defaults,
    preset: {},
    projectOverrides: { "colour.background.primary": "#000" }
  }), /Unknown semantic token override/);
});

test("uses the library required-token contract when resolving from disk", async () => {
  const result = await resolveStyleTokensFromLibrary({
    presetTokens: { tokens: { "color.background.primary": "#123456" } }
  });
  assert.equal(result.tokens["color.background.primary"], "#123456");
  assert.deepEqual(result.missingRequired, []);
});

test("resolves optional data, architecture, status, lighting, and texture tokens across presets", async () => {
  const presetFile = JSON.parse(
    await readFile(new URL("../style-library/presets/technical/clean-motion-graphics/color-palette.json", import.meta.url), "utf8")
  );
  const result = await resolveStyleTokensFromLibrary({
    presetTokens: presetFile,
    projectOverrides: { "color.data.series.1": "#FF6B6B" },
    sceneOverrides: { "color.architecture.wall": "#F5EFE6" }
  });
  assert.equal(result.tokens["color.data.series.1"], "#FF6B6B");
  assert.equal(result.tokens["color.architecture.wall"], "#F5EFE6");
  assert.equal(typeof result.tokens["color.status.success"], "string");
  assert.equal(typeof result.tokens["lighting.key.intensity"], "number");
  assert.equal(typeof result.tokens["texture.grain.opacity"], "number");
  assert.deepEqual(result.missingRequired, []);
});

