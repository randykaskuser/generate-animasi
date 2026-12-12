import spec from "../.motion/production-spec.json";
import type { CamKey } from "./components/AmalKit";

// Copy to src/SceneTrack.ts (Analogi formats). Builds the one continuous camera track from the spec, so the
// camera keys are typed only there. A key may carry `"ease": "linear"` for a slow creep; the default is "glide".

type SpecKey = { at: number; cx: number; cy: number; zoom: number; ease?: "glide" | "linear" };
type SpecScene = { startFrame: number; durationInFrames: number; cameraKeys: SpecKey[] };

/** The camera keyframe track for `cameraAt`, read from `.motion/production-spec.json`. */
export const buildCamTrack = (fps: number): CamKey[] => {
  const out: CamKey[] = [];
  for (const scene of spec.scenes as SpecScene[]) {
    for (const k of scene.cameraKeys) {
      const t = Number(((scene.startFrame + k.at) / fps).toFixed(3));
      const prev = out[out.length - 1];
      if (prev && Math.abs(prev.t - t) < 0.001) {
        // a scene starts where the last one ended: keep the ease of the move that arrives here
        out[out.length - 1] = { t, cx: k.cx, cy: k.cy, z: k.zoom, ease: prev.ease };
      } else {
        out.push({ t, cx: k.cx, cy: k.cy, z: k.zoom, ease: k.ease });
      }
    }
  }
  return out;
};
