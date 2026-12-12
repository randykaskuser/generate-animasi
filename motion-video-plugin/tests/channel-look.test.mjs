import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { channelLook, loadChannelLook } from "../scripts/channel-look.mjs";
import { checkCameraPlan } from "../scripts/check-camera-plan.mjs";

const { channels } = JSON.parse(fs.readFileSync(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));
const slug = "sejarah-nusantara";
const sn = channels[slug];

// A format with its own look (formatOverrides): no shipped channel uses one right now, so the merge rules are
// checked on a copy of the real channel with one override added.
const withOverride = {
  ...sn,
  formats: { ...sn.formats, allowed: [...sn.formats.allowed, "calm-format"] },
  formatOverrides: {
    "calm-format": {
      style: { overrides: { "color.background.primary": "#1F1A33" }, projectExtensions: { "space.safe.right": 150 } },
      camera: { rule: "elements move, the camera mostly rests", maxSecondsPerMove: null, maxPanSpeed: 30, minBigMovePan: 0, minFocusPulls: 0, maxStillSeconds: null },
      sound: { music: null, chime: false },
      humor: { required: false, rule: "none" },
      components: "motion-kit/amal/AmalKit.tsx",
    },
  },
};

test("a format override merges style key by key, replaces camera and sound, and names its kit", () => {
  const look = channelLook(withOverride, "calm-format");
  assert.equal(look.style.overrides["color.background.primary"], "#1F1A33");
  assert.equal(look.style.overrides["type.size.caption"], sn.style.overrides["type.size.caption"], "keys the format does not set stay");
  assert.equal(look.style.projectExtensions["color.outline.ink"], sn.style.projectExtensions["color.outline.ink"]);
  assert.equal(look.style.projectExtensions["space.safe.right"], 150);
  assert.equal(look.camera.minFocusPulls, 0);
  assert.equal(look.sound.music, null, "music is replaced");
  assert.equal(look.sound.chime, false);
  assert.equal(look.sound.sfxGenerator, sn.sound.sfxGenerator, "sound merges, so unset keys stay");
  assert.equal(look.humor.required, false);
  assert.deepEqual(look.depth, sn.depth, "blocks the format does not set stay");
  assert.equal(look.components, "motion-kit/amal/AmalKit.tsx");
  assert.ok(fs.existsSync(new URL(`../${look.components}`, import.meta.url)));
});

test("every sejarah-nusantara format, series formats and no format keep the channel's own look", () => {
  for (const format of [...sn.formats.allowed, undefined]) {
    const look = channelLook(sn, format);
    assert.deepEqual(look.style, sn.style, `${format}: style`);
    assert.deepEqual(look.camera, sn.camera, `${format}: camera`);
    assert.deepEqual(look.sound, sn.sound, `${format}: sound`);
    assert.deepEqual(look.humor, sn.humor, `${format}: humor`);
    assert.equal(look.components, "motion-kit/cinema/Cinema.tsx");
    assert.equal(look.theme, null, "the channel has no visual themes");
  }
  // An override for one format never leaks into the others.
  for (const format of sn.formats.allowed) assert.deepEqual(channelLook(withOverride, format).style, sn.style);
  assert.deepEqual(loadChannelLook(slug, "kisah-sejarah"), channelLook(sn, "kisah-sejarah"));
  assert.equal(loadChannelLook("no-such-channel"), null);
});

test("a mostly still plan passes a format's relaxed camera targets but not the channel's own", () => {
  const spec = {
    format: "calm-format",
    composition: { fps: 30 },
    scenes: [
      { id: "Hook", durationInFrames: 150, staticReason: "elements pop in on their words" },
      { id: "Fakta", durationInFrames: 300, cameraKeys: [{ at: 0, cx: 540, cy: 960, zoom: 1 }, { at: 300, cx: 540, cy: 1000, zoom: 1.05 }] },
    ],
  };
  assert.deepEqual(checkCameraPlan(spec, channelLook(withOverride, "calm-format").camera).errors, []);
  assert.ok(checkCameraPlan(spec, sn.camera).errors.length > 0);
});

// The channel ships no visual themes. The theme engine (channel-look.mjs resolveTheme, channel-theme.mjs
// switchTheme) is checked on a copy of the channel with a themes block: a base theme with no style of its own,
// and a storybook theme limited to two formats.
const themed = {
  ...sn,
  themes: {
    default: "flat",
    allowed: ["flat", "storybook"],
    storybook: {
      formats: ["cerita", "kamu"],
      style: { ...sn.style, overrides: { ...sn.style.overrides, "color.background.primary": "#F5EBE1" } },
      components: "motion-kit/cinema/Cinema.tsx",
    },
  },
};

test("visual theme: base by default, a limited theme only for its formats, switch touches one value", async () => {
  const { switchTheme } = await import("../scripts/channel-theme.mjs");
  assert.equal(sn.themes, undefined);
  assert.equal(channelLook(sn, "kisah-sejarah").theme, null);
  assert.throws(() => channelLook(sn, "kisah-sejarah", "storybook"), /no visual themes/);

  assert.equal(channelLook(themed, "kisah-sejarah").theme, "flat");
  assert.deepEqual(channelLook(themed, "kisah-sejarah").style, sn.style, "the base theme keeps the channel's style");
  const story = channelLook(themed, "cerita", "storybook");
  assert.equal(story.theme, "storybook");
  assert.equal(story.style.overrides["color.background.primary"], "#F5EBE1");
  assert.equal(story.style.overrides["type.size.caption"], sn.style.overrides["type.size.caption"], "caption size stays");
  assert.equal(story.themeComponents, "motion-kit/cinema/Cinema.tsx");
  assert.deepEqual(story.camera, sn.camera);
  assert.throws(() => channelLook(themed, "kisah-sejarah", "storybook"), /only for/);
  assert.throws(() => channelLook(themed, "kisah-sejarah", "neon"), /not allowed/);

  const real = JSON.parse(fs.readFileSync(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));
  real.channels[slug] = { ...real.channels[slug], themes: themed.themes };
  const text = JSON.stringify(real, null, 1);
  assert.throws(() => switchTheme(fs.readFileSync(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"), slug, "flat"), /no visual themes/);
  const out = switchTheme(text, slug, "storybook");
  const expected = JSON.parse(text);
  expected.channels[slug].themes.default = "storybook";
  assert.deepEqual(JSON.parse(out), expected);
  assert.equal(switchTheme(out, slug, "flat"), text);
  assert.throws(() => switchTheme(text, slug, "neon"), /not allowed/);
  // With storybook as the default, a format it does not cover falls back to the base theme instead of failing.
  const switched = JSON.parse(out).channels[slug];
  assert.equal(channelLook(switched, "kisah-sejarah").theme, "flat");
  assert.equal(channelLook(switched, "cerita").style.overrides["color.background.primary"], "#F5EBE1");
});

test("sejarah-nusantara carries the cinema kit for every format", () => {
  for (const format of [...sn.formats.allowed, undefined]) {
    const look = loadChannelLook(slug, format);
    assert.equal(look.components, "motion-kit/cinema/Cinema.tsx");
    assert.ok(fs.existsSync(new URL(`../${look.components}`, import.meta.url)));
    assert.ok(look.cinema.moods.includes("aha"));
  }
});

test("sejarah-nusantara carries its depth and texture kits for every format", () => {
  for (const format of [...sn.formats.allowed, undefined]) {
    const look = loadChannelLook(slug, format);
    for (const kit of [look.depth.kit, look.texture.kit]) assert.ok(fs.existsSync(new URL(`../${kit}`, import.meta.url)), `${format}: ${kit}`);
  }
});

test("AmalKit ships the Analogi pieces", () => {
  const kit = fs.readFileSync(new URL("../motion-kit/amal/AmalKit.tsx", import.meta.url), "utf8");
  for (const name of ["cameraAt", "Camera", "toScreen", "Vignette", "Headline", "toPages", "PillCaptions", "GlassCard", "ArabicLine", "TransLine", "Sparkle", "Dust", "gradeColor"]) {
    assert.match(kit, new RegExp(`export const ${name}\\b`), `${name} missing`);
  }
});
