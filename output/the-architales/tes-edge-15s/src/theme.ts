import styleTokens from "../.motion/style-tokens.json";

export type LightState = "warm" | "night" | "gold";

const tokens = styleTokens.tokens as Record<string, string | number>;
const lightStates = styleTokens.lightStates as Record<LightState, Record<string, string>>;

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

/** Prop colours for this video (Akal dan Otak palette family). */
const PROPS = {
  shirtA: "#2F6DA3",
  hair: "#2B2420",
  trousers: "#3B4A5C",
  shoe: "#2B2420",
  roomWall: "#3F5A73",
  roomWallLit: "#4F6E8A",
  roomFloor: "#6E5A49",
  windowSky: "#F3D29B",
  windowFrame: "#EFE4CF",
  desk: "#8E4B2A",
  paper: "#F6EAD2",
  mapSea: "#7FB7C2",
  mapLand: "#C9A46A",
  stone: "#EFE4CF",
  stoneDark: "#C9BBA0",
  coral: "#B98A52",
  grass: "#7DA35A",
  sea: "#4C9AA3",
  seaLight: "#8BC6C9",
  flag: "#E76F51",
  sign: "#F4B62F",
  cross: "#E5484D",
  bubble: "#FBF6EA",
  bubbleText: "#26343B",
};

export const getTheme = (light: LightState, toward?: LightState, mix = 0) => {
  const raw = (state: LightState, key: string) => lightStates[state][key] ?? tokens[key];
  const get = (key: string) => {
    const a = raw(light, key);
    return toward && typeof a === "string" ? mixHex(a, String(raw(toward, key)), mix) : a;
  };
  const color = (key: string) => String(get(key));
  return {
    sky: color("color.background.primary"),
    horizon: color("color.background.secondary"),
    ground: color("color.environment.ground"),
    structure: color("color.environment.structure"),
    accent: color("color.accent.primary"),
    accent2: color("color.accent.secondary"),
    panel: color("color.surface.panel"),
    text: color("color.text.primary"),
    textSoft: color("color.text.secondary"),
    outline: color("color.character.outline"),
    skin: color("color.character.skin"),
    danger: color("color.status.danger"),
    ...PROPS,
    // art/Kit.tsx Figure (2D door of the shared rig)
    masShirt: PROPS.shirtA,
    masCollar: color("color.accent.primary"),
    wifeShirt: PROPS.shirtA,
    wifeHijab: PROPS.paper,
    skirt: PROPS.trousers,
    strokeCharacter: Number(get("stroke.width.character")),
    strokeEnvironment: Number(get("stroke.width.environment")),
    fontDisplay: color("type.family.display"),
    sizeCaption: Number(get("type.size.caption")),
  };
};

export type Theme = ReturnType<typeof getTheme>;

/** Light by absolute frame: warm study, warm outside, gold at the payoff (last numbers). */
export const themeAt = (abs: number) => (abs < 420 ? getTheme("warm") : getTheme("warm", "gold", Math.min((abs - 420) / 40, 1)));
