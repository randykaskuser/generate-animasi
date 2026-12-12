#!/usr/bin/env node
// Turns script text into the text a TTS engine receives. Captions keep the script's own words; only the
// TTS input changes.
//
// Why: on 3 Dec 2026, "bosnya ngumumin PHK" went to eleven_v3 as raw text. The model read the acronym
// with English letter names ("pi-eich-key") in an Indonesian video. On an Indonesian channel, every
// all-caps acronym is now rewritten into Indonesian letter names before any request: PHK -> "pe-ha-ka".
// Hyphens keep the letters together as one spoken word. Bare spaces can read as three separate words,
// with a pause after each one.
//
// Order of rules for one word:
//   1. A project override from the script: an inline `PHK [Phonetic: pe-ha-ka]`, or a glossary line
//      ``- PHK: `[Phonetic: pe-ha-ka]` `` (the template form).
//   2. ID_ACRONYMS: words said whole (left as written) and words with their own spelling ("OK" -> "oke").
//   3. Any other all-caps word of 2-5 letters is spelled with Indonesian letter names.
// An all-caps word of 6+ letters is left alone. Long ones are usually said as words, or written in caps
// for emphasis. The guard (assertTtsReady) then refuses the text until the word gets an override.
//
// The CLI prints the TTS-ready text of a project. The hand-run ElevenLabs CLI path must send this output,
// never the raw script:
//   node motion-video-plugin/scripts/tts-text.mjs output/<channel>/<slug> [--json] [--v3 on|off] [--language id|en]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

export const ID_LETTERS = {
  A: "a", B: "be", C: "ce", D: "de", E: "e", F: "ef", G: "ge", H: "ha", I: "i", J: "je", K: "ka", L: "el", M: "em",
  N: "en", O: "o", P: "pe", Q: "ki", R: "er", S: "es", T: "te", U: "u", V: "ve", W: "we", X: "eks", Y: "ye", Z: "zet",
};

// What the TTS engine receives for each acronym. A word mapped to itself is said whole (and allowed by the guard).
export const ID_ACRONYMS = {
  // Said as words.
  ASEAN: "ASEAN", NASA: "NASA", COVID: "COVID", NATO: "NATO", UNESCO: "UNESCO", UNICEF: "UNICEF", JAMA: "JAMA",
  // Said as words, with their own spelling.
  OK: "oke", TV: "tivi", IQ: "ai-kyu", MIT: "em-ai-ti", AC: "a-se",
  // Islamic honorifics and references (e.g. in history narration): kept as written, as before this rule.
  AS: "AS", SAW: "SAW", SWT: "SWT", RA: "RA", QS: "QS",
};

export const MAX_SPELLED_LETTERS = 5;
export const LANGUAGES = ["id", "en"];

const TAG = /\[[^\]]*\]/g;
const PHONETIC_TAG = /\s*\[Phonetic:[^\]]*\]/gi;
const WORD = /\p{L}+/gu;
const ALL_CAPS = /^\p{Lu}{2,}$/u;
const CAPS_RUN = /\p{Lu}{2,}/u;
const DEFAULTS_FILE = fileURLToPath(new URL("../style-library/channel-defaults.json", import.meta.url));

export function spellIndonesian(word) {
  return [...word].map((ch) => ID_LETTERS[ch]).join("-");
}

// The language of a channel in channel-defaults.json. A channel with no entry is Indonesian: the whole
// pipeline is (Edge voice id-ID, whisper --language id).
export function channelLanguage(slug, channels) {
  if (!channels) channels = JSON.parse(fs.readFileSync(DEFAULTS_FILE, "utf8")).channels;
  return channels[slug]?.language ?? "id";
}

// Glossary lines anywhere in the script: - PHK: `[Phonetic: pe-ha-ka]` (quotes, bold and backticks allowed).
export function phoneticOverrides(markdown = "") {
  const overrides = {};
  for (const line of markdown.split("\n")) {
    const m = line.match(/^\s*[-*]\s*[*"“'`]*([^:*"”`[\]]+?)[*"”'`]*\s*:\s*`?\[Phonetic:\s*([^\]]+?)\s*\]`?\s*$/i);
    if (m) overrides[m[1].trim()] = m[2].trim();
  }
  return overrides;
}

export function pronunciationRules(markdown, { language = "id" } = {}) {
  if (!LANGUAGES.includes(language)) throw new Error(`unknown TTS language "${language}", choose one of: ${LANGUAGES.join(", ")}`);
  return { language, overrides: phoneticOverrides(markdown) };
}

// Inline tags removed together with the space before them, so "PHK [Phonetic: x]." gives the caption "PHK.".
export function removePhoneticTags(text) {
  return text.replace(PHONETIC_TAG, "");
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function rewriteWord(word, { language, overrides }) {
  if (Object.hasOwn(overrides, word)) return overrides[word];
  if (language !== "id" || !ALL_CAPS.test(word)) return word;
  if (Object.hasOwn(ID_ACRONYMS, word)) return ID_ACRONYMS[word];
  if (word.length <= MAX_SPELLED_LETTERS && [...word].every((ch) => ID_LETTERS[ch])) return spellIndonesian(word);
  return word;
}

// Rewrites the words outside [tags]; v3 audio tags pass through untouched.
function rewriteOutsideTags(text, rules) {
  let out = "";
  let last = 0;
  for (const tag of text.matchAll(TAG)) {
    out += text.slice(last, tag.index).replace(WORD, (w) => rewriteWord(w, rules));
    out += tag[0];
    last = tag.index + tag[0].length;
  }
  return out + text.slice(last).replace(WORD, (w) => rewriteWord(w, rules));
}

const NO_RULES = { language: "id", overrides: {} };

export function prepareTtsText(text, rules = NO_RULES) {
  const { language = "id", overrides = {} } = rules;
  // Inline overrides first: the word right before the tag is replaced by the tag's spelling.
  let s = text.replace(/([\p{L}\p{N}'’-]+)\s*\[Phonetic:\s*([^\]]*?)\s*\]/giu, (_, _word, spelling) => `\u0000${spelling}\u0001`);
  // Glossary terms of more than one word (or with punctuation) are replaced as phrases.
  const single = {};
  for (const [term, spelling] of Object.entries(overrides)) {
    if (/^\p{L}+$/u.test(term)) single[term] = spelling;
    else s = s.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escape(term)}(?![\\p{L}\\p{N}])`, "gu"), `\u0000${spelling}\u0001`);
  }
  // A tag with no word before it says nothing; it must not reach the voice as an audio tag.
  s = s.replace(PHONETIC_TAG, "");
  // Spellings already chosen are not rewritten again.
  return s
    .split(/(\u0000[^\u0001]*\u0001)/)
    .map((part) => (part.startsWith("\u0000") ? part.slice(1, -1) : rewriteOutsideTags(part, { language, overrides: single })))
    .join("");
}

// Words the guard allows in caps: ones said whole in ID_ACRONYMS, and project overrides that keep the word.
function keptWord(word, overrides) {
  return ID_ACRONYMS[word] === word || overrides[word] === word;
}

/** All-caps runs (2+ letters) still in the text, outside [tags], that no rule allows. */
export function unspokenAcronyms(text, rules = NO_RULES) {
  const { language = "id", overrides = {} } = rules;
  if (language !== "id") return [];
  const bad = new Set();
  for (const w of text.replace(TAG, " ").match(WORD) ?? []) {
    if (CAPS_RUN.test(w) && !keptWord(w, overrides)) bad.add(w);
  }
  return [...bad];
}

/** Throws before any request when the final TTS text still holds an acronym the voice would read in English. */
export function assertTtsReady(text, rules = NO_RULES) {
  const bad = unspokenAcronyms(text, rules);
  if (!bad.length) return text;
  const err = new Error(
    `TTS text still has all-caps words the voice would spell in English: ${bad.join(", ")}. ` +
      "Add a glossary line to .motion/script.md (- WORD: `[Phonetic: spelling]`, or the word itself to say it whole), " +
      "or add it to ID_ACRONYMS in motion-video-plugin/scripts/tts-text.mjs. Nothing was sent.",
  );
  err.code = "TTS_UNSPOKEN_ACRONYM";
  throw err;
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      channel: { type: "string" },
      v3: { type: "string" },
      language: { type: "string" },
      json: { type: "boolean", default: false },
    },
  });
  const project = path.resolve(positionals[0] ?? ".");
  const scriptFile = path.join(project, ".motion", "script.md");
  if (!fs.existsSync(scriptFile)) throw new Error(`no script at ${scriptFile}`);
  if (values.v3 !== undefined && !["on", "off"].includes(values.v3)) throw new Error("--v3 must be on or off");
  // Same channel, voice and text selection as generate-omniroute-tts.mjs.
  const { channelVoice, buildTtsRequests } = await import("./generate-omniroute-tts.mjs");
  const channel = values.channel ?? path.basename(path.dirname(project));
  const cfg = channelVoice({ channel, v3: values.v3 });
  const markdown = fs.readFileSync(scriptFile, "utf8");
  const rules = pronunciationRules(markdown, { language: values.language ?? channelLanguage(channel) });
  const { mode, requests } = buildTtsRequests({ markdown, cfg, rules });
  if (values.json) {
    console.log(JSON.stringify({ channel, language: rules.language, mode, requests: requests.map(({ voiceId, lang, input }) => ({ voiceId, lang, input })) }, null, 2));
    return;
  }
  if (requests.length > 1) {
    console.error(`${requests.length} requests (one per voice or Arabic run, in order): ${requests.map((r, i) => `#${i + 1} ${r.voiceId ?? "narrator"}${r.lang ? ` ${r.lang}` : ""}`).join(", ")}. Send each block separately.`);
  }
  console.log(requests.map((r) => r.input).join("\n\n"));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(`tts-text: ${e.message}`);
    process.exit(1);
  });
}
