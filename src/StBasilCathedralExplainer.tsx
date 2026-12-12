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
import subtitlesData from "../content/st-basil-cathedral/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const StBasilCathedralExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 460;
  const S2_START = 460;
  const S2_DUR = 461;
  const S3_START = 921;
  const S3_DUR = 392;
  const S4_START = 1313;
  const S4_DUR = 331;
  const S5_START = 1644;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/st_basil_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="MOSKOW • RUSIA"
      badgeTitle="KATEDRAL SANTO BASIL (1555–1561)"
      sfxLayer={
        <>
          <SceneSfxCue from={S3_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (1555–1561, Tsar Ivan IV & Postnik Yakovlev) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1StBasilOverview />
      </Sequence>

      {/* Scene 2: Sembilan Kapel Terpadu & Fungsi Kubah Bawang Melawan Salju */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2OnionDomeSnow />
      </Sequence>

      {/* Scene 3: Struktur Bata Merah di Balik Plesteran Hias */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3RedBrickPlaster />
      </Sequence>

      {/* Scene 4: Pelestarian Warna Abad ke-17 & Restorasi Interior */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4ColorFrescoRestoration />
      </Sequence>

      {/* Scene 5: Penutup & Ikon Kebanggaan Moskow */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5MoscowLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Kubah Bawang (Onion Dome)                                         */
/* -------------------------------------------------------------------------- */
const OnionDome: React.FC<{
  cx: number;
  baseY: number;
  w: number;
  h: number;
  color: string;
  stripeColor?: string;
}> = ({ cx, baseY, w, h, color, stripeColor = "#facc15" }) => {
  return (
    <g>
      <path
        d={`M ${cx - w / 2} ${baseY}
           C ${cx - w * 0.72} ${baseY - h * 0.35}, ${cx - w * 0.45} ${baseY - h * 0.72}, ${cx} ${baseY - h}
           C ${cx + w * 0.45} ${baseY - h * 0.72}, ${cx + w * 0.72} ${baseY - h * 0.35}, ${cx + w / 2} ${baseY} Z`}
        fill={color}
        stroke="#1e293b"
        strokeWidth={3}
      />
      <path
        d={`M ${cx} ${baseY} L ${cx} ${baseY - h}`}
        stroke={stripeColor}
        strokeWidth={4}
        opacity={0.85}
      />
      {/* Salib / Puncak Emas */}
      <line
        x1={cx}
        y1={baseY - h}
        x2={cx}
        y2={baseY - h - 28}
        stroke="#facc15"
        strokeWidth={4}
      />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Siluet Katedral Santo Basil                                       */
/* -------------------------------------------------------------------------- */
const StBasilSvg: React.FC = () => {
  return (
    <g>
      {/* Fondasi Terpadu Sembilan Kapel */}
      <rect x={210} y={1480} width={660} height={220} fill="#e2e8f0" stroke="#475569" strokeWidth={3} />
      <rect x={250} y={1280} width={580} height={200} fill="#dc2626" stroke="#7f1d1d" strokeWidth={3} />

      {/* Menara Kiri & Kanan */}
      <rect x={270} y={1080} width={110} height={200} fill="#f8fafc" stroke="#475569" strokeWidth={3} />
      <OnionDome cx={325} baseY={1080} w={110} h={135} color="#16a34a" stripeColor="#facc15" />

      <rect x={700} y={1080} width={110} height={200} fill="#f8fafc" stroke="#475569" strokeWidth={3} />
      <OnionDome cx={755} baseY={1080} w={110} h={135} color="#2563eb" stripeColor="#f8fafc" />

      {/* Menara Tengah Tertinggi */}
      <rect x={470} y={920} width={140} height={360} fill="#f8fafc" stroke="#475569" strokeWidth={3} />
      <polygon points="465,920 615,920 540,700" fill="#dc2626" stroke="#7f1d1d" strokeWidth={3} />
      <OnionDome cx={540} baseY={700} w={90} h={115} color="#facc15" stripeColor="#b45309" />

      {/* Kubah Bawang Depan Kiri & Kanan */}
      <OnionDome cx={415} baseY={1180} w={95} h={120} color="#ef4444" stripeColor="#f8fafc" />
      <OnionDome cx={665} baseY={1180} w={95} h={120} color="#f97316" stripeColor="#16a34a" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (1555–1561, Tsar Ivan IV & Postnik Yakovlev)  */
/* -------------------------------------------------------------------------- */
const Scene1StBasilOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b162c 0%, #1e3a5f 60%, #334155 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <g opacity={reveal}>
          <StBasilSvg />
        </g>

        {/* Lapangan Merah Moskow (Y = 1700–1920) */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="MOSKOW • RUSIA"
        title="Katedral Santo Basil (1555–1561)"
        chips={[
          { label: "PEMRAKARSA", value: "Tsar Ivan IV", color: "#facc15" },
          { label: "ARSITEK", value: "Postnik Yakovlev" },
          { label: "SEJARAH", value: "Penaklukan Kazan" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Sembilan Kapel Terpadu & Fungsi Kubah Bawang Melawan Salju        */
/* -------------------------------------------------------------------------- */
const Scene2OnionDomeSnow: React.FC = () => {
  const frame = useCurrentFrame();
  const snowSlide = (frame * 12) % 300;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 60%, #475569 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Kubah Bawang Besar untuk Menunjukkan Fisika Salju Meluncur */}
        <OnionDome cx={540} baseY={1320} w={360} h={450} color="#ef4444" stripeColor="#facc15" />

        {/* Panah Salju Meluncur Turun di Kedua Sisi Kubah */}
        <path
          d="M 480 920 Q 340 1080 310 1320"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth={10}
          strokeDasharray="24 18"
          strokeDashoffset={-snowSlide}
        />
        <path
          d="M 600 920 Q 740 1080 770 1320"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth={10}
          strokeDasharray="24 18"
          strokeDashoffset={-snowSlide}
        />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="REKAYASA MUSIM DINGIN"
        title="9 Kapel & Kubah Bawang Anti-Salju"
        chips={[
          { label: "TATA LETAK", value: "9 Kapel, 1 Fondasi" },
          { label: "FUNGSI", value: "Salju Mudah Meluncur", color: "#38bdf8" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Struktur Bata Merah di Balik Plesteran Hias                       */
/* -------------------------------------------------------------------------- */
const Scene3RedBrickPlaster: React.FC = () => {
  const frame = useCurrentFrame();
  const peelX = interpolate(frame, [30, 220], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
        {/* Struktur Bata Merah Tersembunyi */}
        <rect x={240} y={840} width={600} height={440} rx={12} fill="#b91c1c" stroke="#7f1d1d" strokeWidth={4} />
        <text x={540} y={1080} textAnchor="middle" fill="#fef2f2" fontSize={34} fontWeight="bold">
          STRUKTUR BATA MERAH
        </text>

        {/* Lapisan Plesteran Hias yang Menggeser untuk Memperlihatkan Bata */}
        <g transform={`translate(${peelX}, 0)`}>
          <rect x={240} y={840} width={600} height={440} rx={12} fill="#f8fafc" stroke="#facc15" strokeWidth={5} />
          <text x={540} y={1080} textAnchor="middle" fill="#0f172a" fontSize={32} fontWeight="bold">
            PLESTERAN HIAS UKIR
          </text>
        </g>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="STRUKTUR TERSEMBUNYI"
        title="Bata Merah di Balik Plesteran Hias"
        chips={[
          { label: "MATERIAL", value: "Bata Merah Kokoh", color: "#f87171" },
          { label: "ESTETIKA", value: "Bentuk Nyala Api" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Pelestarian Warna Abad ke-17 & Restorasi Interior                 */
/* -------------------------------------------------------------------------- */
const Scene4ColorFrescoRestoration: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1e1b4b 0%, #312e81 60%, #1e293b 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <StBasilSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="RESTORASI & PELESTARIAN"
        title="Warna Abad ke-17 & Lukisan Interior"
        chips={[
          { label: "WARNA CERAH", value: "Ditambahkan Abad 17", color: "#facc15" },
          { label: "INTERIOR", value: "Restorasi Lukisan Dinding" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Ikon Kebanggaan Moskow                                  */
/* -------------------------------------------------------------------------- */
const Scene5MoscowLandmark: React.FC = () => {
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
        <StBasilSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="IKON DUNIA"
        title="Mahakarya Arsitektur Rusia"
        chips={[
          { label: "LOKASI", value: "Lapangan Merah, Moskow" },
          { label: "STATUS", value: "Warisan Dunia UNESCO", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
