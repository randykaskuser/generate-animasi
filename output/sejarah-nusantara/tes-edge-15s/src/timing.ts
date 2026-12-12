import { spring } from "remotion";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import type { ShotKey } from "./components/Camera";
import { ease } from "./components/Camera";

const FPS = spec.composition.fps;

const findScene = (id: string) => {
  const scene = spec.scenes.find((item) => item.id === id);
  if (!scene) throw new Error(`Unknown scene ${id}`);
  return scene;
};

const norm = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Absolute frame where the nth spoken `word` starts (or ends), read from the measured word times. */
export const at = (word: string, nth = 1, edge: "start" | "end" = "start", afterFrame = 0) => {
  const hits = words.filter((w) => w.start * FPS >= afterFrame - 0.5 && norm(w.text) === norm(word));
  const hit = hits[nth - 1];
  if (!hit) throw new Error(`Word "${word}" #${nth} is not in narration-words.json`);
  return Math.round((edge === "start" ? hit.start : hit.end) * FPS);
};

/** A scene's local clock: converts an absolute frame from `at()` to the scene's own frames. */
export const sceneClock = (id: string) => {
  const scene = findScene(id);
  return {
    start: scene.startFrame,
    duration: scene.durationInFrames,
    /** Local frame of the nth `word` counted from this scene's start; throws when it is not spoken inside this scene. */
    word: (word: string, nth = 1, edge: "start" | "end" = "start") => {
      const local = at(word, nth, edge, scene.startFrame) - scene.startFrame;
      if (local < -15 || local > scene.durationInFrames) {
        throw new Error(`${id}: "${word}" #${nth} is spoken at local frame ${local}, outside this scene`);
      }
      return local;
    },
  };
};

export const sceneKeys = (id: string): ShotKey[] => findScene(id).cameraKeys;

export const pop = (frame: number, start: number) =>
  frame < start ? 0 : spring({ frame: frame - start, fps: FPS, config: { damping: 11, stiffness: 150, mass: 0.7 } });

/** Walk cycle: leg swing in degrees, only while `on` is between 0 and 1. */
export const stride = (frame: number, on: number) => (on > 0 && on < 1 ? Math.sin(frame / 3) * 24 : 0);

/** 0..1 ramp over `len` frames starting at `from`. */
export const ramp = (frame: number, from: number, len = 18) => ease(frame, [from, from + len], [0, 1]);
