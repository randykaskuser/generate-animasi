import test from "node:test";
import assert from "node:assert/strict";
import { access, mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PARTS, syncMotionKit } from "../scripts/sync-motion-kit.mjs";

const kit = fileURLToPath(new URL("../motion-kit/", import.meta.url));
const lib = fileURLToPath(new URL("../style-library/", import.meta.url));
const manifest = JSON.parse(await readFile(path.join(kit, "fonts/fonts.json"), "utf8"));

const names = (stack) => stack.split(",").map((name) => name.trim().replace(/^["']|["']$/g, "")).filter(Boolean);

/** Every `type.family.*` string value anywhere in a JSON document, with the path it was found at. */
function familyTokens(node, where, out = []) {
  if (Array.isArray(node)) node.forEach((item, index) => familyTokens(item, `${where}[${index}]`, out));
  else if (node && typeof node === "object") {
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith("type.family.") && typeof value === "string") out.push({ where: `${where} ${key}`, value });
      else familyTokens(value, `${where}.${key}`, out);
    }
  }
  return out;
}

async function jsonFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await jsonFiles(full)));
    else if (entry.name.endsWith(".json")) out.push(full);
  }
  return out;
}

test("every bundled face has its file, a weight and a licence", async () => {
  assert.ok(Object.keys(manifest.families).length > 0);
  for (const [family, entry] of Object.entries(manifest.families)) {
    assert.ok(entry.faces.length > 0, `${family} has no faces`);
    await access(path.join(kit, "fonts", entry.licenseFile));
    for (const face of entry.faces) {
      const info = await stat(path.join(kit, "fonts/files", face.file));
      assert.ok(info.size > 1000, `${face.file} looks empty`);
      assert.match(face.weight, /^\d+( \d+)?$/, `${family} ${face.file} weight`);
    }
  }
});

test("no font file sits in the kit without a manifest entry", async () => {
  const listed = new Set(Object.values(manifest.families).flatMap((entry) => entry.faces.map((face) => face.file)));
  for (const file of await readdir(path.join(kit, "fonts/files"))) assert.ok(listed.has(file), `${file} is not in fonts.json`);
});

test("every font family a style token names is bundled or a generic keyword", async () => {
  const known = new Set([...Object.keys(manifest.families), ...manifest.generic]);
  const found = [];
  for (const file of await jsonFiles(lib)) {
    found.push(...familyTokens(JSON.parse(await readFile(file, "utf8")), path.relative(lib, file)));
  }
  assert.ok(found.length >= 5, "expected to find font tokens in the style library");
  for (const { where, value } of found) {
    if (value === "") continue;
    assert.ok(manifest.families[names(value)[0]], `${where}: first family of "${value}" is not bundled`);
    for (const name of names(value)) assert.ok(known.has(name), `${where}: "${name}" is neither bundled nor generic`);
  }
});

test("sync copies code and font files into a project and reports missing packages", async (t) => {
  const project = await mkdtemp(path.join(os.tmpdir(), "kit-sync-"));
  t.after(() => rm(project, { recursive: true, force: true }));
  await writeFile(path.join(project, "package.json"), JSON.stringify({ dependencies: { remotion: "4.0.540", "@remotion/transitions": "4.0.500" } }));

  const result = await syncMotionKit({ project, to: "src/kit" });
  for (const part of Object.values(PARTS)) for (const file of part.code) await access(path.join(project, "src/kit", file));
  for (const entry of Object.values(manifest.families)) {
    for (const face of entry.faces) await access(path.join(project, "public", manifest.publicDir, face.file));
  }
  assert.deepEqual(result.missingPackages.sort(), [
    "@remotion/fonts@4.0.540 (not installed)",
    "@remotion/transitions@4.0.540 (found 4.0.500, must match remotion)",
  ]);
  await assert.rejects(syncMotionKit({ project, parts: ["nope"] }), /unknown part: nope/);
});
