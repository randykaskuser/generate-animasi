#!/usr/bin/env node
// Measures real word times with speech-to-text and puts them on the script's words. The default engine is
// local faster-whisper (whisper-words.py, no API and no key). STT_ENGINE=elevenlabs uses ElevenLabs scribe_v1.
// Caption text stays the script's text; only the times come from STT. A sequence match pairs the two
// word lists, so spelling differences ("Al-Quran" / "Al-Qur'an", "AS." / "alaihissalam") and words
// split or joined differently still line up.
//
// Standalone, from a project folder (re-times an existing narration-words.json against the audio):
//   node ../../../motion-video-plugin/scripts/stt-align-words.mjs [--audio public/audio/narration.mp3]
//   node ../../../motion-video-plugin/scripts/stt-align-words.mjs --check   # QA: report drift, write nothing
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { prepareTtsText, pronunciationRules } from "./tts-text.mjs";

export const STT_MODEL = "scribe_v1";
const WHISPER_SCRIPT = fileURLToPath(new URL("./whisper-words.py", import.meta.url));
const ENGINES = ["whisper", "elevenlabs"];
const STT_URL = "https://api.elevenlabs.io/v1/speech-to-text";
// Below this share of words matched by spelling, the STT result is treated as unusable.
export const MIN_MATCH_RATIO = 0.6;
// QA threshold: a caption word may start at most this far from its STT time.
export const MAX_CAPTION_DRIFT_SECONDS = 0.15;
// No heard word may be further off than this, and at most this share of heard words may pass the 0.15 s line.
export const MAX_CAPTION_OUTLIER_SECONDS = 0.3;
export const MAX_DRIFTING_SHARE = 0.03;
// Measured pauses anchor word starts. Whisper stretches a word back into the pause before it (2 Dec 2026:
// "Mas" at 16.86 s inside the pause 16.40-17.02 s; the voice starts at 17.02 s), and a caption that
// starts inside a pause shows the word before it is said. Settings match the QA agents' own measurements.
export const PAUSE_NOISE_DB = -35;
export const PAUSE_MIN_SECONDS = 0.06;
const ANCHOR_PAUSE_SECONDS = 0.1;
const ANCHOR_LEAD_SECONDS = 0.1;
// A word can't hold a silence this long, so a word that spans one starts where it ends (4 Dec 2026:
// "Jadikan" at 55.56 s, the end of the word before, across the pause 55.68-56.21 s; the voice starts at 56.21 s).
const INSIDE_PAUSE_SECONDS = 0.25;
// Words STT really heard. Interpolated and substituted words have no measured time of their own.
const HEARD = new Set(["exact", "fuzzy", "merged"]);

const round = (n) => Math.round(n * 1000) / 1000;

export function normalizeWord(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}

function levenshtein(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

// "exact", "fuzzy" or null. Fuzzy covers small spelling differences and one word being a short form
// of the other ("Qur'an"/"Quran", "Muhammad"/"Muhammad,", "Allah"/"Allah.").
export function compareWords(a, b, { prefix = true } = {}) {
  const x = normalizeWord(a);
  const y = normalizeWord(b);
  if (!x || !y) return x === y ? "exact" : null;
  if (x === y) return "exact";
  const longest = Math.max(x.length, y.length);
  if (longest >= 4 && levenshtein(x, y) / longest <= 0.3) return "fuzzy";
  // A short form only counts when it is most of the longer word, so "satu" never swallows "satudua".
  const shortest = Math.min(x.length, y.length);
  if (prefix && shortest >= 3 && shortest / longest >= 0.75 && (x.startsWith(y) || y.startsWith(x))) return "fuzzy";
  return null;
}

const SCORE = { exact: 3, fuzzy: 2, substitute: -1, gap: -1.2 };

// The longest run of STT words one spelled acronym may be heard as ("BPJS" -> "be" "pe" "je" "es").
const MAX_SPOKEN_PARTS = 6;

// What the voice was sent for a caption word, when it differs: "PHK" -> "pehaka" (tts-text.mjs). STT may write
// the heard word either way ("PHK", "pehaka", "pe ha ka"), so both forms count as a match.
export function spokenForm(text, rules) {
  const spoken = normalizeWord(prepareTtsText(text, rules));
  return spoken && spoken !== normalizeWord(text) ? spoken : null;
}

// Global alignment (Needleman-Wunsch) with 1:1, 1:2 and 2:1 steps, plus 1:k steps for words the voice was
// sent in another spelling (see spokenForm). Returns, per script word,
// { start, end, how } where how is exact | fuzzy | merged | substituted | interpolated.
export function alignWords(scriptWords, sttWords, { rules } = {}) {
  const n = scriptWords.length;
  const m = sttWords.length;
  const spoken = scriptWords.map((w) => spokenForm(w.text, rules));
  const score = Array.from({ length: n + 1 }, () => new Float64Array(m + 1).fill(-Infinity));
  const step = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(null));
  score[0][0] = 0;
  const pairScore = (kind) => (kind ? SCORE[kind] : SCORE.substitute);
  const relax = (i, j, value, move) => {
    if (value > score[i][j]) {
      score[i][j] = value;
      step[i][j] = move;
    }
  };
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      const here = score[i][j];
      if (here === -Infinity) continue;
      if (i < n && j < m) {
        const kind = compareWords(scriptWords[i].text, sttWords[j].text) ?? (spoken[i] && compareWords(spoken[i], sttWords[j].text));
        relax(i + 1, j + 1, here + pairScore(kind), { di: 1, dj: 1, kind: kind ?? "substituted" });
      }
      // A spelled word heard as its letters, one STT word each ("PHK" -> "pe" "ha" "ka").
      if (i < n && spoken[i]) {
        let joined = sttWords[j]?.text ?? "";
        for (let k = 2; k <= MAX_SPOKEN_PARTS && j + k <= m; k++) {
          joined += sttWords[j + k - 1].text;
          const kind = compareWords(spoken[i], joined, { prefix: false });
          if (kind) relax(i + 1, j + k, here + SCORE[kind] + 0.5, { di: 1, dj: k, kind: "merged" });
        }
      }
      if (i < n) relax(i + 1, j, here + SCORE.gap, { di: 1, dj: 0 });
      if (j < m) relax(i, j + 1, here + SCORE.gap, { di: 0, dj: 1 });
      // One script word read as two STT words ("Al-Quran" -> "Al" "Quran").
      if (i < n && j + 1 < m) {
        const kind = compareWords(scriptWords[i].text, sttWords[j].text + sttWords[j + 1].text, { prefix: false });
        if (kind) relax(i + 1, j + 2, here + SCORE[kind] + 0.5, { di: 1, dj: 2, kind: "merged" });
      }
      // Two script words heard as one STT word.
      if (i + 1 < n && j < m) {
        const kind = compareWords(scriptWords[i].text + scriptWords[i + 1].text, sttWords[j].text, { prefix: false });
        if (kind) relax(i + 2, j + 1, here + SCORE[kind] + 0.5, { di: 2, dj: 1, kind: "merged" });
      }
    }
  }

  const result = new Array(n).fill(null);
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const move = step[i][j];
    const si = i - move.di;
    const sj = j - move.dj;
    if (move.di && move.dj) {
      const first = sttWords[sj];
      const last = sttWords[j - 1];
      if (move.di === 1) {
        result[si] = { start: first.start, end: last.end, how: move.kind };
      } else {
        // Split the one STT word across the two script words by length.
        const a = scriptWords[si].text.length;
        const b = scriptWords[si + 1].text.length;
        const mid = first.start + (first.end - first.start) * (a / (a + b));
        result[si] = { start: first.start, end: mid, how: "merged" };
        result[si + 1] = { start: mid, end: first.end, how: "merged" };
      }
    }
    i = si;
    j = sj;
  }

  // A run of substituted words (another script, e.g. Arabic heard as Latin) that STT heard as a different number
  // of words: the gap can land on any of them, which shifts every word in the run by one (4 Dec 2026: Arabic
  // du'a at 16.32 s captioned from 17.04 s). Spread the run over all the STT words between its neighbours instead.
  for (let k = 0; k < n; k++) {
    if (result[k]?.how !== "substituted") continue;
    let end = k;
    while (end < n && (result[end]?.how === "substituted" || !result[end])) end++;
    if (end - k < 2) { k = end - 1; continue; }
    const before = k > 0 ? result[k - 1]?.end ?? -Infinity : -Infinity;
    const after = end < n ? result[end]?.start ?? Infinity : Infinity;
    const heard = sttWords.filter((w) => w.start >= before - 0.001 && w.end <= after + 0.001);
    if (heard.length && heard.length !== end - k) {
      const from = heard[0].start;
      const to = heard[heard.length - 1].end;
      const lengths = scriptWords.slice(k, end).map((w) => w.text.length + 1);
      const total = lengths.reduce((sum, l) => sum + l, 0);
      let pos = 0;
      for (let q = k; q < end; q++) {
        const start = from + (to - from) * (pos / total);
        pos += lengths[q - k];
        result[q] = { start, end: from + (to - from) * (pos / total), how: "substituted" };
      }
    }
    k = end - 1;
  }

  // Script words with no STT partner share the time between their timed neighbours.
  for (let k = 0; k < n; k++) {
    if (result[k]) continue;
    let end = k;
    while (end < n && !result[end]) end++;
    const from = k > 0 ? result[k - 1].end : end < n ? Math.max(0, result[end].start - 0.3 * (end - k)) : 0;
    const to = end < n ? result[end].start : from + 0.3 * (end - k);
    const lengths = scriptWords.slice(k, end).map((w) => w.text.length + 1);
    const total = lengths.reduce((s, l) => s + l, 0);
    let pos = 0;
    for (let q = k; q < end; q++) {
      const start = from + (to - from) * (pos / total);
      pos += lengths[q - k];
      result[q] = { start, end: from + (to - from) * (pos / total), how: "interpolated" };
    }
    k = end - 1;
  }

  const words = scriptWords.map((w, k) => ({ text: w.text, start: round(result[k].start), end: round(result[k].end) }));
  const counts = { exact: 0, fuzzy: 0, merged: 0, substituted: 0, interpolated: 0 };
  for (const r of result) counts[r.how]++;
  const matchRatio = n ? (counts.exact + counts.fuzzy + counts.merged) / n : 0;
  return { words, counts, matchRatio: round(matchRatio), how: result.map((r) => r.how) };
}

/** Pauses in an audio file as [start, end] pairs, measured with ffmpeg silencedetect. Throws if ffmpeg fails. */
export function detectPauses(audioFile, { ffmpeg = process.env.FFMPEG_BIN || "ffmpeg" } = {}) {
  const r = spawnSync(ffmpeg, ["-nostats", "-i", audioFile, "-af", `silencedetect=n=${PAUSE_NOISE_DB}dB:d=${PAUSE_MIN_SECONDS}`, "-f", "null", "-"], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`ffmpeg silencedetect failed on ${audioFile}: ${(r.stderr || r.error?.message || "").trim().split("\n").pop()}`);
  const pauses = [];
  let start = null;
  for (const m of r.stderr.matchAll(/silence_(start|end): (-?[\d.]+)/g)) {
    if (m[1] === "start") start = Math.max(0, Number(m[2]));
    else if (start !== null) { pauses.push([start, Number(m[2])]); start = null; }
  }
  return pauses;
}

/**
 * Moves each word that starts inside a pause, or just before one, to the end of that pause. The next word's
 * start is never passed, so the order stays. Returns the new list and how many words moved.
 */
export function snapToPauses(words, pauses, { minPause = ANCHOR_PAUSE_SECONDS, lead = ANCHOR_LEAD_SECONDS, insidePause = INSIDE_PAUSE_SECONDS } = {}) {
  const anchors = pauses.filter(([a, b]) => b - a >= minPause);
  let moved = 0;
  const out = words.map((w) => ({ ...w }));
  out.forEach((w, k) => {
    // Whisper's sign of stretching: the word starts in (or just before) the pause and ends after it. A short
    // word that ends before the pause is a real word before a pause and stays where it is.
    const pause = anchors.find(
      ([a, b]) =>
        w.start < b &&
        (w.end === undefined || w.end > b) &&
        // Starts in (or just before) the pause, or spans a pause too long to be part of the word.
        (w.start >= a - lead || (w.end !== undefined && a > w.start && b - a >= insidePause)),
    );
    if (!pause) return;
    const next = out[k + 1]?.start ?? Infinity;
    const start = round(Math.min(pause[1], next));
    if (start <= w.start) return;
    w.start = start;
    if (w.end !== undefined && w.end < start) w.end = round(Math.min(start + 0.05, next));
    moved++;
  });
  return { words: out, moved };
}

/** Caption times against the pause-anchored STT times, over words STT heard. */
export function captionSync(captions, aligned, pauses) {
  // Needs no STT, so it also holds when the captions came from this same transcription: a caption that starts
  // well inside a pause shows the word before it is said (matikan-ac "Begitu", 0.43 s early).
  const inPause = captions
    .map((w) => {
      const pause = pauses.find(([a, b]) => b - a >= ANCHOR_PAUSE_SECONDS && w.start >= a && w.start < b - MAX_CAPTION_DRIFT_SECONDS);
      return pause && { text: w.text, start: w.start, voice: round(pause[1]), early: round(pause[1] - w.start) };
    })
    .filter(Boolean);
  const reference = snapToPauses(aligned.words, pauses).words;
  const rows = [];
  captions.forEach((w, k) => {
    if (!HEARD.has(aligned.how[k])) return;
    rows.push({ index: k, text: w.text, start: w.start, reference: reference[k].start, drift: round(Math.abs(w.start - reference[k].start)) });
  });
  const drifting = rows.filter((r) => r.drift > MAX_CAPTION_DRIFT_SECONDS).sort((a, b) => b.drift - a.drift);
  const maxSeconds = rows.length ? Math.max(...rows.map((r) => r.drift)) : 0;
  const share = rows.length ? drifting.length / rows.length : 0;
  const pass =
    aligned.matchRatio >= MIN_MATCH_RATIO && rows.length > 0 && maxSeconds <= MAX_CAPTION_OUTLIER_SECONDS && share <= MAX_DRIFTING_SHARE && inPause.length === 0;
  return { pass, heard: rows.length, unheard: captions.length - rows.length, maxSeconds, drifting, share: round(share), inPause };
}

// Start-time difference between two word lists for the same script, over words both agree on.
export function driftStats(words, reference) {
  const diffs = words.map((w, k) => Math.abs(w.start - reference[k].start));
  if (!diffs.length) return { maxSeconds: 0, meanSeconds: 0, worstWord: null };
  const worst = diffs.indexOf(Math.max(...diffs));
  return {
    maxSeconds: round(diffs[worst]),
    meanSeconds: round(diffs.reduce((s, d) => s + d, 0) / diffs.length),
    worstWord: { index: worst, text: words[worst].text, start: words[worst].start, sttStart: reference[worst].start },
  };
}

// Free keys first, Randy's premium key (ELEVENLABS_PREMIUM_API_KEY) last, so word timing only spends
// paid credits when every free key fails.
export function elevenLabsKeys(env = process.env) {
  const keys = Object.keys(env)
    .filter((name) => /^ELEVENLABS_API_KEY(_\d+)?$/.test(name) && env[name]?.trim())
    .sort((a, b) => (Number(a.match(/_(\d+)$/)?.[1] ?? 0)) - (Number(b.match(/_(\d+)$/)?.[1] ?? 0)))
    .map((name) => env[name].trim());
  const premium = env.ELEVENLABS_PREMIUM_API_KEY?.trim();
  if (premium && !keys.includes(premium)) keys.push(premium);
  return keys;
}

// Loads the nearest .env.local (cwd, then parents) without printing it. Existing variables win.
export function loadEnvLocal(start = process.cwd()) {
  let dir = path.resolve(start);
  for (;;) {
    const file = path.join(dir, ".env.local");
    if (fs.existsSync(file)) {
      process.loadEnvFile(file);
      return true;
    }
    const parent = path.dirname(dir);
    if (parent === dir) return false;
    dir = parent;
  }
}

// Tries each key in turn; a quota (401) or any other failure moves to the next key.
export async function transcribe(audioFile, { keys = elevenLabsKeys(), url = process.env.ELEVENLABS_STT_URL || STT_URL } = {}) {
  if (!keys.length) throw new Error("no ELEVENLABS_API_KEY in the environment or .env.local");
  const audio = fs.readFileSync(audioFile);
  const failures = [];
  for (const [index, key] of keys.entries()) {
    const form = new FormData();
    form.append("model_id", STT_MODEL);
    form.append("language_code", "ind");
    form.append("timestamps_granularity", "word");
    form.append("file", new Blob([audio], { type: "audio/mpeg" }), path.basename(audioFile));
    try {
      const res = await fetch(url, { method: "POST", headers: { "xi-api-key": key }, body: form, signal: AbortSignal.timeout(180_000) });
      if (!res.ok) {
        const body = await res.text();
        failures.push(`key #${index + 1}: HTTP ${res.status}${res.status === 401 && /quota/i.test(body) ? " quota" : ""}`);
        continue;
      }
      const data = await res.json();
      const words = (data.words ?? []).filter((w) => w.type === "word").map((w) => ({ text: w.text, start: w.start, end: w.end }));
      if (!words.length) {
        failures.push(`key #${index + 1}: no words returned`);
        continue;
      }
      return { words, keyIndex: index + 1, failures };
    } catch (e) {
      failures.push(`key #${index + 1}: ${e.name === "TimeoutError" ? "timeout" : "request failed"}`);
    }
  }
  throw new Error(`speech-to-text failed on every key (${failures.join(", ")})`);
}

export function sttEngine(env = process.env) {
  const engine = (env.STT_ENGINE ?? "whisper").trim();
  if (!ENGINES.includes(engine)) throw new Error(`STT_ENGINE must be whisper or elevenlabs, got "${engine}"`);
  return engine;
}

// The server keeps faster-whisper in ~/venvs/studio; elsewhere the plain python3 on PATH.
export function whisperPython(env = process.env) {
  if (env.WHISPER_PYTHON?.trim()) return env.WHISPER_PYTHON.trim();
  const venv = path.join(os.homedir(), "venvs", "studio", "bin", "python");
  return fs.existsSync(venv) ? venv : "python3";
}

export async function transcribeWhisper(audioFile, { python = whisperPython(), model = process.env.WHISPER_MODEL?.trim() || "small" } = {}) {
  const r = spawnSync(python, [WHISPER_SCRIPT, audioFile, "--model", model, "--language", "id"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  if (r.error) throw new Error(`whisper could not start: ${r.error.message}`);
  if (r.status !== 0) throw new Error(`whisper failed: ${(r.stderr ?? "").trim().split("\n").pop()}`);
  const data = JSON.parse(r.stdout);
  if (!data.words?.length) throw new Error("whisper returned no words");
  return { words: data.words, model: data.model };
}

export async function transcribeWith(audioFile, { engine = sttEngine(), ...options } = {}) {
  if (engine === "whisper") return { ...(await transcribeWhisper(audioFile, options)), engine };
  return { ...(await transcribe(audioFile, options)), model: STT_MODEL, engine };
}

// Full step used by generate-omniroute-tts.mjs: returns aligned words, or throws so the caller keeps its estimate.
export async function sttAlign(audioFile, scriptWords, { rawFile, pauses = detectPauses, rules, ...options } = {}) {
  const stt = await transcribeWith(audioFile, options);
  if (rawFile) {
    // A new project has no public/audio/ yet when the v3 path aligns the raw track (27 Nov 2026: five GWI
    // sessions fell back to estimated word times because this write threw ENOENT).
    fs.mkdirSync(path.dirname(rawFile), { recursive: true });
    fs.writeFileSync(rawFile, `${JSON.stringify(stt.words, null, 2)}\n`);
  }
  const aligned = alignWords(scriptWords, stt.words, { rules });
  if (aligned.matchRatio < MIN_MATCH_RATIO) {
    throw new Error(`speech-to-text matched only ${Math.round(aligned.matchRatio * 100)}% of the script words`);
  }
  let snapped = { words: aligned.words, moved: 0 };
  let pauseAnchorError = null;
  try {
    snapped = snapToPauses(aligned.words, pauses(audioFile));
  } catch (e) {
    // The STT times are still good; keep them and say why they weren't anchored.
    pauseAnchorError = e.message;
  }
  return { ...aligned, words: snapped.words, pauseAnchored: snapped.moved, pauseAnchorError, sttWordCount: stt.words.length, keyIndex: stt.keyIndex, sttModel: stt.model, sttEngine: stt.engine };
}

async function main() {
  const { values } = parseArgs({
    options: {
      audio: { type: "string", default: "public/audio/narration.mp3" },
      words: { type: "string", default: "public/audio/narration-words.json" },
      raw: { type: "string", default: "public/audio/stt-raw.json" },
      report: { type: "string", default: ".motion/tts-report.json" },
      check: { type: "boolean", default: false },
      "reuse-raw": { type: "boolean", default: false },
    },
  });
  const scriptWords = JSON.parse(fs.readFileSync(values.words, "utf8"));
  let sttWords;
  let sttModel = null;
  if (values["reuse-raw"] && fs.existsSync(values.raw)) {
    sttWords = JSON.parse(fs.readFileSync(values.raw, "utf8"));
  } else {
    loadEnvLocal();
    const stt = await transcribeWith(values.audio);
    sttWords = stt.words;
    sttModel = stt.model;
    if (!values.check) fs.writeFileSync(values.raw, `${JSON.stringify(sttWords, null, 2)}\n`);
  }
  // Script overrides ([Phonetic: ...]) tell the matcher how spelled words were said.
  const rules = pronunciationRules(fs.existsSync(".motion/script.md") ? fs.readFileSync(".motion/script.md", "utf8") : "");
  const aligned = alignWords(scriptWords, sttWords, { rules });
  const pauses = detectPauses(values.audio);
  console.log(`STT${sttModel ? ` (${sttModel})` : ""}: ${sttWords.length} words. Match ${Math.round(aligned.matchRatio * 100)}% (${JSON.stringify(aligned.counts)}). ${pauses.length} pauses measured.`);
  if (values.check) {
    const sync = captionSync(scriptWords, aligned, pauses);
    console.log(`Caption drift against pause-anchored STT, over ${sync.heard} heard words (${sync.unheard} not heard, not measured): max ${sync.maxSeconds}s, ${sync.drifting.length} over ${MAX_CAPTION_DRIFT_SECONDS}s (${Math.round(sync.share * 1000) / 10}%).`);
    for (const r of sync.inPause) console.log(`  "${r.text}" caption ${r.start}s starts inside a pause; the voice starts at ${r.voice}s (early ${r.early}s)`);
    for (const r of sync.drifting.slice(0, 8)) console.log(`  "${r.text}" caption ${r.start}s, voice ${r.reference}s (${r.start < r.reference ? "early" : "late"} ${r.drift}s)`);
    console.log(
      sync.pass
        ? "CAPTION SYNC: PASS"
        : `CAPTION SYNC: FAIL (every heard word within ${MAX_CAPTION_OUTLIER_SECONDS}s, at most ${MAX_DRIFTING_SHARE * 100}% over ${MAX_CAPTION_DRIFT_SECONDS}s, match ≥ ${MIN_MATCH_RATIO * 100}%). Fix: run this script without --check, re-time word-tied scenes, re-render. A FAIL is a defect; don't explain it away.`,
    );
    process.exit(sync.pass ? 0 : 1);
  }
  if (aligned.matchRatio < MIN_MATCH_RATIO) throw new Error("match too low; narration-words.json left unchanged");
  const snapped = snapToPauses(aligned.words, pauses);
  const drift = driftStats(scriptWords, snapped.words);
  console.log(`Moved ${snapped.moved} word starts to the end of a pause. Change against the old times: max ${drift.maxSeconds}s, mean ${drift.meanSeconds}s.`);
  fs.writeFileSync(values.words, `${JSON.stringify(snapped.words, null, 2)}\n`);
  if (fs.existsSync(values.report)) {
    const report = JSON.parse(fs.readFileSync(values.report, "utf8"));
    Object.assign(report, {
      wordTiming: "stt-aligned",
      sttModel: sttModel ?? STT_MODEL,
      sttFallbackReason: null,
      sttWords: sttWords.length,
      sttMatch: aligned.counts,
      sttMatchRatio: aligned.matchRatio,
      estimateDriftSeconds: { max: drift.maxSeconds, mean: drift.meanSeconds },
    });
    fs.writeFileSync(values.report, `${JSON.stringify(report, null, 2)}\n`);
  }
  console.log(`Wrote ${values.words}. Re-time scenes and cues that are tied to words, then re-render.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(`STT alignment failed: ${e.message}`);
    // 1 means the check ran and failed; a crash is something else.
    process.exit(2);
  });
}
