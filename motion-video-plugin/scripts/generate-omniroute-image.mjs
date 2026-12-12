#!/usr/bin/env node
// Generates one painted image through OmniRoute, trying each model in order until one returns an image.
//
// Run from the project folder:
//   node ../../../motion-video-plugin/scripts/generate-omniroute-image.mjs <out.png> "<scene prompt>" [--style scripts/image-style-bg.txt] [--size 1024x1792]
//
// Needs OMNIROUTE_BASE_URL and OMNIROUTE_API_KEY, from the environment or the project's .env.local.
// Models come from IMAGE_MODELS (comma separated). The default list leaves out routes the user has not
// approved; add one only after the user says so, and record that in the series bible or style direction.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// antigravity/ approved by the user on 26 Nov 2026, after the OpenRouter image routes ran out of credits (402).
export const DEFAULT_MODELS = [
  "antigravity/gemini-3.1-flash-image",
  "openrouter/google/gemini-3.1-flash-image",
  "openrouter/google/gemini-3.1-flash-image-preview",
  "openrouter/google/gemini-nano-banana-2.1",
];

/** Reads KEY=value lines into process.env without overwriting existing values or printing anything. */
export function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]] !== undefined) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

export function imagesUrl(baseUrl) {
  const base = baseUrl.replace(/\/$/, "");
  return `${base}${/\/v1$/.test(base) ? "" : "/v1"}/images/generations`;
}

export function modelList(env = process.env) {
  const custom = env.IMAGE_MODELS?.split(",").map((model) => model.trim()).filter(Boolean);
  return custom?.length ? custom : DEFAULT_MODELS;
}

async function imageBytes(item) {
  if (item?.b64_json) return Buffer.from(item.b64_json, "base64");
  if (item?.url?.startsWith("data:")) return Buffer.from(item.url.split(",")[1], "base64");
  if (item?.url) return Buffer.from(await (await fetch(item.url)).arrayBuffer());
  return null;
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { style: { type: "string" }, size: { type: "string", default: "1024x1792" } },
  });
  const [out, scene] = positionals;
  if (!out || !scene) {
    console.error('usage: generate-omniroute-image.mjs <out.png> "<scene prompt>" [--style file] [--size WxH]');
    process.exit(2);
  }
  loadEnvFile(path.resolve(process.cwd(), ".env.local"));
  if (!process.env.OMNIROUTE_BASE_URL || !process.env.OMNIROUTE_API_KEY) {
    console.error("OMNIROUTE_BASE_URL and OMNIROUTE_API_KEY are not set.");
    process.exit(2);
  }
  const styleFile = values.style ?? process.env.STYLE_FILE;
  const style = styleFile ? fs.readFileSync(styleFile, "utf8").trim() : "";
  const prompt = style ? `${scene}\n\n${style}` : scene;
  const url = imagesUrl(process.env.OMNIROUTE_BASE_URL);

  for (const model of modelList()) {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.OMNIROUTE_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, prompt, n: 1, size: values.size, response_format: "b64_json" }),
      signal: AbortSignal.timeout(180000),
    }).catch((err) => ({ ok: false, status: err.name, text: async () => "" }));
    const text = await res.text();
    if (!res.ok) {
      console.log(`${model}: ${res.status} ${text.slice(0, 90)}`);
      continue;
    }
    const bytes = await imageBytes(JSON.parse(text).data?.[0]);
    if (!bytes) {
      console.log(`${model}: no image in response`);
      continue;
    }
    fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
    fs.writeFileSync(out, bytes);
    console.log(`saved ${out} with ${model} (${bytes.length} bytes)`);
    return;
  }
  console.error(`All models failed for ${out}. Tell the user which routes failed before trying another route.`);
  process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await main();
