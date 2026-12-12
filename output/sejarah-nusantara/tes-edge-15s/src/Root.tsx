import React from "react";
import { AbsoluteFill, Composition, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import spec from "../.motion/production-spec.json";
import { Captions } from "./components/Captions";
import { CoverBadge } from "./components/CoverBadge";
import { S01_Hook, S02_Rekor, S03_Benteng, S04_Angka } from "./scenes";
import { T } from "./art";
import "./fonts";

const SCENES: Record<string, React.FC> = { S01_Hook, S02_Rekor, S03_Benteng, S04_Angka };

const TesEdge15s: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: T.sky }}>
    <Series>
      {spec.scenes.map((scene) => {
        const Scene = SCENES[scene.id];
        return (
          <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
            <Scene />
          </Series.Sequence>
        );
      })}
    </Series>
    <CoverBadge
      label="SEJARAH NUSANTARA"
      title="Benteng Terluas Ada di Sini"
      fontFamily={T.fontDisplay}
      accentColor={T.accent}
      textColor={T.text}
      panelColor={T.panel}
      titleSize={96}
    />
    <Captions />
    <Audio src={staticFile("audio/narration.mp3")} />
  </AbsoluteFill>
);

export const Root: React.FC = () => (
  <Composition
    id={spec.composition.id}
    component={TesEdge15s}
    durationInFrames={spec.composition.totalDurationFrames}
    fps={spec.composition.fps}
    width={spec.composition.width}
    height={spec.composition.height}
  />
);
