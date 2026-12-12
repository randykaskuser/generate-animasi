// Audio helpers shared by the default and v3 narration paths of generate-omniroute-tts.mjs.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { assertTtsReady } from "./tts-text.mjs";

export const ATTEMPTS = 5;

export const SAMPLE_RATE = 44100;

export const round = (n) => Math.round(n * 1000) / 1000;

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const ffmpeg = (...args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "pipe"] });

export function isQuotaError(status, body) {
  return status === 401 && /exceeds your quota|quota exceeded/i.test(body);
}

export const KEY_RETRY_DELAY_MS = 5000;

// Matches both the legacy snake_case marker (`detected_unusual_activity`) and ElevenLabs free-tier
// suspension wording seen in production ("Unusual activity has been detected", "Free Tier access
// has been disabled"). Any of these means the account is locked out; retrying wastes quota.
const UNUSUAL_ACTIVITY_RE = /detected_unusual_activity|unusual activity has been detected|free[\s_-]?tier access has been disabled/i;

export function classifyTtsError(status, body) {
  const bodyStr = typeof body === "string" ? body : "";
  if (status === 401 && UNUSUAL_ACTIVITY_RE.test(bodyStr)) {
    return { retry: false, code: "ELEVEN_UNUSUAL_ACTIVITY", reason: bodyStr.slice(0, 160) };
  }
  if (isQuotaError(status, bodyStr)) {
    return { retry: true, code: "ELEVEN_QUOTA", reason: "quota" };
  }
  if (status === 402 || status === 403 || status === 429) {
    return { retry: true, delayMs: KEY_RETRY_DELAY_MS, code: "ELEVEN_TRANSIENT", reason: `key-mati ${status}` };
  }
  return { retry: true, code: "ELEVEN_TRANSIENT", reason: `http ${status}` };
}

export function parseSilences(log) {
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  return ends.map((end, i) => ({ start: starts[i], end }));
}

export function durationOf(file) {
  return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).trim());
}

// Module-level sticky counter for inter-request + inter-attempt pinning rotation.
// One request per connection, one connection per retry — never bursts the whole pool.
// See .claude/skills/omniroute-sync-keys/SKILL.md "Production Call Pattern (Default: Pin, Not Combo-by-Name)".
let __speechRotIdx = 0;

// pronunciation: the rules from tts-text.mjs (language + script overrides). The guard runs before any request,
// so text with an acronym the voice would spell in English is never sent. Arabic runs (language "ar") skip it.
export async function speakOmniroute({ baseUrl, apiKey, model, voice, input, language, pronunciation, retryDelayMs, stats, connectionIds, _sleep }) {
  if (language !== "ar") assertTtsReady(input, pronunciation);
  // _sleep is a test seam — defaults to the real sleep helper
  const waitFn = typeof _sleep === "function" ? _sleep : sleep;
  const pool = Array.isArray(connectionIds) ? connectionIds.filter(Boolean) : [];
  let lastError = "";
  let lastCode = "ELEVEN_TRANSIENT";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    let verdict = null;
    try {
      const headers = { authorization: `Bearer ${apiKey}`, "content-type": "application/json" };
      // Pin via x-omniroute-connection when caller provided a connection pool.
      // Rotation is sticky across the module — successive calls (even in the same run)
      // land on different connections. OmniRoute does NOT fan out when the request is
      // pinned; one pinned request = one upstream key = one proxy = zero burst-flag risk.
      if (pool.length > 0) {
        const pickedId = pool[__speechRotIdx % pool.length];
        __speechRotIdx++;
        headers["x-omniroute-connection"] = pickedId;
      }
      const res = await fetch(`${baseUrl.replace(/\/$/, "")}/v1/audio/speech`, {
        method: "POST",
        headers,
        // language: OmniRoute forwards it to ElevenLabs; "ar" makes Arabic sound Arabic, not Latin-accented.
        body: JSON.stringify({ model: `elevenlabs/${model}`, input, voice, ...(language ? { language } : {}) }),
        signal: AbortSignal.timeout(120_000),
      });
      if (res.ok) return Buffer.from(await res.arrayBuffer());
      const body = await res.text();
      verdict = classifyTtsError(res.status, body);
      lastCode = verdict.code;
      if (verdict.code === "ELEVEN_QUOTA") {
        stats.quotaFailures++;
        lastError = "ElevenLabs quota exceeded on the key OmniRoute picked";
      } else {
        lastError = `OmniRoute returned HTTP ${res.status}`;
      }
      if (!verdict.retry) {
        const err = new Error(`${verdict.code}: ${verdict.reason}`);
        err.code = verdict.code;
        throw err;
      }
    } catch (e) {
      // Non-retry verdicts (any code) escape the loop immediately.
      if (verdict && !verdict.retry) throw e;
      // Network error or body-read failure: no verdict was produced.
      if (!verdict) {
        lastCode = "ELEVEN_TRANSIENT";
        lastError = "OmniRoute request failed";
      }
    }
    stats.retries++;
    if (attempt < ATTEMPTS) {
      const delayMs = verdict && "delayMs" in verdict ? verdict.delayMs : retryDelayMs * attempt;
      await waitFn(delayMs);
    }
  }
  const err = new Error(lastError);
  err.code = lastCode;
  throw err;
}

// Randy's own paid ElevenLabs account, called directly (not through OmniRoute). Only this premium key may
// go straight to api.elevenlabs.io: free keys get locked for "unusual activity" from server IPs.
export const ELEVENLABS_URL = "https://api.elevenlabs.io";
export const PREMIUM_ATTEMPTS = 3;

// language_code is refused by models that can't force a language (eleven_multilingual_v2 among them).
export function supportsLanguageCode(model) {
  return /v3|v2_5|flash|turbo/i.test(model ?? "");
}

export async function speakElevenLabs({ apiKey, baseUrl = ELEVENLABS_URL, model, voice, input, language, pronunciation, retryDelayMs, stats, _sleep }) {
  if (language !== "ar") assertTtsReady(input, pronunciation);
  const waitFn = typeof _sleep === "function" ? _sleep : sleep;
  const url = `${baseUrl.replace(/\/$/, "")}/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`;
  let lastError = "ElevenLabs premium request failed";
  let lastCode = "ELEVEN_TRANSIENT";
  for (let attempt = 1; attempt <= PREMIUM_ATTEMPTS; attempt++) {
    let res;
    try {
      res = await fetch(url, {
        method: "POST",
        headers: { "xi-api-key": apiKey, "content-type": "application/json", accept: "audio/mpeg" },
        body: JSON.stringify({ text: input, model_id: model, ...(language && supportsLanguageCode(model) ? { language_code: language } : {}) }),
        signal: AbortSignal.timeout(120_000),
      });
    } catch {
      res = null;
    }
    if (res?.ok) return Buffer.from(await res.arrayBuffer());
    if (res) {
      const body = await res.text().catch(() => "");
      const verdict = classifyTtsError(res.status, body);
      lastCode = verdict.code;
      if (verdict.code === "ELEVEN_QUOTA" || res.status === 402) {
        stats.quotaFailures++;
        lastError = `ElevenLabs premium account is out of credits (HTTP ${res.status})`;
        lastCode = "ELEVEN_QUOTA";
        break; // one paid account: waiting won't bring credits back
      }
      if (res.status === 401 || res.status === 400 || res.status === 404 || res.status === 422 || !verdict.retry) {
        // Bad key, bad voice or bad request: the same request fails again.
        lastError = `ElevenLabs premium returned HTTP ${res.status}: ${body.replace(/\s+/g, " ").slice(0, 160)}`;
        break;
      }
      lastError = `ElevenLabs premium returned HTTP ${res.status}`;
    }
    stats.retries++;
    if (attempt < PREMIUM_ATTEMPTS) await waitFn(retryDelayMs * attempt);
  }
  const err = new Error(lastError);
  err.code = lastCode;
  throw err;
}

export function speakEdge({ voice, input, file, pronunciation }) {
  assertTtsReady(input, pronunciation);
  execFileSync("edge-tts", ["--voice", voice, "--text", input, "--write-media", file], { stdio: ["ignore", "ignore", "pipe"] });
}

export function pausesIn(file) {
  const result = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-af", "silencedetect=noise=-35dB:d=0.08", "-f", "null", "-"], { encoding: "utf8" });
  return parseSilences(result.stderr);
}

// Trims the silence each clip carries at both ends, so gaps between sentences stay even.
export function normalizeClip(input, output, speed) {
  const trim = "silenceremove=start_periods=1:start_threshold=-50dB";
  const tempo = speed === 1 ? "" : `,atempo=${speed}`;
  ffmpeg("-i", input, "-af", `${trim},areverse,${trim},areverse${tempo}`, "-ar", String(SAMPLE_RATE), "-ac", "1", output);
}

export function buildTrack(clips, gapSeconds, outFile, workDir) {
  const silence = path.join(workDir, "gap.wav");
  ffmpeg("-f", "lavfi", "-i", `anullsrc=r=${SAMPLE_RATE}:cl=mono`, "-t", String(gapSeconds), silence);
  const list = clips.flatMap((clip, i) => (i === 0 ? [clip] : [silence, clip])).map((f) => `file '${f}'`).join("\n");
  const listFile = path.join(workDir, "list.txt");
  fs.writeFileSync(listFile, list);
  ffmpeg("-f", "concat", "-safe", "0", "-i", listFile, "-c:a", "libmp3lame", "-b:a", "128k", outFile);
}

// Per-channel voice character presets applied after STT timing so caption sync stays untouched.
export const VOICE_POST_PROCESS_PRESETS = {
  none: null,
  "casual-youtube-mic": {
    voiceFilter: "aresample=44100,asetrate=47814,aresample=44100,atempo=0.9223,highpass=f=90,lowpass=f=10500,lowshelf=f=200:g=2.5,equalizer=f=1400:width_type=q:w=1.5:g=2.5,equalizer=f=4200:width_type=q:w=1.4:g=-4.5,highshelf=f=6000:g=-5,aecho=0.85:0.85:14|28:0.18|0.10,acompressor=threshold=-20dB:ratio=3:attack=6:release=100:makeup=2,asoftclip=type=tanh",
    noiseAmp: 0.003,
    noiseFilter: "highpass=f=120,lowpass=f=3800",
  },
  "deep-narrator": {
    voiceFilter: "aresample=44100,asetrate=39289,aresample=44100,atempo=1.1225,highpass=f=65,lowpass=f=8000,lowshelf=f=140:g=5,equalizer=f=350:width_type=q:w=1.2:g=-3,equalizer=f=3000:width_type=q:w=1.2:g=-4,highshelf=f=4500:g=-5,aecho=0.85:0.85:22|42:0.16|0.09,acompressor=threshold=-18dB:ratio=4:attack=10:release=140:makeup=2.5,asoftclip=type=tanh",
    noiseAmp: 0.0022,
    noiseFilter: "highpass=f=120,lowpass=f=3200",
  },
  "sm7b-studio-room": {
    voiceFilter: "aresample=44100,asetrate=41147,aresample=44100,atempo=1.0718,highpass=f=80,lowpass=f=9500,lowshelf=f=150:g=4,equalizer=f=320:width_type=q:w=1.4:g=-3.5,equalizer=f=2800:width_type=q:w=1.2:g=-3,equalizer=f=5500:width_type=q:w=1.5:g=-4,aecho=0.85:0.85:18|34:0.14|0.08,acompressor=threshold=-20dB:ratio=3.5:attack=8:release=120:makeup=2,asoftclip=type=tanh",
    noiseAmp: 0.0025,
    noiseFilter: "highpass=f=120,lowpass=f=3500",
  },
};

export function applyVoicePostProcess(inputFile, outputFile, presetName = "none") {
  const name = presetName || "none";
  if (!(name in VOICE_POST_PROCESS_PRESETS)) {
    throw new Error(`unknown voice post-process preset "${name}", choose one of: ${Object.keys(VOICE_POST_PROCESS_PRESETS).join(", ")}`);
  }
  const preset = VOICE_POST_PROCESS_PRESETS[name];
  if (!preset) {
    if (inputFile !== outputFile) fs.copyFileSync(inputFile, outputFile);
    return;
  }
  const noiseDur = Math.ceil(durationOf(inputFile)) + 2;
  const dest = inputFile === outputFile ? `${outputFile}.post.mp3` : outputFile;
  ffmpeg(
    "-i", inputFile,
    "-f", "lavfi", "-t", String(noiseDur), "-i", `anoisesrc=color=pink:r=${SAMPLE_RATE}:a=${preset.noiseAmp}`,
    "-filter_complex", `[0:a]${preset.voiceFilter}[v];[1:a]${preset.noiseFilter}[n];[v][n]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=7`,
    "-ar", String(SAMPLE_RATE), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "128k", dest,
  );
  if (dest !== outputFile) fs.renameSync(dest, outputFile);
}
