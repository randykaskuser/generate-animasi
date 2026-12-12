import React from "react";
import { Composition } from "remotion";
import {
  BentengButonExplainer,
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_WIDTH,
  VIDEO_HEIGHT,
} from "./BentengButonExplainer";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BentengButonExplainer"
      component={BentengButonExplainer}
      durationInFrames={DURATION_IN_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
