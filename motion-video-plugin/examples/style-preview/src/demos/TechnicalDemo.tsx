import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from "remotion";

const StructuralLayersCallout: React.FC = () => {
  const frame = useCurrentFrame();
  const labelOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lineWidth = interpolate(frame, [30, 70], [0, 330], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", right: 105, top: 330, width: 380, opacity: labelOpacity }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: "#287C92" }}>STRUCTURAL LAYERS</div>
      <div style={{ height: 5, width: lineWidth, background: "#F0B429", marginTop: 12 }} />
      <div style={{ fontSize: 21, marginTop: 12 }}>Separate visual layers from labels and explanatory overlays.</div>
    </div>
  );
};

export const TechnicalDemo: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2F4F5", fontFamily: "Inter, Arial, sans-serif", color: "#202B36" }}>
    <Img src={staticFile("previews/architectural-cutaway.svg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", left: 100, top: 72, padding: "18px 24px", borderRadius: 14, background: "#FFFFFFE8", boxShadow: "0 10px 40px #20304022" }}>
      <div style={{ color: "#287C92", fontWeight: 800, fontSize: 18, letterSpacing: 3 }}>TECHNICAL EXPLAINER</div>
      <div style={{ fontSize: 48, fontWeight: 850, marginTop: 6 }}>Inside the building</div>
    </div>
    <StructuralLayersCallout />
    <div style={{ position: "absolute", left: 100, bottom: 70, padding: "13px 18px", background: "#202B36", color: "#FFF", borderRadius: 10, fontSize: 20 }}>
      SVG illustration + HTML/CSS annotation · Remotion timeline
    </div>
  </AbsoluteFill>
);
