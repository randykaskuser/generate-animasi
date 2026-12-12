// A channel's settings for one format and visual theme: the channel's blocks, then formatOverrides[format],
// then themes[theme] when that theme has a style block (a base theme, e.g. "flat", has none).
// style.overrides and style.projectExtensions merge key by key; camera, sound, brief and humor replace whole when set.
// components: the format's file, else the channel's own kit (e.g. the cinema kit), else null.
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const DEFAULTS_FILE = fileURLToPath(new URL("../style-library/channel-defaults.json", import.meta.url));

function applyFormat(channel, format) {
  const over = (format && channel.formatOverrides?.[format]) || null;
  if (!over) return { ...channel, components: channel.components ?? null };
  const style = channel.style && {
    ...channel.style,
    overrides: { ...channel.style.overrides, ...over.style?.overrides },
    projectExtensions: { ...channel.style.projectExtensions, ...over.style?.projectExtensions },
  };
  return {
    ...channel,
    style,
    camera: over.camera ?? channel.camera,
    sound: over.sound ? { ...channel.sound, ...over.sound } : channel.sound,
    brief: over.brief ?? channel.brief,
    humor: over.humor ?? channel.humor,
    depth: over.depth ?? channel.depth,
    texture: over.texture ?? channel.texture,
    components: over.components ?? channel.components ?? null,
  };
}

/** The theme to use: the one asked for, else the channel's default, else null (channel has no themes). */
export function resolveTheme(channel, format, theme) {
  const themes = channel?.themes;
  if (!themes) {
    if (theme) throw new Error(`This channel has no visual themes, so "${theme}" can't be used`);
    return null;
  }
  const name = theme ?? themes.default;
  if (!themes.allowed.includes(name)) throw new Error(`Theme "${name}" is not allowed. Allowed: ${themes.allowed.join(", ")}`);
  const def = themes[name];
  if (def?.formats && !def.formats.includes(format)) {
    if (theme) throw new Error(`Theme "${name}" is only for ${def.formats.join(", ")}, not "${format}"`);
    return themes.allowed[0];
  }
  return name;
}

export function channelLook(channel, format, theme) {
  if (!channel) return null;
  const look = { ...applyFormat(channel, format), format: format ?? null };
  const name = resolveTheme(channel, format, theme);
  look.theme = name;
  look.themeComponents = null;
  look.imageStyle = null;
  const def = name ? channel.themes[name] : null;
  if (def?.style) {
    look.style = { ...look.style, ...def.style };
    look.themeComponents = def.components ?? null;
    look.imageStyle = def.imageStyle ?? null;
  }
  return look;
}

export function loadChannelLook(slug, format, theme) {
  const { channels } = JSON.parse(fs.readFileSync(DEFAULTS_FILE, "utf8"));
  return channelLook(channels[slug], format, theme);
}

// node channel-look.mjs <channel> [format] [theme]  prints the resolved look.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [slug, format, theme] = process.argv.slice(2);
  const look = loadChannelLook(slug, format, theme);
  if (!look) throw new Error(`Unknown channel "${slug}"`);
  const { style, camera, sound, brief, components, themeComponents, imageStyle } = look;
  console.log(JSON.stringify({ channel: slug, format: look.format, theme: look.theme, style, camera, sound, brief, components, themeComponents, imageStyle }, null, 2));
}
