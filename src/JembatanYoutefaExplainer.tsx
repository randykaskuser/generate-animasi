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
  SeismicFaultWave,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
  VehicleSfxCue,
  computeSeismicSimulation,
} from "./components/timeforge";
import subtitlesData from "../content/jembatan-youtefa/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const JembatanYoutefaExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 434;
  const S2_START = 434;
  const S2_DUR = 430;
  const S3_START = 864;
  const S3_DUR = 278;
  const S4_START = 1142;
  const S4_DUR = 261;
  const S5_START = 1403;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/jembatan_youtefa_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="JAYAPURA • PAPUA"
      badgeTitle="JEMBATAN YOUTEFA (2015–2019)"
      sfxLayer={
        <>
          <VehicleSfxCue from={100} kind="car_pass" />
          <SceneSfxCue from={S3_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 35} sfx="earthquake" />
          <VehicleSfxCue from={S5_START + 40} kind="car_pass" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (2015–2019, Teluk Youtefa 733m) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1YoutefaOverview />
      </Sequence>

      {/* Scene 2: Pelayaran Raksasa Surabaya – Papua (>3.200 km) */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2BargeVoyage />
      </Sequence>

      {/* Scene 3: Pengangkatan Strand Jack ke Atas Pilar */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3StrandJackLift />
      </Sequence>

      {/* Scene 4: Fondasi Tahan Gempa Zona Tektonik Papua */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4SeismicFoundation />
      </Sequence>

      {/* Scene 5: Penutup & Ikon Kebanggaan Papua */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5PapuaLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Pelengkung Baja Merah Jembatan Youtefa                            */
/* -------------------------------------------------------------------------- */
const RedSteelArchSvg: React.FC<{ offsetY?: number }> = ({ offsetY = 0 }) => {
  return (
    <g transform={`translate(0, ${offsetY})`}>
      {/* Dek Jalan Jembatan */}
      <rect x={0} y={1180} width={1080} height={34} fill="#334155" />
      <line
        x1={0}
        y1={1197}
        x2={1080}
        y2={1197}
        stroke="#facc15"
        strokeWidth={3}
        strokeDasharray="24 18"
      />

      {/* Pelengkung Baja Merah (Steel Arch 433m) */}
      <path
        d="M 160 1180 Q 540 720 920 1180"
        fill="none"
        stroke="#dc2626"
        strokeWidth={24}
        strokeLinecap="round"
      />
      <path
        d="M 160 1180 Q 540 755 920 1180"
        fill="none"
        stroke="#ef4444"
        strokeWidth={10}
      />

      {/* Kabel Penggantung Vertikal */}
      {[260, 340, 420, 500, 580, 660, 740, 820].map((x, idx) => {
        const t = (x - 160) / 760;
        const archY = 1180 - Math.sin(t * Math.PI) * 230;
        return (
          <line
            key={idx}
            x1={x}
            y1={archY}
            x2={x}
            y2={1180}
            stroke="#e2e8f0"
            strokeWidth={3}
          />
        );
      })}
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (2015–2019, Teluk Youtefa 733m)               */
/* -------------------------------------------------------------------------- */
const Scene1YoutefaOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const carX = interpolate(frame, [0, 434], [-180, 1220]);
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b162c 0%, #1e3a8a 55%, #0284c7 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Perbukitan Hijau Teluk Youtefa */}
        <path
          d="M 0 1200 Q 220 1020 460 1180 L 460 1420 L 0 1420 Z"
          fill="#14532d"
        />
        <path
          d="M 620 1180 Q 860 1000 1080 1180 L 1080 1420 L 620 1420 Z"
          fill="#166534"
        />

        {/* Air Teluk Youtefa */}
        <rect x={0} y={1380} width={1080} height={320} fill="#0369a1" />

        {/* Pilar & Jembatan */}
        <g opacity={reveal}>
          <rect x={140} y={1214} width={48} height={486} fill="#64748b" />
          <rect x={892} y={1214} width={48} height={486} fill="#64748b" />
          <RedSteelArchSvg />

          {/* Mobil Melaju Maju */}
          <g transform={`translate(${carX}, 1146)`}>
            <rect x={0} y={8} width={86} height={24} rx={6} fill="#facc15" />
            <circle cx={20} cy={32} r={8} fill="#0f172a" />
            <circle cx={66} cy={32} r={8} fill="#0f172a" />
          </g>
        </g>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 120, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="JAYAPURA • PAPUA"
        title="Jembatan Youtefa (2015–2019)"
        chips={[
          { label: "PANJANG", value: "733 m (Total 11,6 km)", color: "#facc15" },
          { label: "BENTANG UTAMA", value: "433 m Steel Arch" },
          { label: "AKSES", value: "Jayapura – Skouw" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Pelayaran Raksasa Surabaya – Papua (>3.200 km)                    */
/* -------------------------------------------------------------------------- */
const Scene2BargeVoyage: React.FC = () => {
  const frame = useCurrentFrame();
  const shipX = interpolate(frame, [0, 430], [-240, 260], {
    extrapolateRight: "clamp",
  });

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
        {/* Lautan Nusantara */}
        <rect x={0} y={1340} width={1080} height={580} fill="#0c4a6e" />

        {/* Kapal Tongkang Raksasa Membawa Pelengkung Baja Merah */}
        <g transform={`translate(${shipX}, 0)`}>
          <polygon
            points="140,1320 940,1320 880,1410 200,1410"
            fill="#334155"
            stroke="#94a3b8"
            strokeWidth={4}
          />
          <RedSteelArchSvg offsetY={140} />
        </g>
      </svg>

      <TimeForgeTopInfoCard
        category="LOGISTIK MARITIM"
        title="Dirakit di Surabaya, Berlayar ke Papua"
        chips={[
          { label: "JARAK LAYAR", value: "> 3.200 KM", color: "#38bdf8" },
          { label: "ARMADA", value: "Kapal Tongkang Raksasa" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Pengangkatan Strand Jack ke Atas Pilar                            */
/* -------------------------------------------------------------------------- */
const Scene3StrandJackLift: React.FC = () => {
  const frame = useCurrentFrame();
  const liftY = interpolate(frame, [20, 220], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0f172a 0%, #1e293b 60%, #0369a1 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Pilar Kiri & Kanan */}
        <rect x={140} y={1180} width={48} height={520} fill="#64748b" />
        <rect x={892} y={1180} width={48} height={520} fill="#64748b" />

        {/* Kabel Strand Jack */}
        <line x1={164} y1={820} x2={164} y2={1180 + liftY} stroke="#facc15" strokeWidth={5} strokeDasharray="10 8" />
        <line x1={916} y1={820} x2={916} y2={1180 + liftY} stroke="#facc15" strokeWidth={5} strokeDasharray="10 8" />

        <RedSteelArchSvg offsetY={liftY} />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 120, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="TEKNIK PENGANGKATAN"
        title="Teknologi Strand Jack Presisi"
        chips={[
          { label: "BEBAN", value: "Ribuan Ton Baja", color: "#facc15" },
          { label: "METODE", value: "Angkat Vertikal ke Pilar" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Fondasi Tahan Gempa Zona Tektonik Papua                           */
/* -------------------------------------------------------------------------- */
const Scene4SeismicFoundation: React.FC = () => {
  const frame = useCurrentFrame();
  const sim = computeSeismicSimulation(frame, 35, 200);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1a1025 0%, #2a183b 60%, #1c2541 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <SeismicFaultWave
          y={1560}
          frame={frame}
          active={sim.active}
          dustExpand={sim.dustExpand}
        />

        <g transform={`translate(${sim.quakeX}, 0)`}>
          <rect x={140} y={1180} width={48} height={520} fill="#64748b" />
          <rect x={892} y={1180} width={48} height={520} fill="#64748b" />
          <RedSteelArchSvg />
        </g>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="ZONA TEKTONIK PAPUA"
        title="Fondasi Dalam Tahan Gempa Tinggi"
        chips={[
          { label: "KETAHANAN", value: "Struktur Seismik Tinggi", color: "#22c55e" },
          { label: "LOKASI", value: "Patahan Aktif Papua" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Ikon Kebanggaan Papua                                   */
/* -------------------------------------------------------------------------- */
const Scene5PapuaLandmark: React.FC = () => {
  const frame = useCurrentFrame();
  const carX = interpolate(frame, [0, 264], [-180, 1220]);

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
        <rect x={0} y={1380} width={1080} height={320} fill="#1e3a8a" />
        <rect x={140} y={1214} width={48} height={486} fill="#64748b" />
        <rect x={892} y={1214} width={48} height={486} fill="#64748b" />
        <RedSteelArchSvg />

        <g transform={`translate(${carX}, 1146)`}>
          <rect x={0} y={8} width={86} height={24} rx={6} fill="#38bdf8" />
          <circle cx={20} cy={32} r={8} fill="#0f172a" />
          <circle cx={66} cy={32} r={8} fill="#0f172a" />
        </g>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="IKON INDONESIA TIMUR"
        title="Kebanggaan Masyarakat Papua"
        chips={[
          { label: "TELUK", value: "Youtefa, Jayapura" },
          { label: "PERAN", value: "Gerbang Kemajuan Timur", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
