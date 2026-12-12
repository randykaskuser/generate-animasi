import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";

const Scene: React.FC<{
  image: string;
  archetype: string;
  eyebrow: string;
  title: string;
  body: string;
  imageScale?: number;
  imageTranslate?: string;
}> = ({ image, archetype, eyebrow, title, body, imageScale = 1, imageTranslate = "0 0" }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18, 62, 80], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const translateY = interpolate(frame, [0, 20], [35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#263F46", opacity }}>
      <Img
        src={staticFile(`previews/${image}.svg`)}
        style={{ width: "100%", height: "100%", objectFit: "cover", scale: `${imageScale}`, translate: imageTranslate }}
      />
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 84,
          padding: "10px 18px",
          borderRadius: 999,
          background: "#20383DE6",
          border: "2px solid #E8894B",
          color: "#F7F0E5",
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 1.5
        }}
      >
        PRESET: faceless-2d-cutout · ARCHETYPE: {archetype}
      </div>
      <div style={{ position: "absolute", left: 110, bottom: 105, maxWidth: 1000, translate: `0 ${translateY}px`, color: "#F7F0E5" }}>
        <div style={{ fontSize: 22, letterSpacing: 5, fontWeight: 800, color: "#E8894B" }}>{eyebrow}</div>
        <div style={{ fontSize: 68, fontWeight: 850, marginTop: 14, textShadow: "0 4px 24px #0008" }}>{title}</div>
        <div style={{ fontSize: 27, marginTop: 14, color: "#D8D5C9", textShadow: "0 2px 16px #0009" }}>{body}</div>
      </div>
    </AbsoluteFill>
  );
};

export const StorytellingDemo: React.FC = () => (
  <AbsoluteFill style={{ background: "#263F46", fontFamily: "Inter, Arial, sans-serif" }}>
    <Sequence from={0} durationInFrames={80}>
      <Scene
        image="faceless-2d-cutout"
        archetype="establishing-shot"
        eyebrow="STORYTELLING / SCENE 01"
        title="A place to begin"
        body="Introduce the world before the details."
        imageScale={1}
        imageTranslate="0 0"
      />
    </Sequence>
    <Sequence from={80} durationInFrames={80}>
      <Scene
        image="faceless-2d-cutout"
        archetype="close-up-detail"
        eyebrow="STORYTELLING / SCENE 02"
        title="A closer perspective"
        body="Change the composition while preserving visual identity."
        imageScale={1.22}
        imageTranslate="-80px -30px"
      />
    </Sequence>
    <Sequence from={160} durationInFrames={80}>
      <Scene
        image="faceless-2d-cutout"
        archetype="split-screen"
        eyebrow="STORYTELLING / SCENE 03"
        title="A moment of reflection"
        body="Vary shot framing and focal placement within one coherent style preset."
        imageScale={1.12}
        imageTranslate="70px 20px"
      />
    </Sequence>
  </AbsoluteFill>
);
