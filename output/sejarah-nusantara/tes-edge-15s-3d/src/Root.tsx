import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import cues from "./cues.json";
import words from "../public/audio/narration-words.json";
import { wordsToCaptions } from "./components/captions";
import { NarrationCaptions } from "./components/NarrationCaptions";
import { CoverBadge } from "./components/CoverBadge";
import { FilmGrain } from "./components/Cinema";
import { LandBloom } from "./components/DepthStage";
import { ButonScene, MOOD, TOTAL } from "./pov/Buton3D";
import sfxDurations from "./sfx-durations.json";
import { T } from "./theme";
import "./fonts";

const CAPTIONS = wordsToCaptions(words);
const SFX = cues.sfx;

const Pov: React.FC = () => (
  <>
    <AbsoluteFill style={{ backgroundColor: T.panel }}>
      <ButonScene />
    </AbsoluteFill>
    <LandBloom at={445} length={24} x={560} y={700} color="#FFE7B0" strength={0.4} />
    <FilmGrain mood={MOOD} />
    <CoverBadge label="SEJARAH NUSANTARA" title="Benteng Terluas Ada di Sini" titleSize={62} fontFamily={T.font} accentColor={T.accent} textColor={T.text} panelColor={T.panel} />
    <NarrationCaptions
      captions={CAPTIONS}
      maxWordsPerGroup={2}
      mergeWordsUpToChars={3}
      replacements={cues.replacements}
      centerY={1344}
      sideMargin={60}
      fontFamily={T.font}
      fontSize={T.caption}
      color={T.text}
      outlineColor={T.panel}
      outlineWidth={10}
    />
    <Audio src={staticFile("audio/narration.mp3")} />
    <Audio src={staticFile("sfx/bed.mp3")} volume={0.2} />
    {SFX.map((cue, i) => (
      <Sequence key={`${cue.name}-${cue.atFrame}-${i}`} from={cue.atFrame} durationInFrames={sfxDurations[cue.name as keyof typeof sfxDurations]} layout="none">
        <Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={cue.volume} />
      </Sequence>
    ))}
  </>
);

export const Root: React.FC = () => <Composition id="TesEdge15s3D" component={Pov} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />;
