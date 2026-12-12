import test from "node:test";
import assert from "node:assert/strict";
import { resolveVoice, parseVoiceScript, stripTags, scriptWords, groupRequests, narratorWpmFromWords, tempoFactor, scaleWords } from "../scripts/v3-voice.mjs";

const channel = (enabled) => ({
  voice: {
    default: { model: "eleven_multilingual_v2", narrator: "brian", speed: 1.15 },
    v3: { enabled, model: "eleven_v3", narrator: "callum", targetWpm: 160 },
    voices: { brian: "nPczCjzI2devNBz1zQrb", callum: "N2lVS1w4EtoT3dr4eOWO", eric: "cjVigY5qzO86Huf0OWal", harry: "SOYHLrjzK2X1ezoPC6cr" },
  },
});

test("flag off gives today's default: Brian, v2, speed 1.15", () => {
  const v = resolveVoice(channel(false));
  assert.equal(v.v3, false);
  assert.deepEqual(v.narrator, { name: "brian", id: "nPczCjzI2devNBz1zQrb" });
  assert.equal(v.model, "eleven_multilingual_v2");
  assert.equal(v.speed, 1.15);
});

test("flag on gives the v3 narrator and target tempo", () => {
  const v = resolveVoice(channel(true));
  assert.equal(v.v3, true);
  assert.deepEqual(v.narrator, { name: "callum", id: "N2lVS1w4EtoT3dr4eOWO" });
  assert.equal(v.model, "eleven_v3");
  assert.equal(v.targetWpm, 160);
});

test("overrides win over config, and Brian works on v3", () => {
  assert.equal(resolveVoice(channel(false), { v3: true }).v3, true);
  assert.equal(resolveVoice(channel(true), { v3: false }).narrator.name, "brian");
  assert.equal(resolveVoice(channel(true), { narrator: "harry" }).narrator.id, "SOYHLrjzK2X1ezoPC6cr");
  assert.equal(resolveVoice(channel(true), { narrator: "brian" }).narrator.id, "nPczCjzI2devNBz1zQrb");
});

test("unknown narrator and missing blocks are errors", () => {
  assert.throws(() => resolveVoice(channel(true), { narrator: "zed" }), /unknown narrator "zed", choose one of: brian, callum, eric, harry/);
  assert.throws(() => resolveVoice({}), /no voice block/);
  assert.throws(() => resolveVoice({ voice: { voices: {} } }, { v3: true }), /no voice\.v3 block/);
});

const md = (body) => `# Script\n## 3. Narasi Utuh (Clean TTS Text)\nx\n## 3a. Naskah Suara v3\n${body}\n## 4. Beat Sheet\ny`;

test("parseVoiceScript reads mode, cast and speaker lines", () => {
  const s = parseVoiceScript(md("voiceMode: cast\ncast: IPAR=Liam, mertua=laura\n\nNARATOR: [curious] Satu dua.\nIPAR: [laughs] Tiga!\nMERTUA: Empat?"));
  assert.equal(s.mode, "cast");
  assert.deepEqual(s.cast, { IPAR: "liam", MERTUA: "laura" });
  assert.deepEqual(s.lines, [
    { speaker: "NARATOR", text: "[curious] Satu dua." },
    { speaker: "IPAR", text: "[laughs] Tiga!" },
    { speaker: "MERTUA", text: "Empat?" },
  ]);
});

test("parseVoiceScript solo mode needs no cast line", () => {
  const s = parseVoiceScript(md("voiceMode: solo\nNARATOR: Satu.\nIPAR: [mocking] Dua."));
  assert.equal(s.mode, "solo");
  assert.deepEqual(s.cast, {});
  assert.equal(s.lines.length, 2);
});

test("parseVoiceScript rejects missing section, mode, unmapped cast speaker and stray text", () => {
  assert.throws(() => parseVoiceScript("no section"), /3a\. Naskah Suara v3/);
  assert.throws(() => parseVoiceScript(md("NARATOR: Satu.")), /no voiceMode/);
  assert.throws(() => parseVoiceScript(md("voiceMode: solo")), /no lines/);
  assert.throws(() => parseVoiceScript(md("voiceMode: cast\nNARATOR: Satu.\nIPAR: Dua.")), /speaker IPAR has no voice/);
  assert.throws(() => parseVoiceScript(md("voiceMode: solo\nNARATOR: Satu.\ncatatan bebas")), /Unreadable line/);
});

test("stripTags removes audio tags and extra spaces", () => {
  assert.equal(stripTags("[laughs]  Bayar [teasing] tiket!"), "Bayar tiket!");
  assert.equal(stripTags("[laughs]"), "");
});

test("scriptWords lists tag-free words with their speaker", () => {
  assert.deepEqual(scriptWords([{ speaker: "NARATOR", text: "[curious] Satu dua." }, { speaker: "IPAR", text: "[laughs] Tiga!" }]), [
    { text: "Satu", speaker: "NARATOR" },
    { text: "dua.", speaker: "NARATOR" },
    { text: "Tiga!", speaker: "IPAR" },
  ]);
});

test("groupRequests merges consecutive lines with the same voice", () => {
  const lines = [
    { speaker: "NARATOR", text: "A." },
    { speaker: "NARATOR", text: "B." },
    { speaker: "IPAR", text: "[x] C!" },
    { speaker: "NARATOR", text: "D." },
  ];
  const solo = groupRequests(lines, () => "N");
  assert.deepEqual(solo, [{ voiceId: "N", input: "A. B. [x] C! D.", speakers: ["NARATOR", "NARATOR", "IPAR", "NARATOR"] }]);
  const cast = groupRequests(lines, (s) => (s === "NARATOR" ? "N" : "L"));
  assert.deepEqual(cast.map((g) => [g.voiceId, g.input]), [["N", "A. B."], ["L", "[x] C!"], ["N", "D."]]);
  assert.equal(groupRequests(lines, () => "N", 4).length, 4);
});

test("narratorWpmFromWords leaves out time spent on character lines", () => {
  const words = [
    { text: "a", start: 0, end: 0.5 },
    { text: "b", start: 0.5, end: 1 },
    { text: "x", start: 1, end: 2 },
    { text: "y", start: 2, end: 3 },
    { text: "c", start: 3, end: 3.5 },
  ];
  // Track 4 s, character run 1-3 s, so narrator time is 2 s for 3 words: 90 wpm.
  assert.equal(narratorWpmFromWords(words, ["NARATOR", "NARATOR", "IPAR", "IPAR", "NARATOR"], 4), 90);
  assert.throws(() => narratorWpmFromWords(words, Array(5).fill("IPAR"), 4), /no narrator speech/);
});

test("tempoFactor reaches the target and clamps extremes", () => {
  assert.deepEqual(tempoFactor(128, 160), { factor: 1.25, clamped: false });
  assert.deepEqual(tempoFactor(50, 160), { factor: 1.8, clamped: true });
  assert.deepEqual(tempoFactor(400, 160), { factor: 0.8, clamped: true });
});

test("scaleWords divides times by the factor", () => {
  assert.deepEqual(scaleWords([{ text: "a", start: 1.25, end: 2.5 }], 1.25), [{ text: "a", start: 1, end: 2 }]);
});

test("groupRequests gives each Arabic run its own request with lang ar", () => {
  const lines = [
    { speaker: "NARATOR", text: "[calm] Beliau berkata, [reverent] غَارَتْ أُمُّكُمْ. Ibu kalian cemburu." },
    { speaker: "NARATOR", text: "Lalu beliau pergi." },
  ];
  const g = groupRequests(lines, () => "N");
  assert.deepEqual(g.map((x) => [x.lang ?? null, x.input]), [
    [null, "[calm] Beliau berkata,"],
    ["ar", "[reverent] غَارَتْ أُمُّكُمْ."],
    [null, "Ibu kalian cemburu. Lalu beliau pergi."],
  ]);
});

test("parseVoiceScript stops at a ### sub-heading inside section 3a", () => {
  const s = parseVoiceScript("## 3a. Naskah Suara v3\nvoiceMode: solo\nNARATOR: Satu dua.\n\n### Catatan produksi suara\n- Brian, pelan.\n\n## 4. Beat Sheet\nx");
  assert.deepEqual(s.lines.map((l) => l.text), ["Satu dua."]);
});
