import React from "react";
import { Composition } from "remotion";
import { StyleLibraryOverview } from "./StyleSpecimens";
import { StorytellingDemo } from "./demos/StorytellingDemo";
import { TechnicalDemo } from "./demos/TechnicalDemo";
import { KitShowcase, SHOWCASE_FRAMES } from "./KitShowcase";

export const Root: React.FC = () => (
  <>
    <Composition id="StyleLibraryOverview" component={StyleLibraryOverview} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="StorytellingDemo" component={StorytellingDemo} width={1920} height={1080} fps={30} durationInFrames={240} />
    <Composition id="TechnicalDemo" component={TechnicalDemo} width={1920} height={1080} fps={30} durationInFrames={180} />
    <Composition id="KitShowcase" component={KitShowcase} width={1080} height={1920} fps={30} durationInFrames={SHOWCASE_FRAMES} />
  </>
);
