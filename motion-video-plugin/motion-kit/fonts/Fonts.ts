/**
 * Bundled fonts for the motion kit.
 *
 * A render used to draw whatever "Nunito" or "Inter" the machine happened to have, so the same project
 * looked different on the Mac, the Windows PC and the server. This loader reads fonts.json, loads the
 * files from public/fonts and holds the render until they are ready (loadFont uses delayRender).
 *
 * Call it once at module level in Root.tsx, with the project's resolved style tokens:
 *
 *   import tokens from "../.motion/style-tokens.json";
 *   loadTokenFonts(tokens.tokens ?? tokens);
 *
 * Needs `@remotion/fonts` at the same version as `remotion`, and the files copied to public/fonts
 * (`node motion-video-plugin/scripts/sync-motion-kit.mjs <project> fonts`).
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import manifest from "./fonts.json";

interface Face {
  file: string;
  weight: string;
  style: string;
  unicodeRange?: string;
}

const families = manifest.families as Record<string, { faces: Face[] }>;
const generic = new Set<string>(manifest.generic);
const started = new Map<string, Promise<void>>();

/** "Nunito, system-ui, sans-serif" -> ["Nunito", "system-ui", "sans-serif"] */
export const familyNames = (stack: string): string[] =>
  stack
    .split(",")
    .map((name) => name.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);

export const bundledFamilies = (): string[] => Object.keys(families);

/** Families a stack asks for that are neither bundled nor a generic CSS keyword. These depend on the machine. */
export const unbundledFamilies = (stacks: string[]): string[] => [
  ...new Set(stacks.flatMap(familyNames).filter((name) => !families[name] && !generic.has(name))),
];

const loadFamily = (name: string): Promise<void> => {
  const running = started.get(name);
  if (running) return running;
  const job = Promise.all(
    families[name].faces.map((face) =>
      loadFont({
        family: name,
        url: staticFile(`${manifest.publicDir}/${face.file}`),
        weight: face.weight,
        style: face.style,
        unicodeRange: face.unicodeRange,
      }),
    ),
  ).then(() => undefined);
  started.set(name, job);
  return job;
};

/** Loads every bundled family named anywhere in the given font stacks. Safe to call more than once. */
export const loadKitFonts = (stacks: string[]): Promise<void> => {
  const missing = unbundledFamilies(stacks);
  if (missing.length > 0) {
    console.warn(`[motion-kit fonts] not bundled, will fall back to the machine's fonts: ${missing.join(", ")}`);
  }
  const names = [...new Set(stacks.flatMap(familyNames).filter((name) => families[name]))];
  return Promise.all(names.map(loadFamily)).then(() => undefined);
};

/** Loads the fonts behind every `type.family.*` token of a resolved token map. */
export const loadTokenFonts = (tokens: Record<string, unknown>): Promise<void> =>
  loadKitFonts(
    Object.entries(tokens)
      .filter(([key, value]) => key.startsWith("type.family.") && typeof value === "string" && value !== "")
      .map(([, value]) => value as string),
  );
