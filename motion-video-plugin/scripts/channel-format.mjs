#!/usr/bin/env node
// Show or switch a channel's default script format (the "content style").
//   node motion-video-plugin/scripts/channel-format.mjs                          list every channel
//   node motion-video-plugin/scripts/channel-format.mjs <channel>                show one channel
//   node motion-video-plugin/scripts/channel-format.mjs <channel> <format>       switch its default
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FILE = new URL("../style-library/channel-defaults.json", import.meta.url);

// Changes only the one value, so the hand-written layout of the file stays as it is.
export function switchFormat(text, slug, format) {
  const { channels } = JSON.parse(text);
  const formats = channels[slug]?.formats;
  if (!formats) throw new Error(`Unknown channel "${slug}". Channels: ${Object.keys(channels).join(", ")}`);
  if (!formats.allowed.includes(format)) throw new Error(`"${format}" is not allowed for ${slug}. Allowed: ${formats.allowed.join(", ")}`);
  if (format.startsWith("series-")) throw new Error(`"${format}" belongs to a series, so it can't be the default. Choose it in the series bible.`);
  const channelAt = text.search(new RegExp(`"${slug}"\\s*:\\s*\\{`));
  const formatsAt = text.indexOf('"formats"', channelAt);
  const out = text.slice(0, formatsAt) + text.slice(formatsAt).replace(/("default"\s*:\s*")[^"]*"/, `$1${format}"`);
  if (JSON.parse(out).channels[slug].formats.default !== format) throw new Error(`Could not switch ${slug}`);
  return out;
}

export const describe = (slug, { formats }) => `${slug}: ${formats.allowed.map((f) => (f === formats.default ? `[${f}]` : f)).join("  ")}`;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [slug, format] = process.argv.slice(2);
  try {
    let text = await readFile(FILE, "utf8");
    if (format) {
      text = switchFormat(text, slug, format);
      await writeFile(FILE, text);
    }
    const { channels } = JSON.parse(text);
    if (slug && !channels[slug]) throw new Error(`Unknown channel "${slug}". Channels: ${Object.keys(channels).join(", ")}`);
    for (const s of slug ? [slug] : Object.keys(channels)) console.log(describe(s, channels[s]));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
