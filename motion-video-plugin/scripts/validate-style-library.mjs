import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import { validateAssetRendererContracts } from "./asset-renderer-contracts.mjs";

const RENDERERS = new Set(["svg", "html-css", "canvas", "threejs"]);
const DEFAULT_ROOT = fileURLToPath(new URL("../style-library/", import.meta.url));

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

export async function validateStyleLibrary(root = DEFAULT_ROOT) {
  const errors = [];
  let catalog;
  try {
    catalog = await readJson(path.join(root, "catalog.json"));
  } catch (error) {
    return { valid: false, errors: [`catalog.json: ${error.message}`] };
  }

  if (!catalog || catalog.version !== 1 || !Array.isArray(catalog.presets) || !Array.isArray(catalog.archetypes) || !Array.isArray(catalog.renderers)) {
    return { valid: false, errors: ["catalog.json: expected version 1 and presets/archetypes/renderers arrays"] };
  }

  const duplicateIds = (items, label) => {
    const seen = new Set();
    for (const item of items) {
      const id = typeof item === "string" ? item : item?.id;
      if (seen.has(id)) errors.push(`duplicate ${label} id: ${id}`);
      seen.add(id);
    }
  };
  duplicateIds(catalog.presets, "preset");
  duplicateIds(catalog.archetypes, "archetype");
  duplicateIds(catalog.renderers, "renderer");

  for (const renderer of catalog.renderers) {
    if (!RENDERERS.has(renderer)) errors.push(`unknown renderer id: ${renderer}`);
  }
  for (const archetype of catalog.archetypes) {
    if (typeof archetype !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(archetype)) {
      errors.push(`catalog.json: invalid archetype ID: ${archetype}`);
    }
  }

  let validatePreset;
  let validateArchetype;
  let validateTokenSet;
  try {
    const ajv = new Ajv2020({ allErrors: true, strict: false });
    validatePreset = ajv.compile(await readJson(path.join(root, "schemas/style.schema.json")));
    validateArchetype = ajv.compile(await readJson(path.join(root, "schemas/scene-archetype.schema.json")));
    validateTokenSet = ajv.compile(await readJson(path.join(root, "schemas/token.schema.json")));
  } catch (error) {
    errors.push(`schema compilation: ${error.message}`);
  }

  const knownArchetypes = new Set(catalog.archetypes);
  const archetypeDefinitions = new Map();
  for (const archetypeId of catalog.archetypes) {
    const archetypePath = path.join(root, "scene-archetypes", `${archetypeId}.json`);
    try {
      const archetype = await readJson(archetypePath);
      archetypeDefinitions.set(archetypeId, archetype);
      if (archetype.id !== archetypeId) errors.push(`archetype ${archetypeId}: file ID does not match catalog ID`);
      if (validateArchetype && !validateArchetype(archetype)) {
        for (const issue of validateArchetype.errors ?? []) errors.push(`archetype ${archetypeId} ${issue.instancePath || "/"}: ${issue.message}`);
      }
    } catch (error) {
      errors.push(`archetype ${archetypeId}: ${error.message}`);
    }
  }
  const libraryRoot = path.resolve(root);
  const validatedPresets = [];
  for (const entry of catalog.presets) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      errors.push("catalog.json: preset entries must be objects");
      continue;
    }
    if (typeof entry.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)) errors.push(`catalog.json: invalid preset ID: ${entry.id}`);
    if (!["storytelling", "technical"].includes(entry.family)) errors.push(`preset ${entry.id}: invalid family ${entry.family}`);
    for (const field of ["title", "description", "presetPath"]) {
      if (typeof entry[field] !== "string" || entry[field].trim() === "") errors.push(`preset ${entry.id}: missing or invalid ${field}`);
    }
    if (!Array.isArray(entry.supportedRenderers) || !Array.isArray(entry.archetypes)) {
      errors.push(`preset ${entry.id}: supportedRenderers and archetypes must be arrays`);
    }
    for (const renderer of entry.supportedRenderers ?? []) {
      if (!RENDERERS.has(renderer)) errors.push(`preset ${entry.id}: unknown renderer ${renderer}`);
      if (!catalog.renderers.includes(renderer)) errors.push(`preset ${entry.id}: renderer ${renderer} is not registered in catalog`);
    }
    for (const archetype of entry.archetypes ?? []) {
      if (!knownArchetypes.has(archetype)) errors.push(`preset ${entry.id}: unknown archetype ${archetype}`);
    }

    const presetPath = path.resolve(libraryRoot, entry.presetPath ?? "");
    if (!presetPath.startsWith(libraryRoot + path.sep)) {
      errors.push(`preset ${entry.id}: presetPath escapes style-library root`);
      continue;
    }
    try {
      await access(presetPath);
    } catch {
      errors.push(`preset ${entry.id}: preset file does not exist: ${entry.presetPath}`);
      continue;
    }

    if (validatePreset) {
      try {
        const preset = await readJson(presetPath);
        if (!validatePreset(preset)) {
          for (const issue of validatePreset.errors ?? []) errors.push(`preset ${entry.id} ${issue.instancePath || "/"}: ${issue.message}`);
          continue;
        }
        validatedPresets.push({ entry, preset, presetPath });
        if (preset.id !== entry.id || preset.family !== entry.family) errors.push(`preset ${entry.id}: catalog metadata does not match preset.json`);
        const catalogRenderers = [...(entry.supportedRenderers ?? [])].sort();
        const presetRenderers = [...preset.rendererCapabilities].sort();
        if (JSON.stringify(catalogRenderers) !== JSON.stringify(presetRenderers)) errors.push(`preset ${entry.id}: catalog renderers do not match preset.json rendererCapabilities`);
        for (const archetypeId of preset.compatibleArchetypes) {
          const archetype = archetypeDefinitions.get(archetypeId);
          if (archetype && !preset.rendererCapabilities.some(renderer => archetype.rendererCapabilities.includes(renderer))) {
            errors.push(`preset ${entry.id}: no shared renderer capability with archetype ${archetypeId}`);
          }
        }
        if (preset.preview) {
          const previewPath = path.resolve(libraryRoot, preset.preview);
          if (!previewPath.startsWith(libraryRoot + path.sep)) errors.push(`preset ${entry.id}: preview path escapes style-library root`);
          else {
            try { await access(previewPath); }
            catch { errors.push(`preset ${entry.id}: preview specimen is missing: ${preset.preview}`); }
          }
        }
        for (const renderer of preset.rendererCapabilities) {
          if (!RENDERERS.has(renderer) || !catalog.renderers.includes(renderer)) errors.push(`preset ${entry.id}: unsupported renderer capability ${renderer}`);
        }
        for (const archetype of preset.compatibleArchetypes) {
          if (!knownArchetypes.has(archetype)) errors.push(`preset ${entry.id}: preset.json references unknown archetype ${archetype}`);
        }
        const catalogArchetypes = [...(entry.archetypes ?? [])].sort();
        const presetArchetypes = [...preset.compatibleArchetypes].sort();
        if (JSON.stringify(catalogArchetypes) !== JSON.stringify(presetArchetypes)) {
          errors.push(`preset ${entry.id}: catalog archetypes do not match preset.json compatibleArchetypes`);
        }
      } catch (error) {
        errors.push(`preset ${entry.id}: ${error.message}`);
      }
    }
  }

  // Validate renderer and reusable asset catalogs when they are present.
  try {
    const rendererCatalog = await readJson(path.join(root, "renderers/catalog.json"));
    const assetCatalog = await readJson(path.join(root, "components/asset-catalog.json"));
    const defaults = await readJson(path.join(root, "default-tokens.json"));
    const defaultTokenKeys = Object.keys(defaults.tokens ?? {});
    const knownTokens = new Set(defaultTokenKeys);
    if (validateTokenSet && !validateTokenSet(defaults)) {
      for (const issue of validateTokenSet.errors ?? []) errors.push(`default-tokens.json ${issue.instancePath || "/"}: ${issue.message}`);
    }

    let coreRequiredTokens = [];
    const requiredTokensPath = path.join(root, "tokens/required-tokens.json");
    try {
      await access(requiredTokensPath);
      const requiredTokensContract = await readJson(requiredTokensPath);
      if (!Array.isArray(requiredTokensContract.required)) {
        errors.push("tokens/required-tokens.json: expected required array");
      } else {
        coreRequiredTokens = requiredTokensContract.required;
      }
    } catch {
      // Optional in minimal unit-test fixtures that do not include tokens/required-tokens.json
    }

    for (const { entry, preset, presetPath } of validatedPresets) {
      try {
        const palettePath = path.resolve(path.dirname(presetPath), "color-palette.json");
        if (!palettePath.startsWith(libraryRoot + path.sep)) {
          errors.push(`preset ${entry.id}: palettePath escapes style-library root`);
          continue;
        }
        const palette = await readJson(palettePath);
        if (validateTokenSet && !validateTokenSet(palette)) {
          for (const issue of validateTokenSet.errors ?? []) errors.push(`preset ${entry.id} palette ${issue.instancePath || "/"}: ${issue.message}`);
        }
        const paletteKeys = Object.keys(palette.tokens ?? {});
        const availableForPreset = new Set([...defaultTokenKeys, ...paletteKeys]);
        for (const key of [...coreRequiredTokens, ...(preset.requiredTokens ?? [])]) {
          if (!availableForPreset.has(key)) errors.push(`preset ${entry.id}: required token is unresolved: ${key}`);
        }
      } catch (error) {
        errors.push(`preset ${entry.id}: unable to read palette/token metadata: ${error.message}`);
      }
    }

    if (!Array.isArray(rendererCatalog.renderers) || !Array.isArray(assetCatalog.assets)) {
      errors.push("asset/renderer catalogs: expected renderers and assets arrays");
    } else {
      const rendererIds = rendererCatalog.renderers.map(renderer => renderer.id);
      for (const renderer of catalog.renderers) {
        if (!rendererIds.includes(renderer)) errors.push(`renderer catalog is missing ${renderer}`);
      }
      for (const renderer of rendererCatalog.renderers) {
        if (!RENDERERS.has(renderer.id)) errors.push(`renderer catalog: unknown renderer id ${renderer.id}`);
        if (!Array.isArray(renderer.sourceFormats) || !Array.isArray(renderer.capabilities)) errors.push(`renderer ${renderer.id}: sourceFormats and capabilities must be arrays`);
      }
      let validateAsset;
      try {
        const assetSchema = await readJson(path.join(root, "schemas/asset.schema.json"));
        validateAsset = new Ajv2020({ allErrors: true, strict: false }).compile(assetSchema);
      } catch (error) {
        errors.push(`schemas/asset.schema.json: ${error.message}`);
      }
      for (const asset of assetCatalog.assets) {
        if (validateAsset && !validateAsset(asset)) {
          for (const issue of validateAsset.errors ?? []) errors.push(`asset ${asset.id ?? "unknown"} ${issue.instancePath || "/"}: ${issue.message}`);
        }
      }
      errors.push(...validateAssetRendererContracts({ assets: assetCatalog.assets, renderers: rendererCatalog.renderers, knownTokens }));
    }
  } catch (error) {
    errors.push(`asset/renderer catalogs: ${error.message}`);
  }

  // Validate reusable camera & object motion catalog when present.
  const motionCatalogPath = path.join(root, "motion-catalog.json");
  let hasMotionCatalog = false;
  try {
    await access(motionCatalogPath);
    hasMotionCatalog = true;
  } catch (error) {
    if (error.code !== "ENOENT") {
      errors.push(`motion-catalog.json: ${error.message}`);
    }
  }

  if (hasMotionCatalog) {
    try {
      const motionCatalog = await readJson(motionCatalogPath);
      const motionSchemaPath = path.join(root, "schemas/motion-catalog.schema.json");
      const motionSchema = await readJson(motionSchemaPath);
      const validateMotion = new Ajv2020({ allErrors: true, strict: false }).compile(motionSchema);
      if (!validateMotion(motionCatalog)) {
        for (const issue of validateMotion.errors ?? []) {
          errors.push(`motion-catalog.json ${issue.instancePath || "/"}: ${issue.message}`);
        }
      } else {
        duplicateIds(motionCatalog.cameraPresets, "cameraPreset");
        duplicateIds(motionCatalog.objectMotionPresets, "objectMotionPreset");
        duplicateIds(motionCatalog.motionPackages, "motionPackage");

        const knownCameraIds = new Set(motionCatalog.cameraPresets.map(item => item.id));
        const knownObjectMotionIds = new Set(motionCatalog.objectMotionPresets.map(item => item.id));
        const knownPresetIds = new Set(catalog.presets.map(item => item.id));

        for (const cam of motionCatalog.cameraPresets) {
          for (const arch of cam.compatibleArchetypes ?? []) {
            if (!knownArchetypes.has(arch)) {
              errors.push(`cameraPreset ${cam.id}: unknown archetype ${arch}`);
            }
          }
        }

        for (const pkg of motionCatalog.motionPackages) {
          if (!knownCameraIds.has(pkg.defaultCameraPreset)) {
            errors.push(`motionPackage ${pkg.id}: unknown defaultCameraPreset ${pkg.defaultCameraPreset}`);
          } else if (!pkg.cameraPresets.includes(pkg.defaultCameraPreset)) {
            errors.push(`motionPackage ${pkg.id}: defaultCameraPreset ${pkg.defaultCameraPreset} must be included in cameraPresets`);
          }
          for (const camId of pkg.cameraPresets) {
            if (!knownCameraIds.has(camId)) {
              errors.push(`motionPackage ${pkg.id}: unknown cameraPreset ${camId}`);
            }
          }
          for (const objId of pkg.objectMotionPresets) {
            if (!knownObjectMotionIds.has(objId)) {
              errors.push(`motionPackage ${pkg.id}: unknown objectMotionPreset ${objId}`);
            }
          }
          for (const styleId of pkg.recommendedStyles) {
            if (!knownPresetIds.has(styleId)) {
              errors.push(`motionPackage ${pkg.id}: unknown recommendedStyle ${styleId}`);
            }
          }
        }
      }
    } catch (error) {
      errors.push(`motion-catalog.json: ${error.message}`);
    }
  }

  return { valid: errors.length === 0, errors };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const result = await validateStyleLibrary();
  if (result.valid) console.log("Style library validation passed.");
  else {
    console.error(result.errors.map(error => `- ${error}`).join("\n"));
    process.exitCode = 1;
  }
}
