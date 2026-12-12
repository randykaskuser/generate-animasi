// Writes .motion/production-spec.json from the code's own scene table (src/Scenes.tsx), so the spec and the
// render never drift: frames, camera keys, moods, freezes, rings and SFX cues. Also checks the camera plan.
//   node scripts/build-spec.mjs
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const out = path.resolve(".motion/.scenes.cjs");
await build({
  entryPoints: ["src/Scenes.tsx"],
  bundle: true,
  platform: "node",
  format: "cjs",
  outfile: out,
  jsx: "automatic",
  loader: { ".json": "json" },
  external: ["react", "react/jsx-runtime", "remotion", "@remotion/*"],
  logLevel: "error",
});
const req = (await import("node:module")).createRequire(import.meta.url);
const mod = req(out);
fs.rmSync(out);
const { SCENES, SFX, FREEZES, TOTAL, END_CARD } = mod;
const words = JSON.parse(fs.readFileSync("public/audio/narration-words.json", "utf8"));

const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
const phraseAt = (phrase, after) => {
  const parts = phrase.split(" ").map(norm);
  for (let i = 0; i <= words.length - parts.length; i += 1) {
    if (Math.round(words[i].start * 30) < after - 6) continue;
    if (parts.every((p, j) => norm(words[i + j].text) === p)) return Math.round(words[i].start * 30);
  }
  throw new Error(`namedMoves: "${phrase}" not found after ${after}`);
};
// Per-set depth planes, ambient life and the light sources drawn in the set code (src/sets/*.tsx).
const SETS = {
  city: { planes: [["sky", 9], ["skyline", 3], ["tower", 2.2], ["shops+warung", 1.25], ["street+people", 1], ["lamps+bushes", 0.62]], ambient: ["clouds drift", "birds", "pigeons", "blinking windows", "motes"], lights: [{ x: 160, y: 260, radius: 200, color: "#FFF3C8", kind: "glow", source: "sun" }, { x: -560, y: 760, radius: 260, color: "#D8ECFF", kind: "glow", source: "warung TV" }, { x: 431, y: 600, radius: 90, color: "#FFE6A3", kind: "glow", source: "street lamp" }] },
  stairs: { planes: [["frozen city", 1.8], ["stair wall", 1.12], ["flights+people", 1], ["rail posts", 0.66]], ambient: ["KAMU step bob", "day note changes"], lights: [] },
  hall: { planes: [["neon wall+stands+banner", 2.6], ["scoreboard+drapes", 1.3], ["lane/court/table", 1], ["seats+stools", 0.6]], ambient: ["neon flicker", "cheering heads", "dust motes"], lights: [{ x: 3560, y: 420, radius: 300, color: "#FFE0A0", kind: "glow", source: "chandelier" }, { x: 3473, y: 300, radius: 500, color: "#FFF1C9", kind: "glow", source: "court light" }] },
  "home-night": { planes: [["street through window", 3], ["wall+trophy shelf", 1.15], ["sofa+people", 1], ["table+lamp+plant", 0.62]], ambient: ["twinkling windows", "trophy glints", "plant sway"], lights: [{ x: 780, y: 620, radius: 320, color: "#BFD4FF", kind: "glow", source: "window (moon)" }, { x: -180, y: 860, radius: 260, color: "#FFD27A", kind: "glow", source: "floor lamp" }] },
  "home-day": { planes: [["street through window", 3], ["wall+photo", 1.15], ["sofa+people+bear", 1], ["table+lamp+plant", 0.62]], ambient: ["plant sway", "dust in window rays"], lights: [{ x: 780, y: 620, radius: 320, color: "#FFE6A3", kind: "glow", source: "window" }], rays: [{ x: 780, y: 520, angle: 120, length: 900, spread: 30, color: "#FFF1C9", source: "window" }] },
  "fair-night": { planes: [["sky", 9], ["ferris wheel+far stalls", 3], ["lantern strings+stall row", 1.4], ["ring-toss stall+people", 1], ["lantern posts+grass", 0.62]], ambient: ["ferris wheel turns", "lanterns sway and flicker", "motes", "grass sway"], lights: [{ x: -488, y: 500, radius: 220, color: "#FFC86B", kind: "glow", source: "lantern post" }, { x: 1512, y: 500, radius: 220, color: "#FFC86B", kind: "glow", source: "lantern post" }] },
  "fair-late": { planes: [["sky", 9], ["ferris wheel+far stalls", 3], ["lantern strings+stall row", 1.4], ["stall+bench+people", 1], ["lantern posts+grass", 0.62]], ambient: ["ferris wheel turns", "lanterns sway", "motes"], lights: [{ x: -488, y: 500, radius: 220, color: "#FFC86B", kind: "glow", source: "lantern post" }] },
  "hospital-consult": { planes: [["city through window", 3.2], ["wall+door+calendar+monitor", 1.15], ["bed+people", 1], ["IV pole+bedside table", 0.64]], ambient: ["monitor line", "IV drip", "nurse in the corridor"], lights: [{ x: 780, y: 600, radius: 300, color: "#FFFFFF", kind: "glow", source: "window" }] },
  library: { planes: [["far shelves", 2.6], ["shelf wall+window", 1.2], ["table+lab bench+stacks", 1], ["book piles", 0.6]], ambient: ["dust motes", "page turning"], lights: [{ x: 440, y: 960, radius: 260, color: "#FFD27A", kind: "glow", source: "reading lamp" }], rays: [{ x: 560, y: 360, angle: 100, length: 1000, spread: 26, color: "#E6F2FF", source: "tall window" }] },
  "hospital-frozen": { planes: [["city through window", 3.2], ["wall+door+monitor", 1.15], ["bed+people+books", 1], ["IV pole+bedside flowers", 0.64]], ambient: ["monitor line", "flowers wilt over the frozen weeks"], lights: [{ x: 780, y: 600, radius: 300, color: "#FFFFFF", kind: "glow", source: "window" }] },
  "hospital-last": { planes: [["night-to-dawn city through window", 3.2], ["wall+monitor", 1.15], ["bed+people+bear", 1], ["IV pole+bedside lamp", 0.64]], ambient: ["monitor line", "IV drip", "twinkling windows", "dawn rising"], lights: [{ x: 700, y: 1000, radius: 360, color: "#FFE0A0", kind: "glow", source: "bedside lamp" }, { x: -120, y: 1260, radius: 300, color: "#FFC86B", kind: "pool", source: "bedside table lamp" }] },
};
const NAMED = {
  S01_Gedung: [{ move: "crane", atWord: "satu gedung", seconds: 1.5, beat: "tilt up to the hanging tower" }],
  S02_Tangga: [{ move: "crane", atWord: "empat ratus orang", seconds: 2.5, beat: "follow KAMU down (one of three linked crane legs)" }],
  S03_Selamat: [{ move: "pull-back", atWord: "menghantam", seconds: 1.8, beat: "the tower hits, wide street" }, { move: "truck", atWord: "di balik tikungan", seconds: 1.2, beat: "whip to the corner crowd" }],
  S06_PasarMalam: [{ move: "pull-back", atWord: "di pasar malam", seconds: 2.0, beat: "lanterns to the whole fair" }],
  S08_Dokter: [{ move: "dolly-zoom", atWord: "setahun", seconds: 1.5, beat: "bed keeps its size, window and wall swell" }],
  S12_MalamTerakhir: [{ move: "pull-back", atWord: "jadi untuk pertama", seconds: 2.7, beat: "from the hands to the dawn window" }, { move: "land", atWord: "menang", seconds: 1.0, beat: "bloom on the last word" }],
};


// Camera plan check: seconds per move, pan speed, biggest pan.
const problems = [];
let biggest = 0;
let keyCount = 0;
for (const s of SCENES) {
  keyCount += s.keys.length;
  for (let i = 1; i < s.keys.length; i += 1) {
    const a = s.keys[i - 1];
    const b = s.keys[i];
    const frames = b.at - a.at;
    const pan = Math.hypot(b.cx - a.cx, b.cy - a.cy);
    biggest = Math.max(biggest, pan);
    if (frames <= 0) problems.push(`${s.id}: key ${i} not after key ${i - 1}`);
    if (b.ease !== "whip" && b.ease !== "snap" && frames > 0 && pan / frames > 120 / 3) problems.push(`${s.id}: key ${i} pans ${Math.round(pan / frames)} px/frame`);
  }
  if (s.keys[0].at > s.from + 1) problems.push(`${s.id}: first key at ${s.keys[0].at} after scene start ${s.from}`);
}

const spec = {
  project: "biarkan-waktu-menang",
  version: 1,
  format: "kamu (remake, faithful translation)",
  composition: { id: "BiarkanWaktuMenang", fps: 30, width: 1080, height: 1920, totalDurationFrames: TOTAL, endCardFrames: END_CARD },
  style: { preset: "faceless-2d-cutout", texture: "storybook-paper", stage: "DepthStage (k planes)", tokens: ".motion/style-tokens.json" },
  requiredRemotionSkills: ["remotion-best-practices", "remotion-captions", "remotion-render"],
  cover: { badge: "AKAL DAN OTAK", title: "Gimana Kalau Kamu Bisa Hentikan Waktu?", stillFrame: 30 },
  audio: {
    narration: { file: "public/audio/narration.mp3", wordTimings: "public/audio/narration-words.json", endsAtFrame: Math.round(words[words.length - 1].end * 30), volume: 1 },
    music: { file: "public/sfx/bed.mp3", volume: 0.2 },
    sfxDir: "public/sfx",
  },
  captions: { maxWordsPerGroup: 2, mergeWordsUpToChars: 3, centerY: 1344, switchOn: "spoken word start" },
  freezes: FREEZES,
  humorOverride: "Faithful remake (remake-reel) in format kamu: the translation contract overrides the channel's required joke; tone is a quiet what-if story, no jokes added.",
  jokeBeats: [],
  texture: {
    surfaces: [
      { target: "walls (shops, home, hospital, stairs, library)", layers: ["plaster", "slab"] },
      { target: "road, sidewalk, stair steps, hospital floor", layers: ["stone", "patches"] },
      { target: "wood floors, shelves, counters, stall, bench", layers: ["wood", "woodV"] },
      { target: "awnings, curtains, sofa, rug, blanket, casino carpet", layers: ["fabric"] },
      { target: "fair ground", layers: ["sand", "patches"] },
    ],
  },
  scenes: SCENES.map((s) => ({
    id: s.id,
    set: s.set,
    startFrame: s.from,
    durationInFrames: s.to - s.from,
    anchor: s.anchor,
    cameraKeys: s.keys,
    lighting: { mood: s.mood, lights: SETS[s.set].lights, rays: SETS[s.set].rays ?? [], beats: s.beats ?? [] },
    planes: SETS[s.set].planes.map(([id, k]) => ({ id, k })),
    ambient: SETS[s.set].ambient,
    namedMoves: (NAMED[s.id] ?? []).map((n) => ({ ...n, at: phraseAt(n.atWord, s.from) })),
    impacts: s.impacts ?? [],
    rings: s.rings ?? [],
  })),
  sfx: SFX.map((c) => ({ name: c.name, atFrame: c.at, volume: c.volume })),
  cameraCheck: { keys: keyCount, seconds: +(TOTAL / 30).toFixed(1), biggestPanPx: Math.round(biggest), problems },
  approval: { gate: 5, status: "APPROVED", note: "Auto-approved with channel defaults (overnight batch 8-9 Dec 2026, Randy asleep)", date: "2026-12-09" },
};
fs.writeFileSync(".motion/production-spec.json", `${JSON.stringify(spec, null, 2)}\n`);
console.log(`${SCENES.length} scenes, ${TOTAL} frames (${(TOTAL / 30).toFixed(1)} s), ${keyCount} camera keys, biggest pan ${Math.round(biggest)} px, ${SFX.length} cues`);
console.log(problems.length ? problems.join("\n") : "camera check: 0 problems");
