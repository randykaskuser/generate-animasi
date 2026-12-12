// Pure helpers for the eleven_v3 narration path in generate-omniroute-tts.mjs. No I/O here.

export function resolveVoice(channel, { v3, narrator, postProcess } = {}) {
  const v = channel?.voice;
  if (!v) throw new Error("channel has no voice block");
  const useV3 = v3 ?? v.v3?.enabled === true;
  const mode = useV3 ? v.v3 : v.default;
  if (!mode) throw new Error(useV3 ? "channel has no voice.v3 block" : "channel has no voice.default block");
  const name = narrator ?? mode.narrator;
  const id = v.voices?.[name];
  if (!id) throw new Error(`unknown narrator "${name}", choose one of: ${Object.keys(v.voices ?? {}).join(", ")}`);
  const base = { v3: useV3, model: mode.model, narrator: { name, id }, voices: v.voices, postProcess: postProcess ?? v.postProcess ?? "none" };
  return useV3 ? { ...base, targetWpm: mode.targetWpm } : { ...base, speed: mode.speed };
}

const SECTION = "## 3a. Naskah Suara v3";

export function parseVoiceScript(markdown) {
  const after = markdown.split(SECTION)[1];
  if (after === undefined) throw new Error(`Script has no "${SECTION}" section`);
  // Any heading ends the section, so a "### notes" sub-heading under 3a is never read as voice lines.
  const body = after.split(/\n#{1,6} /)[0];
  let mode = null;
  const cast = {};
  const lines = [];
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    let m;
    if ((m = line.match(/^voiceMode:\s*(solo|cast)$/))) {
      mode = m[1];
    } else if ((m = line.match(/^cast:\s*(.+)$/))) {
      for (const pair of m[1].split(",")) {
        const [speaker, voice] = pair.split("=").map((s) => s.trim());
        cast[speaker.toUpperCase()] = voice.toLowerCase();
      }
    } else if ((m = line.match(/^([A-Z][A-Z0-9_-]*):\s*(.+)$/))) {
      lines.push({ speaker: m[1], text: m[2].trim() });
    } else {
      throw new Error(`Unreadable line in section 3a: "${line}"`);
    }
  }
  if (!mode) throw new Error("Section 3a has no voiceMode line");
  if (!lines.length) throw new Error("Section 3a has no lines");
  if (mode === "cast") {
    for (const { speaker } of lines) {
      if (speaker !== "NARATOR" && !cast[speaker]) throw new Error(`cast mode: speaker ${speaker} has no voice in the cast line`);
    }
  }
  return { mode, cast, lines };
}

const round = (n) => Math.round(n * 1000) / 1000;

// Caption text. A [Phonetic: ...] tag goes with the space before it, so "PHK [Phonetic: pe-ha-ka]." stays "PHK.".
export function stripTags(text) {
  return text.replace(/\s*\[Phonetic:[^\]]*\]/gi, "").replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
}

export function scriptWords(lines) {
  return lines.flatMap((l) => stripTags(l.text).split(" ").filter(Boolean).map((text) => ({ text, speaker: l.speaker })));
}

const AR = "\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF";
const ARABIC_RUN = new RegExp(`([${AR}][${AR}\\s.,]*[${AR}][.,]?|[${AR}][.,]?)`, "g");

// Splits a line into Latin and Arabic runs. Arabic inside an Indonesian request is read with an
// Indonesian accent, so each Arabic run is spoken as its own request with lang "ar". Tags in front
// of an Arabic run (e.g. "[reverent] ") travel with it instead of becoming an empty request.
export function splitArabicRuns(text) {
  const runs = [];
  let carry = "";
  for (const part of text.split(ARABIC_RUN)) {
    if (!part || !part.trim()) continue;
    const lang = new RegExp(`^[${AR}]`).test(part) ? "ar" : null;
    if (!lang && !stripTags(part)) { carry += part; continue; }
    const tail = lang ? "" : (part.match(/(\s*\[[^\]]*\]\s*)+$/) || [""])[0];
    runs.push({ text: `${carry}${part.slice(0, part.length - tail.length)}`.trim(), lang });
    carry = tail;
  }
  if (carry.trim() && runs.length) runs[runs.length - 1].text += ` ${carry.trim()}`;
  return runs;
}

// Consecutive lines with the same voice go in one request, so v3 keeps the delivery's context.
// Arabic runs always get a request of their own (see splitArabicRuns).
export function groupRequests(lines, voiceIdFor, limit = 4500) {
  const groups = [];
  for (const line of lines) {
    const voiceId = voiceIdFor(line.speaker);
    for (const run of splitArabicRuns(line.text)) {
      const last = groups[groups.length - 1];
      if (!run.lang && last && !last.lang && last.voiceId === voiceId && last.input.length + 1 + run.text.length <= limit) {
        last.input += ` ${run.text}`;
        last.speakers.push(line.speaker);
      } else {
        groups.push({ voiceId, input: run.text, speakers: [line.speaker], ...(run.lang ? { lang: run.lang } : {}) });
      }
    }
  }
  return groups;
}

// Acted character lines run slower, so tempo is measured on narrator words only.
export function narratorWpmFromWords(words, speakers, duration) {
  let characterTime = 0;
  let narratorWords = 0;
  let runStart = null;
  let runEnd = null;
  words.forEach((w, i) => {
    if (speakers[i] === "NARATOR") {
      narratorWords++;
      if (runStart !== null) {
        characterTime += runEnd - runStart;
        runStart = null;
      }
    } else {
      if (runStart === null) runStart = w.start;
      runEnd = w.end;
    }
  });
  if (runStart !== null) characterTime += runEnd - runStart;
  const narratorTime = duration - characterTime;
  if (!(narratorTime > 0) || !narratorWords) throw new Error("no narrator speech to measure tempo on");
  return (narratorWords / narratorTime) * 60;
}

export function tempoFactor(wpm, target, { min = 0.8, max = 1.8 } = {}) {
  const raw = target / wpm;
  const factor = Math.min(max, Math.max(min, raw));
  return { factor: round(factor), clamped: factor !== raw };
}

export function scaleWords(words, factor) {
  return words.map((w) => ({ text: w.text, start: round(w.start / factor), end: round(w.end / factor) }));
}
