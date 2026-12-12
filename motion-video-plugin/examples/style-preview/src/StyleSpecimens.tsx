import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";

const presets = [
  ["faceless-2d-cutout", "S1 · Faceless Cutout", "Modular faceless characters and layered environments."],
  ["watercolor-flat", "S2 · Watercolor Flat", "Soft washes, organic edges and atmospheric scenes."],
  ["night-cinematic", "S3 · Night Cinematic", "Motivated light, deep shadows and cinematic mood."],
  ["paper-collage", "S4 · Paper Collage", "Layered cut-paper shapes and tactile texture."],
  ["minimal-line", "S5 · Minimal Line", "Sparse linework and purposeful negative space."],
  ["painted-ai-layers", "S6 · Painted AI Layers", "Dark painted layers from an image model, moved in Remotion."],
  ["clean-motion-graphics", "T1 · Clean Motion", "Geometric forms, connectors and process diagrams."],
  ["blueprint-engineering", "T2 · Blueprint", "Engineering grids, dimensions and annotations."],
  ["ui-product-demo", "T3 · UI Product Demo", "Interface hierarchy, interaction and focus states."],
  ["data-visualization", "T4 · Data Visualization", "Charts, scales and staged data reveals."],
  ["architectural-cutaway", "T5 · Architectural Cutaway", "Building sections, interior layers and callouts."]
] as const;

const Card: React.FC<{ item: typeof presets[number]; index: number }> = ({ item, index }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [index * 3, index * 3 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const y = interpolate(frame, [index * 3, index * 3 + 18], [22, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: "calc((100% - 90px) / 6)", border: "1px solid #40546B", borderRadius: 18, overflow: "hidden", background: "#172638", opacity, translate: `0 ${y}px` }}>
      <Img src={staticFile(`previews/${item[0]}.svg`)} style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", display: "block" }} />
      <div style={{ padding: "14px 16px 18px" }}>
        <div style={{ color: "#F8FAFC", fontSize: 23, fontWeight: 750 }}>{item[1]}</div>
        <div style={{ color: "#C4D0DD", fontSize: 17, marginTop: 7, lineHeight: 1.35 }}>{item[2]}</div>
      </div>
    </div>
  );
};

export const StyleLibraryOverview: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B1421", padding: 42, fontFamily: "Inter, Arial, sans-serif", color: "#F8FAFC" }}>
    <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", marginBottom: 30 }}>
      <div>
        <div style={{ fontSize: 19, letterSpacing: 4, color: "#60D6D0", fontWeight: 700 }}>ANIMATION VIDEO / VISUAL SYSTEM</div>
        <div style={{ fontSize: 56, fontWeight: 800, marginTop: 8 }}>Style Library <span style={{ color: "#60D6D0", fontSize: 24 }}>v2</span></div>
        <div style={{ fontSize: 21, color: "#C4D0DD", marginTop: 5 }}>11 modular presets · 2 visual families · renderer-agnostic</div>
      </div>
      <div style={{ border: "1px solid #40546B", borderRadius: 14, padding: "16px 22px", color: "#D8E5F2", fontSize: 18 }}>SVG · HTML/CSS · Canvas · Three.js</div>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignContent: "start" }}>
      {presets.map((item, index) => <Card key={item[0]} item={item} index={index} />)}
    </div>
  </AbsoluteFill>
);
