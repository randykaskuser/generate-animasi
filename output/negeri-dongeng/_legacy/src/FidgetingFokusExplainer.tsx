import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/fidgeting-fokus/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const FidgetingFokusExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 324;
  const S2_START = 324;
  const S2_DUR = 326;
  const S3_START = 650;
  const S3_DUR = 340;
  const S4_START = 990;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/fidgeting_fokus_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI PERILAKU"
      badgeTitle="KENAPA KITA SERING MENGETUK JARI SAAT MIKIR?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 20} sfx="stamp" />
          <SceneSfxCue from={S3_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Cerita — Memutar Pulpen & Mengetuk Meja Tanpa Sadar */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1FidgetingStory />
      </Sequence>

      {/* Scene 2: Penjelasan — Fidgeting (Stimulasi Motorik Ringan) */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2MotorStimulation />
      </Sequence>

      {/* Scene 3: Penjelasan — Dopamin & Norepinefrin di Korteks Prefrontal */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3PrefrontalBoost />
      </Sequence>

      {/* Scene 4: Penutup */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Cerita — Memutar Pulpen & Mengetuk Meja Tanpa Sadar               */
/* -------------------------------------------------------------------------- */
const Scene1FidgetingStory: React.FC = () => {
  const frame = useCurrentFrame();
  const penSpin = (frame * 12) % 360;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 65%, #7dd3fc 100%)",
      }}
    >
      {/* Pulpen Berputar di Udara */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform={`translate(540, 680) rotate(${penSpin})`}>
          <rect x={-16} y={-110} width={32} height={220} rx={12} fill="#1e3a8a" />
          <polygon points="-16,110 16,110 0,145" fill="#facc15" />
        </g>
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
/* SCENE 2: Penjelasan — Fidgeting (Stimulasi Motorik Ringan)                 */
/* -------------------------------------------------------------------------- */
const Scene2MotorStimulation: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 65%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform={`translate(540, 680) scale(${pulse})`}>
          <circle
            cx={0}
            cy={0}
            r={150}
            fill="#1e3a8a"
            stroke="#38bdf8"
            strokeWidth={8}
          />
          <text x={0} y={32} textAnchor="middle" fontSize={110}>
            ⚡
          </text>
        </g>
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
/* SCENE 3: Penjelasan — Dopamin & Norepinefrin di Korteks Prefrontal         */
/* -------------------------------------------------------------------------- */
const Scene3PrefrontalBoost: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1e1b4b 0%, #312e81 65%, #1e293b 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={540}
          cy={680}
          r={155}
          fill="#064e3b"
          stroke="#34d399"
          strokeWidth={8}
        />
        <text x={540} y={715} textAnchor="middle" fontSize={115}>
          🧠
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
/* SCENE 4: Penutup                                                           */
/* -------------------------------------------------------------------------- */
const Scene4Outro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fef3c7 0%, #fde68a 60%, #f59e0b 100%)",
      }}
    >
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
