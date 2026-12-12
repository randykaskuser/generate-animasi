import React from "react";
import { Composition } from "remotion";
import {
  DedaunTest10s,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
} from "./DedaunTest10s";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DedaunTest10s"
      component={DedaunTest10s}
      durationInFrames={DURATION_IN_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
