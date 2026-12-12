import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DEFAULT_MODELS, imagesUrl, loadEnvFile, modelList } from "../scripts/generate-omniroute-image.mjs";

test("builds the images endpoint with or without /v1", () => {
  assert.equal(imagesUrl("http://host:20128"), "http://host:20128/v1/images/generations");
  assert.equal(imagesUrl("http://host:20128/v1/"), "http://host:20128/v1/images/generations");
});

test("default model list holds only approved routes, antigravity first", () => {
  assert.deepEqual(modelList({}), DEFAULT_MODELS);
  assert.equal(DEFAULT_MODELS[0], "antigravity/gemini-3.1-flash-image");
  assert.ok(DEFAULT_MODELS.every((model) => /^(antigravity|openrouter)\//.test(model)));
  assert.deepEqual(modelList({ IMAGE_MODELS: " a/one , b/two ," }), ["a/one", "b/two"]);
});

test("loads env file without overwriting existing values", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "img-env-"));
  const file = path.join(dir, ".env.local");
  fs.writeFileSync(file, 'IMG_TEST_A="from file"\nexport IMG_TEST_B=two\n# comment\n');
  process.env.IMG_TEST_B = "kept";
  loadEnvFile(file);
  assert.equal(process.env.IMG_TEST_A, "from file");
  assert.equal(process.env.IMG_TEST_B, "kept");
  delete process.env.IMG_TEST_A;
  delete process.env.IMG_TEST_B;
});
