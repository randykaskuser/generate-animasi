import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  LivingBackdrop,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/simultaneous-contrast/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const SimultaneousContrastExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 333;
  const S2_START = 333;
  const S2_DUR = 300;
  const S3_START = 633;
  const S3_DUR = 402;
  const S4_START = 1035;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/simultaneous_contrast_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="TES ILUSI WARNA"
      badgeTitle="SIMULTANEOUS CONTRAST: DUA KOTAK IDENTIK!"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 20} sfx="stamp" />
          <SceneSfxCue from={S3_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Eksperimen — Dua Kotak Abu-abu Identik di Latar Gelap vs Terang */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1ContrastIllusion />
      </Sequence>

      {/* Scene 2: Pembuktian — Kedua Kotak Digeser Menempel Bersebelahan */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2RevealSameColor />
      </Sequence>

      {/* Scene 3: Penjelasan Ilmiah — Simultaneous Contrast & Lateral Inhibition */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3Science />
      </Sequence>

      {/* Scene 4: Penutup & Makna Hidup */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Dua Kotak #808080 di Latar Gelap (#111827) vs Terang (#f8fafc)    */
/* -------------------------------------------------------------------------- */
const Scene1ContrastIllusion: React.FC = () => {
  return (
    <AbsoluteFill style={{ flexDirection: "row" }}>
      {/* Kiri: Latar Gelap */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#111827",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 170,
            height: 170,
            backgroundColor: "#808080",
            borderRadius: 12,
          }}
        />
      </div>

      {/* Kanan: Latar Terang */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#f8fafc",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 170,
            height: 170,
            backgroundColor: "#808080",
            borderRadius: 12,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Kedua Kotak Digeser Menempel & Latar Menghilang                   */
/* -------------------------------------------------------------------------- */
const Scene2RevealSameColor: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = interpolate(frame, [20, 140], [0, 185], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgOpacity = interpolate(frame, [20, 140], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#cbd5e1" }}>
      {/* Latar Gelap & Terang yang Memudar */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          opacity: bgOpacity,
        }}
      >
        <div style={{ flex: 1, backgroundColor: "#111827" }} />
        <div style={{ flex: 1, backgroundColor: "#f8fafc" }} />
      </div>

      {/* Kotak Kiri (#808080) Bergeser ke Tengah */}
      <div
        style={{
          position: "absolute",
          left: 185 + slide,
          top: 875,
          width: 170,
          height: 170,
          backgroundColor: "#808080",
        }}
      />

      {/* Kotak Kanan (#808080) Bergeser Menempel */}
      <div
        style={{
          position: "absolute",
          right: 185 + slide,
          top: 875,
          width: 170,
          height: 170,
          backgroundColor: "#808080",
        }}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Penjelasan Ilmiah — Simultaneous Contrast & Lateral Inhibition    */
/* -------------------------------------------------------------------------- */
const Scene3Science: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="outdoor_sunset" />
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={540}
          cy={680}
          r={150}
          fill="#1e3a8a"
          stroke="#38bdf8"
          strokeWidth={8}
        />
        <text x={540} y={715} textAnchor="middle" fontSize={110}>
          👁️
        </text>
      </svg>

      <div style={{ position: "absolute", left: 390, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={100} width={880} tableY={1435} />
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Penutup & Makna Hidup                                             */
/* -------------------------------------------------------------------------- */
const Scene4Outro: React.FC = () => {
  return (
    <AbsoluteFill>
      <LivingBackdrop preset="indoor_room" />
      <div style={{ position: "absolute", left: 390, top: 1075 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <DedaunForegroundDesk x={100} width={880} tableY={1435} />
      </svg>
    </AbsoluteFill>
  );
};
