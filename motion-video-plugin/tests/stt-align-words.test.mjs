import test from "node:test";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { snapToPauses, captionSync, detectPauses, normalizeWord, compareWords, alignWords, driftStats, elevenLabsKeys, sttEngine, whisperPython, transcribeWhisper, transcribeWith, sttAlign } from "../scripts/stt-align-words.mjs";
// The stub executables below are POSIX shell scripts (#!/bin/sh). Windows cannot spawn them, so these tests run on Linux and macOS only.
const posixStubs = process.platform === "win32" ? "stubs are POSIX shell scripts" : false;

// A stand-in for Python: ignores its arguments and prints what faster-whisper would.
function fakePython(stdout, code = 0) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "whisper-"));
  const file = path.join(dir, "python");
  fs.writeFileSync(file, `#!/bin/sh\ncat <<'JSON'\n${stdout}\nJSON\n${code ? `echo "faster-whisper is not installed" >&2\nexit ${code}\n` : ""}`, { mode: 0o755 });
  return file;
}

const timed = (list) => list.map((text, i) => ({ text, start: i, end: i + 0.8 }));
const script = (text) => text.split(" ").map((t) => ({ text: t, start: 0, end: 0 }));

test("normalizeWord drops case, punctuation, apostrophes and accents", () => {
  assert.equal(normalizeWord("Al-Qur'an,"), "alquran");
  assert.equal(normalizeWord("Ṣalāt."), "salat");
});

test("compareWords tolerates spelling variants but not different words", () => {
  assert.equal(compareWords("Al-Quran", "Al-Qur'an"), "exact");
  assert.equal(compareWords("Muhammad", "Muhamad"), "fuzzy");
  assert.equal(compareWords("AS.", "alaihissalam"), null);
  assert.equal(compareWords("dia", "kami"), null);
});

test("alignWords keeps script text and takes STT times 1:1", () => {
  const r = alignWords(script("Nabi Luth AS. berkata kepada kaumnya."), timed(["nabi", "luth", "alaihissalam", "berkata", "kepada", "kaumnya"]));
  assert.deepEqual(r.words.map((w) => w.text), ["Nabi", "Luth", "AS.", "berkata", "kepada", "kaumnya."]);
  assert.deepEqual(r.words.map((w) => w.start), [0, 1, 2, 3, 4, 5]);
  assert.equal(r.how[2], "substituted");
  assert.equal(r.counts.exact, 5);
});

test("alignWords joins a word STT split in two, and splits one STT heard as joined", () => {
  const split = alignWords(script("Al-Quran turun"), timed(["Al", "Quran", "turun"]));
  assert.deepEqual(split.words.map((w) => [w.text, w.start, w.end]), [["Al-Quran", 0, 1.8], ["turun", 2, 2.8]]);
  const joined = alignWords(script("di mana kamu"), timed(["dimana", "kamu"]));
  assert.equal(joined.words[0].start, 0);
  assert.ok(joined.words[1].start > 0 && joined.words[1].end === 0.8);
  assert.equal(joined.words[2].start, 1);
});

test("alignWords skips extra STT words and interpolates script words STT missed", () => {
  const extra = alignWords(script("satu dua tiga"), timed(["satu", "eh", "dua", "tiga"]));
  assert.deepEqual(extra.words.map((w) => w.start), [0, 2, 3]);
  const missing = alignWords(script("satu dua tiga empat"), timed(["satu", "empat"]));
  assert.equal(missing.words[0].start, 0);
  assert.equal(missing.words[3].start, 1);
  assert.ok(missing.words[1].start >= 0.8 && missing.words[2].start > missing.words[1].start && missing.words[2].end <= 1);
  assert.equal(missing.counts.interpolated, 2);
});

test("matchRatio falls when the audio is not this script", () => {
  const r = alignWords(script("satu dua tiga empat lima"), timed(["merah", "kuning", "hijau", "biru", "ungu"]));
  assert.ok(r.matchRatio < 0.6);
});

test("driftStats reports the worst caption word", () => {
  const d = driftStats([{ text: "a", start: 0 }, { text: "b", start: 3 }], [{ start: 0.1 }, { start: 1 }]);
  assert.equal(d.maxSeconds, 2);
  assert.equal(d.worstWord.text, "b");
});

test("elevenLabsKeys tries the plain key, then _1 to _11 in number order", () => {
  const keys = elevenLabsKeys({ ELEVENLABS_API_KEY_10: "j", ELEVENLABS_API_KEY_2: "b", ELEVENLABS_API_KEY: "main", ELEVENLABS_API_KEY_1: "a", ELEVENLABS_API_KEY_3: " ", OTHER: "x" });
  assert.deepEqual(keys, ["main", "a", "b", "j"]);
});

test("sttEngine defaults to local whisper and accepts elevenlabs", () => {
  assert.equal(sttEngine({}), "whisper");
  assert.equal(sttEngine({ STT_ENGINE: "elevenlabs" }), "elevenlabs");
  assert.throws(() => sttEngine({ STT_ENGINE: "scribe" }), /STT_ENGINE must be whisper or elevenlabs/);
});

test("whisperPython prefers WHISPER_PYTHON", () => {
  assert.equal(whisperPython({ WHISPER_PYTHON: "/opt/py/bin/python" }), "/opt/py/bin/python");
  assert.ok(whisperPython({}).length > 0);
});

test("transcribeWhisper reads words and the model name from the helper", { skip: posixStubs }, async () => {
  const python = fakePython(JSON.stringify({ model: "faster-whisper-small", words: [{ text: "Satu", start: 0.1, end: 0.4 }, { text: "dua", start: 0.5, end: 0.8 }] }));
  const r = await transcribeWhisper("a.mp3", { python });
  assert.equal(r.model, "faster-whisper-small");
  assert.deepEqual(r.words.map((w) => w.text), ["Satu", "dua"]);
});

test("transcribeWhisper reports a helper failure and an empty result", { skip: posixStubs }, async () => {
  await assert.rejects(transcribeWhisper("a.mp3", { python: fakePython("", 2) }), /whisper failed: faster-whisper is not installed/);
  await assert.rejects(transcribeWhisper("a.mp3", { python: fakePython(JSON.stringify({ model: "m", words: [] })) }), /whisper returned no words/);
  await assert.rejects(transcribeWhisper("a.mp3", { python: "/no/such/python" }), /whisper could not start/);
});

test("transcribeWith picks the engine and never needs an ElevenLabs key for whisper", { skip: posixStubs }, async () => {
  const python = fakePython(JSON.stringify({ model: "faster-whisper-small", words: [{ text: "Satu", start: 0.1, end: 0.4 }] }));
  const r = await transcribeWith("a.mp3", { engine: "whisper", python, keys: [] });
  assert.equal(r.engine, "whisper");
  assert.equal(r.model, "faster-whisper-small");
  await assert.rejects(transcribeWith("a.mp3", { engine: "elevenlabs", keys: [] }), /no ELEVENLABS_API_KEY/);
});

test("sttAlign creates the folder for the raw STT file on a new project", { skip: posixStubs }, async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "stt-new-"));
  const rawFile = path.join(dir, "public", "audio", "stt-raw.json");
  const python = fakePython(JSON.stringify({ model: "faster-whisper-small", words: [{ text: "Satu", start: 0.1, end: 0.4 }, { text: "dua", start: 0.5, end: 0.8 }] }));
  const r = await sttAlign("a.mp3", [{ text: "Satu" }, { text: "dua" }], { rawFile, engine: "whisper", python, keys: [], pauses: () => [] });
  assert.equal(r.matchRatio, 1);
  assert.ok(fs.existsSync(rawFile), "raw STT file written into a folder that did not exist");
  fs.rmSync(dir, { recursive: true, force: true });
});

// Cases measured on real narrations (2 Dec 2026, lubang-tembus-bumi and matikan-ac-sebelum-sampai).
test("snapToPauses moves a start inside a pause, or just before one, to the pause end, never past the next word", () => {
  const pauses = [[16.4, 17.02], [20, 20.05], [30, 31], [55.98, 56.51]];
  const words = [
    { text: "Mas", start: 16.86, end: 17.14 }, // inside: whisper stretched it back
    { text: "kecil", start: 20.01, end: 20.3 }, // pause too short to anchor
    { text: "a", start: 30.2, end: 30.3 }, // inside but ends inside too: a real short word, stays
    { text: "b", start: 30.6, end: 31.2 }, // inside: moves to 31
    { text: "Tangannya", start: 55.96, end: 56.84 }, // 0.02 s before the pause
  ];
  const r = snapToPauses(words, pauses);
  assert.deepEqual(r.words.map((w) => w.start), [17.02, 20.01, 30.2, 31, 56.51]);
  assert.equal(r.moved, 3);
  const capped = snapToPauses([{ text: "x", start: 40.1, end: 41.5 }, { text: "y", start: 40.5, end: 41.6 }], [[40, 41]]);
  assert.deepEqual(capped.words.map((w) => w.start), [40.5, 41], "never past the next word");
  assert.equal(words[0].start, 16.86, "input is left alone");
});

const heard = (n) => Array(n).fill("exact");

test("captionSync passes captions on the pause edge that raw whisper called 0.16 s late", () => {
  const captions = [{ text: "Mas", start: 17.02 }, ...Array.from({ length: 40 }, (_, i) => ({ text: `w${i}`, start: 18 + i }))];
  const aligned = { matchRatio: 0.95, how: heard(41), words: [{ start: 16.86 }, ...captions.slice(1).map((w) => ({ start: w.start + 0.05 }))] };
  const r = captionSync(captions, aligned, [[16.4, 17.02]]);
  assert.equal(r.pass, true);
  assert.equal(r.maxSeconds, 0.05);
});

test("captionSync fails a caption shown 0.43 s before the voice, and ignores words STT never heard", () => {
  const captions = Array.from({ length: 40 }, (_, i) => ({ text: `w${i}`, start: i }));
  captions[27] = { text: "Begitu", start: 27.5 };
  captions[28] = { text: "w28", start: 28.5 };
  const words = captions.map((w) => ({ start: w.start }));
  words[27] = { start: 27.5 };
  const how = heard(40);
  how[20] = "interpolated";
  words[20] = { start: captions[20].start + 2 };
  const r = captionSync(captions, { matchRatio: 0.9, how, words }, [[27.49, 27.93]]);
  assert.equal(r.pass, false);
  assert.equal(r.unheard, 1);
  assert.equal(r.drifting[0].text, "Begitu");
  assert.equal(r.drifting[0].drift, 0.43);
});

test("captionSync allows a few small outliers but not many", () => {
  const n = 100;
  const captions = Array.from({ length: n }, (_, i) => ({ text: `w${i}`, start: i }));
  const off = (k) => ({ matchRatio: 0.9, how: heard(n), words: captions.map((w, i) => ({ start: w.start + (i < k ? 0.2 : 0) })) });
  assert.equal(captionSync(captions, off(3), []).pass, true);
  assert.equal(captionSync(captions, off(4), []).pass, false);
  assert.equal(captionSync(captions, { ...off(0), matchRatio: 0.5 }, []).pass, false);
});

test("detectPauses reads ffmpeg's silence lines and throws when ffmpeg fails", { skip: posixStubs }, () => {
  const fs2 = fs;
  const dir = fs2.mkdtempSync(path.join(os.tmpdir(), "pauses-"));
  const ok = path.join(dir, "ffmpeg-ok");
  fs2.writeFileSync(ok, "#!/bin/sh\necho '[silencedetect] silence_start: -0.01' >&2\necho '[silencedetect] silence_end: 0.3 | silence_duration: 0.3' >&2\necho '[silencedetect] silence_start: 4.2' >&2\necho '[silencedetect] silence_end: 4.9 | silence_duration: 0.7' >&2\n", { mode: 0o755 });
  assert.deepEqual(detectPauses("a.mp3", { ffmpeg: ok }), [[0, 0.3], [4.2, 4.9]]);
  const bad = path.join(dir, "ffmpeg-bad");
  fs2.writeFileSync(bad, "#!/bin/sh\necho 'a.mp3: No such file' >&2\nexit 1\n", { mode: 0o755 });
  assert.throws(() => detectPauses("a.mp3", { ffmpeg: bad }), /silencedetect failed.*No such file/);
});

test("snapToPauses leaves a short word that ends before the pause", () => {
  const r = snapToPauses([{ text: "di", start: 9.95, end: 10.02 }, { text: "rumah", start: 10.6, end: 11 }], [[10, 10.6]]);
  assert.deepEqual(r.words.map((w) => w.start), [9.95, 10.6]);
  assert.equal(r.moved, 0);
});

test("captionSync fails a caption deep inside a pause even when STT agrees with it", () => {
  const captions = Array.from({ length: 40 }, (_, i) => ({ text: `w${i}`, start: i }));
  captions[27] = { text: "Begitu", start: 27.5 };
  captions[28] = { text: "w28", start: 28.5 };
  // A fresh alignment from the same audio: STT and captions agree, and STT ends inside the pause too.
  const words = captions.map((w) => ({ start: w.start, end: w.start + 0.2 }));
  const r = captionSync(captions, { matchRatio: 1, how: heard(40), words }, [[27.49, 27.93]]);
  assert.equal(r.pass, false);
  assert.deepEqual(r.inPause, [{ text: "Begitu", start: 27.5, voice: 27.93, early: 0.43 }]);
  const near = captionSync([{ text: "a", start: 27.8 }], { matchRatio: 1, how: heard(1), words: [{ start: 27.8 }] }, [[27.49, 27.93]]);
  assert.deepEqual(near.inPause, [], "0.13 s before the voice is within the limit");
});

test("sttAlign keeps the STT times and records why when pauses can't be measured", { skip: posixStubs }, async () => {
  const python = fakePython(JSON.stringify({ model: "faster-whisper-small", words: [{ text: "Satu", start: 0.1, end: 0.4 }, { text: "dua", start: 0.5, end: 0.8 }] }));
  const r = await sttAlign("a.mp3", [{ text: "Satu" }, { text: "dua" }], { engine: "whisper", python, keys: [], pauses: () => { throw new Error("ffmpeg missing"); } });
  assert.deepEqual(r.words.map((w) => w.start), [0.1, 0.5]);
  assert.equal(r.pauseAnchorError, "ffmpeg missing");
});

test("the CLI exits 2, not 1, when it can't run", async () => {
  const r = spawnSync(process.execPath, [(await import("node:url")).fileURLToPath(new URL("../scripts/stt-align-words.mjs", import.meta.url)), "--check", "--words", "/nonexistent/words.json"], { encoding: "utf8" });
  assert.equal(r.status, 2);
  assert.match(r.stderr, /STT alignment failed/);
});

test("snapToPauses moves a word that spans a long pause to the pause end", () => {
  // 4 Dec 2026 GWI revoice: Whisper put "Jadikan" at 55.56 s (end of "doanya."), across the pause 55.68-56.21 s.
  const words = [{ text: "doanya.", start: 55.2, end: 55.56 }, { text: "Jadikan", start: 55.56, end: 56.7 }, { text: "kalimat", start: 56.7, end: 57.5 }];
  const { words: out, moved } = snapToPauses(words, [[55.680658, 56.213946]]);
  assert.equal(moved, 1);
  assert.equal(out[0].start, 55.2);
  assert.equal(out[1].start, 56.214);
});

test("snapToPauses leaves a word holding only a short stop gap", () => {
  const words = [{ text: "Jadikan", start: 10, end: 10.6 }];
  assert.equal(snapToPauses(words, [[10.2, 10.35]]).moved, 0);
});

test("alignWords spreads an Arabic run over every STT word when the counts differ", () => {
  const script = ["ucapkan.", "اللَّهُمَّ", "أَسْلَمْتُ", "وَجْهِي", "إِلَيْكَ.", "Ya", "Allah,"].map((text) => ({ text }));
  const stt = [["ucapkan,", 15.52, 16.02], ["Allahumma", 16.32, 17.04], ["aslam", 17.04, 17.48], ["tu", 17.48, 17.72], ["wajihi", 17.72, 18.08], ["ilayk,", 18.08, 18.5], ["Ya", 18.64, 18.78], ["Allah,", 18.78, 19.1]].map(([text, start, end]) => ({ text, start, end }));
  const { words } = alignWords(script, stt);
  assert.equal(words[1].start, 16.32);
  assert.equal(words[4].end, 18.5);
  for (let k = 2; k <= 4; k++) assert.ok(words[k].start > words[k - 1].start);
  assert.equal(words[5].start, 18.64);
});
