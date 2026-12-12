import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
import { prepareTtsText, assertTtsReady, unspokenAcronyms, pronunciationRules, phoneticOverrides, channelLanguage, removePhoneticTags } from "../scripts/tts-text.mjs";
import { buildTtsRequests } from "../scripts/generate-omniroute-tts.mjs";
import { stripTags, scriptWords, parseVoiceScript, resolveVoice } from "../scripts/v3-voice.mjs";
import { alignWords } from "../scripts/stt-align-words.mjs";
import { speakOmniroute, speakEdge } from "../scripts/tts-audio.mjs";

const { channels } = JSON.parse(await readFile(new URL("../style-library/channel-defaults.json", import.meta.url), "utf8"));
const GENERATE = fileURLToPath(new URL("../scripts/generate-omniroute-tts.mjs", import.meta.url));
const TTS_TEXT = fileURLToPath(new URL("../scripts/tts-text.mjs", import.meta.url));
const hasFfmpeg = spawnSync("ffmpeg", ["-version"]).status === 0;
const ID = { language: "id", overrides: {} };

// paradoks-beban (3 Dec 2026): raw "PHK" went to eleven_v3 and was read "pi-eich-key".
test("PHK is spelled with Indonesian letter names", () => {
  assert.equal(prepareTtsText("Suatu hari Jumat, bosnya ngumumin PHK.", ID), "Suatu hari Jumat, bosnya ngumumin pe-ha-ka.");
  assert.equal(prepareTtsText("KTP, DPR, ASI, BPJS", ID), "ka-te-pe, de-pe-er, a-es-i, be-pe-je-es");
  assert.equal(prepareTtsText("dia di-PHK, PHK-nya mendadak", ID), "dia di-pe-ha-ka, pe-ha-ka-nya mendadak");
  assert.equal(prepareTtsText("XYZ", ID), "eks-ye-zet");
});

test("words said whole stay as written, and the override map gives its own spelling", () => {
  assert.equal(prepareTtsText("NASA, ASEAN dan COVID-19", ID), "NASA, ASEAN dan COVID-19");
  assert.equal(prepareTtsText("OK, nonton TV dulu.", ID), "oke, nonton tivi dulu.");
  assert.equal(prepareTtsText("Nabi Luth AS. berkata", ID), "Nabi Luth AS. berkata");
  assert.deepEqual(unspokenAcronyms("NASA dan ASEAN", ID), []);
});

test("v3 audio tags and lowercase words are untouched", () => {
  assert.equal(prepareTtsText("[serious] Bosnya ngumumin PHK. [SFX] Dia diam.", ID), "[serious] Bosnya ngumumin pe-ha-ka. [SFX] Dia diam.");
});

test("[Phonetic] overrides: inline tag and the template's glossary line", () => {
  assert.equal(prepareTtsText("Bosnya ngumumin PHK [Phonetic: pe ha ka].", ID), "Bosnya ngumumin pe ha ka.");
  const md = "## Pronunciation & Phonetic Glossary\n- PHK: `[Phonetic: pe-ha-kaa]`\n- **BULOG**: `[Phonetic: BULOG]`\n- \"Al-Qur'an\": [Phonetic: al-kur-an]\n";
  assert.deepEqual(phoneticOverrides(md), { PHK: "pe-ha-kaa", BULOG: "BULOG", "Al-Qur'an": "al-kur-an" });
  const rules = pronunciationRules(md);
  assert.equal(prepareTtsText("PHK di BULOG, baca Al-Qur'an.", rules), "pe-ha-kaa di BULOG, baca al-kur-an.");
  // A glossary line that keeps the word also lets it past the guard.
  assert.doesNotThrow(() => assertTtsReady(prepareTtsText("PHK di BULOG", rules), rules));
});

test("captions keep PHK: tags leave the caption text without a stray space", () => {
  assert.equal(removePhoneticTags("ngumumin PHK [Phonetic: pe-ha-ka]."), "ngumumin PHK.");
  assert.equal(stripTags("[serious] ngumumin PHK [Phonetic: pe-ha-ka]. Dia tahu."), "ngumumin PHK. Dia tahu.");
  const md = "## 3a. Naskah Suara v3\n\nvoiceMode: solo\n\nNARATOR: [serious] Suatu hari Jumat, bosnya ngumumin PHK.\nNARATOR: [quietly] Dia tahu.\n";
  const cfg = resolveVoice(channels["sejarah-nusantara"], { v3: true });
  const { requests, edge } = buildTtsRequests({ markdown: md, cfg, rules: ID });
  assert.equal(requests.length, 1);
  assert.equal(requests[0].input, "[serious] Suatu hari Jumat, bosnya ngumumin pe-ha-ka. [quietly] Dia tahu.");
  assert.equal(requests[0].caption, "Suatu hari Jumat, bosnya ngumumin PHK. Dia tahu.");
  assert.equal(edge.input, "Suatu hari Jumat, bosnya ngumumin pe-ha-ka. Dia tahu.");
  assert.ok(scriptWords(parseVoiceScript(md).lines).some((w) => w.text === "PHK."));
  const clean = buildTtsRequests({ text: "Bosnya ngumumin PHK [Phonetic: pe-ha-ka]. Dia tahu.", cfg: null, rules: ID });
  assert.deepEqual(clean.requests, [{ input: "Bosnya ngumumin pe-ha-ka. Dia tahu.", caption: "Bosnya ngumumin PHK. Dia tahu." }]);
});

const timed = (texts) => texts.map((text, i) => ({ text, start: i * 0.4, end: i * 0.4 + 0.35 }));
const words = (s) => s.split(" ").map((text) => ({ text }));

test("STT alignment matches PHK however whisper writes the heard letters", () => {
  const script = words("bosnya ngumumin PHK. Dia tahu.");
  for (const heard of [["pe", "ha", "ka."], ["pehaka."], ["PHK."], ["pe-ha-ka."]]) {
    const r = alignWords(script, timed(["bosnya", "ngumumin", ...heard, "dia", "tahu"]));
    assert.deepEqual(r.words.map((w) => w.text), ["bosnya", "ngumumin", "PHK.", "Dia", "tahu."]);
    assert.ok(["exact", "fuzzy", "merged"].includes(r.how[2]), `${heard.join(" ")} -> ${r.how[2]}`);
    assert.equal(r.words[2].start, 0.8);
    assert.equal(r.words[2].end, Math.round((0.4 * (1 + heard.length) + 0.35) * 1000) / 1000);
    assert.equal(r.matchRatio, 1);
  }
  const r = alignWords(words("dia di-PHK kemarin"), timed(["dia", "di", "pe", "ha", "ka", "kemarin"]));
  assert.equal(r.how[1], "merged");
  assert.equal(r.words[1].text, "di-PHK");
  // A project override tells the matcher what was said.
  const rules = pronunciationRules("- PHK: `[Phonetic: pemutusan]`");
  assert.equal(alignWords(words("ngumumin PHK"), timed(["ngumumin", "pemutusan"]), { rules }).how[1], "exact");
});

test("guard: an all-caps word left in the final text refuses the request", async () => {
  assert.throws(() => assertTtsReady("bosnya ngumumin PHK.", ID), (e) => e.code === "TTS_UNSPOKEN_ACRONYM" && /PHK/.test(e.message));
  // 6+ letters is not spelled (usually a word or shouted emphasis): the writer must decide.
  assert.equal(prepareTtsText("Pokoknya JANGAN.", ID), "Pokoknya JANGAN.");
  assert.throws(() => assertTtsReady(prepareTtsText("Pokoknya JANGAN.", ID), ID), /JANGAN/);
  assert.throws(() => assertTtsReady("PHKnya", ID), /PHKnya/);
  assert.throws(() => buildTtsRequests({ text: "Pokoknya JANGAN.", cfg: null, rules: ID }), /JANGAN/);
  // Tags are not checked.
  assert.doesNotThrow(() => assertTtsReady("[SFX] [laughs] Iya.", ID));

  const calls = [];
  const s = http.createServer((req, res) => { calls.push(req.url); res.end("x"); });
  await new Promise((resolve) => s.listen(0, "127.0.0.1", resolve));
  try {
    await assert.rejects(
      speakOmniroute({ baseUrl: `http://127.0.0.1:${s.address().port}`, apiKey: "t", model: "eleven_v3", voice: "v", input: "ngumumin PHK", retryDelayMs: 1, stats: { retries: 0, quotaFailures: 0 }, _sleep: () => Promise.resolve() }),
      /PHK/,
    );
  } finally {
    s.close();
  }
  assert.equal(calls.length, 0, "nothing reaches the server");
  assert.throws(() => speakEdge({ voice: "id-ID-ArdiNeural", input: "ngumumin PHK", file: "/nonexistent/x.mp3" }), /PHK/);
});

test("language: every channel is Indonesian; English text is untouched and the guard is off", () => {
  for (const [slug, channel] of Object.entries(channels)) assert.equal(channel.language, "id", slug);
  assert.equal(channelLanguage("sejarah-nusantara", channels), "id");
  assert.equal(channelLanguage("no-such-channel", channels), "id");
  assert.equal(channelLanguage("hidden", { hidden: { language: "en" } }), "en");
  const EN = pronunciationRules("", { language: "en" });
  assert.equal(prepareTtsText("The FBI and NASA.", EN), "The FBI and NASA.");
  assert.doesNotThrow(() => assertTtsReady("The FBI and NASA.", EN));
  assert.throws(() => pronunciationRules("", { language: "xx" }), /unknown TTS language/);
});

test("CLI prints the TTS-ready text of a project, and fails on a bad acronym", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "tts-text-"));
  const project = path.join(root, "sejarah-nusantara", "contoh");
  fs.mkdirSync(path.join(project, ".motion"), { recursive: true });
  fs.writeFileSync(path.join(project, ".motion", "script.md"), "## 3a. Naskah Suara v3\n\nvoiceMode: solo\n\nNARATOR: [serious] Bosnya ngumumin PHK.\n");
  // v3 is on for the channel, so section 3a is read with the v3 narrator.
  assert.equal(execFileSync("node", [TTS_TEXT, project], { encoding: "utf8" }).trim(), "[serious] Bosnya ngumumin pe-ha-ka.");
  const json = JSON.parse(execFileSync("node", [TTS_TEXT, project, "--json"], { encoding: "utf8" }));
  assert.equal(json.language, "id");
  const { voice } = channels["sejarah-nusantara"];
  assert.equal(voice.v3.enabled, true);
  assert.equal(json.requests[0].voiceId, voice.voices.harry);
  fs.writeFileSync(path.join(project, ".motion", "script.md"), "## 3a. Naskah Suara v3\n\nvoiceMode: solo\n\nNARATOR: Pokoknya JANGAN.\n");
  const r = spawnSync("node", [TTS_TEXT, project], { encoding: "utf8" });
  assert.equal(r.status, 1);
  assert.equal(r.stdout, "");
  assert.match(r.stderr, /JANGAN/);
});

function generate(dir, env) {
  return new Promise((resolve) => {
    const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("ELEVENLABS_") && !k.startsWith("OMNIROUTE_")));
    const child = spawn("node", [GENERATE, "--text-file", "n.txt", "--retry-delay-ms", "1", "--no-stt"], { cwd: dir, env: { ...base, ...env } });
    let output = "";
    child.stdout.on("data", (c) => (output += c));
    child.stderr.on("data", (c) => (output += c));
    child.on("close", (code) => resolve({ code, output }));
  });
}

test("generate-omniroute-tts sends pe-ha-ka, keeps PHK in the words, and sends nothing for a bad acronym", { skip: !hasFfmpeg || process.platform === "win32" }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tts-acronym-"));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=f=220:d=0.5", path.join(dir, "a.mp3")]);
  const audio = fs.readFileSync(path.join(dir, "a.mp3"));
  const bodies = [];
  const s = http.createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => { bodies.push(JSON.parse(body)); res.setHeader("content-type", "audio/mpeg"); res.end(audio); });
  });
  await new Promise((resolve) => s.listen(0, "127.0.0.1", resolve));
  const env = { OMNIROUTE_BASE_URL: `http://127.0.0.1:${s.address().port}`, OMNIROUTE_API_KEY: "t" };
  try {
    fs.writeFileSync(path.join(dir, "n.txt"), "Bosnya ngumumin PHK. Dia tahu.");
    const ok = await generate(dir, env);
    assert.equal(ok.code, 0, ok.output);
    assert.equal(bodies.length, 1);
    assert.equal(bodies[0].input, "Bosnya ngumumin pe-ha-ka. Dia tahu.");
    const captions = JSON.parse(fs.readFileSync(path.join(dir, "public/audio/narration-words.json"), "utf8")).map((w) => w.text);
    assert.deepEqual(captions, ["Bosnya", "ngumumin", "PHK.", "Dia", "tahu."]);

    fs.writeFileSync(path.join(dir, "n.txt"), "Pokoknya JANGAN pergi.");
    const bad = await generate(dir, env);
    assert.notEqual(bad.code, 0);
    assert.match(bad.output, /JANGAN/);
    assert.equal(bodies.length, 1, "the refused text never reached OmniRoute");
  } finally {
    s.close();
  }
});

test("AC is said the Indonesian way, a-se", () => {
  assert.equal(prepareTtsText("Kok AC-nya dimatiin?"), "Kok a-se-nya dimatiin?");
});
