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
import subtitlesData from "../content/mcgurk-effect/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const McGurkEffectExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 246;
  const S2_START = 246;
  const S2_DUR = 366;
  const S3_START = 612;
  const S3_DUR = 497;
  const S4_START = 1109;
  const S4_DUR = 427;
  const S5_START = 1536;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/mcgurk_effect_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="TES ILUSI SUARA"
      badgeTitle="MCGURK EFFECT: MATA MENIPU TELINGA"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 15} sfx="stamp" />
          <SceneSfxCue from={S3_START + 15} sfx="stamp" />
          <SceneSfxCue from={S4_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Ajakan Tes */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1Intro />
      </Sequence>

      {/* Scene 2: Bagian 1 — Gerakan Mulut "B" (Ba-Ba-Ba) */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2MouthB />
      </Sequence>

      {/* Scene 3: Bagian 2 — Gerakan Mulut "F" (Fa-Fa-Fa) dengan Suara Sama */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3MouthF />
      </Sequence>

      {/* Scene 4: Penjelasan Ilmiah — McGurk Effect (Mata > Telinga) */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Science />
      </Sequence>

      {/* Scene 5: Penutup */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Wajah Close-Up untuk Eksperimen Gerakan Mulut B vs F              */
/* -------------------------------------------------------------------------- */
const MouthExperimentFace: React.FC<{
  mode: "B" | "F";
  openAmount: number;
}> = ({ mode, openAmount }) => {
  const mouthH = 14 + openAmount * 42;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Kepala Close-up */}
      <circle
        cx={540}
        cy={760}
        r={240}
        fill="#fed7aa"
        stroke="#9a3412"
        strokeWidth={8}
      />
      {/* Mata */}
      <circle cx={450} cy={690} r={22} fill="#0f172a" />
      <circle cx={630} cy={690} r={22} fill="#0f172a" />

      {/* Mulut: Mode "B" (bibir menutup rapat) vs Mode "F" (gigi atas di bibir bawah) */}
      {mode === "B" ? (
        <ellipse
          cx={540}
          cy={850}
          rx={72}
          ry={mouthH}
          fill="#7f1d1d"
          stroke="#9a3412"
          strokeWidth={6}
        />
      ) : (
        <g>
          <ellipse
            cx={540}
            cy={855}
            rx={84}
            ry={mouthH * 0.85}
            fill="#7f1d1d"
            stroke="#9a3412"
            strokeWidth={6}
          />
          {/* Gigi Atas Menyentuh Bibir Bawah (Bentuk Huruf F) */}
          <rect
            x={480}
            y={822}
            width={120}
            height={22}
            rx={6}
            fill="#ffffff"
          />
        </g>
      )}
    </svg>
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
/* SCENE 2: Bagian 1 — Gerakan Mulut "B" (Ba-Ba-Ba)                           */
/* -------------------------------------------------------------------------- */
const Scene2MouthB: React.FC = () => {
  const frame = useCurrentFrame();
  const open = 0.5 + 0.5 * Math.sin(frame * 0.45);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fef3c7 0%, #fde68a 65%, #f59e0b 100%)",
      }}
    >
      <MouthExperimentFace mode="B" openAmount={open} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Bagian 2 — Gerakan Mulut "F" (Fa-Fa-Fa) dengan Suara Sama         */
/* -------------------------------------------------------------------------- */
const Scene3MouthF: React.FC = () => {
  const frame = useCurrentFrame();
  const open = 0.5 + 0.5 * Math.sin(frame * 0.45);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #dcfce7 0%, #bbf7d0 65%, #4ade80 100%)",
      }}
    >
      <MouthExperimentFace mode="F" openAmount={open} />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Penjelasan Ilmiah — McGurk Effect (Mata > Telinga)                */
/* -------------------------------------------------------------------------- */
const Scene4Science: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 65%, #334155 100%)",
      }}
    >
      {/* Visual Mata + Telinga -> Otak */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle cx={280} cy={660} r={105} fill="#1e3a8a" stroke="#38bdf8" strokeWidth={6} />
        <text x={280} y={695} textAnchor="middle" fontSize={90}>
          👁️
        </text>

        <circle cx={800} cy={660} r={105} fill="#064e3b" stroke="#34d399" strokeWidth={6} />
        <text x={800} y={695} textAnchor="middle" fontSize={90}>
          👂
        </text>

        <text x={540} y={685} textAnchor="middle" fill="#facc15" fontSize={64} fontWeight="bold">
          {">"}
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
