import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/troxler-fading/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const TroxlerFadingExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 412;
  const S2_START = 412;
  const S2_DUR = 356;
  const S3_START = 768;
  const S3_DUR = 514;
  const S4_START = 1282;
  const S4_DUR = 518;
  const S5_START = 1800;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/troxler_fading_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="TES ILUSI MATA"
      badgeTitle="TES ILUSI TITIK HILANG (TROXLER'S FADING)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 20} sfx="stamp" />
          <SceneSfxCue from={S4_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Ajakan Eksperimen */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1Intro />
      </Sequence>

      {/* Scene 2: Instruksi Fokus */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2FocusInstructions />
      </Sequence>

      {/* Scene 3: Eksperimen 15 Detik Langsung di Layar */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3TroxlerExperiment />
      </Sequence>

      {/* Scene 4: Penjelasan Ilmiah Troxler's Fading (Visual Mata & Otak) */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4NeuralAdaptation />
      </Sequence>

      {/* Scene 5: Penutup */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5Outro />
      </Sequence>
    </DedaunSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Lingkaran Pastel Troxler (12 Lingkaran Lembut Mengelilingi +)     */
/* -------------------------------------------------------------------------- */
const TroxlerPastelRing: React.FC<{
  centerY?: number;
  radius?: number;
  dotRadius?: number;
}> = ({ centerY = 900, radius = 250, dotRadius = 48 }) => {
  const colors = [
    "#fda4af",
    "#fdba74",
    "#fde047",
    "#86efac",
    "#67e8f9",
    "#93c5fd",
    "#c4b5fd",
    "#f0abfc",
    "#fda4af",
    "#fdba74",
    "#86efac",
    "#93c5fd",
  ];

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0 }}
    >
      <defs>
        <filter id="troxlerBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {colors.map((color, idx) => {
        const angle = (idx / colors.length) * Math.PI * 2 - Math.PI / 2;
        const cx = 540 + Math.cos(angle) * radius;
        const cy = centerY + Math.sin(angle) * radius;
        return (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={dotRadius}
            fill={color}
            opacity={0.78}
            filter="url(#troxlerBlur)"
          />
        );
      })}

      {/* Tanda Silang / Tambah Fokus di Tengah */}
      <line
        x1={520}
        y1={centerY}
        x2={560}
        y2={centerY}
        stroke="#1e293b"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1={540}
        y1={centerY - 20}
        x2={540}
        y2={centerY + 20}
        stroke="#1e293b"
        strokeWidth={6}
        strokeLinecap="round"
      />
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Ajakan Eksperimen (Visual + Subtitle Saja)            */
/* -------------------------------------------------------------------------- */
const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 8, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 60%, #cbd5e1 100%)",
      }}
    >
      <div style={{ transform: `scale(${pop})`, transformOrigin: "540px 840px" }}>
        <TroxlerPastelRing centerY={840} radius={240} dotRadius={46} />
      </div>

      {/* Karakter di Belakang Meja */}
      <div style={{ position: "absolute", left: 160, top: 1075 }}>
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
/* SCENE 2: Instruksi Fokus (Visual Ikon Mata & Tanda +)                      */
/* -------------------------------------------------------------------------- */
const Scene2FocusInstructions: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 65%, #cbd5e1 100%)",
      }}
    >
      <TroxlerPastelRing centerY={880} radius={250} dotRadius={48} />

      {/* Ikon Visual Minimalis Tanpa Teks Panjang */}
      <div
        style={{
          position: "absolute",
          top: 1300,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 48,
          fontSize: 64,
        }}
      >
        <span>🎯</span>
        <span>👀</span>
        <span>⏳</span>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Eksperimen 15 Detik (Statis agar Efek Troxler Bekerja!)           */
/* -------------------------------------------------------------------------- */
const Scene3TroxlerExperiment: React.FC = () => {
  const frame = useCurrentFrame();
  const secondsLeft = Math.max(
    1,
    15 - Math.floor(interpolate(frame, [0, 480], [0, 15], { extrapolateRight: "clamp" }))
  );

  return (
    <AbsoluteFill style={{ background: "#f1f5f9" }}>
      {/* Lingkaran Pastel & Tanda + Statis di Tengah */}
      <TroxlerPastelRing centerY={920} radius={260} dotRadius={50} />

      {/* Angka Hitung Mundur Minimalis */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#0f172a",
          color: "#facc15",
          width: 110,
          height: 110,
          borderRadius: 999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 52,
          fontWeight: 900,
          border: "4px solid #facc15",
        }}
      >
        {secondsLeft}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Penjelasan Ilmiah — Visual Retina & Otak (Minim Teks)             */
/* -------------------------------------------------------------------------- */
const Scene4NeuralAdaptation: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.15);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 65%, #334155 100%)",
      }}
    >
      {/* Ilustrasi Visual Mata -> Saraf -> Otak */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Mata Kiri */}
        <ellipse
          cx={300}
          cy={680}
          rx={120}
          ry={75}
          fill="#f8fafc"
          stroke="#38bdf8"
          strokeWidth={6}
        />
        <circle cx={300} cy={680} r={42} fill="#0284c7" />
        <circle cx={300} cy={680} r={18} fill="#0f172a" />

        {/* Jalur Saraf Optik */}
        <path
          d="M 420 680 Q 540 640 660 680"
          fill="none"
          stroke="#facc15"
          strokeWidth={8}
          strokeDasharray="18 14"
          opacity={0.4 + 0.6 * pulse}
        />

        {/* Otak Kanan */}
        <circle
          cx={780}
          cy={680}
          r={105}
          fill="#1e3a8a"
          stroke="#34d399"
          strokeWidth={6}
        />
        <text x={780} y={705} textAnchor="middle" fontSize={84}>
          🧠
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
/* SCENE 5: Penutup (Visual + Subtitle Saja)                                  */
/* -------------------------------------------------------------------------- */
const Scene5Outro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #fef3c7 0%, #fde68a 60%, #f59e0b 100%)",
      }}
    >
      <TroxlerPastelRing centerY={720} radius={200} dotRadius={40} />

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
