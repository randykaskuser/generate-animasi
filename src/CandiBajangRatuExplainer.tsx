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
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/candi-bajang-ratu/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const CandiBajangRatuExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 471;
  const S2_START = 471;
  const S2_DUR = 412;
  const S3_START = 883;
  const S3_DUR = 403;
  const S4_START = 1286;
  const S4_DUR = 490;
  const S5_START = 1776;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/candi_bajang_ratu_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="MAJAPAHIT • TROWULAN"
      badgeTitle="CANDI BAJANG RATU (ABAD 14)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 40} sfx="construction" />
          <SceneSfxCue from={S4_START + 50} sfx="construction" />
          <SceneSfxCue from={S5_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Gapura Paduraksa 16,5m Abad ke-14 (Raja Jayanegara) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1BajangRatuOverview />
      </Sequence>

      {/* Scene 2: Teknik Gosok Bata Merah Tanpa Semen & Batu Andesit */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2BrickRubbingAndesite />
      </Sequence>

      {/* Scene 3: Desain Atap Bertingkat Ramping Bersayap (Pemecah Angin) */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3WindAerodynamics />
      </Sequence>

      {/* Scene 4: Proyek Pemugaran Menyeluruh 1989–1992 */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Restoration1989 />
      </Sequence>

      {/* Scene 5: Penutup & Warisan Majapahit */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5TrowulanHeritage />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Arsitektur Gapura Candi Bajang Ratu (Bata Merah + Andesit)        */
/* -------------------------------------------------------------------------- */
const BajangRatuGateSvg: React.FC<{ tiltDeg?: number }> = ({ tiltDeg = 0 }) => {
  return (
    <g transform={`rotate(${tiltDeg}, 540, 1680)`}>
      {/* Tangga & Fondasi Batu Andesit Abu-abu */}
      <rect x={310} y={1580} width={460} height={120} fill="#64748b" stroke="#334155" strokeWidth={3} />
      <rect x={350} y={1520} width={380} height={60} fill="#94a3b8" stroke="#334155" strokeWidth={3} />

      {/* Badan Gapura Bata Merah */}
      <rect x={380} y={1160} width={320} height={360} fill="#b45309" stroke="#78350f" strokeWidth={3} />
      {/* Sayap Kiri & Kanan */}
      <polygon points="320,1320 380,1260 380,1520 320,1520" fill="#9a3412" stroke="#78350f" strokeWidth={3} />
      <polygon points="760,1320 700,1260 700,1520 760,1520" fill="#9a3412" stroke="#78350f" strokeWidth={3} />

      {/* Pintu Paduraksa & Ambang Batu Andesit */}
      <rect x={480} y={1260} width={120} height={260} fill="#1e293b" />
      <rect x={468} y={1240} width={144} height={26} fill="#94a3b8" stroke="#334155" strokeWidth={2} />

      {/* Atap Bertingkat Ramping Bersayap (Paduraksa Majapahit) */}
      <polygon points="365,1160 715,1160 690,1070 390,1070" fill="#c2410c" stroke="#78350f" strokeWidth={3} />
      <polygon points="400,1070 680,1070 655,980 425,980" fill="#b45309" stroke="#78350f" strokeWidth={3} />
      <polygon points="435,980 645,980 620,890 460,890" fill="#c2410c" stroke="#78350f" strokeWidth={3} />
      <polygon points="470,890 610,890 590,800 490,800" fill="#b45309" stroke="#78350f" strokeWidth={3} />
      <polygon points="500,800 580,800 562,715 518,715" fill="#c2410c" stroke="#78350f" strokeWidth={3} />
      {/* Kemuncak / Puncak Gapura */}
      <polygon points="522,715 558,715 540,635" fill="#9a3412" stroke="#78350f" strokeWidth={3} />

      {/* Surya Majapahit */}
      <circle cx={540} cy={1115} r={22} fill="#facc15" stroke="#78350f" strokeWidth={3} />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Gapura Paduraksa 16,5m Abad ke-14 (Raja Jayanegara)               */
/* -------------------------------------------------------------------------- */
const Scene1BajangRatuOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 55%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Pepohonan Trowulan di Latar */}
        <circle cx={140} cy={1560} r={140} fill="#14532d" opacity={0.7} />
        <circle cx={940} cy={1560} r={150} fill="#14532d" opacity={0.7} />

        <g opacity={reveal}>
          <BajangRatuGateSvg />
        </g>

        {/* Pijakan Tanah Trowulan (Y = 1700–1920) */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      {/* Peneliti di Dekat Gapura (Skala Realistis 0.16) */}
      <div style={{ position: "absolute", left: 160, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="TROWULAN • MOJOKERTO"
        title="Candi Bajang Ratu (Abad 14)"
        chips={[
          { label: "TINGGI", value: "16,5 Meter", color: "#facc15" },
          { label: "TIPE", value: "Gapura Paduraksa" },
          { label: "ERA", value: "Raja Jayanegara" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Teknik Gosok Bata Merah Tanpa Semen & Batu Andesit                */
/* -------------------------------------------------------------------------- */
const Scene2BrickRubbingAndesite: React.FC = () => {
  const frame = useCurrentFrame();
  const rubX = Math.sin(frame * 0.35) * 26;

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
        {/* Ilustrasi Teknik Gosok Bata Merah Tanpa Semen */}
        <rect x={280} y={960} width={520} height={140} rx={8} fill="#b45309" stroke="#78350f" strokeWidth={4} />
        <g transform={`translate(${rubX}, 0)`}>
          <rect x={310} y={810} width={460} height={140} rx={8} fill="#c2410c" stroke="#facc15" strokeWidth={4} />
          <text x={540} y={890} textAnchor="middle" fill="#fef3c7" fontSize={30} fontWeight="bold">
            TEKNIK GOSOK TANPA SEMEN
          </text>
        </g>

        {/* Fondasi Batu Andesit di Bawah */}
        <rect x={200} y={1140} width={680} height={140} rx={8} fill="#64748b" stroke="#cbd5e1" strokeWidth={4} />
        <text x={540} y={1220} textAnchor="middle" fill="#f8fafc" fontSize={28} fontWeight="bold">
          BATU ANDESIT (FONDASI & RELIEF)
        </text>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 140, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="TEKNIK KONSTRUKSI"
        title="Bata Merah Gosok & Batu Andesit"
        chips={[
          { label: "PEREKAT", value: "Tanpa Semen (Teknik Gosok)", color: "#fb923c" },
          { label: "RELIEF", value: "Sri Tanjung & Ramayana" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Desain Atap Bertingkat Ramping Bersayap (Pemecah Beban Angin)     */
/* -------------------------------------------------------------------------- */
const Scene3WindAerodynamics: React.FC = () => {
  const frame = useCurrentFrame();
  const windOffset = (frame * 14) % 400;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b162c 0%, #162e52 60%, #1e3f6e 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <BajangRatuGateSvg />

        {/* Garis Aliran Angin Terpecah oleh Atap Bertingkat */}
        {[760, 880, 1000].map((y, idx) => (
          <path
            key={idx}
            d={`M ${80 + windOffset} ${y} Q 340 ${y - 30} 540 ${y - 60} Q 740 ${y - 30} ${1000} ${y}`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={5}
            strokeDasharray="24 18"
            opacity={0.85}
          />
        ))}

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="REKAYASA AERODINAMIKA"
        title="Atap Bertingkat Ramping Bersayap"
        chips={[
          { label: "ORNAMEN", value: "Surya Majapahit", color: "#facc15" },
          { label: "FUNGSI", value: "Memecah Beban Angin" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Proyek Pemugaran Menyeluruh (1989–1992)                           */
/* -------------------------------------------------------------------------- */
const Scene4Restoration1989: React.FC = () => {
  const frame = useCurrentFrame();
  const tiltDeg = interpolate(frame, [40, 260], [5.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
        <BajangRatuGateSvg tiltDeg={tiltDeg} />

        {/* Perancah Pemugaran 1989–1992 */}
        <line x1={270} y1={700} x2={270} y2={1700} stroke="#f59e0b" strokeWidth={6} />
        <line x1={810} y1={700} x2={810} y2={1700} stroke="#f59e0b" strokeWidth={6} />
        <line x1={270} y1={950} x2={810} y2={950} stroke="#f59e0b" strokeWidth={4} strokeDasharray="16 12" />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 150, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="PROYEK PEMUGARAN"
        title="Restorasi Menyeluruh (1989–1992)"
        chips={[
          { label: "MASALAH", value: "Kemiringan Penurunan Tanah" },
          { label: "HASIL", value: "Tegak Presisi Kembali", color: "#22c55e" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Warisan Majapahit                                       */
/* -------------------------------------------------------------------------- */
const Scene5TrowulanHeritage: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1e1b4b 0%, #4c1d95 45%, #c2410c 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <BajangRatuGateSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="WARISAN NUSANTARA"
        title="Mahakarya Bata Merah Majapahit"
        chips={[
          { label: "LOKASI", value: "Trowulan, Jawa Timur" },
          { label: "STATUS", value: "Cagar Budaya Nasional", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
