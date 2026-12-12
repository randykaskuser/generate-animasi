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
import subtitlesData from "../content/stroop-effect/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const StroopEffectExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 394;
  const S2_START = 394;
  const S2_DUR = 427;
  const S3_START = 821;
  const S3_DUR = 419;
  const S4_START = 1240;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/stroop_effect_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="TES KECEPATAN OTAK"
      badgeTitle="STROOP EFFECT: SEBUTKAN WARNA TINTANYA!"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 10} sfx="stamp" />
          <SceneSfxCue from={S3_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Ajakan Tes */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1Intro />
      </Sequence>

      {/* Scene 2: Tantangan Stroop Effect Langsung di Layar */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2StroopChallenge />
      </Sequence>

      {/* Scene 3: Penjelasan Ilmiah — Stroop Effect */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3Science />
      </Sequence>

      {/* Scene 4: Penutup — Melatih Fokus Sadar */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Ajakan Tes                                            */
/* -------------------------------------------------------------------------- */
const Scene1Intro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 65%, #7dd3fc 100%)",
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

/* -------------------------------------------------------------------------- */
/* SCENE 2: Tantangan Stroop Effect Langsung di Layar                         */
/* -------------------------------------------------------------------------- */
const STROOP_ITEMS = [
  { word: "MERAH", ink: "#2563eb" },   // Biru
  { word: "HIJAU", ink: "#eab308" },   // Kuning
  { word: "BIRU", ink: "#dc2626" },    // Merah
  { word: "KUNING", ink: "#16a34a" },  // Hijau
  { word: "UNGU", ink: "#f97316" },    // Oranye
  { word: "HITAM", ink: "#dc2626" },   // Merah
  { word: "ORANYE", ink: "#9333ea" },  // Ungu
  { word: "COKLAT", ink: "#2563eb" },  // Biru
];

const Scene2StroopChallenge: React.FC = () => {
  const frame = useCurrentFrame();
  // Tempo makin cepat: setiap ~45 frame ganti kata
  const idx = Math.min(
    STROOP_ITEMS.length - 1,
    Math.floor(frame / 48)
  );
  const item = STROOP_ITEMS[idx];

  return (
    <AbsoluteFill
      style={{
        background: "#f8fafc",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: 150,
          fontWeight: 900,
          color: item.ink,
          letterSpacing: 6,
          textShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
          marginBottom: 160,
        }}
      >
        {item.word}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Penjelasan Ilmiah — Dua Jalur Saraf Bertabrakan                   */
/* -------------------------------------------------------------------------- */
const Scene3Science: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 0.7) * 8;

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
        {/* Dua Jalur Saraf Bertabrakan di Korteks Prefrontal */}
        <path
          d="M 180 620 L 490 680"
          stroke="#38bdf8"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M 900 620 L 590 680"
          stroke="#facc15"
          strokeWidth={14}
          strokeLinecap="round"
        />
        <g transform={`translate(${540 + shake}, 680)`}>
          <text x={0} y={32} textAnchor="middle" fontSize={110}>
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
/* SCENE 4: Penutup — Melatih Fokus Sadar                                     */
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
