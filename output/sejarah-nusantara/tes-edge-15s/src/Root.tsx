import React from "react";
import { Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import spec from "../.motion/production-spec.json";
import words from "../public/audio/narration-words.json";
import { wordsToCaptions } from "./components/captions";
import { NarrationCaptions } from "./components/NarrationCaptions";
import { CoverBadge } from "./components/CoverBadge";
import { getTheme } from "./theme";
import { FilmGrain } from "./components/Cinema";
import { LandBloom } from "./components/DepthStage";
import { TextureProvider } from "./components/Texture";
import sfxDurations from "./sfx-durations.json";
import { S01_Hook, S02_Rekor, S03_Benteng, S04_Angka } from "./scenes/Scenes";
import "./fonts";

const SCENES: Record<string, React.FC> = {
  S01_Hook,
  S02_Rekor,
  S03_Benteng,
  S04_Angka,
};
const CAPTIONS = wordsToCaptions(words);
const T = getTheme("warm");

const TesEdge15s: React.FC<{ texture: boolean }> = ({ texture }) => (
  <>
    <TextureProvider on={texture} ink={T.outline}>
      <TransitionSeries>
        {spec.scenes.flatMap((scene) => {
          const Scene = SCENES[scene.id];
          const parts = [
            <TransitionSeries.Sequence
              key={scene.id}
              durationInFrames={scene.durationInFrames}
            >
              <Scene />
            </TransitionSeries.Sequence>,
          ];
          if ("transition" in scene && scene.transition) {
            parts.push(
              <TransitionSeries.Transition
                key={`${scene.id}-t`}
                presentation={fade()}
                timing={linearTiming({
                  durationInFrames: scene.transition.durationInFrames,
                })}
              />,
            );
          }
          return parts;
        })}
      </TransitionSeries>
    </TextureProvider>
    <LandBloom
      at={445}
      length={24}
      x={560}
      y={700}
      color="#FFE7B0"
      strength={0.4}
    />
    <FilmGrain amount={0.045} />
    <CoverBadge
      label={spec.cover.badge}
      title={spec.cover.title}
      titleSize={62}
      fontFamily={T.fontDisplay}
      accentColor={T.accent}
      textColor={T.text}
      panelColor={T.panel}
    />
    <NarrationCaptions
      captions={CAPTIONS}
      maxWordsPerGroup={spec.captions.maxWordsPerGroup}
      mergeWordsUpToChars={spec.captions.mergeWordsUpToChars}
      replacements={spec.captions.replacements}
      centerY={spec.captions.centerY}
      sideMargin={60}
      fontFamily={T.fontDisplay}
      fontSize={T.sizeCaption}
      color={T.text}
      outlineColor={T.panel}
      outlineWidth={10}
    />
    <Audio src={staticFile("audio/narration.mp3")} />
    <Audio src={staticFile("sfx/bed.mp3")} volume={spec.audio.music.volume} />
    {spec.sfx.map((cue) => (
      <Sequence
        key={`${cue.name}-${cue.atFrame}`}
        from={cue.atFrame}
        durationInFrames={sfxDurations[cue.name as keyof typeof sfxDurations]}
        layout="none"
      >
        <Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={cue.volume} />
      </Sequence>
    ))}
  </>
);

export const Root: React.FC = () => (
  <Composition
    id={spec.composition.id}
    component={TesEdge15s}
    durationInFrames={spec.composition.totalDurationFrames}
    fps={spec.composition.fps}
    width={spec.composition.width}
    height={spec.composition.height}
    defaultProps={{ texture: true }}
  />
);
