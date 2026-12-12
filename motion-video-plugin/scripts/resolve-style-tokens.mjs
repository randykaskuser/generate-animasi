import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_ROOT = fileURLToPath(new URL("../style-library/", import.meta.url));

function tokenMap(value, label) {
  const tokens = value?.tokens ?? value ?? {};
  if (!tokens || typeof tokens !== "object" || Array.isArray(tokens)) {
    throw new TypeError(`${label} must be a token object or an object containing tokens`);
  }
  return tokens;
}

export function resolveStyleTokens({
  defaults,
  preset,
  projectOverrides = {},
  sceneOverrides = {},
  requiredTokens = []
}) {
  const defaultTokens = tokenMap(defaults, "defaults");
  const presetTokens = tokenMap(preset, "preset");
  const projectTokens = tokenMap(projectOverrides, "projectOverrides");
  const sceneTokens = tokenMap(sceneOverrides, "sceneOverrides");

  const knownKeys = new Set([
    ...Object.keys(defaultTokens),
    ...Object.keys(presetTokens)
  ]);
  const unknownOverrides = [
    ...Object.keys(projectTokens),
    ...Object.keys(sceneTokens)
  ].filter(key => !knownKeys.has(key));

  if (unknownOverrides.length > 0) {
    throw new Error(`Unknown semantic token override(s): ${[...new Set(unknownOverrides)].join(", ")}`);
  }

  const tokens = {
    ...defaultTokens,
    ...presetTokens,
    ...projectTokens,
    ...sceneTokens
  };
  const missingRequired = requiredTokens.filter(key =>
    tokens[key] === undefined || tokens[key] === null || tokens[key] === ""
  );

  return { tokens, missingRequired };
}

export async function resolveStyleTokensFromLibrary({
  presetTokens,
  projectOverrides = {},
  sceneOverrides = {},
  requiredTokens,
  libraryRoot = DEFAULT_ROOT
}) {
  const defaults = JSON.parse(await readFile(path.join(libraryRoot, "default-tokens.json"), "utf8"));
  const required = requiredTokens ?? JSON.parse(
    await readFile(path.join(libraryRoot, "tokens/required-tokens.json"), "utf8")
  ).required;

  return resolveStyleTokens({
    defaults,
    preset: presetTokens,
    projectOverrides,
    sceneOverrides,
    requiredTokens: required
  });
}
