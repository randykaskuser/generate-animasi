import test from "node:test";
import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateStyleLibrary } from "../scripts/validate-style-library.mjs";

const styleLibraryDir = fileURLToPath(new URL("../style-library", import.meta.url));
const motionCatalogPath = fileURLToPath(
  new URL("../style-library/motion-catalog.json", import.meta.url)
);
const canonicalMotionKitPath = fileURLToPath(
  new URL("../motion-kit/MotionKit.tsx", import.meta.url)
);
const outputDir = fileURLToPath(new URL("../../output/", import.meta.url));

// Every project copy of the kit: output/<channel>/<project>/src/components/MotionKit.tsx.
async function projectMotionKitPaths() {
  const { readdir, access } = await import("node:fs/promises");
  const dirs = async (dir) => (await readdir(dir, { withFileTypes: true }).catch(() => [])).filter((e) => e.isDirectory()).map((e) => path.join(dir, e.name));
  const found = [];
  for (const channel of await dirs(outputDir)) {
    for (const project of await dirs(channel)) {
      const file = path.join(project, "src/components/MotionKit.tsx");
      if (await access(file).then(() => true, () => false)) found.push(file);
    }
  }
  return found;
}

async function copyStyleLibraryFixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), "motion-catalog-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await cp(styleLibraryDir, root, { recursive: true });
  return root;
}

test("motion-catalog.json passes schema and referential validation", async () => {
  const result = await validateStyleLibrary();
  assert.equal(result.valid, true, result.errors.join("\n"));

  const motionCatalog = JSON.parse(await readFile(motionCatalogPath, "utf8"));
  assert.equal(motionCatalog.version, 1);
  assert.equal(motionCatalog.motionPackages.length, 4);
  assert.equal(motionCatalog.cameraPresets.length, 5);
  assert.equal(motionCatalog.objectMotionPresets.length, 5);
});

test("rejects when motion-catalog.json exists but motion-catalog.schema.json is missing", async (t) => {
  const root = await copyStyleLibraryFixture(t);
  await rm(path.join(root, "schemas/motion-catalog.schema.json"));
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /motion-catalog\.json/i);
});

test("rejects unknown references and defaultCameraPreset outside cameraPresets", async (t) => {
  const root = await copyStyleLibraryFixture(t);
  const catalogFile = path.join(root, "motion-catalog.json");
  const catalog = JSON.parse(await readFile(catalogFile, "utf8"));

  catalog.cameraPresets[0].compatibleArchetypes.push("non-existent-archetype");
  catalog.motionPackages[0].defaultCameraPreset = "focus-dive"; // valid camera preset, but not in calm-documentary's cameraPresets
  catalog.motionPackages[1].cameraPresets.push("unknown-camera");
  catalog.motionPackages[1].objectMotionPresets.push("unknown-object-motion");
  catalog.motionPackages[1].recommendedStyles.push("unknown-style-preset");

  await writeFile(catalogFile, JSON.stringify(catalog, null, 2));
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  const joined = result.errors.join("\n");
  assert.match(joined, /unknown archetype non-existent-archetype/i);
  assert.match(joined, /defaultCameraPreset focus-dive must be included in cameraPresets/i);
  assert.match(joined, /unknown cameraPreset unknown-camera/i);
  assert.match(joined, /unknown objectMotionPreset unknown-object-motion/i);
  assert.match(joined, /unknown recommendedStyle unknown-style-preset/i);
});

test("rejects unknown defaultParams keys and duplicate array items via JSON Schema", async (t) => {
  const root = await copyStyleLibraryFixture(t);
  const catalogFile = path.join(root, "motion-catalog.json");
  const catalog = JSON.parse(await readFile(catalogFile, "utf8"));

  catalog.cameraPresets[0].defaultParams.typoParam = 123;
  catalog.motionPackages[0].cameraPresets.push(catalog.motionPackages[0].cameraPresets[0]);

  await writeFile(catalogFile, JSON.stringify(catalog, null, 2));
  const result = await validateStyleLibrary(root);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /motion-catalog\.json/i);
});

test("keeps every project copy of MotionKit.tsx in sync with the canonical kit", async () => {
  const canonicalSource = await readFile(canonicalMotionKitPath, "utf8");
  for (const file of await projectMotionKitPaths()) {
    assert.equal(await readFile(file, "utf8"), canonicalSource, `${path.relative(outputDir, file)} differs from motion-kit/MotionKit.tsx`);
  }
});
