#!/usr/bin/env node
// Checks the "## Uji Adegan Nyata" section of a script against the channel's `realScene` rule.
//   node motion-video-plugin/scripts/check-real-scene.mjs output/<channel-slug>/<project-slug>
// Channels without `realScene` in channel-defaults.json pass without a check.
import { readFile } from "node:fs/promises";
import { realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULTS = new URL("../style-library/channel-defaults.json", import.meta.url);
const KINDS = ["nyata", "pengandaian"];
const WHAT_IF = /\b(gimana|bagaimana|gmn) kalau\b|\bbayangin(kan)? kalau\b|\bwhat if\b/i;
const words = (text) => (text ?? "").toLowerCase().replace(/[`*]/g, " ").split(/[^a-z0-9-]+/).filter(Boolean);

const field = (body, label) => body.match(new RegExp(`^- \\*\\*${label}:\\*\\*\\s*(.+)$`, "im"))?.[1].trim();

/** Returns the errors in `script` (the text of .motion/script.md) for a channel's `realScene` rule. */
export function checkRealScene(script, rule) {
  if (!rule) return [];
  const errors = [];
  const variantText = field(script.split(/^## /m).slice(0, 2).join("## "), "Variant");
  const variant = words(variantText);
  const section = script.match(/^## (?:\d+[a-z]?\.\s*)?Uji Adegan Nyata\s*$([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1];
  if (!section) return ["Missing section '## Uji Adegan Nyata' in script.md"];

  const kindText = field(section, "Jenis topik") ?? "";
  const kinds = words(kindText).filter((w) => KINDS.includes(w));
  const kind = kinds.length === 1 && !kindText.includes("|") ? kinds[0] : null;
  if (!kind) errors.push(`Jenis topik must be exactly one of ${KINDS.join(" or ")}, got "${kindText}"`);
  const body = section ? script.replace(section, "") : script;
  if (kind === "nyata" && WHAT_IF.test(body)) errors.push('The script says "gimana kalau" / "bagaimana kalau", so Jenis topik is pengandaian');
  if (kind === "pengandaian" && !variant.some((w) => rule.imaginedFormats.includes(w))) {
    errors.push(`Topik pengandaian must use ${rule.imaginedFormats.join(" or ")}, but Variant is "${variantText ?? "missing"}"`);
  }

  const actions = [...section.matchAll(/^- \*\*Tindakan:\*\*\s*(.+)$/gim)].map((m) => m[1]);
  if (!actions.length) errors.push("List at least one '- **Tindakan:**' line: what the people on screen do");
  for (const line of actions) {
    const answer = [...line.matchAll(/\*\*(ya|tidak)\*\*\s*:?\s*([^*]*)$/gi)].at(-1);
    if (!answer) errors.push(`Answer "Pernah lihat orang beneran begini?" with **ya** or **tidak**: ${line}`);
    else if (answer[1].toLowerCase() === "tidak") errors.push(`Invented action, change the scene or the topic: ${line}`);
    else if (answer[2].trim().split(/\s+/).length < 3) errors.push(`After **ya**, name where real people do this: ${line}`);
  }
  return errors;
}

async function main(projectArg) {
  const project = path.resolve(projectArg);
  const slug = path.basename(path.dirname(project));
  const { channels } = JSON.parse(await readFile(DEFAULTS, "utf8"));
  if (!channels[slug]) throw new Error(`Unknown channel "${slug}" (from ${projectArg})`);
  const rule = channels[slug].realScene;
  const script = rule ? await readFile(path.join(project, ".motion/script.md"), "utf8") : "";
  const errors = checkRealScene(script, rule);
  console.log(JSON.stringify({ channel: slug, checked: Boolean(rule), pass: errors.length === 0, errors }, null, 2));
  if (errors.length) process.exitCode = 1;
}

// realpath: the project folders reach the plugin through ../../../, and a symlinked path must still run the check.
const isMain = process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  if (!process.argv[2]) {
    console.error("Usage: node check-real-scene.mjs output/<channel-slug>/<project-slug>");
    process.exit(2);
  }
  try {
    await main(process.argv[2]);
  } catch (error) {
    console.error(error.message);
    process.exit(2);
  }
}
