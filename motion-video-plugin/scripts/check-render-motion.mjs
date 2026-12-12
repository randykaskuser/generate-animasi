import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Looks at the rendered MP4 itself. The camera gate (check-camera-plan.mjs) only reads the plan; this reads pixels:
// how much each frame differs from the one before. It lists the frames a person must look at (a jump that is not a
// planned cut, a single-frame pop) and fails only when the picture is frozen for seconds.

/** A frame changes this much on a cut. */
const CUT = 15;
/** Frames this close to a cut are part of it. */
const NEAR_CUT = 4;
/** Below this the picture did not change at all (film grain alone scores higher). */
const FROZEN = 0.02;

/**
 * `diffs[n]` is the mean difference (0-255) between frame n and frame n - 1 of a small grey copy of the video.
 * `planned` are frames where a jump is meant (scene starts, shot starts, cut and whip keys, flash beats).
 */
export function analyseMotion(diffs, { fps = 30, planned = [], frozenSeconds = 3 } = {}) {
  const errors = [];
  const inspect = [];
  const isPlanned = (frame) => planned.some((at) => Math.abs(at - frame) <= 3);
  const cuts = [];
  diffs.forEach((d, frame) => {
    if (frame > 0 && d >= CUT) cuts.push(frame);
  });
  for (const frame of cuts) {
    if (cuts.includes(frame - 1)) continue; // a whip or flash runs over several frames: report its first one
    if (!isPlanned(frame)) inspect.push({ frame, kind: "hard jump that is not a planned cut", diff: Number(diffs[frame].toFixed(1)) });
  }
  for (let frame = NEAR_CUT; frame < diffs.length - NEAR_CUT; frame += 1) {
    const d = diffs[frame];
    if (d >= CUT || isPlanned(frame)) continue;
    const around = [...diffs.slice(frame - NEAR_CUT, frame), ...diffs.slice(frame + 1, frame + NEAR_CUT + 1)];
    if (around.some((x) => x >= CUT)) continue;
    const level = Math.max([...around].sort((a, b) => a - b)[NEAR_CUT], 0.15);
    if (d - level > 0.9 && d > 2.2 * level) inspect.push({ frame, kind: "single-frame jump", diff: Number(d.toFixed(2)), around: Number(level.toFixed(2)) });
  }
  inspect.sort((a, b) => a.frame - b.frame);
  let run = 0;
  let longest = 0;
  diffs.forEach((d, frame) => {
    run = frame > 0 && d < FROZEN ? run + 1 : 0;
    if (run > longest) longest = run;
    if (run === Math.ceil(frozenSeconds * fps)) errors.push(`the picture is frozen from frame ${frame - run + 1} for at least ${frozenSeconds} s`);
  });
  return { errors, inspect, stats: { frames: diffs.length, cuts: cuts.length, longestFrozenSeconds: Number((longest / fps).toFixed(1)) } };
}

/** Frames where the plan means the picture to jump. */
export function plannedJumps(spec) {
  const out = [0];
  for (const scene of spec.scenes ?? []) {
    const start = scene.startFrame ?? 0;
    out.push(start);
    const lists = (scene.cameraKeys ? [scene.cameraKeys] : (scene.shots ?? []).map((shot) => shot.keys ?? [])).filter((keys) => keys.length);
    // keys are written from the scene start or in absolute frames: decided once per scene, from its first key
    const origin = lists.length && start > 0 && lists[0][0].at >= start ? 0 : start;
    for (const keys of lists) {
      if (!scene.cameraKeys) out.push(origin + keys[0].at);
      keys.forEach((key, index) => {
        if (key.ease !== "cut" && key.ease !== "whip") return;
        // a cut lands on its key; a whip smears over the whole move
        const from = key.ease === "cut" ? key.at : keys[index - 1]?.at ?? key.at;
        for (let at = from; at <= key.at; at += 3) out.push(origin + at);
        out.push(origin + key.at);
      });
    }
    for (const beat of scene.lighting?.beats ?? []) if (beat.kind === "flash") out.push(beat.at >= start ? beat.at : start + beat.at);
  }
  return out;
}

/** Per-frame difference of the video, with the caption band blanked so word changes are not counted. */
export function frameDiffs(video, { captionBand = [0.58, 0.18], ffmpeg = "ffmpeg" } = {}) {
  const band = captionBand ? `drawbox=y=ih*${captionBand[0]}:h=ih*${captionBand[1]}:w=iw:color=black:t=fill,` : "";
  const run = spawnSync(ffmpeg, ["-v", "error", "-i", video, "-an", "-vf", `scale=270:480,format=gray,${band}tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-`, "-f", "null", "-"], { encoding: "utf8", maxBuffer: 1 << 28 });
  if (run.error) throw new Error(`ffmpeg is needed to read the render and could not be started (${run.error.code ?? run.error.message})`);
  if (run.status !== 0) throw new Error(`ffmpeg could not read ${video}: ${run.stderr.trim().split("\n").pop()}`);
  const values = [...run.stdout.matchAll(/YAVG=([\d.]+)/g)].map((match) => Number(match[1]));
  if (!values.length) throw new Error(`no frames read from ${video}`);
  // ffmpeg prints one value per pair of frames, so the first value is the change into frame 1; frame 0 has none
  return [0, ...values];
}

function writeStrips(video, frames, dir) {
  mkdirSync(dir, { recursive: true });
  for (const frame of frames) {
    spawnSync("ffmpeg", ["-v", "error", "-y", "-i", video, "-vf", `select='between(n,${frame - 2},${frame + 1})',scale=360:-1,tile=4x1`, "-frames:v", "1", "-fps_mode", "passthrough", path.join(dir, `frame-${frame}.png`)]);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const flag = (name) => {
    const index = args.indexOf(name);
    return index < 0 ? null : args.splice(index, 2)[1];
  };
  const strips = flag("--strips");
  const noCaptions = args.includes("--keep-caption-band") ? args.splice(args.indexOf("--keep-caption-band"), 1) : null;
  const [video, project] = args;
  if (!video) {
    console.error("Usage: node check-render-motion.mjs <video.mp4> [output/<channel>/<project>] [--strips <folder>] [--keep-caption-band]");
    process.exitCode = 2;
  } else {
    try {
      const spec = project ? JSON.parse(readFileSync(path.join(project, ".motion/production-spec.json"), "utf8")) : null;
      const diffs = frameDiffs(video, { captionBand: noCaptions ? null : undefined });
      const result = analyseMotion(diffs, { fps: spec?.composition?.fps ?? 30, planned: spec ? plannedJumps(spec) : [] });
      if (strips && result.inspect.length) writeStrips(video, result.inspect.map((item) => item.frame), strips);
      console.log(JSON.stringify({ ...result, note: result.inspect.length ? "inspect: look at each listed frame (frames n-2 to n+1); a caption or a planned beat is fine, a jumping figure or prop is a defect" : undefined }, null, 2));
      process.exitCode = result.errors.length ? 1 : 0;
    } catch (error) {
      console.error(error.message);
      process.exitCode = 2;
    }
  }
}
