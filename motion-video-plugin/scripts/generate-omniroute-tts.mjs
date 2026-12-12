#!/usr/bin/env node
// Makes one narration track with ElevenLabs, falling back whole to Edge-TTS. Two ElevenLabs routes:
// OmniRoute (OMNIROUTE_BASE_URL + OMNIROUTE_API_KEY) and Randy's premium key (ELEVENLABS_PREMIUM_API_KEY).
// TTS_PROVIDER=omniroute (default) tries OmniRoute first, TTS_PROVIDER=elevenlabs tries the premium key first;
// the other route is the backup, then Edge-TTS.
// The whole text goes in one request: short clips sent alone get read as English or Malay.
// /v1/audio/speech returns no timestamps and ignores speed, so speed is applied here with ffmpeg and word
// times are measured afterwards with ElevenLabs speech-to-text (stt-align-words.mjs). When STT fails,
// word times fall back to an estimate: sentence edges from pauses, words spread evenly inside each sentence.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { sttAlign, driftStats, loadEnvLocal } from "./stt-align-words.mjs";
import { round, ffmpeg, durationOf, isQuotaError, parseSilences, speakOmniroute, speakElevenLabs, speakEdge, pausesIn, normalizeClip, buildTrack, applyVoicePostProcess } from "./tts-audio.mjs";
import { resolveVoice, parseVoiceScript, stripTags, scriptWords, groupRequests, narratorWpmFromWords, tempoFactor, scaleWords } from "./v3-voice.mjs";
import { prepareTtsText, removePhoneticTags, assertTtsReady, pronunciationRules, channelLanguage } from "./tts-text.mjs";
export { isQuotaError, parseSilences };

const DEFAULTS_FILE = fileURLToPath(new URL("../style-library/channel-defaults.json", import.meta.url));
const BRIAN = "nPczCjzI2devNBz1zQrb";

// The channel's voice block in channel-defaults.json, or null for a channel without one (old behavior).
export function channelVoice({ channel, v3, narrator, postProcess }) {
  const { channels } = JSON.parse(fs.readFileSync(DEFAULTS_FILE, "utf8"));
  if (!channels[channel]?.voice) return null;
  return resolveVoice(channels[channel], { v3: v3 === undefined ? undefined : v3 === "on", narrator, postProcess });
}

const MAX_PART_CHARS = 4500;
const SENTENCE_SPLIT_CHARS = 400;
const PAUSE_SEARCH_SECONDS = 1.5;

// Parses OMNIROUTE_CONNECTION_IDS (comma-separated UUIDs) into a pool for sticky pinning.
// With a pool, every request sends x-omniroute-connection and OmniRoute does not fan out.
// Without a pool, speakOmniroute falls back to combo-by-name routing (burst-flag risk).
function parseConnectionIds(raw) {
  if (!raw || typeof raw !== "string") return [];
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
}
export { parseConnectionIds };

export const NO_TTS_SETTINGS = "OMNIROUTE_BASE_URL or OMNIROUTE_API_KEY is not set, and ELEVENLABS_PREMIUM_API_KEY is not set";

// The ElevenLabs routes this run may use, in the order TTS_PROVIDER asks for. Each has the same speak() call.
// A route without its settings is left out; Edge-TTS is not in the list (the callers fall back to it).
export function ttsProviders(env = process.env) {
  const choice = (env.TTS_PROVIDER?.trim() || "omniroute").toLowerCase();
  if (!["omniroute", "elevenlabs"].includes(choice)) throw new Error(`TTS_PROVIDER must be "omniroute" or "elevenlabs", not "${choice}"`);
  const baseUrl = env.OMNIROUTE_BASE_URL?.trim();
  const omniKey = env.OMNIROUTE_API_KEY?.trim();
  const premiumKey = env.ELEVENLABS_PREMIUM_API_KEY?.trim();
  const routes = {
    omniroute: baseUrl && omniKey && {
      engine: "elevenlabs-omniroute",
      speak: (args) => speakOmniroute({ ...args, baseUrl, apiKey: omniKey, connectionIds: parseConnectionIds(env.OMNIROUTE_CONNECTION_IDS) }),
    },
    elevenlabs: premiumKey && {
      engine: "elevenlabs-premium",
      speak: (args) => speakElevenLabs({ ...args, apiKey: premiumKey, baseUrl: env.ELEVENLABS_PREMIUM_BASE_URL?.trim() || undefined }),
    },
  };
  const order = choice === "elevenlabs" ? ["elevenlabs", "omniroute"] : ["omniroute", "elevenlabs"];
  return order.map((name) => routes[name]).filter(Boolean);
}

export function splitChunks(text, limit = SENTENCE_SPLIT_CHARS) {
  const sentences = text.replace(/\s+/g, " ").trim().split(/(?<=[.!?]["”']?)\s+/).filter(Boolean);
  return sentences.flatMap((sentence) => {
    if (sentence.length <= limit) return [sentence];
    const parts = [];
    let current = "";
    for (const word of sentence.split(" ")) {
      if (current && current.length + word.length + 1 > limit) {
        parts.push(current);
        current = "";
      }
      current += `${current ? " " : ""}${word}`;
    }
    if (current) parts.push(current);
    return parts;
  });
}

// Only narration past the API's text limit gets split, and only between sentences.
export function splitParts(text, limit = MAX_PART_CHARS) {
  const parts = [];
  let current = "";
  for (const sentence of splitChunks(text, limit)) {
    if (current && current.length + sentence.length + 1 > limit) {
      parts.push(current);
      current = "";
    }
    current += `${current ? " " : ""}${sentence}`;
  }
  if (current) parts.push(current);
  return parts;
}

// Each boundary starts where the text length predicts, then moves to the closest pause nearby.
export function alignSentences(sentences, duration, silences) {
  const total = sentences.reduce((sum, s) => sum + s.length, 0);
  const items = [];
  let position = 0;
  let cursor = 0;
  let matched = 0;
  sentences.forEach((text, i) => {
    position += text.length;
    if (i === sentences.length - 1) {
      items.push({ text, start: round(cursor), duration: round(duration - cursor) });
      return;
    }
    const expected = duration * (position / total);
    const pause = silences
      .filter((s) => s.start > cursor && Math.abs(s.start - expected) <= PAUSE_SEARCH_SECONDS)
      .sort((a, b) => Math.abs(a.start - expected) - Math.abs(b.start - expected))[0];
    const end = pause ? pause.start : Math.max(expected, cursor);
    if (pause) matched++;
    items.push({ text, start: round(cursor), duration: round(end - cursor) });
    cursor = pause ? pause.end : end;
  });
  return { items, matched };
}

export function wordsForChunk(text, start, duration) {
  const tokens = text.split(/\s+/).filter(Boolean);
  const total = tokens.reduce((sum, t) => sum + t.length + 1, 0) - 1;
  let position = 0;
  return tokens.map((token, i) => {
    const wordStart = start + duration * (position / total);
    position += token.length + 1;
    const wordEnd = i === tokens.length - 1 ? start + duration : start + duration * ((position - 1) / total);
    return { text: token, start: round(wordStart), end: round(wordEnd) };
  });
}

export function narrationFromScript(markdown) {
  const after = markdown.split("## 3. Narasi Utuh (Clean TTS Text)")[1];
  if (after === undefined) throw new Error('Script has no "## 3. Narasi Utuh (Clean TTS Text)" section');
  // Stops at the next level-2 heading too, so section 3a (v3 voice lines) never gets read on the default path.
  return after.split("## 4. Beat Sheet")[0].split(/\n## /)[0].trim().split(/\n\n+/).join(" ");
}

// The requests this project sends, shared by this script and tts-text.mjs (the hand-run CLI path).
// Each request has `input` (what the voice receives: acronyms spelled per the channel's language) and
// `caption` (the script's own words, the source of narration-words.json). Every input passes the guard here,
// so a bad acronym stops the run before the first request.
export function buildTtsRequests({ markdown, text, cfg, rules }) {
  if (cfg?.v3 && text === undefined) {
    const script = parseVoiceScript(markdown);
    const voiceIdFor = (speaker) => {
      if (script.mode === "solo" || speaker === "NARATOR") return cfg.narrator.id;
      const id = cfg.voices[script.cast[speaker]];
      if (!id) throw new Error(`cast voice "${script.cast[speaker]}" for ${speaker} is not in voice.voices`);
      return id;
    };
    const requests = groupRequests(script.lines, voiceIdFor, MAX_PART_CHARS).map((g) => ({ ...g, caption: stripTags(g.input), input: prepareTtsText(g.input, rules) }));
    // Edge reads no tags: one track of the whole narration.
    const edge = {
      input: script.lines.map((l) => stripTags(prepareTtsText(l.text, rules))).join(" "),
      caption: script.lines.map((l) => stripTags(l.text)).join(" "),
    };
    for (const r of [...requests.filter((q) => q.lang !== "ar"), edge]) assertTtsReady(r.input, rules);
    return { mode: "v3", script, voiceIdFor, requests, edge };
  }
  const requests = splitParts(text ?? narrationFromScript(markdown)).map((chunk) => ({ input: prepareTtsText(chunk, rules), caption: removePhoneticTags(chunk) }));
  for (const r of requests) assertTtsReady(r.input, rules);
  return { mode: "clean", requests };
}

// Language from channel-defaults.json, overrides from the project's script (when there is one).
function projectRules(channel) {
  const markdown = fs.existsSync(".motion/script.md") ? fs.readFileSync(".motion/script.md", "utf8") : "";
  return pronunciationRules(markdown, { language: channelLanguage(channel) });
}

async function makeClips({ requests, workDir, engine, provider, options, stats }) {
  const clips = [];
  for (const [i, { input }] of requests.entries()) {
    const raw = path.join(workDir, `${engine}-${i}.mp3`);
    if (engine === "edge") {
      speakEdge({ voice: options.edgeVoice, input, file: raw, pronunciation: options.pronunciation });
    } else {
      fs.writeFileSync(raw, await provider.speak({ model: options.model, voice: options.voice, pronunciation: options.pronunciation, retryDelayMs: options.retryDelayMs, input, stats }));
    }
    const clip = path.join(workDir, `${engine}-${i}.wav`);
    normalizeClip(raw, clip, engine === "edge" ? 1 : options.speed);
    clips.push(clip);
  }
  return clips;
}

// eleven_v3 path: section 3a, one request per run of same-voice lines, then the whole track is sped up
// until narrator lines reach targetWpm (v3 ignores speed). Falls back to one Edge track with no tag text.
async function runV3({ cfg, values }) {
  const rules = projectRules(values.channel);
  const { script, voiceIdFor, requests: groups, edge } = buildTtsRequests({ markdown: fs.readFileSync(".motion/script.md", "utf8"), cfg, rules });
  const speakers = scriptWords(script.lines).map((w) => w.speaker);

  loadEnvLocal();
  const providers = ttsProviders();
  const gapSeconds = Number(values.gap);
  const stats = { quotaFailures: 0, retries: 0 };
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-v3-"));
  try {
    let engine = null;
    let clips = null;
    let texts = groups.map((g) => g.caption);
    const failures = [];
    // One route makes every group, so the voice never changes engine mid-video.
    for (const provider of providers) {
      try {
        const made = [];
        for (const [i, g] of groups.entries()) {
          const raw = path.join(workDir, `v3-${i}.mp3`);
          fs.writeFileSync(raw, await provider.speak({ model: cfg.model, voice: g.voiceId, input: g.input, language: g.lang, pronunciation: rules, retryDelayMs: Number(values["retry-delay-ms"]), stats }));
          const clip = path.join(workDir, `v3-${i}.wav`);
          normalizeClip(raw, clip, 1);
          made.push(clip);
        }
        clips = made;
        engine = provider.engine;
        break;
      } catch (e) {
        failures.push(`${provider.engine}: ${e.message}`);
        console.log(`WARNING: ${provider.engine} failed (${e.message}).`);
      }
    }
    let fallbackReason = failures.length ? failures.join("; ") : null;
    if (!providers.length) fallbackReason = NO_TTS_SETTINGS;
    if (!clips) {
      engine = "edge-tts";
      console.log(`WARNING: using Edge-TTS for the whole narration. Reason: ${fallbackReason}`);
      texts = [edge.caption];
      const raw = path.join(workDir, "edge.mp3");
      speakEdge({ voice: values["edge-voice"], input: edge.input, file: raw, pronunciation: rules });
      const clip = path.join(workDir, "edge.wav");
      normalizeClip(raw, clip, 1);
      clips = [clip];
    }

    const rawTrack = path.join(workDir, "track.mp3");
    buildTrack(clips, gapSeconds, rawTrack, workDir);

    let cursor = 0;
    let words = [];
    clips.forEach((clip, i) => {
      const length = durationOf(clip);
      const { items } = alignSentences(splitChunks(texts[i]), length, pausesIn(clip));
      for (const item of items) words.push(...wordsForChunk(item.text, cursor + item.start, item.duration));
      cursor += length + gapSeconds;
    });

    let timing = { wordTiming: "whole-text-pause-aligned", sttModel: null, sttFallbackReason: "skipped with --no-stt" };
    if (!values["no-stt"]) {
      try {
        const aligned = await sttAlign(rawTrack, words, { rawFile: "public/audio/stt-raw.json", rules });
        const drift = driftStats(words, aligned.words);
        words = aligned.words;
        timing = {
          wordTiming: "stt-aligned",
          sttModel: aligned.sttModel,
          sttFallbackReason: null,
          sttWords: aligned.sttWordCount,
          sttMatch: aligned.counts,
          sttMatchRatio: aligned.matchRatio,
          estimateDriftSeconds: { max: drift.maxSeconds, mean: drift.meanSeconds },
          pauseAnchored: aligned.pauseAnchored,
          pauseAnchorError: aligned.pauseAnchorError,
        };
        if (aligned.pauseAnchorError) console.log(`WARNING: word starts not anchored to pauses: ${aligned.pauseAnchorError}`);
      } catch (e) {
        timing.sttFallbackReason = e.message;
        console.log(`WARNING: word times are estimated, not measured. Reason: ${e.message}`);
      }
    }

    const rawDuration = durationOf(rawTrack);
    const wpm = words.length === speakers.length ? narratorWpmFromWords(words, speakers, rawDuration) : (words.length / rawDuration) * 60;
    const { factor, clamped } = engine === "edge-tts" ? { factor: 1, clamped: false } : tempoFactor(wpm, cfg.targetWpm);

    const postProcess = values["post-process"] ?? cfg.postProcess ?? "none";

    fs.mkdirSync("public/audio", { recursive: true });
    fs.mkdirSync(".motion", { recursive: true });
    ffmpeg("-i", rawTrack, "-filter:a", `atempo=${factor}`, "-c:a", "libmp3lame", "-b:a", "128k", "public/audio/narration.mp3");
    applyVoicePostProcess("public/audio/narration.mp3", "public/audio/narration.mp3", postProcess);
    const finalWords = scaleWords(words, factor);
    fs.writeFileSync("public/audio/narration-words.json", `${JSON.stringify(finalWords, null, 2)}\n`);

    const report = {
      engine,
      fallbackReason,
      v3: true,
      voiceMode: script.mode,
      narrator: cfg.narrator.name,
      postProcess,
      voiceId: engine === "edge-tts" ? values["edge-voice"] : cfg.narrator.id,
      modelId: engine === "edge-tts" ? "edge-tts-neural" : cfg.model,
      voices: Object.fromEntries(script.lines.map((l) => [l.speaker, voiceIdFor(l.speaker)])),
      requests: engine === "edge-tts" ? 1 : groups.length,
      characters: groups.reduce((sum, g) => sum + g.input.length, 0),
      retries: stats.retries,
      quotaFailures: stats.quotaFailures,
      narratorWpmRaw: round(wpm),
      targetWpm: cfg.targetWpm,
      tempoFactor: factor,
      tempoClamped: clamped,
      durationSeconds: round(durationOf("public/audio/narration.mp3")),
      ...timing,
    };
    fs.writeFileSync(".motion/tts-report.json", `${JSON.stringify(report, null, 2)}\n`);
    if (clamped) console.log(`WARNING: tempo factor clamped to ${factor} (narrator read at ${Math.round(wpm)} wpm). Listen before QA.`);
    console.log(`TTS engine: ${engine} (v3 ${script.mode}, narrator ${cfg.narrator.name}, post ${postProcess}). ${finalWords.length} words, ${report.durationSeconds}s, atempo ${factor}.`);
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

async function main() {
  const { values } = parseArgs({
    options: {
      "text-file": { type: "string" },
      voice: { type: "string" },
      model: { type: "string" },
      speed: { type: "string" },
      channel: { type: "string", default: path.basename(path.dirname(process.cwd())) },
      v3: { type: "string" },
      narrator: { type: "string" },
      "post-process": { type: "string" },
      gap: { type: "string", default: "0.15" },
      "edge-voice": { type: "string", default: "id-ID-ArdiNeural" },
      "retry-delay-ms": { type: "string", default: "2000" },
      "no-stt": { type: "boolean", default: false },
    },
  });
  if (values.v3 !== undefined && !["on", "off"].includes(values.v3)) throw new Error("--v3 must be on or off");
  const cfg = channelVoice({ ...values, postProcess: values["post-process"] });
  if (cfg?.v3 && !values["text-file"]) return runV3({ cfg, values });
  const rules = projectRules(values.channel);
  const { requests } = buildTtsRequests({
    markdown: values["text-file"] ? undefined : fs.readFileSync(".motion/script.md", "utf8"),
    text: values["text-file"] ? fs.readFileSync(values["text-file"], "utf8") : undefined,
    cfg: null,
    rules,
  });
  if (!requests.length) throw new Error("Narration text is empty");
  // Captions come from the script's words; the voice gets requests[i].input.
  const chunks = requests.map((r) => r.caption);

  loadEnvLocal();
  const providers = ttsProviders();
  const options = {
    model: values.model ?? cfg?.model ?? "eleven_multilingual_v2",
    voice: values.voice ?? cfg?.narrator.id ?? BRIAN,
    speed: Number(values.speed ?? cfg?.speed ?? 1.15),
    edgeVoice: values["edge-voice"],
    retryDelayMs: Number(values["retry-delay-ms"]),
    pronunciation: rules,
  };
  const gapSeconds = Number(values.gap);
  const stats = { quotaFailures: 0, retries: 0 };
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tts-"));
  try {
    let engine = null;
    let clips;
    const failures = [];
    for (const provider of providers) {
      try {
        clips = await makeClips({ requests, workDir, engine: "eleven", provider, options, stats });
        engine = provider.engine;
        break;
      } catch (e) {
        failures.push(`${provider.engine}: ${e.message}`);
        console.log(`WARNING: ${provider.engine} failed (${e.message}).`);
      }
    }
    let fallbackReason = failures.length ? failures.join("; ") : null;
    if (!providers.length) fallbackReason = NO_TTS_SETTINGS;
    if (!clips) {
      // Whole track only: one voice change mid-video would be worse than either engine alone.
      engine = "edge-tts";
      console.log(`WARNING: using Edge-TTS for the whole narration. Reason: ${fallbackReason}`);
      clips = await makeClips({ requests, workDir, engine: "edge", options, stats });
    }

    let cursor = 0;
    const words = [];
    let sentenceCount = 0;
    let matchedPauses = 0;
    chunks.forEach((chunk, i) => {
      const length = durationOf(clips[i]);
      const sentences = splitChunks(chunk);
      const { items, matched } = alignSentences(sentences, length, pausesIn(clips[i]));
      for (const item of items) words.push(...wordsForChunk(item.text, cursor + item.start, item.duration));
      sentenceCount += sentences.length;
      matchedPauses += matched;
      cursor += length + gapSeconds;
    });

    fs.mkdirSync("public/audio", { recursive: true });
    fs.mkdirSync(".motion", { recursive: true });
    buildTrack(clips, gapSeconds, "public/audio/narration.mp3", workDir);

    // Measured word times replace the estimate when speech-to-text works.
    let finalWords = words;
    let timing = { wordTiming: "whole-text-pause-aligned", sttModel: null, sttFallbackReason: "skipped with --no-stt" };
    if (!values["no-stt"]) {
      try {
        loadEnvLocal();
        const aligned = await sttAlign("public/audio/narration.mp3", words, { rawFile: "public/audio/stt-raw.json", rules });
        finalWords = aligned.words;
        const drift = driftStats(words, aligned.words);
        timing = {
          wordTiming: "stt-aligned",
          sttModel: aligned.sttModel,
          sttFallbackReason: null,
          sttWords: aligned.sttWordCount,
          sttMatch: aligned.counts,
          sttMatchRatio: aligned.matchRatio,
          estimateDriftSeconds: { max: drift.maxSeconds, mean: drift.meanSeconds },
          pauseAnchored: aligned.pauseAnchored,
          pauseAnchorError: aligned.pauseAnchorError,
        };
        if (aligned.pauseAnchorError) console.log(`WARNING: word starts not anchored to pauses: ${aligned.pauseAnchorError}`);
      } catch (e) {
        timing.sttFallbackReason = e.message;
        console.log(`WARNING: word times are estimated, not measured. Reason: ${e.message}`);
      }
    }
    const postProcess = values["post-process"] ?? cfg?.postProcess ?? "none";
    applyVoicePostProcess("public/audio/narration.mp3", "public/audio/narration.mp3", postProcess);
    fs.writeFileSync("public/audio/narration-words.json", `${JSON.stringify(finalWords, null, 2)}\n`);
    const report = {
      engine,
      fallbackReason,
      voiceId: engine === "edge-tts" ? options.edgeVoice : options.voice,
      modelId: engine === "edge-tts" ? "edge-tts-neural" : options.model,
      speed: engine === "edge-tts" ? 1 : options.speed,
      postProcess,
      requests: chunks.length,
      sentences: sentenceCount,
      sentenceBoundariesFromPauses: matchedPauses,
      characters: requests.reduce((sum, r) => sum + r.input.length, 0),
      retries: stats.retries,
      quotaFailures: stats.quotaFailures,
      durationSeconds: round(durationOf("public/audio/narration.mp3")),
      ...timing,
    };
    fs.writeFileSync(".motion/tts-report.json", `${JSON.stringify(report, null, 2)}\n`);
    console.log(`TTS engine: ${engine}. Word timing: ${timing.wordTiming}. ${finalWords.length} words, ${report.durationSeconds}s, ${stats.quotaFailures} quota failures.`);
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(`TTS failed: ${e.message}`);
    process.exit(1);
  });
}
