#!/usr/bin/env bash
# Rebuilds one series episode after a narration take or a shared-component change:
# copies the series' shared files, rebuilds the spec, typechecks, checks the camera plan,
# renders, masters, checks loudness and re-exports the cover. Stops on the first failure.
#
# Usage (from the repo root):
#   bash motion-video-plugin/scripts/series/rebuild-episode.sh <project-dir> <CompositionId> [shared-dir] [--no-render]
# shared-dir: files in shared/*.tsx are copied into src/components/, except S0*.tsx scenes,
#             which go to src/scenes/. Omit it when nothing is shared.
set -euo pipefail
root="$(pwd)"
proj="${1%/}"; comp="$2"; shared="${3:-}"; mode="${4:-${3:-}}"
[ "$shared" = "--no-render" ] && shared=""
if [ -n "$shared" ]; then
  for f in "$shared"/*.tsx; do
    case "$(basename "$f")" in S0*) cp "$f" "$proj/src/scenes/" ;; *) cp "$f" "$proj/src/components/" ;; esac
  done
fi
cd "$proj"
if [ -f scripts/episode-data.py ] && [ -f scripts/respec.py ]; then python scripts/respec.py scripts/episode-data.py; fi
node scripts/build-production-spec.mjs | tail -1
npx tsc --noEmit 2>&1 | { grep -v "npm notice" || true; }; test "${PIPESTATUS[0]}" -eq 0
(cd "$root" && node motion-video-plugin/scripts/check-camera-plan.mjs "$proj" | head -3 | tr -d '\n'; echo)
if [ "$mode" != "--no-render" ]; then
  name="$(basename "$proj")"
  npx remotion render "$comp" out/render-raw.mp4 --log=error 2>&1 | { grep -v "npm notice" || true; }; test "${PIPESTATUS[0]}" -eq 0
  node "$root/motion-video-plugin/scripts/master-audio.mjs" out/render-raw.mp4 "out/$name.mp4" 2>&1 | tail -1
  node "$root/motion-video-plugin/scripts/master-audio.mjs" --check "out/$name.mp4" 2>&1 | tr -d '\n '; echo
  npx remotion still "$comp" out/cover.png --frame=30 --log=error 2>&1 | { grep -v "npm notice" || true; }; test "${PIPESTATUS[0]}" -eq 0
fi
