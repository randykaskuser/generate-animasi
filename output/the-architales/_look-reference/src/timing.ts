import { spring } from "remotion";
import spec from "../.motion/production-spec.json";

const FPS = spec.composition.fps;

/** Scene timing is written in narration seconds; this converts them to the scene's local frames. */
export const sceneClock = (id: string) => {
  const scene = spec.scenes.find((item) => item.id === id);
  if (!scene) {
    throw new Error(`Unknown scene ${id}`);
  }
  return (seconds: number) => Math.round(seconds * FPS) - scene.startFrame;
};

export const pop = (frame: number, start: number) =>
  frame < start ? 0 : spring({ frame: frame - start, fps: FPS, config: { damping: 11, stiffness: 150, mass: 0.7 } });
