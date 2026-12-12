#!/usr/bin/env node
// Show or switch a channel's default visual theme (one of its themes.allowed, e.g. flat or storybook).
//   node motion-video-plugin/scripts/channel-theme.mjs <channel>            show it
//   node motion-video-plugin/scripts/channel-theme.mjs <channel> <theme>    switch the default
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FILE = new URL("../style-library/channel-defaults.json", import.meta.url);

// Changes only the one value, so the hand-written layout of the file stays as it is.
export function switchTheme(text, slug, theme) {
  const { channels } = JSON.parse(text);
  const themes = channels[slug]?.themes;
  if (!themes) throw new Error(`"${slug}" has no visual themes`);
  if (!themes.allowed.includes(theme)) throw new Error(`"${theme}" is not allowed for ${slug}. Allowed: ${themes.allowed.join(", ")}`);
  const channelAt = text.search(new RegExp(`"${slug}"\\s*:\\s*\\{`));
  const themesAt = text.indexOf('"themes"', channelAt);
  const out = text.slice(0, themesAt) + text.slice(themesAt).replace(/("default"\s*:\s*")[^"]*"/, `$1${theme}"`);
  if (JSON.parse(out).channels[slug].themes.default !== theme) throw new Error(`Could not switch ${slug}`);
  return out;
}

export const describeThemes = (slug, { themes }) => `${slug}: ${themes.allowed.map((t) => (t === themes.default ? `[${t}]` : t)).join("  ")}`;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [slug, theme] = process.argv.slice(2);
  try {
    let text = await readFile(FILE, "utf8");
    if (theme) {
      text = switchTheme(text, slug, theme);
      await writeFile(FILE, text);
    }
    const { channels } = JSON.parse(text);
    if (!channels[slug]?.themes) throw new Error(`"${slug}" has no visual themes`);
    console.log(describeThemes(slug, channels[slug]));
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}
