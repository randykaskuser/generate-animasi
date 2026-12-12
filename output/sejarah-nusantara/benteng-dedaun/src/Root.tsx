import React from "react";
import { Composition } from "remotion";
import {
  BentengDedaunExplainer,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
} from "./BentengDedaunExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BentengDedaunExplainer"
      component={BentengDedaunExplainer}
      durationInFrames={DURATION_IN_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
