import test from "node:test";
import assert from "node:assert/strict";
import { validateAssetRendererContracts, isRendererCompatible } from "../scripts/asset-renderer-contracts.mjs";

const renderers = [{ id: "svg", sourceFormats: ["svg"] }, { id: "html-css", sourceFormats: ["tsx", "svg"] }, { id: "canvas", sourceFormats: ["svg", "canvas"] }, { id: "threejs", sourceFormats: ["gltf"] }];
const knownTokens = new Set(["color.accent.primary", "color.surface.panel"]);

test("accepts valid asset metadata and declared token dependencies", () => {
  const errors = validateAssetRendererContracts({
    assets: [{ id: "arrow", category: "technical", sourceFormat: "svg", tokenDependencies: ["color.accent.primary"], supportedRenderers: ["svg"], purpose: "Flow connector" }],
    renderers,
    knownTokens
  });
  assert.deepEqual(errors, []);
});

test("rejects missing token dependencies and unknown renderers", () => {
  const errors = validateAssetRendererContracts({
    assets: [{ id: "arrow", category: "technical", sourceFormat: "svg", tokenDependencies: ["color.not-real"], supportedRenderers: ["webgl"], purpose: "Flow connector" }],
    renderers,
    knownTokens
  });
  assert.match(errors.join("\n"), /unknown token dependency/);
  assert.match(errors.join("\n"), /unknown renderer/);
});

test("rejects selecting a Three.js-only asset for an SVG composition", () => {
  const asset = { id: "assembly", supportedRenderers: ["threejs"] };
  assert.equal(isRendererCompatible(asset, "svg"), false);
  assert.equal(isRendererCompatible(asset, "threejs"), true);
});

test("rejects renderer selections that cannot consume an asset source format", () => {
  const errors = validateAssetRendererContracts({
    assets: [{ id: "model", category: "technical", sourceFormat: "gltf", tokenDependencies: [], supportedRenderers: ["svg"], purpose: "3D model" }],
    renderers,
    knownTokens
  });
  assert.match(errors.join("\n"), /source format gltf is not supported by renderer svg/i);
});
