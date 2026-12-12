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
import subtitlesData from "../content/memori-emosional-istri/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const MemoriEmosionalIstriExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 214;
  const S2_START = 214;
  const S2_DUR = 217;
  const S3_START = 431;
  const S3_DUR = 350;
  const S4_START = 781;
  const S4_DUR = 320;
  const S5_START = 1101;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/memori_emosional_istri_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI PASANGAN"
      badgeTitle="KENAPA ISTRI INGAT DETAIL KESALAHAN LAMA?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 20} sfx="stamp" />
          <SceneSfxCue from={S3_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Cerita — Diskusi Suami Istri, Istri Ingat Detail */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1Discussion />
      </Sequence>

      {/* Scene 2: Cerita — Suami Heran Karena Sudah Lupa */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2HusbandPuzzled />
      </Sequence>

      {/* Scene 3: Penjelasan — Amigdala & Hippocampus */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3AmygdalaHippocampus />
      </Sequence>

      {/* Scene 4: Penjelasan — Bukan Dendam, Melainkan Rasa Aman */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4SafetyMechanism />
      </Sequence>

      {/* Scene 5: Penutup — Saling Memahami */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Cerita — Diskusi Suami Istri                                      */
/* -------------------------------------------------------------------------- */
const Scene1Discussion: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fef3c7 0%, #fde68a 65%, #f59e0b 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <text x={540} y={700} textAnchor="middle" fontSize={120}>
          💬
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
/* SCENE 2: Cerita — Suami Heran Karena Sudah Lupa                            */
/* -------------------------------------------------------------------------- */
const Scene2HusbandPuzzled: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #e0f2fe 0%, #bae6fd 65%, #7dd3fc 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <text x={540} y={700} textAnchor="middle" fontSize={120}>
          🤔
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
/* SCENE 3: Penjelasan — Amigdala & Hippocampus                               */
/* -------------------------------------------------------------------------- */
const Scene3AmygdalaHippocampus: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.2);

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
        <circle cx={300} cy={660} r={105} fill="#7f1d1d" stroke="#f87171" strokeWidth={6} />
        <text x={300} y={695} textAnchor="middle" fontSize={88}>
          ❤️
        </text>

        <path
          d="M 410 660 L 670 660"
          stroke="#facc15"
          strokeWidth={10}
          strokeDasharray="18 14"
          opacity={0.4 + 0.6 * pulse}
        />

        <circle cx={780} cy={660} r={105} fill="#1e3a8a" stroke="#38bdf8" strokeWidth={6} />
        <text x={780} y={695} textAnchor="middle" fontSize={88}>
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
/* SCENE 4: Penjelasan — Bukan Dendam, Melainkan Rasa Aman                    */
/* -------------------------------------------------------------------------- */
const Scene4SafetyMechanism: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #064e3b 0%, #047857 65%, #065f46 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <text x={540} y={700} textAnchor="middle" fontSize={120}>
          🛡️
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
/* SCENE 5: Penutup — Saling Memahami                                         */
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
