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
import subtitlesData from "../content/bangun-sebelum-alarm/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const BangunSebelumAlarmExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 234;
  const S2_START = 234;
  const S2_DUR = 193;
  const S3_START = 427;
  const S3_DUR = 329;
  const S4_START = 756;
  const S4_DUR = 320;
  const S5_START = 1076;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/bangun_sebelum_alarm_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="JAM BIOLOGIS TUBUH"
      badgeTitle="KENAPA SERING BANGUN SEBELUM ALARM?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 25} sfx="stamp" />
          <SceneSfxCue from={S3_START + 25} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Cerita — Bangun Segar Pukul 05:27 */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1WakeUp0527 />
      </Sequence>

      {/* Scene 2: Cerita — Alarm Baru Berbunyi Pukul 05:30 */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2Alarm0530 />
      </Sequence>

      {/* Scene 3: Penjelasan — PER Protein & Jam Biologis Otak */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3BiologicalClock />
      </Sequence>

      {/* Scene 4: Penjelasan — Melatonin Turun & Kortisol Naik */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4HormoneShift />
      </Sequence>

      {/* Scene 5: Penutup */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Cerita — Bangun Segar Pukul 05:27                                 */
/* -------------------------------------------------------------------------- */
const Scene1WakeUp0527: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fef3c7 0%, #fde68a 65%, #f59e0b 100%)",
      }}
    >
      {/* Kamar Pagi Hari & Jam Digital 05:27 */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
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
        <circle cx={810} cy={520} r={48} fill="#fde047" />

        {/* Jam Digital Meja: 05:27 */}
        <rect
          x={320}
          y={660}
          width={440}
          height={180}
          rx={28}
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth={8}
        />
        <text
          x={540}
          y={778}
          textAnchor="middle"
          fill="#38bdf8"
          fontSize={92}
          fontWeight="bold"
        >
          05:27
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
/* SCENE 2: Cerita — Alarm Berbunyi Pukul 05:30                               */
/* -------------------------------------------------------------------------- */
const Scene2Alarm0530: React.FC = () => {
  const frame = useCurrentFrame();
  const ring = Math.sin(frame * 0.9) * 10;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fee2e2 0%, #fecaca 65%, #f87171 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g transform={`translate(${ring}, 0)`}>
          <rect
            x={320}
            y={640}
            width={440}
            height={180}
            rx={28}
            fill="#0f172a"
            stroke="#ef4444"
            strokeWidth={8}
          />
          <text
            x={540}
            y={758}
            textAnchor="middle"
            fill="#ef4444"
            fontSize={92}
            fontWeight="bold"
          >
            05:30
          </text>
          <text x={540} y={590} textAnchor="middle" fontSize={78}>
            ⏰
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
/* SCENE 3: Penjelasan — PER Protein & Jam Biologis Otak                      */
/* -------------------------------------------------------------------------- */
const Scene3BiologicalClock: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = (frame * 6) % 360;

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
        {/* Jam Biologis di Otak */}
        <circle
          cx={540}
          cy={680}
          r={160}
          fill="#1e3a8a"
          stroke="#facc15"
          strokeWidth={10}
        />
        <g transform={`rotate(${angle}, 540, 680)`}>
          <line
            x1={540}
            y1={680}
            x2={540}
            y2={560}
            stroke="#facc15"
            strokeWidth={10}
            strokeLinecap="round"
          />
        </g>
        <circle cx={540} cy={680} r={14} fill="#ffffff" />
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
/* SCENE 4: Penjelasan — Melatonin Turun & Kortisol Naik                      */
/* -------------------------------------------------------------------------- */
const Scene4HormoneShift: React.FC = () => {
  const frame = useCurrentFrame();
  const melH = interpolate(frame, [20, 260], [220, 60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const corH = interpolate(frame, [20, 260], [60, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
        {/* Bar Melatonin Turun */}
        <rect
          x={260}
          y={840 - melH}
          width={140}
          height={melH}
          rx={16}
          fill="#6366f1"
        />
        <text x={330} y={890} textAnchor="middle" fontSize={54}>
          🌙
        </text>

        {/* Bar Kortisol Naik */}
        <rect
          x={680}
          y={840 - corH}
          width={140}
          height={corH}
          rx={16}
          fill="#facc15"
        />
        <text x={750} y={890} textAnchor="middle" fontSize={54}>
          ☀️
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
