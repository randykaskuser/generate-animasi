import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { splitChunks, splitParts, parseSilences, alignSentences, isQuotaError, wordsForChunk, narrationFromScript, ttsProviders } from "../scripts/generate-omniroute-tts.mjs";
import { supportsLanguageCode } from "../scripts/tts-audio.mjs";
import { elevenLabsKeys } from "../scripts/stt-align-words.mjs";
import { applyVoicePostProcess, durationOf } from "../scripts/tts-audio.mjs";
// The stub executables below are POSIX shell scripts (#!/bin/sh). Windows cannot spawn them, so these tests run on Linux and macOS only.
const posixStubs = process.platform === "win32" ? "stubs are POSIX shell scripts" : false;

const SCRIPT = fileURLToPath(new URL("../scripts/generate-omniroute-tts.mjs", import.meta.url));
const hasFfmpeg = spawnSync("ffmpeg", ["-version"]).status === 0;

test("splitChunks keeps sentences whole and stays under the limit", () => {
  const chunks = splitChunks("Satu dua. Tiga empat! Lima enam?\n\nTujuh.", 12);
  assert.deepEqual(chunks, ["Satu dua.", "Tiga empat!", "Lima enam?", "Tujuh."]);
  assert.deepEqual(splitChunks("Satu. Dua.", 100), ["Satu.", "Dua."]);
  assert.deepEqual(splitChunks("Harganya 3.5 juta. Mahal.", 100), ["Harganya 3.5 juta.", "Mahal."]);
});

test("splitChunks breaks one very long sentence on spaces", () => {
  const chunks = splitChunks("aaa bbb ccc ddd eee", 8);
  assert.ok(chunks.every((c) => c.length <= 8), chunks.join("|"));
  assert.equal(chunks.join(" "), "aaa bbb ccc ddd eee");
});

test("splitParts sends whole sentences together and only splits past the limit", () => {
  assert.deepEqual(splitParts("Satu dua. Tiga empat. Lima.", 100), ["Satu dua. Tiga empat. Lima."]);
  assert.deepEqual(splitParts("Satu dua. Tiga empat. Lima.", 20), ["Satu dua.", "Tiga empat. Lima."]);
});

test("parseSilences reads ffmpeg silencedetect output", () => {
  const log = "[silencedetect @ 0x1] silence_start: 1.5\n[silencedetect @ 0x1] silence_end: 1.8 | silence_duration: 0.3\nother\n[silencedetect @ 0x1] silence_start: 3\n[silencedetect @ 0x1] silence_end: 3.25 | silence_duration: 0.25\n";
  assert.deepEqual(parseSilences(log), [{ start: 1.5, end: 1.8 }, { start: 3, end: 3.25 }]);
});

test("alignSentences snaps sentence edges to the nearest real pause", () => {
  const spans = alignSentences(["aaaa.", "bbbb."], 10, [{ start: 2, end: 2.2 }, { start: 5.4, end: 5.7 }]);
  assert.equal(spans.matched, 1);
  assert.deepEqual(spans.items, [{ text: "aaaa.", start: 0, duration: 5.4 }, { text: "bbbb.", start: 5.7, duration: 4.3 }]);
});

test("alignSentences falls back to text length when no pause is close", () => {
  const spans = alignSentences(["aaaa.", "bbbb."], 10, [{ start: 0.5, end: 0.7 }]);
  assert.equal(spans.matched, 0);
  assert.deepEqual(spans.items, [{ text: "aaaa.", start: 0, duration: 5 }, { text: "bbbb.", start: 5, duration: 5 }]);
});

test("alignSentences never uses one pause twice or goes backwards", () => {
  const spans = alignSentences(["aaaa.", "bb.", "cc."], 10, [{ start: 5, end: 5.2 }]);
  assert.equal(spans.matched, 1);
  for (let i = 1; i < spans.items.length; i++) assert.ok(spans.items[i].start >= spans.items[i - 1].start + spans.items[i - 1].duration - 0.001);
});

test("isQuotaError spots only ElevenLabs quota failures", () => {
  assert.equal(isQuotaError(401, "This request exceeds your quota of 10000"), true);
  assert.equal(isQuotaError(401, "Invalid API key"), false);
  assert.equal(isQuotaError(500, "exceeds your quota"), false);
});

test("wordsForChunk spreads words by length across the real clip time", () => {
  const words = wordsForChunk("aa bbbb", 10, 1.4);
  assert.deepEqual(words.map((w) => w.text), ["aa", "bbbb"]);
  assert.equal(words[0].start, 10);
  assert.equal(words[1].end, 11.4);
  assert.ok(words[0].end > 10 && words[0].end <= words[1].start);
});

test("narrationFromScript reads the clean TTS section", () => {
  const md = "x\n## 3. Narasi Utuh (Clean TTS Text)\nSatu.\n\nDua.\n## 4. Beat Sheet\ny";
  assert.equal(narrationFromScript(md), "Satu. Dua.");
  assert.throws(() => narrationFromScript("no section"), /Narasi Utuh/);
  const withV3 = "## 3. Narasi Utuh (Clean TTS Text)\nSatu.\n\n## 3a. Naskah Suara v3\nvoiceMode: solo\nNARATOR: [x] Satu.\n## 4. Beat Sheet\ny";
  assert.equal(narrationFromScript(withV3), "Satu.");
});

function fakeAudio(file) {
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=f=220:d=0.5", file]);
  return fs.readFileSync(file);
}

function project(text = "Satu dua tiga. Empat lima enam.") {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tts-"));
  fs.writeFileSync(path.join(dir, "n.txt"), text);
  return dir;
}

function server(handler) {
  const calls = [];
  const s = http.createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      calls.push({ auth: req.headers.authorization, xiKey: req.headers["xi-api-key"], url: req.url, body: JSON.parse(body) });
      handler(res, calls.length);
    });
  });
  return new Promise((resolve) => s.listen(0, "127.0.0.1", () => resolve({ calls, url: `http://127.0.0.1:${s.address().port}`, close: () => s.close() })));
}

function run(dir, env) {
  return new Promise((resolve) => {
    // Real ElevenLabs keys from the shell never reach the script under test.
    // These tests cover the ElevenLabs STT path; the whisper path has its own test and sets STT_ENGINE itself.
    const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("ELEVENLABS_") && !k.startsWith("WHISPER_")));
    const child = spawn("node", [SCRIPT, "--text-file", "n.txt", "--retry-delay-ms", "1"], { cwd: dir, env: { ...base, STT_ENGINE: "elevenlabs", ...env } });
    let output = "";
    child.stdout.on("data", (c) => (output += c));
    child.stderr.on("data", (c) => (output += c));
    child.on("close", (code) => resolve({ code, output }));
  });
}

function edgeStub(dir, audio) {
  const bin = path.join(dir, "stubbin");
  fs.mkdirSync(bin);
  fs.writeFileSync(path.join(bin, "edge-tts"), `#!/bin/sh\nwhile [ $# -gt 0 ]; do [ "$1" = "--write-media" ] && cp "${audio}" "$2"; shift; done\n`, { mode: 0o755 });
  return `${bin}${path.delimiter}${process.env.PATH}`;
}

test("OmniRoute run writes narration, words and a report, and hides the key", { skip: !hasFfmpeg }, async () => {
  const dir = project();
  const audio = fakeAudio(path.join(dir, "a.mp3"));
  const s = await server((res) => { res.setHeader("content-type", "audio/mpeg"); res.end(audio); });
  const r = await run(dir, { OMNIROUTE_BASE_URL: s.url, OMNIROUTE_API_KEY: "SECRETKEY" });
  s.close();
  assert.equal(r.code, 0, r.output);
  assert.doesNotMatch(r.output, /SECRETKEY/);
  assert.equal(s.calls.length, 1, "the whole text goes in one request so the voice keeps its language");
  assert.equal(s.calls[0].body.input, "Satu dua tiga. Empat lima enam.");
  assert.equal(s.calls[0].url, "/v1/audio/speech");
  assert.equal(s.calls[0].auth, "Bearer SECRETKEY");
  assert.equal(s.calls[0].body.model, "elevenlabs/eleven_multilingual_v2");
  assert.equal(s.calls[0].body.voice, "nPczCjzI2devNBz1zQrb");
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "elevenlabs-omniroute");
  assert.equal(report.wordTiming, "whole-text-pause-aligned");
  assert.match(report.sttFallbackReason, /no ELEVENLABS_API_KEY/);
  assert.match(r.output, /WARNING: word times are estimated/);
  const words = JSON.parse(fs.readFileSync(path.join(dir, "public/audio/narration-words.json"), "utf8"));
  assert.equal(words.length, 6);
  assert.ok(words[5].end <= report.durationSeconds + 0.05, `${words[5].end} vs ${report.durationSeconds}`);
  for (let i = 1; i < words.length; i++) assert.ok(words[i].start >= words[i - 1].start);
  assert.ok(fs.statSync(path.join(dir, "public/audio/narration.mp3")).size > 0);
});

test("a quota failure retries and the report counts it", { skip: !hasFfmpeg }, async () => {
  const dir = project("Satu dua tiga.");
  const audio = fakeAudio(path.join(dir, "a.mp3"));
  const s = await server((res, n) => {
    if (n === 1) { res.statusCode = 401; res.end("This request exceeds your quota"); return; }
    res.end(audio);
  });
  const r = await run(dir, { OMNIROUTE_BASE_URL: s.url, OMNIROUTE_API_KEY: "k" });
  s.close();
  assert.equal(r.code, 0, r.output);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "elevenlabs-omniroute");
  assert.equal(report.quotaFailures, 1);
});

test("repeated failure falls back whole to Edge-TTS and says so", { skip: !hasFfmpeg }, async () => {
  const dir = project();
  fakeAudio(path.join(dir, "a.mp3"));
  const s = await server((res) => { res.statusCode = 401; res.end("exceeds your quota"); });
  const r = await run(dir, { OMNIROUTE_BASE_URL: s.url, OMNIROUTE_API_KEY: "k", PATH: edgeStub(dir, path.join(dir, "a.mp3")) });
  s.close();
  assert.equal(r.code, 0, r.output);
  assert.match(r.output, /WARNING.*Edge-TTS/);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "edge-tts");
  assert.match(report.fallbackReason, /quota/i);
});

test("no OmniRoute settings uses Edge-TTS and reports why", { skip: !hasFfmpeg }, async () => {
  const dir = project();
  fakeAudio(path.join(dir, "a.mp3"));
  const env = { OMNIROUTE_BASE_URL: "", OMNIROUTE_API_KEY: "", PATH: edgeStub(dir, path.join(dir, "a.mp3")) };
  const r = await run(dir, env);
  assert.equal(r.code, 0, r.output);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "edge-tts");
  assert.match(report.fallbackReason, /OMNIROUTE/);
});

test("word times come from speech-to-text when it works, with the script's text kept", { skip: !hasFfmpeg }, async () => {
  const dir = project("Al-Quran turun. Nabi Luth AS. pergi.");
  const audio = fakeAudio(path.join(dir, "a.mp3"));
  const tts = await server((res) => { res.setHeader("content-type", "audio/mpeg"); res.end(audio); });
  const sttWords = [["Al-Qur'an", 0.05], ["turun.", 0.12], ["Nabi", 0.2], ["Luth", 0.26], ["alaihissalam", 0.31], ["pergi.", 0.4]]
    .map(([text, start]) => ({ text, start, end: start + 0.05, type: "word" }));
  const keysSeen = [];
  const stt = http.createServer((req, res) => {
    req.resume();
    req.on("end", () => {
      keysSeen.push(req.headers["xi-api-key"]);
      if (req.headers["xi-api-key"] === "K1") { res.statusCode = 401; res.end("This request exceeds your quota"); return; }
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ words: sttWords.flatMap((w) => [w, { text: " ", type: "spacing" }]) }));
    });
  });
  await new Promise((resolve) => stt.listen(0, "127.0.0.1", resolve));
  const r = await run(dir, {
    OMNIROUTE_BASE_URL: tts.url, OMNIROUTE_API_KEY: "X",
    ELEVENLABS_API_KEY_1: "K1", ELEVENLABS_API_KEY_2: "K2",
    ELEVENLABS_STT_URL: `http://127.0.0.1:${stt.address().port}/v1/speech-to-text`,
  });
  tts.close();
  stt.close();
  assert.equal(r.code, 0, r.output);
  assert.doesNotMatch(r.output, /K1|K2/);
  assert.deepEqual(keysSeen, ["K1", "K2"], "a quota error moves to the next key");
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.wordTiming, "stt-aligned");
  assert.equal(report.sttModel, "scribe_v1");
  assert.equal(report.sttFallbackReason, null);
  const words = JSON.parse(fs.readFileSync(path.join(dir, "public/audio/narration-words.json"), "utf8"));
  assert.deepEqual(words.map((w) => w.text), ["Al-Quran", "turun.", "Nabi", "Luth", "AS.", "pergi."]);
  assert.deepEqual(words.map((w) => w.start), [0.05, 0.12, 0.2, 0.26, 0.31, 0.4]);
  assert.ok(fs.existsSync(path.join(dir, "public/audio/stt-raw.json")));
});

test("whisper engine times words locally with no ElevenLabs key", { skip: !hasFfmpeg || posixStubs }, async () => {
  const dir = project("Satu dua tiga.");
  const audio = fakeAudio(path.join(dir, "a.mp3"));
  const tts = await server((res) => { res.setHeader("content-type", "audio/mpeg"); res.end(audio); });
  const python = path.join(dir, "python");
  const words = [["Satu", 0.05], ["dua", 0.15], ["tiga.", 0.3]].map(([text, start]) => ({ text, start, end: start + 0.08 }));
  fs.writeFileSync(python, `#!/bin/sh\ncat <<'JSON'\n${JSON.stringify({ model: "faster-whisper-small", words })}\nJSON\n`, { mode: 0o755 });
  const r = await run(dir, { OMNIROUTE_BASE_URL: tts.url, OMNIROUTE_API_KEY: "X", STT_ENGINE: "whisper", WHISPER_PYTHON: python });
  tts.close();
  assert.equal(r.code, 0, r.output);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.wordTiming, "stt-aligned");
  assert.equal(report.sttModel, "faster-whisper-small");
  const timed = JSON.parse(fs.readFileSync(path.join(dir, "public/audio/narration-words.json"), "utf8"));
  assert.deepEqual(timed.map((w) => w.start), [0.05, 0.15, 0.3]);
});

// ---- Task 1: classifyTtsError unit tests ----
import { classifyTtsError } from "../scripts/tts-audio.mjs";

test("classifier flags detected_unusual_activity and refuses retry", () => {
  const body = JSON.stringify({ detail: { status: "detected_unusual_activity", message: "Unusual activity has been detected" } });
  const v = classifyTtsError(401, body);
  assert.equal(v.retry, false);
  assert.equal(v.code, "ELEVEN_UNUSUAL_ACTIVITY");
});

test("classifier catches unusual_activity even with extra fields", () => {
  const v = classifyTtsError(401, '{"something":"else","status":"detected_unusual_activity"}');
  assert.equal(v.code, "ELEVEN_UNUSUAL_ACTIVITY");
  assert.equal(v.retry, false);
});

test("classifier flags real ElevenLabs free-tier suspension wording (no retry)", () => {
  // Real body captured from OmniRoute call_logs 2026-11-20 03:00 UTC: no snake_case `detected_unusual_activity`,
  // natural-language sentence plus `code: invalid_api_key`. Classifier must still refuse retry.
  const body = '{"error":{"message":"Unusual activity has been detected on your account, so Free Tier access has been disabled. This can be triggered by using a proxy or VPN, or by creating multiple free accounts. Please upgrade to a paid subscription to continue.","type":"authentication_error","code":"invalid_api_key"}}';
  const v = classifyTtsError(401, body);
  assert.equal(v.retry, false, "free-tier suspension must not retry");
  assert.equal(v.code, "ELEVEN_UNUSUAL_ACTIVITY");
});

test("classifier flags 'Free Tier access has been disabled' alone (no retry)", () => {
  const body = '{"error":{"message":"Your Free Tier access has been disabled. Upgrade to continue."}}';
  const v = classifyTtsError(401, body);
  assert.equal(v.retry, false);
  assert.equal(v.code, "ELEVEN_UNUSUAL_ACTIVITY");
});

test("classifier marks quota 401 as retryable", () => {
  const v = classifyTtsError(401, '{"detail":{"status":"quota_exceeded","message":"This request exceeds your quota"}}');
  assert.equal(v.retry, true);
  assert.equal(v.code, "ELEVEN_QUOTA");
});

test("classifier marks quota 401 as retryable for 'quota exceeded' wording", () => {
  const v = classifyTtsError(401, '{"error":{"message":"quota exceeded"}}');
  assert.equal(v.retry, true);
  assert.equal(v.code, "ELEVEN_QUOTA");
});

test("classifier gives 429/402/403 a 5s floor", () => {
  for (const status of [429, 402, 403]) {
    const v = classifyTtsError(status, "");
    assert.equal(v.retry, true);
    assert.equal(v.code, "ELEVEN_TRANSIENT");
    if (!(v.delayMs >= 5000)) throw new Error(`expected delayMs>=5000, got ${v.delayMs}`);
  }
});

test("classifier handles non-JSON body as transient", () => {
  const v = classifyTtsError(502, "<html>Cloudflare 1010</html>");
  assert.equal(v.retry, true);
  assert.equal(v.code, "ELEVEN_TRANSIENT");
});

test("classifier handles empty body as transient", () => {
  const v = classifyTtsError(500, "");
  assert.equal(v.retry, true);
  assert.equal(v.code, "ELEVEN_TRANSIENT");
});

// ---- Task 2: speakOmniroute behavior tests ----
import { speakOmniroute } from "../scripts/tts-audio.mjs";

test("speakOmniroute throws ELEVEN_UNUSUAL_ACTIVITY once, no retry, no sleep", async () => {
  let hits = 0;
  const server = http.createServer((req, res) => {
    hits++;
    res.writeHead(401, { "content-type": "application/json" });
    res.end(JSON.stringify({ detail: { status: "detected_unusual_activity", message: "Unusual activity has been detected" } }));
  }).listen(0);
  const port = server.address().port;
  const t0 = Date.now();
  await assert.rejects(
    () => speakOmniroute({ baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi", retryDelayMs: 500, stats: { retries: 0, quotaFailures: 0 } }),
    (err) => err.code === "ELEVEN_UNUSUAL_ACTIVITY"
  );
  server.close();
  assert.equal(hits, 1, "unusual_activity must not retry");
  assert.ok(Date.now() - t0 < 500, "must not sleep before throwing");
});

test("speakOmniroute retries 429 with 5s floor delay", async () => {
  let hits = 0;
  const sleeps = [];
  const server = http.createServer((req, res) => { hits++; res.writeHead(429); res.end("rate limited"); }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  await assert.rejects(
    () => speakOmniroute({
      baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi",
      retryDelayMs: 1, stats,
      _sleep: (ms) => { sleeps.push(ms); return Promise.resolve(); }
    })
  );
  server.close();
  assert.equal(hits, 5, "ATTEMPTS should be exhausted");
  assert.equal(sleeps.length, 4, `expected 4 inter-attempt sleeps, got ${sleeps.length}`);
  assert.ok(sleeps.every((ms) => ms >= 5000), `429 sleeps must be >=5000, got ${sleeps.join(",")}`);
});

test("speakOmniroute quota retries then succeeds on later attempt", async () => {
  let hits = 0;
  const server = http.createServer((req, res) => {
    hits++;
    if (hits < 3) { res.writeHead(401); res.end('{"detail":{"message":"This request exceeds your quota"}}'); return; }
    res.writeHead(200, { "content-type": "audio/mpeg" }); res.end(Buffer.from([0xff, 0xfb, 0, 0]));
  }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  const out = await speakOmniroute({ baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi", retryDelayMs: 1, stats, _sleep: () => Promise.resolve() });
  server.close();
  assert.ok(Buffer.isBuffer(out));
  assert.equal(hits, 3);
  assert.ok(stats.quotaFailures >= 2);
});

test("speakOmniroute retries on network error (TCP reset)", async () => {
  // Server that accepts then immediately destroys the socket: forces a fetch-level
  // network error (ECONNRESET / "fetch failed") that hits the catch branch — same
  // code path the production AbortSignal timeout would take.
  const net = await import("node:net");
  const server = net.createServer((sock) => sock.destroy()).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  await assert.rejects(
    () => speakOmniroute({ baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi", retryDelayMs: 1, stats, _sleep: () => Promise.resolve() })
  );
  server.close();
  assert.ok(stats.retries >= 1, `expected retries>=1, got ${stats.retries}`);
});

// ---- Final review fix: final error code reflects last attempt, not sticky previous ----
test("speakOmniroute final error code reflects last attempt, not a stale verdict code", async () => {
  let hits = 0;
  const server = http.createServer((req, res) => {
    hits++;
    if (hits === 1) {
      res.writeHead(401);
      res.end('{"detail":{"message":"This request exceeds your quota"}}');
      return;
    }
    res.destroy(); // subsequent attempts: network error, no HTTP response
  }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  await assert.rejects(
    () => speakOmniroute({
      baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi",
      retryDelayMs: 1, stats,
      _sleep: () => Promise.resolve()
    }),
    (err) => err.code === "ELEVEN_TRANSIENT"
  );
  server.close();
});

// ---- Task 3: pinning via x-omniroute-connection ----
import { parseConnectionIds } from "../scripts/generate-omniroute-tts.mjs";

test("parseConnectionIds splits comma-separated UUIDs and trims whitespace", () => {
  assert.deepEqual(parseConnectionIds("a, b ,c"), ["a", "b", "c"]);
  assert.deepEqual(parseConnectionIds(""), []);
  assert.deepEqual(parseConnectionIds(undefined), []);
  assert.deepEqual(parseConnectionIds(",,"), []);
});

test("speakOmniroute sends x-omniroute-connection when connectionIds pool is provided", async () => {
  const received = [];
  const server = http.createServer((req, res) => {
    received.push(req.headers["x-omniroute-connection"]);
    res.writeHead(200, { "content-type": "audio/mpeg" }); res.end(Buffer.from([0xff, 0xfb, 0, 0]));
  }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  await speakOmniroute({
    baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi",
    retryDelayMs: 1, stats, connectionIds: ["uuid-a", "uuid-b", "uuid-c"],
    _sleep: () => Promise.resolve()
  });
  server.close();
  assert.equal(received.length, 1);
  assert.ok(received[0] && ["uuid-a", "uuid-b", "uuid-c"].includes(received[0]), `expected a pool uuid, got ${received[0]}`);
});

test("speakOmniroute rotates through the pool across successive requests (no burst on one key)", async () => {
  const received = [];
  const server = http.createServer((req, res) => {
    received.push(req.headers["x-omniroute-connection"]);
    res.writeHead(200, { "content-type": "audio/mpeg" }); res.end(Buffer.from([0xff, 0xfb, 0, 0]));
  }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  const opts = { baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi", retryDelayMs: 1, stats, connectionIds: ["u1", "u2", "u3"], _sleep: () => Promise.resolve() };
  for (let i = 0; i < 6; i++) await speakOmniroute({ ...opts, stats: { retries: 0, quotaFailures: 0 } });
  server.close();
  const uniq = new Set(received);
  assert.ok(uniq.size >= 3, `6 requests should rotate across all 3 pool entries, saw ${received.join(",")}`);
});

test("speakOmniroute rotates per retry — one quota failure never burns the same key twice", async () => {
  const received = [];
  const server = http.createServer((req, res) => {
    received.push(req.headers["x-omniroute-connection"]);
    if (received.length < 3) { res.writeHead(401); res.end('{"detail":{"message":"This request exceeds your quota"}}'); return; }
    res.writeHead(200, { "content-type": "audio/mpeg" }); res.end(Buffer.from([0xff, 0xfb, 0, 0]));
  }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  await speakOmniroute({
    baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi",
    retryDelayMs: 1, stats, connectionIds: ["ka", "kb", "kc", "kd", "ke"],
    _sleep: () => Promise.resolve()
  });
  server.close();
  assert.equal(received.length, 3, "should have taken 3 attempts");
  assert.equal(new Set(received).size, 3, `each retry must pin a fresh key, got ${received.join(",")}`);
});

test("speakOmniroute without connectionIds keeps combo-by-name behavior (no pin header)", async () => {
  const received = [];
  const server = http.createServer((req, res) => {
    received.push(req.headers["x-omniroute-connection"]);
    res.writeHead(200, { "content-type": "audio/mpeg" }); res.end(Buffer.from([0xff, 0xfb, 0, 0]));
  }).listen(0);
  const port = server.address().port;
  const stats = { retries: 0, quotaFailures: 0 };
  await speakOmniroute({
    baseUrl: `http://127.0.0.1:${port}`, apiKey: "test", model: "eleven_v3", voice: "v", input: "hi",
    retryDelayMs: 1, stats,
    _sleep: () => Promise.resolve()
  });
  server.close();
  assert.equal(received[0], undefined, "no pin header when caller provided no pool");
});

test("applyVoicePostProcess rejects unknown preset names", () => {
  assert.throws(
    () => applyVoicePostProcess("in.mp3", "out.mp3", "unknown-preset"),
    /unknown voice post-process preset/,
  );
});

test("applyVoicePostProcess copies cleanly for none and processes casual-youtube-mic + deep-narrator preserving duration", { skip: !hasFfmpeg }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "voice-post-test-"));
  try {
    const src = path.join(dir, "src.wav");
    execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "lavfi", "-i", "sine=frequency=220:sample_rate=44100:duration=2", "-ac", "1", src]);
    const noneOut = path.join(dir, "none.wav");
    applyVoicePostProcess(src, noneOut, "none");
    assert.ok(fs.existsSync(noneOut));
    assert.deepEqual(fs.readFileSync(noneOut), fs.readFileSync(src));

    for (const preset of ["casual-youtube-mic", "deep-narrator"]) {
      const out = path.join(dir, `${preset}.mp3`);
      applyVoicePostProcess(src, out, preset);
      assert.ok(fs.existsSync(out));
      const dur = durationOf(out);
      assert.ok(Math.abs(dur - 2) <= 0.15, `${preset}: duration ${dur}s drifted beyond ±0.15s of 2s`);
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("ttsProviders orders the routes by TTS_PROVIDER and skips routes without settings", () => {
  const both = { OMNIROUTE_BASE_URL: "http://x", OMNIROUTE_API_KEY: "o", ELEVENLABS_PREMIUM_API_KEY: "p" };
  assert.deepEqual(ttsProviders(both).map((p) => p.engine), ["elevenlabs-omniroute", "elevenlabs-premium"]);
  assert.deepEqual(ttsProviders({ ...both, TTS_PROVIDER: "elevenlabs" }).map((p) => p.engine), ["elevenlabs-premium", "elevenlabs-omniroute"]);
  assert.deepEqual(ttsProviders({ ELEVENLABS_PREMIUM_API_KEY: "p" }).map((p) => p.engine), ["elevenlabs-premium"]);
  assert.deepEqual(ttsProviders({}), []);
  assert.throws(() => ttsProviders({ TTS_PROVIDER: "edge" }), /TTS_PROVIDER/);
});

test("language_code goes only to models that accept it", () => {
  assert.equal(supportsLanguageCode("eleven_v3"), true);
  assert.equal(supportsLanguageCode("eleven_flash_v2_5"), true);
  assert.equal(supportsLanguageCode("eleven_multilingual_v2"), false);
});

test("speech-to-text tries the free keys first and the premium key last", () => {
  assert.deepEqual(elevenLabsKeys({ ELEVENLABS_PREMIUM_API_KEY: "p", ELEVENLABS_API_KEY_2: "b", ELEVENLABS_API_KEY: "a" }), ["a", "b", "p"]);
  assert.deepEqual(elevenLabsKeys({ ELEVENLABS_PREMIUM_API_KEY: "p" }), ["p"]);
});

test("TTS_PROVIDER=elevenlabs calls the premium key directly and hides it", { skip: !hasFfmpeg }, async () => {
  const dir = project();
  const audio = fakeAudio(path.join(dir, "a.mp3"));
  const s = await server((res) => { res.setHeader("content-type", "audio/mpeg"); res.end(audio); });
  const omni = await server((res) => { res.statusCode = 500; res.end("should not be called"); });
  const r = await run(dir, { TTS_PROVIDER: "elevenlabs", ELEVENLABS_PREMIUM_API_KEY: "PREMIUMKEY", ELEVENLABS_PREMIUM_BASE_URL: s.url, OMNIROUTE_BASE_URL: omni.url, OMNIROUTE_API_KEY: "k" });
  s.close();
  omni.close();
  assert.equal(r.code, 0, r.output);
  assert.doesNotMatch(r.output, /PREMIUMKEY/);
  assert.equal(omni.calls.length, 0);
  assert.equal(s.calls.length, 1);
  assert.equal(s.calls[0].url, "/v1/text-to-speech/nPczCjzI2devNBz1zQrb?output_format=mp3_44100_128");
  assert.equal(s.calls[0].xiKey, "PREMIUMKEY");
  assert.equal(s.calls[0].body.text, "Satu dua tiga. Empat lima enam.");
  assert.equal(s.calls[0].body.model_id, "eleven_multilingual_v2");
  assert.equal(s.calls[0].body.language_code, undefined);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "elevenlabs-premium");
  assert.equal(report.fallbackReason, null);
});

test("OmniRoute failing falls back to the premium key before Edge-TTS", { skip: !hasFfmpeg }, async () => {
  const dir = project();
  const audio = fakeAudio(path.join(dir, "a.mp3"));
  const omni = await server((res) => { res.statusCode = 401; res.end("exceeds your quota"); });
  const premium = await server((res) => { res.end(audio); });
  const r = await run(dir, { OMNIROUTE_BASE_URL: omni.url, OMNIROUTE_API_KEY: "k", ELEVENLABS_PREMIUM_API_KEY: "p", ELEVENLABS_PREMIUM_BASE_URL: premium.url });
  omni.close();
  premium.close();
  assert.equal(r.code, 0, r.output);
  assert.equal(premium.calls.length, 1);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "elevenlabs-premium");
  assert.match(report.fallbackReason, /elevenlabs-omniroute: .*quota/i);
});

test("a rejected premium key is not retried and Edge-TTS takes over", { skip: !hasFfmpeg || posixStubs }, async () => {
  const dir = project();
  fakeAudio(path.join(dir, "a.mp3"));
  const premium = await server((res) => { res.statusCode = 401; res.end('{"detail":{"status":"invalid_api_key"}}'); });
  const r = await run(dir, { TTS_PROVIDER: "elevenlabs", OMNIROUTE_BASE_URL: "", OMNIROUTE_API_KEY: "", ELEVENLABS_PREMIUM_API_KEY: "p", ELEVENLABS_PREMIUM_BASE_URL: premium.url, PATH: edgeStub(dir, path.join(dir, "a.mp3")) });
  premium.close();
  assert.equal(r.code, 0, r.output);
  assert.equal(premium.calls.length, 1);
  const report = JSON.parse(fs.readFileSync(path.join(dir, ".motion/tts-report.json"), "utf8"));
  assert.equal(report.engine, "edge-tts");
  assert.match(report.fallbackReason, /elevenlabs-premium: .*401/);
});
