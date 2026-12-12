#!/usr/bin/env node
// Copies parts of the motion kit into a Remotion project, so a project never hand-copies kit files.
//
//   node motion-video-plugin/scripts/sync-motion-kit.mjs <project-dir> [part...] [--to src/components]
//
// Parts (default: all): fonts, transitions, shot-cuts, cinema. Code lands in <project>/<to>/ under its kit folder (fonts/, transitions/, cinema/) and font files
// in <project>/public/fonts/. Running it again overwrites the copies with the kit's current version.
import { cp, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const kitDir = fileURLToPath(new URL("../motion-kit/", import.meta.url));

/** part -> what to copy. `code` paths are relative to motion-kit/, `public` maps a kit folder to a public/ folder. */
export const PARTS = {
  fonts: { code: ["fonts/Fonts.ts", "fonts/fonts.json"], public: [["fonts/files", "fonts"], ["fonts/licenses", "fonts/licenses"]], needs: ["@remotion/fonts"] },
  transitions: { code: ["transitions/Transitions.tsx", "transitions/ShotCuts.tsx"], public: [], needs: ["@remotion/transitions"] },
  // Shot cuts alone, for 3D POV projects: needs no extra package.
  "shot-cuts": { code: ["transitions/ShotCuts.tsx"], public: [], needs: [] },
  cinema: { code: ["cinema/Cinema.tsx", "cinema/keyCurve.ts"], public: [], needs: [] },
};

export async function syncMotionKit({ project, parts = Object.keys(PARTS), to = "src/components", kit = kitDir }) {
  const unknown = parts.filter((part) => !PARTS[part]);
  if (unknown.length > 0) throw new Error(`unknown part: ${unknown.join(", ")} (known: ${Object.keys(PARTS).join(", ")})`);
  const copied = [];
  for (const part of parts) {
    for (const file of PARTS[part].code) {
      const dest = path.join(project, to, file);
      await mkdir(path.dirname(dest), { recursive: true });
      await cp(path.join(kit, file), dest);
      copied.push(path.relative(project, dest));
    }
    for (const [from, target] of PARTS[part].public) {
      const destDir = path.join(project, "public", target);
      await mkdir(destDir, { recursive: true });
      for (const entry of await readdir(path.join(kit, from), { withFileTypes: true })) {
        if (!entry.isFile()) continue;
        await cp(path.join(kit, from, entry.name), path.join(destDir, entry.name));
        copied.push(path.relative(project, path.join(destDir, entry.name)));
      }
    }
  }
  return { copied, missingPackages: await missingPackages(project, parts) };
}

/** Packages a part needs that the project's package.json does not list, or lists at another version than remotion. */
async function missingPackages(project, parts) {
  let pkg;
  try {
    pkg = JSON.parse(await readFile(path.join(project, "package.json"), "utf8"));
  } catch {
    return [];
  }
  const deps = { ...pkg.devDependencies, ...pkg.dependencies };
  const out = [];
  for (const name of new Set(parts.flatMap((part) => PARTS[part].needs))) {
    if (!deps[name]) out.push(`${name}@${deps.remotion ?? "<remotion version>"} (not installed)`);
    else if (deps.remotion && deps[name] !== deps.remotion) out.push(`${name}@${deps.remotion} (found ${deps[name]}, must match remotion)`);
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const toAt = args.indexOf("--to");
  const to = toAt >= 0 ? args.splice(toAt, 2)[1] : undefined;
  const [project, ...parts] = args;
  if (!project) {
    console.error("usage: sync-motion-kit.mjs <project-dir> [fonts] [transitions] [shot-cuts] [cinema] [--to src/components]");
    process.exit(2);
  }
  try {
    const result = await syncMotionKit({ project: path.resolve(project), ...(parts.length > 0 ? { parts } : {}), ...(to ? { to } : {}) });
    console.log(`motion kit: copied ${result.copied.length} files into ${project}`);
    for (const line of result.missingPackages) console.log(`motion kit: install ${line}`);
  } catch (error) {
    console.error(`motion kit: ${error.message}`);
    process.exit(1);
  }
}
