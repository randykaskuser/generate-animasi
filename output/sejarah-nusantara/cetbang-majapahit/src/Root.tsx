import React from "react";
import { Composition } from "remotion";
import {
  CetbangMajapahitExplainer,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
} from "./CetbangMajapahitExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CetbangMajapahitExplainer"
      component={CetbangMajapahitExplainer}
      durationInFrames={DURATION_IN_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
