// Bundles once and renders QA stills: node scripts/stills.mjs 30 150 600 ...  -> out/qa-stills/frame-<n>.png
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const frames = process.argv.slice(2).map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "BiarkanWaktuMenang", inputProps: { texture: true } });
for (const frame of frames) {
  const out = `out/qa-stills/frame-${frame}.png`;
  await renderStill({ serveUrl, composition, frame, output: out, inputProps: { texture: true }, scale: 1 });
  console.log(out);
}
