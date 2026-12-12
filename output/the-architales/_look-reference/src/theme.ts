import styleTokens from "../.motion/style-tokens.json";

export type LightState = "warm" | "night" | "gold";

const tokens = styleTokens.tokens as Record<string, string | number>;
const lightStates = styleTokens.lightStates as Record<LightState, Record<string, string>>;
const extensions = styleTokens.projectExtensions as Record<string, string>;

export const getTheme = (light: LightState) => {
  const get = (key: string) => lightStates[light][key] ?? tokens[key];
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
    wall: color("color.architecture.wall"),
    roof: color("color.architecture.roof"),
    floor: color("color.architecture.floor"),
    series1: color("color.data.series.1"),
    series2: color("color.data.series.2"),
    series3: color("color.data.series.3"),
    danger: color("color.status.danger"),
    coffee: extensions["color.prop.coffee"],
    roadSign: extensions["color.prop.roadSign"],
    strokeCharacter: Number(get("stroke.width.character")),
    strokeEnvironment: Number(get("stroke.width.environment")),
    strokePanel: Number(get("stroke.width.panel")),
    fontDisplay: color("type.family.display"),
    fontBody: color("type.family.body"),
    sizeCaption: Number(get("type.size.caption")),
    sizeBody: Number(get("type.size.body")),
    sizeTitle: Number(get("type.size.title")),
    sizeHero: Number(get("type.size.hero")),
    panelRadius: Number(get("space.panel.radius")),
  };
};

export type Theme = ReturnType<typeof getTheme>;
