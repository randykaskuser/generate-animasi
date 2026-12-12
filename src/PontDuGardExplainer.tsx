import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/pont-du-gard/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const PontDuGardExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 472;
  const S2_START = 472;
  const S2_DUR = 406;
  const S3_START = 878;
  const S3_DUR = 454;
  const S4_START = 1332;
  const S4_DUR = 288;
  const S5_START = 1620;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/pont_du_gard_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PRANCIS • ROMAWI"
      badgeTitle="PONT DU GARD (ABAD 1 M)"
      sfxLayer={
        <>
          <SceneSfxCue from={S3_START + 30} sfx="construction" />
          <SceneSfxCue from={S5_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (48,8m, Saluran 50 km ke Nimes) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1PontDuGardOverview />
      </Sequence>

      {/* Scene 2: Keajaiban Gradien Kemiringan (24 cm per Kilometer) */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2GradientSlope />
      </Sequence>

      {/* Scene 3: Tiga Tingkat Lengkungan Batu Kapur Kuning Tanpa Semen */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3MortarlessArches />
      </Sequence>

      {/* Scene 4: Penguatan Fondasi & Konservasi Modern */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Conservation />
      </Sequence>

      {/* Scene 5: Penutup & Warisan Romawi */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5RomanHeritage />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Tiga Tingkat Lengkungan Batu Kapur Kuning Pont du Gard            */
/* -------------------------------------------------------------------------- */
const PontDuGardSvg: React.FC = () => {
  return (
    <g>
      {/* Sungai Gardon di Bawah */}
      <rect x={0} y={1540} width={1080} height={160} fill="#0369a1" />

      {/* Tingkat 1 (Bawah — 6 Lengkungan Besar) */}
      <rect x={80} y={1320} width={920} height={220} fill="#eab308" stroke="#854d0e" strokeWidth={3} />
      {[160, 310, 460, 610, 760, 910].map((cx, idx) => (
        <path
          key={idx}
          d={`M ${cx - 48} 1540 L ${cx - 48} 1420 A 48 48 0 0 1 ${cx + 48} 1420 L ${cx + 48} 1540 Z`}
          fill="#0b162c"
        />
      ))}

      {/* Tingkat 2 (Tengah — 11 Lengkungan Sedang) */}
      <rect x={60} y={1080} width={960} height={240} fill="#facc15" stroke="#854d0e" strokeWidth={3} />
      {[130, 230, 330, 430, 530, 630, 730, 830, 930].map((cx, idx) => (
        <path
          key={idx}
          d={`M ${cx - 34} 1320 L ${cx - 34} 1180 A 34 34 0 0 1 ${cx + 34} 1180 L ${cx + 34} 1320 Z`}
          fill="#0b162c"
        />
      ))}

      {/* Tingkat 3 (Atas — Saluran Air & Lengkungan Kecil) */}
      <rect x={40} y={920} width={1000} height={160} fill="#fde047" stroke="#854d0e" strokeWidth={3} />
      {[100, 175, 250, 325, 400, 475, 550, 625, 700, 775, 850, 925, 1000].map((cx, idx) => (
        <path
          key={idx}
          d={`M ${cx - 22} 1080 L ${cx - 22} 990 A 22 22 0 0 1 ${cx + 22} 990 L ${cx + 22} 1080 Z`}
          fill="#0b162c"
        />
      ))}

      {/* Saluran Air di Puncak */}
      <rect x={40} y={900} width={1000} height={22} fill="#38bdf8" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (48,8m, Saluran 50 km ke Nimes)               */
/* -------------------------------------------------------------------------- */
const Scene1PontDuGardOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b162c 0%, #1e3a8a 60%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g opacity={reveal}>
          <PontDuGardSvg />
        </g>
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 100, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="PRANCIS • ROMAWI"
        title="Pont du Gard (Abad ke-1 M)"
        chips={[
          { label: "TINGGI", value: "48,8 Meter", color: "#facc15" },
          { label: "SALURAN", value: "50 KM ke Nimes" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Keajaiban Gradien Kemiringan (24 cm per Kilometer)                */
/* -------------------------------------------------------------------------- */
const Scene2GradientSlope: React.FC = () => {
  const frame = useCurrentFrame();
  const flow = (frame * 12) % 240;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0c4a6e 0%, #0284c7 60%, #0369a1 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Saluran Air dengan Kemiringan Presisi 24 cm/km */}
        <line x1={80} y1={1020} x2={1000} y2={1140} stroke="#fde047" strokeWidth={24} />
        <line
          x1={80}
          y1={1005}
          x2={1000}
          y2={1125}
          stroke="#38bdf8"
          strokeWidth={16}
          strokeDasharray="28 18"
          strokeDashoffset={-flow}
        />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="PRESISI HIDROLIKA"
        title="Gradien Kemiringan 24 cm / KM"
        chips={[
          { label: "TOTAL TURUN", value: "12 m per 50 KM", color: "#38bdf8" },
          { label: "ALIRAN", value: "Konstan & Stabil" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Tiga Tingkat Lengkungan Batu Kapur Kuning Tanpa Semen             */
/* -------------------------------------------------------------------------- */
const Scene3MortarlessArches: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1c1917 0%, #292524 60%, #44403c 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Balok Batu Kapur Kuning 6 Ton Tanpa Semen */}
        <rect x={240} y={960} width={280} height={140} rx={8} fill="#eab308" stroke="#854d0e" strokeWidth={4} />
        <rect x={540} y={960} width={280} height={140} rx={8} fill="#facc15" stroke="#854d0e" strokeWidth={4} />
        <rect x={390} y={810} width={280} height={140} rx={8} fill="#fde047" stroke="#854d0e" strokeWidth={4} />
        <text x={530} y={890} textAnchor="middle" fill="#422006" fontSize={32} fontWeight="bold">
          6 TON • TANPA SEMEN
        </text>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="TEKNIK BATU KERING"
        title="Batu Kapur Kuning 6 Ton / Balok"
        chips={[
          { label: "PEREKAT", value: "Tanpa Semen", color: "#fde047" },
          { label: "KEKUATAN", value: "Gesekan & Gravitasi" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Penguatan Fondasi & Konservasi Modern                             */
/* -------------------------------------------------------------------------- */
const Scene4Conservation: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 60%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <PontDuGardSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="KONSERVASI MODERN"
        title="Penguatan Fondasi Sungai Gardon"
        chips={[
          { label: "PERAWATAN", value: "Proteksi Erosi Batu", color: "#22c55e" },
          { label: "STATUS", value: "Cagar Budaya Dunia" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Warisan Romawi                                          */
/* -------------------------------------------------------------------------- */
const Scene5RomanHeritage: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1a1b3a 0%, #4c1d95 45%, #c2410c 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <PontDuGardSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="MAHAKARYA ROMAWI"
        title="Jembatan Akuaduk Tertinggi di Dunia"
        chips={[
          { label: "LOKASI", value: "Vers-Pont-du-Gard, Prancis" },
          { label: "WARISAN", value: "UNESCO World Heritage", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
