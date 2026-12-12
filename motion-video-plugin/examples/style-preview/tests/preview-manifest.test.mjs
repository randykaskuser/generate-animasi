import test from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const catalogPath = new URL("../../../style-library/catalog.json", import.meta.url);
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));

test("every catalog preset has one unique specimen shown in the overview", async () => {
  const ids = catalog.presets.map(preset => preset.id);
  assert.equal(new Set(ids).size, ids.length);
  const specimens = await readFile(new URL("../src/StyleSpecimens.tsx", import.meta.url), "utf8");
  for (const id of ids) assert.match(specimens, new RegExp(`\\["${id}"`), `${id} is missing from StyleSpecimens.tsx`);
  for (const preset of catalog.presets) {
    const librarySvgUrl = new URL(`../../../style-library/previews/${preset.id}.svg`, import.meta.url);
    const publicSvgUrl = new URL(`../public/previews/${preset.id}.svg`, import.meta.url);
    await access(librarySvgUrl);
    await access(publicSvgUrl);
    const [librarySvg, publicSvg] = await Promise.all([
      readFile(librarySvgUrl, "utf8"),
      readFile(publicSvgUrl, "utf8")
    ]);
    assert.equal(publicSvg, librarySvg, `public/previews/${preset.id}.svg drifted from style-library/previews/${preset.id}.svg`);
  }
});

test("registers overview, both representative demos and the kit showcase", async () => {
  const root = await readFile(new URL("../src/Root.tsx", import.meta.url), "utf8");
  for (const id of ["StyleLibraryOverview", "StorytellingDemo", "TechnicalDemo", "KitShowcase"]) {
    assert.match(root, new RegExp(id));
  }
});
