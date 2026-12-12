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
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/pertengkaran-kecil/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const PertengkaranKecilExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 232;
  const S2_START = 232;
  const S2_DUR = 244;
  const S3_START = 476;
  const S3_DUR = 393;
  const S4_START = 869;
  const S4_DUR = 278;
  const S5_START = 1147;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/pertengkaran_kecil_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI PERNIKAHAN"
      badgeTitle="KENAPA PERTENGKARAN KECIL BISA MELEDAK?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 25} sfx="stamp" />
          <SceneSfxCue from={S4_START + 25} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Cerita — Handuk Basah di Kasur */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1WetTowel />
      </Sequence>

      {/* Scene 2: Cerita — Emosi Tiba-tiba Meledak */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2SuddenExplosion />
      </Sequence>

      {/* Scene 3: Penjelasan — Kitchen Sinking & Tabungan Emosi Negatif */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3EmotionBank />
      </Sequence>

      {/* Scene 4: Penjelasan — Emotional Flooding Meluap Sekaligus */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4EmotionalFlooding />
      </Sequence>

      {/* Scene 5: Penutup */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Cerita — Handuk Basah di Atas Kasur                               */
/* -------------------------------------------------------------------------- */
const Scene1WetTowel: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fef3c7 0%, #fde68a 65%, #f59e0b 100%)",
      }}
    >
      {/* Kamar Tidur & Kasur dengan Handuk Basah */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Jendela Kamar */}
        <rect
          x={680}
          y={420}
          width={260}
          height={320}
          rx={16}
          fill="#bae6fd"
          stroke="#78350f"
          strokeWidth={12}
        />

        {/* Kasur */}
        <rect
          x={140}
          y={1120}
          width={800}
          height={260}
          rx={24}
          fill="#f8fafc"
          stroke="#94a3b8"
          strokeWidth={8}
        />
        <rect x={140} y={1300} width={800} height={140} fill="#78350f" />

        {/* Handuk Basah Biru di Atas Kasur */}
        <rect
          x={460}
          y={1070}
          width={240}
          height={80}
          rx={18}
          fill="#38bdf8"
          stroke="#0284c7"
          strokeWidth={6}
        />
        <text x={580} y={1040} textAnchor="middle" fontSize={54}>
          💧
        </text>
      </svg>

      <div style={{ position: "absolute", left: 160, top: 1120 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Cerita — Emosi Tiba-tiba Meledak                                  */
/* -------------------------------------------------------------------------- */
const Scene2SuddenExplosion: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.8) * 10;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #450a0a 0%, #7f1d1d 65%, #991b1b 100%)",
      }}
    >
      {/* Simbol Ledakan Emosi di Tengah */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform={`translate(${540 + shake}, 680)`}>
          <circle cx={0} cy={0} r={170} fill="#ef4444" opacity={0.35} />
          <text x={0} y={40} textAnchor="middle" fontSize={140}>
            💥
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
/* SCENE 3: Penjelasan — Kitchen Sinking & Tabungan Emosi Negatif             */
/* -------------------------------------------------------------------------- */
const Scene3EmotionBank: React.FC = () => {
  const frame = useCurrentFrame();
  const fillH = interpolate(frame, [20, 320], [40, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 65%, #334155 100%)",
      }}
    >
      {/* Toples / Tabungan Emosi Negatif yang Terisi Perlahan */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <rect
          x={400}
          y={520}
          width={280}
          height={340}
          rx={28}
          fill="#0f172a"
          stroke="#94a3b8"
          strokeWidth={8}
        />
        <rect
          x={412}
          y={848 - fillH}
          width={256}
          height={fillH}
          rx={18}
          fill="#ef4444"
          opacity={0.85}
        />
        <text x={540} y={480} textAnchor="middle" fontSize={64}>
          😠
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
/* SCENE 4: Penjelasan — Emotional Flooding Meluap Sekaligus                  */
/* -------------------------------------------------------------------------- */
const Scene4EmotionalFlooding: React.FC = () => {
  const frame = useCurrentFrame();
  const waveY = Math.sin(frame * 0.25) * 14;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1e1b4b 0%, #312e81 65%, #1e293b 100%)",
      }}
    >
      {/* Gelombang Emosi Meluap */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <path
          d={`M 0 ${760 + waveY} Q 270 ${680 - waveY} 540 ${760 + waveY} Q 810 ${840 - waveY} 1080 ${760 + waveY} L 1080 1040 L 0 1040 Z`}
          fill="#ef4444"
          opacity={0.55}
        />
        <text x={540} y={660} textAnchor="middle" fontSize={110}>
          🌊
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
/* SCENE 5: Penutup                                                           */
/* -------------------------------------------------------------------------- */
const Scene5Outro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #dcfce7 0%, #bbf7d0 60%, #4ade80 100%)",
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
