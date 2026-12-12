import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { validateStyleLibrary } from "../scripts/validate-style-library.mjs";

async function fixture(t, catalog) {
  const root = await mkdtemp(path.join(os.tmpdir(), "style-library-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, "presets/demo"), { recursive: true });
  await mkdir(path.join(root, "schemas"), { recursive: true });
  await mkdir(path.join(root, "scene-archetypes"), { recursive: true });
  await mkdir(path.join(root, "renderers"), { recursive: true });
  await mkdir(path.join(root, "components"), { recursive: true });
  await writeFile(path.join(root, "presets/demo/preset.json"), JSON.stringify({
    id: "demo", family: "storytelling", visualIntent: "A demo style",
    rendererCapabilities: ["svg"], compatibleArchetypes: ["establishing-shot"],
    requiredTokens: ["color.background.primary"], constraints: ["Keep contrast readable."]
  }));
  const actualSchema = await readFile(new URL("../style-library/schemas/style.schema.json", import.meta.url), "utf8");
  await writeFile(path.join(root, "schemas/style.schema.json"), actualSchema);
  const archetypeSchema = await readFile(new URL("../style-library/schemas/scene-archetype.schema.json", import.meta.url), "utf8");
  await writeFile(path.join(root, "schemas/scene-archetype.schema.json"), archetypeSchema);
  const tokenSchema = await readFile(new URL("../style-library/schemas/token.schema.json", import.meta.url), "utf8");
  await writeFile(path.join(root, "schemas/token.schema.json"), tokenSchema);
  const assetSchema = await readFile(new URL("../style-library/schemas/asset.schema.json", import.meta.url), "utf8");
  await writeFile(path.join(root, "schemas/asset.schema.json"), assetSchema);
  await writeFile(path.join(root, "default-tokens.json"), JSON.stringify({ id: "defaults", tokens: { "color.background.primary": "#000" } }));
  await writeFile(path.join(root, "presets/demo/color-palette.json"), JSON.stringify({ id: "demo", tokens: { "color.accent.primary": "#fff" } }));
  await writeFile(path.join(root, "renderers/catalog.json"), JSON.stringify({ version: 1, renderers: [{ id: "svg", sourceFormats: ["svg"], capabilities: ["vector"] }] }));
  await writeFile(path.join(root, "components/asset-catalog.json"), JSON.stringify({ version: 1, assets: [] }));
  await writeFile(path.join(root, "scene-archetypes/establishing-shot.json"), JSON.stringify({ id: "establishing-shot", purpose: "Establish context.", requiredInputs: ["environment"], optionalInputs: [], compositionRules: ["Orient the viewer."], rendererCapabilities: ["svg"] }));
  await writeFile(path.join(root, "catalog.json"), JSON.stringify(catalog));
  return root;
}

test("accepts a valid catalog and preset", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "demo", family: "storytelling", title: "Demo", description: "Demo preset", presetPath: "presets/demo/preset.json", supportedRenderers: ["svg"], archetypes: ["establishing-shot"] }], archetypes: ["establishing-shot"], renderers: ["svg"] });
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.deepEqual(result.errors, []);
});

test("rejects duplicate preset IDs", async t => {
  const entry = { id: "demo", family: "storytelling", title: "Demo", description: "Demo", presetPath: "presets/demo/preset.json", supportedRenderers: ["svg"], archetypes: ["establishing-shot"] };
  const root = await fixture(t, { version: 1, presets: [entry, entry], archetypes: ["establishing-shot"], renderers: ["svg"] });
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /duplicate preset id/i);
});

test("rejects missing preset paths", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "missing", family: "storytelling", title: "Missing", description: "Missing", presetPath: "presets/missing/preset.json", supportedRenderers: ["svg"], archetypes: ["establishing-shot"] }], archetypes: ["establishing-shot"], renderers: ["svg"] });
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /does not exist/i);
});

test("rejects invalid family values and unknown renderer IDs", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "demo", family: "misc", title: "Demo", description: "Demo", presetPath: "presets/demo/preset.json", supportedRenderers: ["webgl"], archetypes: ["establishing-shot"] }], archetypes: ["establishing-shot"], renderers: ["svg"] });
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /family|renderer/i);
});

test("rejects unknown archetype references", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "demo", family: "storytelling", title: "Demo", description: "Demo", presetPath: "presets/demo/preset.json", supportedRenderers: ["svg"], archetypes: ["not-real"] }], archetypes: ["establishing-shot"], renderers: ["svg"] });
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /archetype/i);
});

test("rejects preset metadata that violates the real JSON Schema", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "demo", family: "storytelling", title: "Demo", description: "Demo", presetPath: "presets/demo/preset.json", supportedRenderers: ["svg"], archetypes: ["establishing-shot"] }], archetypes: ["establishing-shot"], renderers: ["svg"] });
  await writeFile(path.join(root, "presets/demo/preset.json"), JSON.stringify({ id: "demo", family: "storytelling" }));
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /required property|must have required property/i);
});

test("rejects preset paths that escape the style library root", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "demo", family: "storytelling", title: "Demo", description: "Demo", presetPath: "../outside.json", supportedRenderers: ["svg"], archetypes: ["establishing-shot"] }], archetypes: ["establishing-shot"], renderers: ["svg"] });
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /escapes style-library root/i);
});

test("validates the committed style-library catalog, presets, archetypes, assets, and tokens", async () => {
  const result = await validateStyleLibrary();
  assert.equal(result.valid, true, result.errors.join("\n"));
  assert.deepEqual(result.errors, []);
});

test("validates legacy version-1 faceless-2d-cutout style-selection contract", async () => {
  const schema = JSON.parse(
    await readFile(new URL("../style-library/schemas/style-selection.schema.json", import.meta.url), "utf8")
  );
  const validateSelection = new Ajv2020({ allErrors: true, strict: false }).compile(schema);
  const legacySelection = {
    version: 1,
    preset: "faceless-2d-cutout",
    traits: {
      composition: "editorial-illustration",
      depth: "layered-2d",
      texture: "subtle-paper-grain",
      typography: "editorial",
      lighting: "soft-atmospheric",
      motion: "cutout-puppet"
    },
    overrides: {
      "color.background.primary": "#263F46",
      "color.accent.primary": "#E8894B"
    },
    reference_policy: {
      references_are_inspiration_only: true,
      required_original_deviations: 3
    }
  };
  assert.equal(validateSelection(legacySelection), true, JSON.stringify(validateSelection.errors));
});

test("rejects preset and archetype pairs with no shared renderer capability", async t => {
  const root = await fixture(t, { version: 1, presets: [{ id: "demo", family: "storytelling", title: "Demo", description: "Demo", presetPath: "presets/demo/preset.json", supportedRenderers: ["svg"], archetypes: ["establishing-shot"] }], archetypes: ["establishing-shot"], renderers: ["svg", "html-css"] });
  await writeFile(path.join(root, "scene-archetypes/establishing-shot.json"), JSON.stringify({ id: "establishing-shot", purpose: "Establish context.", requiredInputs: ["environment"], optionalInputs: [], compositionRules: ["Orient the viewer."], rendererCapabilities: ["html-css"] }));
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /no shared renderer capability/i);
});
