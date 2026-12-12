// Guard: direct ElevenLabs TTS calls bypass OmniRoute, burning free-tier accounts via
// non-proxied datacenter/home IPs and triggering account suspension. The hard constraint
// in AGENTS.md and CLAUDE.md requires all TTS to route through OmniRoute. This test
// enforces it by scanning for forbidden fetch patterns anywhere in the repo.
//
// Allowed location: motion-video-plugin/scripts/ (the central OmniRoute client itself).
// STT (`/v1/speech-to-text`) is out of scope for this guard.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
// Signals that TTS is calling ElevenLabs directly rather than via OmniRoute:
//   - literal URL to the TTS endpoints,
//   - importing the ElevenLabs JS SDK (its client talks straight to api.elevenlabs.io).
// STT (`/v1/speech-to-text`) is out of scope for this guard.
const FORBIDDEN_URL = /api\.elevenlabs\.io\/v1\/(audio\/speech|text-to-speech)/;
const FORBIDDEN_SDK = /from ["']@elevenlabs\/elevenlabs-js["']|require\(["']@elevenlabs\/elevenlabs-js["']\)/;
// Files that may legitimately reference ElevenLabs by name: the OmniRoute client itself,
// this guard test, and documentation about the hard-constraint.
const ALLOW = /^(motion-video-plugin\/scripts\/(generate-omniroute-tts|tts-audio|stt-align-words)\.mjs|motion-video-plugin\/tests\/(no-tts-bypass|omniroute-tts|stt-align-words)\.test\.mjs|AGENTS\.md|CLAUDE\.md|motion-video-plugin\/skills\/)/;

test("no direct ElevenLabs TTS calls anywhere (must route via OmniRoute)", () => {
  // Scan the working tree (not HEAD): pre-commit the test catches offending edits before they ship.
  const tracked = execFileSync("git", ["ls-files"], { cwd: REPO_ROOT, encoding: "utf8" }).split("\n").filter(Boolean);
  const offenders = [];
  for (const rel of tracked) {
    if (/\.(mjs|js|ts|tsx|py|sh)$/.test(rel) === false) continue;
    if (ALLOW.test(rel)) continue;
    const abs = path.join(REPO_ROOT, rel);
    let content;
    try { content = fs.readFileSync(abs, "utf8"); } catch { continue; } // removed or binary
    if (FORBIDDEN_URL.test(content) || FORBIDDEN_SDK.test(content)) offenders.push(rel);
  }
  assert.deepEqual(offenders, [], `direct ElevenLabs TTS calls found — route via OmniRoute instead:\n${offenders.join("\n")}`);
});
