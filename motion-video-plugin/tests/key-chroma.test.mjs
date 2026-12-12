import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCRIPT_DIR = path.resolve(__dirname, "../scripts");
const KEY_CHROMA = path.join(SCRIPT_DIR, "key-chroma.py");
const KEY_CHROMA_GREEN = path.join(SCRIPT_DIR, "key-chroma-green.py");

function hasPythonDeps() {
  try {
    execFileSync("python3", ["-c", "import PIL, numpy"]);
    return true;
  } catch {
    return false;
  }
}

// Draws a 100x100 image: flat background with a 50x50 subject in the centre.
// Paths and colours go in as argv, never pasted into the Python source.
function createSyntheticImage(outPath, bgColor, subjectColor) {
  const pyCode = `
import sys, json
from PIL import Image
bg, subject = json.loads(sys.argv[2]), json.loads(sys.argv[3])
im = Image.new('RGB', (100, 100), tuple(bg))
im.paste(tuple(subject), (25, 25, 75, 75))
im.save(sys.argv[1])
`;
  execFileSync("python3", ["-c", pyCode, outPath, JSON.stringify(bgColor), JSON.stringify(subjectColor)]);
}

// Returns corner (background) alpha, centre (subject) alpha and centre RGB.
function inspectOutput(targetPath) {
  const pyCode = `
import sys, json
from PIL import Image
im = Image.open(sys.argv[1])
print(json.dumps({'corner_a': im.getpixel((0, 0))[3], 'center_a': im.getpixel((50, 50))[3], 'center_rgb': im.getpixel((50, 50))[:3]}))
`;
  const out = execFileSync("python3", ["-c", pyCode, targetPath], { encoding: "utf8" });
  return JSON.parse(out.trim());
}

// Temp dir removed even when an assertion fails.
function tempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "chroma-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("key-chroma.py keys green background and preserves warm subject", (t) => {
  if (!hasPythonDeps()) {
    t.skip("Python Pillow/numpy not available in environment");
    return;
  }
  const tmpDir = tempDir(t);
  const src = path.join(tmpDir, "green_src.png");
  const dst = path.join(tmpDir, "green_dst.png");

  // Pure green background [0, 255, 0], warm brown subject [180, 100, 50]
  createSyntheticImage(src, [0, 255, 0], [180, 100, 50]);

  execFileSync("python3", [KEY_CHROMA, src, dst, "--color", "green"]);
  assert.ok(fs.existsSync(dst), "output file should exist");

  const res = inspectOutput(dst);
  assert.equal(res.corner_a, 0, "green background should be fully transparent");
  assert.equal(res.center_a, 255, "brown subject should remain fully opaque");
});

test("key-chroma.py keys magenta background and preserves green reptilian subject", (t) => {
  if (!hasPythonDeps()) {
    t.skip("Python Pillow/numpy not available in environment");
    return;
  }
  const tmpDir = tempDir(t);
  const src = path.join(tmpDir, "magenta_src.png");
  const dst = path.join(tmpDir, "magenta_dst.png");

  // Pure magenta background [255, 0, 255], green crocodile subject [60, 160, 40]
  createSyntheticImage(src, [255, 0, 255], [60, 160, 40]);

  execFileSync("python3", [KEY_CHROMA, src, dst, "--color", "magenta"]);
  assert.ok(fs.existsSync(dst), "output file should exist");

  const res = inspectOutput(dst);
  assert.equal(res.corner_a, 0, "magenta background should be fully transparent");
  assert.equal(res.center_a, 255, "green crocodile subject should remain fully opaque");
});

test("key-chroma.py keys tinted magenta background and preserves warm fawn subject", (t) => {
  if (!hasPythonDeps()) {
    t.skip("Python Pillow/numpy not available in environment");
    return;
  }
  const tmpDir = tempDir(t);
  const src = path.join(tmpDir, "tinted_magenta_src.png");
  const dst = path.join(tmpDir, "tinted_magenta_dst.png");

  // Real AI magenta background [195, 79, 150], warm fawn subject [210, 140, 110]
  createSyntheticImage(src, [195, 79, 150], [210, 140, 110]);

  execFileSync("python3", [KEY_CHROMA, src, dst, "--color", "magenta"]);
  assert.ok(fs.existsSync(dst), "output file should exist");

  const res = inspectOutput(dst);
  assert.equal(res.corner_a, 0, "tinted magenta background should be fully transparent");
  assert.equal(res.center_a, 255, "warm fawn subject should remain fully opaque");
});

test("key-chroma-green.py acts as backward-compatible wrapper to key-chroma.py", (t) => {
  if (!hasPythonDeps()) {
    t.skip("Python Pillow/numpy not available in environment");
    return;
  }
  const tmpDir = tempDir(t);
  const src = path.join(tmpDir, "legacy_src.png");
  const dst = path.join(tmpDir, "legacy_dst.png");

  createSyntheticImage(src, [0, 255, 0], [200, 120, 60]);

  execFileSync("python3", [KEY_CHROMA_GREEN, src, dst]);
  assert.ok(fs.existsSync(dst), "output file should exist via legacy script");

  const res = inspectOutput(dst);
  assert.equal(res.corner_a, 0, "legacy script should key green background");
  assert.equal(res.center_a, 255, "legacy script should preserve subject");
});

// Pale and desaturated magenta used to stay half-opaque: the threshold now
// follows the background's own excess (min(R, B) - G).
for (const [name, bg] of [
  ["pale pink, excess 30", [230, 200, 235]],
  ["muted magenta, excess 40", [190, 130, 170]],
  ["washed-out magenta, excess 54", [240, 186, 250]],
]) {
  test(`key-chroma.py keys ${name} background and keeps the subject`, (t) => {
    if (!hasPythonDeps()) {
      t.skip("Python Pillow/numpy not available in environment");
      return;
    }
    const tmpDir = tempDir(t);
    const src = path.join(tmpDir, "src.png");
    const dst = path.join(tmpDir, "dst.png");
    createSyntheticImage(src, bg, [60, 160, 40]);

    execFileSync("python3", [KEY_CHROMA, src, dst, "--color", "magenta"]);

    const res = inspectOutput(dst);
    assert.equal(res.corner_a, 0, `${name} background should be fully transparent`);
    assert.equal(res.center_a, 255, "green subject should remain fully opaque");
  });
}

test("key-chroma.py keeps a pink-skinned subject opaque on strong magenta", (t) => {
  if (!hasPythonDeps()) {
    t.skip("Python Pillow/numpy not available in environment");
    return;
  }
  const tmpDir = tempDir(t);
  const src = path.join(tmpDir, "src.png");
  const dst = path.join(tmpDir, "dst.png");
  // Skin tone: min(R, B) - G = -10, close to the key but not magenta.
  createSyntheticImage(src, [255, 0, 255], [235, 180, 170]);

  execFileSync("python3", [KEY_CHROMA, src, dst, "--color", "magenta"]);

  const res = inspectOutput(dst);
  assert.equal(res.corner_a, 0);
  assert.equal(res.center_a, 255, "pink skin should not be keyed out");
});

test("key-chroma.py --threshold and --softness override the automatic values", (t) => {
  if (!hasPythonDeps()) {
    t.skip("Python Pillow/numpy not available in environment");
    return;
  }
  const tmpDir = tempDir(t);
  const src = path.join(tmpDir, "src.png");
  const dst = path.join(tmpDir, "dst.png");
  createSyntheticImage(src, [255, 0, 255], [60, 160, 40]);

  // A threshold above the background excess keeps the background opaque.
  execFileSync("python3", [KEY_CHROMA, src, dst, "--color", "magenta", "--threshold", "300", "--softness", "10"]);

  assert.equal(inspectOutput(dst).corner_a, 255);
});
