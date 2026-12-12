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
import subtitlesData from "../content/phantom-vibration/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const PhantomVibrationExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 223;
  const S2_START = 223;
  const S2_DUR = 325;
  const S3_START = 548;
  const S3_DUR = 397;
  const S4_START = 945;
  const S4_DUR = 381;
  const S5_START = 1326;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/phantom_vibration_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI SEHARI-HARI"
      badgeTitle="KENAPA SAKU TERASA BERGETAR PADAHAL TIDAK ADA NOTIFIKASI?"
      sfxLayer={
        <>
          <SceneSfxCue from={S1_START + 80} sfx="stamp" />
          <SceneSfxCue from={S3_START + 25} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Cerita — Berjalan Santai, Saku Tiba-tiba Terasa Bergetar */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1PocketVibe />
      </Sequence>

      {/* Scene 2: Cerita — Ponsel Dibuka, Layar Kosong Tanpa Notifikasi */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2EmptyScreen />
      </Sequence>

      {/* Scene 3: Penjelasan — Phantom Vibration Syndrome (Otak Mode Siaga) */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3AlertBrain />
      </Sequence>

      {/* Scene 4: Penjelasan — Korteks Somatosensorik Salah Tafsir Gesekan */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Somatosensory />
      </Sequence>

      {/* Scene 5: Penutup */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Cerita — Berjalan Santai, Saku Tiba-tiba Terasa Bergetar          */
/* -------------------------------------------------------------------------- */
const Scene1PocketVibe: React.FC = () => {
  const frame = useCurrentFrame();
  const vibe = Math.sin(frame * 0.9) * 8;
  const walkX = interpolate(frame, [0, 223], [220, 460]);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #bae6fd 0%, #e0f2fe 65%, #bbf7d0 100%)",
      }}
    >
      {/* Taman & Jalan Trotoar */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle cx={160} cy={1380} r={130} fill="#22c55e" opacity={0.85} />
        <circle cx={920} cy={1350} r={150} fill="#16a34a" opacity={0.85} />
        <rect x={0} y={1620} width={1080} height={300} fill="#475569" />

        {/* Gelombang Getaran di Dekat Saku */}
        <g transform={`translate(${walkX + 120 + vibe}, 1360)`}>
          <path
            d="M -40 -30 Q -60 0 -40 30"
            fill="none"
            stroke="#ef4444"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path
            d="M 40 -30 Q 60 0 40 30"
            fill="none"
            stroke="#ef4444"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <text x={0} y={15} textAnchor="middle" fontSize={54}>
            📱
          </text>
        </g>
      </svg>

      {/* Karakter Berjalan */}
      <div style={{ position: "absolute", left: walkX, top: 1180 }}>
        <DedaunCharacter role="perantau" scale={0.72} hideProps />
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Cerita — Layar Ponsel Dibuka, Kosong Tanpa Notifikasi             */
/* -------------------------------------------------------------------------- */
const Scene2EmptyScreen: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #e2e8f0 0%, #cbd5e1 65%, #94a3b8 100%)",
      }}
    >
      {/* Ponsel Besar di Tengah Layar: 0 Notifikasi */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <rect
          x={370}
          y={480}
          width={340}
          height={620}
          rx={44}
          fill="#0f172a"
          stroke="#475569"
          strokeWidth={10}
        />
        <rect x={395} y={530} width={290} height={520} rx={24} fill="#1e293b" />
        <text x={540} y={760} textAnchor="middle" fontSize={96}>
          🔕
        </text>
        <text
          x={540}
          y={860}
          textAnchor="middle"
          fill="#94a3b8"
          fontSize={36}
          fontWeight="bold"
        >
          0 Notifikasi
        </text>
      </svg>

      {/* Karakter di Belakang Meja */}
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
/* SCENE 3: Penjelasan — Phantom Vibration Syndrome (Otak Mode Siaga)         */
/* -------------------------------------------------------------------------- */
const Scene3AlertBrain: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.08 * Math.sin(frame * 0.25);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 65%, #334155 100%)",
      }}
    >
      {/* Otak dalam Mode Siaga */}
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
            r={160}
            fill="#1e3a8a"
            stroke="#facc15"
            strokeWidth={8}
          />
          <text x={0} y={32} textAnchor="middle" fontSize={120}>
            🧠
          </text>
          <text x={120} y={-110} textAnchor="middle" fontSize={64}>
            📡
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
/* SCENE 4: Penjelasan — Korteks Somatosensorik Salah Tafsir Gesekan          */
/* -------------------------------------------------------------------------- */
const Scene4Somatosensory: React.FC = () => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame * 0.3) * 16;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1e1b4b 0%, #312e81 65%, #1e293b 100%)",
      }}
    >
      {/* Ilustrasi Visual: Gesekan Kain -> Sinyal -> Otak */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Sinyal Gesekan Kiri */}
        <circle
          cx={280}
          cy={680}
          r={105}
          fill="#0f172a"
          stroke="#38bdf8"
          strokeWidth={6}
        />
        <text x={280} y={710} textAnchor="middle" fontSize={90}>
          👖
        </text>

        {/* Panah Salah Tafsir */}
        <path
          d={`M 390 680 Q 540 ${640 + wave} 690 680`}
          fill="none"
          stroke="#facc15"
          strokeWidth={8}
          strokeDasharray="18 14"
        />

        {/* Otak Kanan */}
        <circle
          cx={800}
          cy={680}
          r={105}
          fill="#064e3b"
          stroke="#34d399"
          strokeWidth={6}
        />
        <text x={800} y={710} textAnchor="middle" fontSize={90}>
          📱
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
