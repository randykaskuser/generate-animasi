import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const DEFAULTS = new URL("../style-library/channel-defaults.json", import.meta.url);
// AAC encoding overshoots the limiter on sharp sounds like bleeps, so harder margins are tried until the file passes.
const LIMITER_MARGINS_DB = [1, 2, 3, 4, 5];

export function parseLoudness(ebur128Log) {
  const summary = ebur128Log.slice(ebur128Log.lastIndexOf("Summary:"));
  return {
    integratedLufs: Number(summary.match(/I:\s+(-?[\d.]+) LUFS/)?.[1]),
    truePeakDb: Number(summary.match(/Peak:\s+(-?[\d.]+) dBFS/)?.[1]),
  };
}

export function checkLoudness(measured, target) {
  const errors = [];
  const { integratedLufs, truePeakDb } = measured;
  if (!(Math.abs(integratedLufs - target.integratedLufs) <= target.toleranceLufs)) {
    errors.push(`${integratedLufs} LUFS, target is ${target.integratedLufs} +/- ${target.toleranceLufs}`);
  }
  if (!(truePeakDb <= target.maxTruePeakDb)) {
    errors.push(`true peak ${truePeakDb} dB, target is at most ${target.maxTruePeakDb}`);
  }
  return errors;
}

function measure(file) {
  const { stderr } = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"], {
    encoding: "utf8",
    maxBuffer: 1024 * 1024 * 256,
  });
  return parseLoudness(stderr);
}

function master(input, output, target, marginDb) {
  const ceilingDb = target.maxTruePeakDb - marginDb;
  const filter = `loudnorm=I=${target.integratedLufs}:TP=${ceilingDb}:LRA=7,alimiter=limit=${10 ** (ceilingDb / 20)}:level=false`;
  execFileSync(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-i", input, "-c:v", "copy", "-af", filter, "-ar", "48000", "-c:a", "aac", "-b:a", "192k", output],
    { stdio: "inherit" },
  );
}

function main(args) {
  const target = JSON.parse(readFileSync(DEFAULTS, "utf8")).loudness;
  const file = args[1];
  let measured = args[0] === "--check" ? measure(file) : null;
  for (const marginDb of args[0] === "--check" ? [] : LIMITER_MARGINS_DB) {
    master(args[0], file, target, marginDb);
    measured = measure(file);
    if (!checkLoudness(measured, target).length) break;
  }
  const errors = checkLoudness(measured, target);
  console.log(JSON.stringify({ file, ...measured, errors }, null, 2));
  process.exitCode = errors.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.length !== 2) {
    console.error("Usage: node master-audio.mjs <render-raw.mp4> <final.mp4> | --check <final.mp4>");
    process.exitCode = 2;
  } else {
    main(args);
  }
}
