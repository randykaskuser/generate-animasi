import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { VOICE_POST_PROCESS_PRESETS } from "../scripts/tts-audio.mjs";
import { resolveVoice } from "../scripts/v3-voice.mjs";

const lib = (file) => new URL(`../style-library/${file}`, import.meta.url);
const repo = (file) => new URL(`../../${file}`, import.meta.url);
const json = async (url) => JSON.parse(await readFile(url, "utf8"));

const { channels } = await json(lib("channel-defaults.json"));
const catalog = await json(lib("catalog.json"));
const motion = await json(lib("motion-catalog.json"));
const { tokens } = await json(lib("default-tokens.json"));

test("covers the channel with its default format", () => {
  assert.ok("sejarah-nusantara" in channels, "missing sejarah-nusantara");
  // The default may be switched between allowed formats (scripts/channel-format.mjs).
  const { formats } = channels["sejarah-nusantara"];
  assert.equal(formats.default, "kisah-sejarah");
  assert.ok(formats.allowed.includes(formats.default));
});

for (const [slug, channel] of Object.entries(channels)) {
  test(`${slug}: style values exist in the library`, () => {
    assert.ok(catalog.presets.some((preset) => preset.id === channel.style.preset));
    assert.ok(motion.motionPackages.some((pack) => pack.id === channel.brief.motionPackage));
    for (const key of Object.keys(channel.style.overrides)) assert.ok(key in tokens, `unknown token ${key}`);
    for (const state of Object.values(channel.style.lightStates)) {
      for (const key of Object.keys(state)) assert.ok(key in tokens, `unknown token ${key}`);
    }
  });

  test(`${slug}: camera targets are complete and a copied channel names a real base`, () => {
    const { camera } = channel;
    for (const key of ["rule", "maxSecondsPerMove", "maxPanSpeed", "minBigMovePan", "minFocusPulls"]) {
      assert.ok(camera?.[key] !== undefined, `camera.${key} is missing`);
    }
    if (channel.basedOn) assert.ok(channel.basedOn in channels && channel.basedOn !== slug, `unknown basedOn ${channel.basedOn}`);
  });

  test(`${slug}: sound rules are complete and every cue sits in its role range`, async () => {
    const { sound } = channel;
    assert.ok(sound.rule && sound.secondsPerCue > 0);
    assert.ok(Math.abs(sound.referenceSeconds / sound.referenceCues - sound.secondsPerCue) < 1.5);
    for (const [role, { range, examples }] of Object.entries(sound.cueVolumes)) {
      for (const [name, [low, high]] of Object.entries(examples)) {
        assert.ok(low >= range[0] - 0.01 && high <= range[1] + 0.01, `${role}/${name} outside ${range}`);
      }
    }
    await access(repo(sound.sfxGenerator));
    await access(repo(`${channel.referenceVideo}/.motion/production-spec.json`));
  });
}

test("the sejarah-nusantara channel has a music bed under the narration", () => {
  assert.equal(channels["sejarah-nusantara"].sound.music.volume, 0.2);
});

test("sejarah-nusantara voice: v3 on with Harry, default is Brian v2, every narrator resolves", () => {
  const c = channels["sejarah-nusantara"];
  const { voice } = c;
  assert.equal(typeof voice.v3.enabled, "boolean");
  assert.equal(voice.v3.targetWpm, 160);
  assert.equal(voice.v3.enabled, true);
  assert.equal(voice.v3.narrator, "harry");
  assert.equal(voice.v3.model, "eleven_v3");
  assert.deepEqual(voice.default, { model: "eleven_multilingual_v2", narrator: "brian", speed: 1.15 });
  for (const name of Object.keys(voice.voices)) assert.equal(resolveVoice(c, { v3: true, narrator: name }).narrator.name, name);
  assert.ok(voice.v3.narrator in voice.voices);
  assert.ok(voice.default.narrator in voice.voices);
  for (const id of Object.values(voice.voices)) assert.match(id, /^[A-Za-z0-9]{20}$/);
});

for (const [slug, channel] of Object.entries(channels).filter(([, c]) => c.voice)) {
  test(`${slug}: voice block resolves on both paths and every id is a voice id`, () => {
    const { voice } = channel;
    assert.equal(resolveVoice(channel, { v3: false }).narrator.name, voice.default.narrator);
    assert.equal(resolveVoice(channel, { v3: true }).narrator.name, voice.v3.narrator);
    // 90 is the floor for children's storybook channels (they read at 90-110 WPM).
    assert.ok(voice.v3.targetWpm >= 90 && voice.v3.targetWpm <= 175, `targetWpm ${voice.v3.targetWpm}`);
    for (const id of Object.values(voice.voices)) assert.match(id, /^[A-Za-z0-9]{20}$/);
  });
}

test("channel voice post-processing presets resolve cleanly for every channel", () => {
  assert.equal(resolveVoice(channels["sejarah-nusantara"]).postProcess, "casual-youtube-mic");
  for (const [slug, channel] of Object.entries(channels).filter(([, c]) => c.voice)) {
    const preset = resolveVoice(channel).postProcess;
    assert.ok(preset in VOICE_POST_PROCESS_PRESETS, `${slug}: unknown postProcess "${preset}"`);
  }
});

test("staging: every channel lists allowed stagings, and pov-3d names a kit and rules", async () => {
  for (const [slug, channel] of Object.entries(channels)) {
    const { staging } = channel;
    assert.ok(staging?.rule && staging.allowed?.length, `${slug}: staging block missing`);
    assert.ok(staging.allowed.every((value) => ["stage-2d", "pov-3d"].includes(value)), `${slug}: unknown staging`);
    assert.ok(staging.allowed.includes("stage-2d"), `${slug}: the 2D stage stays available`);
    await access(repo(staging.guide));
    if (staging.allowed.includes("pov-3d")) {
      const rules = staging["pov-3d"];
      for (const key of ["kit", "reference", "maxDownPitch", "minCutHeight", "minCutTurn", "minCutDistanceRatio"]) assert.ok(rules?.[key] !== undefined, `${slug}: pov-3d.${key}`);
      await access(repo(`${rules.kit}engine.tsx`));
    }
  }
});

test("staging: sejarah-nusantara can build pov-3d, and has no themes to exclude", () => {
  const { staging, themes } = channels["sejarah-nusantara"];
  assert.ok(staging.allowed.includes("pov-3d"));
  assert.equal(themes, undefined);
  assert.equal(staging["pov-3d"].notForThemes, undefined, "a theme exclusion needs a themes block");
  for (const format of staging["pov-3d"].notForFormats ?? []) assert.ok(channels["sejarah-nusantara"].formats.allowed.includes(format), `unknown format ${format}`);
});
