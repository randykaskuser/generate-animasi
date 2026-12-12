import React from "react";
import { Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import spec from "../.motion/production-spec.json";
import { Captions } from "./components/Captions";
import { S01_Hook } from "./scenes/S01_Hook";
import { S02_Konteks } from "./scenes/S02_Konteks";
import { S03_Peragu } from "./scenes/S03_Peragu";
import { S04_Menit5 } from "./scenes/S04_Menit5";
import { S05_Menit10 } from "./scenes/S05_Menit10";
import { S06_Balik } from "./scenes/S06_Balik";
import { S07_Kafein } from "./scenes/S07_Kafein";
import { S08_RiceCooker } from "./scenes/S08_RiceCooker";
import { S09_Data } from "./scenes/S09_Data";
import { S10_Payoff } from "./scenes/S10_Payoff";
import "./fonts";

const SCENES: Record<string, React.FC> = {
  S01_Hook,
  S02_Konteks,
  S03_Peragu,
  S04_Menit5,
  S05_Menit10,
  S06_Balik,
  S07_Kafein,
  S08_RiceCooker,
  S09_Data,
  S10_Payoff,
};

const SFX_DURATION_FRAMES: Record<string, number> = {
  "cup-clink": 12,
  whoosh: 21,
  pop: 8,
  tap: 5,
  seat: 21,
  snore: 60,
  "snore-short": 26,
  radio: 75,
  "car-go": 60,
  alarm: 54,
  engine: 42,
  sparkle: 24,
  ding: 36,
};

const KopiLaluTidur: React.FC = () => {
  return (
    <>
      <TransitionSeries>
        {spec.scenes.flatMap((scene) => {
          const SceneComponent = SCENES[scene.id];
          const parts = [
            <TransitionSeries.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
              <SceneComponent />
            </TransitionSeries.Sequence>,
          ];
          if (scene.transition) {
            parts.push(
              <TransitionSeries.Transition
                key={`${scene.id}-transition`}
                presentation={fade()}
                timing={linearTiming({ durationInFrames: scene.transition.durationInFrames })}
              />
            );
          }
          return parts;
        })}
      </TransitionSeries>
      <Captions />
      <Audio src={staticFile("audio/narration.mp3")} />
      <Audio src={staticFile("sfx/bed.mp3")} volume={spec.audio.music.volume} />
      {spec.sfx.map((cue) => (
        <Sequence key={`${cue.name}-${cue.atFrame}`} from={cue.atFrame} durationInFrames={SFX_DURATION_FRAMES[cue.name]} layout="none">
          <Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={cue.volume} />
        </Sequence>
      ))}
    </>
  );
};

export const Root: React.FC = () => {
  return (
    <Composition
      id={spec.composition.id}
      component={KopiLaluTidur}
      durationInFrames={spec.composition.totalDurationFrames}
      fps={spec.composition.fps}
      width={spec.composition.width}
      height={spec.composition.height}
    />
  );
};
