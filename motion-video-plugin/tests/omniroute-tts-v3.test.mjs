import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
// The stub executables below are POSIX shell scripts (#!/bin/sh). Windows cannot spawn them, so these tests run on Linux and macOS only.
const posixStubs = process.platform === "win32" ? "stubs are POSIX shell scripts" : false;

const SCRIPT = fileURLToPath(new URL("../scripts/generate-omniroute-tts.mjs", import.meta.url));
const { channels } = JSON.parse(fs.readFileSync(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));
const CHANNEL = "sejarah-nusantara";
const VOICES = channels[CHANNEL].voice.voices;
const hasFfmpeg = spawnSync("ffmpeg", ["-version"]).status === 0;

const SCRIPT_MD = (mode, cast = "") =>
  `# S\n## 3. Narasi Utuh (Clean TTS Text)\nSatu dua tiga. Takut habis?\n\n## 3a. Naskah Suara v3\nvoiceMode: ${mode}\n${cast}\nNARATOR: [curious] Satu dua tiga.\nMERTUA: [mimicking a shrill old lady] Takut habis?\n## 4. Beat Sheet\nx\n`;

function project(md) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "v3-"));
  const dir = path.join(root, "output", CHANNEL, "demo");
  fs.mkdirSync(path.join(dir, ".motion"), { recursive: true });
  fs.writeFileSync(path.join(dir, ".motion", "script.md"), md);
  return dir;
}

function fakeAudio(file) {
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=f=220:d=1", file]);
  return fs.readFileSync(file);
}

function server(audio) {
  const calls = [];
  const s = http.createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      calls.push({ auth: req.headers.authorization, body: JSON.parse(body) });
      res.setHeader("content-type", "audio/mpeg");
      res.end(audio);
    });
  });
  return new Promise((resolve) => s.listen(0, "127.0.0.1", () => resolve({ calls, url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() })));
}

function run(dir, env, args) {
  return new Promise((resolve) => {
    // Real keys from the shell never reach the script under test.
    const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("ELEVENLABS_") && !k.startsWith("OMNIROUTE_")));
    const child = spawn("node", [SCRIPT, "--no-stt", "--retry-delay-ms", "1", ...args], { cwd: dir, env: { ...base, ...env } });
    let output = "";
    child.stdout.on("data", (c) => (output += c));
    child.stderr.on("data", (c) => (output += c));
    child.on("close", (code) => resolve({ code, output }));
  });
}

const readJson = (dir, file) => JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
const omni = (s) => ({ OMNIROUTE_BASE_URL: s.url, OMNIROUTE_API_KEY: "SECRETKEY" });

test("v3 solo: one request with tags, eleven_v3, chosen narrator; tag-free words; report fields", { skip: !hasFfmpeg }, async () => {
  const dir = project(SCRIPT_MD("solo"));
  const s = await server(fakeAudio(path.join(dir, "a.mp3")));
  const r = await run(dir, omni(s), ["--v3", "on", "--narrator", "eric"]);
  s.close();
  assert.equal(r.code, 0, r.output);
  assert.doesNotMatch(r.output, /SECRETKEY/);
  assert.equal(s.calls.length, 1);
  assert.equal(s.calls[0].body.model, "elevenlabs/eleven_v3");
  assert.equal(s.calls[0].body.voice, VOICES.eric);
  assert.match(s.calls[0].body.input, /^\[curious\] Satu dua tiga\. \[mimicking a shrill old lady\] Takut habis\?$/);
  assert.deepEqual(readJson(dir, "public/audio/narration-words.json").map((w) => w.text), ["Satu", "dua", "tiga.", "Takut", "habis?"]);
  const report = readJson(dir, ".motion/tts-report.json");
  assert.equal(report.engine, "elevenlabs-omniroute");
  assert.equal(report.v3, true);
  assert.equal(report.voiceMode, "solo");
  assert.equal(report.narrator, "eric");
  assert.equal(report.targetWpm, channels[CHANNEL].voice.v3.targetWpm);
  assert.ok(report.tempoFactor >= 0.8 && report.tempoFactor <= 1.8);
});

test("v3 cast: one request per voice run", { skip: !hasFfmpeg }, async () => {
  const dir = project(SCRIPT_MD("cast", "cast: MERTUA=laura"));
  const s = await server(fakeAudio(path.join(dir, "a.mp3")));
  const r = await run(dir, omni(s), ["--v3", "on", "--narrator", "callum"]);
  s.close();
  assert.equal(r.code, 0, r.output);
  assert.deepEqual(s.calls.map((c) => c.body.voice), [VOICES.callum, VOICES.laura]);
  assert.equal(readJson(dir, ".motion/tts-report.json").voiceMode, "cast");
});

test("v3 cast with a voice the channel does not list fails before any request", { skip: !hasFfmpeg }, async () => {
  const dir = project(SCRIPT_MD("cast", "cast: MERTUA=zelda"));
  const s = await server(fakeAudio(path.join(dir, "a.mp3")));
  const r = await run(dir, omni(s), ["--v3", "on"]);
  s.close();
  assert.notEqual(r.code, 0);
  assert.match(r.output, /cast voice "zelda" for MERTUA is not in voice.voices/);
  assert.equal(s.calls.length, 0);
});

test("v3 refuses a narrator the channel does not list", async () => {
  const dir = project(SCRIPT_MD("solo"));
  const r = await run(dir, {}, ["--v3", "on", "--narrator", "zelda"]);
  assert.notEqual(r.code, 0);
  assert.match(r.output, /unknown narrator "zelda"/);
});

test("v3 uses the configured narrator when --narrator is not given", { skip: !hasFfmpeg }, async () => {
  const dir = project(SCRIPT_MD("solo"));
  const s = await server(fakeAudio(path.join(dir, "a.mp3")));
  const r = await run(dir, omni(s), ["--v3", "on"]);
  s.close();
  assert.equal(r.code, 0, r.output);
  const configured = channels[CHANNEL].voice.v3.narrator;
  assert.equal(s.calls[0].body.voice, VOICES[configured]);
  assert.equal(readJson(dir, ".motion/tts-report.json").narrator, configured);
});

test("--v3 off goes back to Brian, v2 and section 3", { skip: !hasFfmpeg }, async () => {
  const dir = project(SCRIPT_MD("solo"));
  const s = await server(fakeAudio(path.join(dir, "a.mp3")));
  const r = await run(dir, omni(s), ["--v3", "off"]);
  s.close();
  assert.equal(r.code, 0, r.output);
  assert.equal(s.calls[0].body.model, "elevenlabs/eleven_multilingual_v2");
  assert.equal(s.calls[0].body.voice, VOICES.brian);
  assert.doesNotMatch(s.calls[0].body.input, /\[/);
  const report = readJson(dir, ".motion/tts-report.json");
  assert.equal(report.v3, undefined);
  assert.equal(report.speed, 1.15);
});

test("--v3 rejects values other than on and off", async () => {
  const dir = project(SCRIPT_MD("solo"));
  const r = await run(dir, {}, ["--v3", "yes"]);
  assert.notEqual(r.code, 0);
  assert.match(r.output, /--v3 must be on or off/);
});

test("v3 without OmniRoute falls back to one Edge track with no tag text", { skip: !hasFfmpeg || posixStubs }, async () => {
  const dir = project(SCRIPT_MD("solo"));
  const audio = path.join(dir, "edge.mp3");
  fakeAudio(audio);
  const bin = path.join(dir, "stubbin");
  fs.mkdirSync(bin);
  const seen = path.join(dir, "edge-text.txt");
  fs.writeFileSync(path.join(bin, "edge-tts"), `#!/bin/sh\nwhile [ $# -gt 0 ]; do\n  [ "$1" = "--text" ] && printf '%s' "$2" >> "${seen}"\n  [ "$1" = "--write-media" ] && cp "${audio}" "$2"\n  shift\ndone\n`, { mode: 0o755 });
  const r = await run(dir, { PATH: `${bin}${path.delimiter}${process.env.PATH}` }, ["--v3", "on"]);
  assert.equal(r.code, 0, r.output);
  assert.match(r.output, /WARNING: using Edge-TTS/);
  assert.doesNotMatch(fs.readFileSync(seen, "utf8"), /\[/);
  const report = readJson(dir, ".motion/tts-report.json");
  assert.equal(report.engine, "edge-tts");
  assert.equal(report.tempoFactor, 1);
});
