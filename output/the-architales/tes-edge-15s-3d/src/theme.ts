import styleTokens from "../.motion/style-tokens.json";

// Semantic tokens for every set. Scenes read colours only from here (theme.c.<key>), never as hex literals.
const tokens = styleTokens.tokens as Record<string, string | number>;
const ext = styleTokens.projectExtensions as Record<string, string>;

const hex = (value: string) => {
  const v = value.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
};
export const mixHex = (a: string, b: string, t: number) => {
  if (!a.startsWith("#") || !b.startsWith("#") || t <= 0) return a;
  if (t >= 1) return b;
  const [ca, cb] = [hex(a), hex(b)];
  return `#${ca.map((c, i) => Math.round(c + (cb[i] - c) * t).toString(16).padStart(2, "0")).join("")}`;
};

const c = Object.fromEntries(Object.entries(ext).map(([k, v]) => [k.replace("color.prop.", ""), v])) as Record<string, string>;

export const T = {
  c,
  accent: String(tokens["color.accent.primary"]),
  accent2: String(tokens["color.accent.secondary"]),
  panel: String(tokens["color.surface.panel"]),
  text: String(tokens["color.text.primary"]),
  textSoft: String(tokens["color.text.secondary"]),
  outline: String(tokens["color.character.outline"]),
  skin: String(tokens["color.character.skin"]),
  plant: String(tokens["color.data.series.3"]),
  stroke: Number(tokens["stroke.width.character"]),
  strokeEnv: Number(tokens["stroke.width.environment"]),
  font: String(tokens["type.family.display"]),
  caption: Number(tokens["type.size.caption"]),
};
export type Theme = typeof T;
