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
import subtitlesData from "../content/jembatan-pasupati/subtitles.json";

export const JembatanPasupatiExplainer: React.FC = () => {
  // Narration pause midpoints from subtitles.json (2053 frames @ 30 FPS)
  const S1_START = 0;
  const S1_DUR = 403;
  const S2_START = 403;
  const S2_DUR = 412;
  const S3_START = 815;
  const S3_DUR = 447;
  const S4_START = 1262;
  const S4_DUR = 438;
  const S5_START = 1700;
  const S5_DUR = 353;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/jembatan_pasupati_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={subtitlesData.totalFrames}
      badgeLabel="TEKNIK SIPIL • BANDUNG"
      badgeTitle="JEMBATAN PASUPATI (2005)"
      sfxLayer={
        <>
          <VehicleSfxCue from={120} kind="car_pass" />
          <SceneSfxCue from={S2_START + 45} sfx="construction" />
          <SceneSfxCue from={S3_START + 55} sfx="earthquake" />
          <VehicleSfxCue from={S5_START + 40} kind="car_pass" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (2005, 2,8 km, Cable-Stayed Pertama di Indonesia) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1PasupatiOverview />
      </Sequence>

      {/* Scene 2: Teknologi Segmental Box Girder Pracetak */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2SegmentalBoxGirder />
      </Sequence>

      {/* Scene 3: Peredam Gempa Lock-Up Device (LUD) Pertama di Indonesia */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3LockUpDeviceQuake />
      </Sequence>

      {/* Scene 4: Menara Kabel Pancang & Perawatan Sensor Modern */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4CableSensorMaintenance />
      </Sequence>

      {/* Scene 5: Penutup & Ikon Kebanggaan Kota Bandung */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5BandungLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Jembatan Pasupati 2005 — Lembah Sungai Cikapundung Bandung        */
/* -------------------------------------------------------------------------- */
const Scene1PasupatiOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const carX = interpolate(frame, [0, 403], [-180, 1240], {
    extrapolateRight: "clamp",
  });
  const reveal = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0b162c 0%, #173058 55%, #274a7a 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Pegunungan Bandung (Tangkuban Perahu / Lembang) */}
        <path
          d="M 0 1120 Q 180 940 360 1060 Q 540 900 760 1030 Q 940 930 1080 1050 L 1080 1700 L 0 1700 Z"
          fill="#10213d"
        />
        <path
          d="M 0 1240 Q 260 1130 520 1220 Q 820 1120 1080 1210 L 1080 1700 L 0 1700 Z"
          fill="#142947"
        />

        {/* Lembah & Sungai Cikapundung */}
        <path
          d="M 0 1540 Q 280 1480 540 1550 Q 820 1620 1080 1520 L 1080 1720 L 0 1720 Z"
          fill="#0f3454"
        />
        <path
          d="M 0 1600 Q 280 1555 540 1605 Q 820 1655 1080 1585"
          fill="none"
          stroke="#38bdf8"
          strokeWidth={4}
          opacity={0.45}
        />

        {/* Dek Jalan Layang Pasupati */}
        <g opacity={reveal}>
          {/* Pilar Beton Tinggi di Lembah Cikapundung */}
          <rect x={180} y={1140} width={44} height={560} fill="#475569" />
          <rect x={518} y={1140} width={44} height={560} fill="#64748b" />
          <rect x={856} y={1140} width={44} height={560} fill="#475569" />

          {/* Menara Pilon Utama Cable-Stayed */}
          <polygon
            points="515,620 565,620 582,1140 498,1140"
            fill="#cbd5e1"
            stroke="#334155"
            strokeWidth={3}
          />
          <rect x={522} y={640} width={36} height={18} fill="#ef4444" />

          {/* Kabel Pancang (Cable-Stayed) */}
          {[
            [540, 660, 120, 1110],
            [540, 700, 210, 1110],
            [540, 740, 300, 1110],
            [540, 780, 390, 1110],
            [540, 660, 960, 1110],
            [540, 700, 870, 1110],
            [540, 740, 780, 1110],
            [540, 780, 690, 1110],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#e2e8f0"
              strokeWidth={3}
              opacity={0.85}
            />
          ))}

          {/* Box Girder & Jalan Raya di Atas */}
          <rect x={0} y={1110} width={1080} height={36} fill="#334155" />
          <rect x={0} y={1102} width={1080} height={10} fill="#94a3b8" />
          <line
            x1={0}
            y1={1126}
            x2={1080}
            y2={1126}
            stroke="#facc15"
            strokeWidth={3}
            strokeDasharray="24 18"
          />

          {/* Mobil Melaju Maju di Atas Jembatan */}
          <g transform={`translate(${carX}, 1074)`}>
            <rect x={0} y={8} width={86} height={24} rx={6} fill="#f59e0b" />
            <polygon points="16,8 28,0 62,0 74,8" fill="#fde68a" />
            <circle cx={20} cy={32} r={8} fill="#0f172a" />
            <circle cx={66} cy={32} r={8} fill="#0f172a" />
          </g>
        </g>

        {/* Jalan Raya Kota Bandung di Bawah (Y = 1700–1920) */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
        <line
          x1={0}
          y1={1790}
          x2={1080}
          y2={1790}
          stroke="#facc15"
          strokeWidth={4}
          strokeDasharray="32 24"
        />
      </svg>

      {/* Insinyur Mengamati Jembatan (Skala Realistis 0.16) */}
      <div style={{ position: "absolute", left: 110, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      {/* Kartu Info Atas (Z-Order Tertinggi) */}
      <TimeForgeTopInfoCard
        category="BANDUNG • JAWA BARAT"
        title="Jembatan Pasupati (2005)"
        chips={[
          { label: "PANJANG", value: "2,8 KM" },
          { label: "TIPE", value: "Cable-Stayed #1 RI", color: "#38bdf8" },
          { label: "LOKASI", value: "Lembah Cikapundung" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Teknologi Segmental Box Girder Pracetak                           */
/* -------------------------------------------------------------------------- */
const Scene2SegmentalBoxGirder: React.FC = () => {
  const frame = useCurrentFrame();

  const liftY = interpolate(frame, [20, 200], [-220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trafficX = interpolate(frame, [0, 412], [-160, 1220]);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #0d1b33 0%, #1b365d 60%, #2b4f82 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Pilar Penyangga */}
        <rect x={210} y={1080} width={56} height={620} fill="#475569" />
        <rect x={814} y={1080} width={56} height={620} fill="#475569" />

        {/* Launching Gantry Crane di Atas */}
        <rect x={140} y={760} width={800} height={28} fill="#f59e0b" />
        <rect x={210} y={788} width={32} height={220} fill="#d97706" />
        <rect x={838} y={788} width={32} height={220} fill="#d97706" />

        {/* Segmen Box Girder yang Sudah Terpasang */}
        {[120, 230, 340, 620, 730, 840].map((x, idx) => (
          <g key={idx} transform={`translate(${x}, 1000)`}>
            <polygon
              points="0,0 104,0 92,80 12,80"
              fill="#94a3b8"
              stroke="#334155"
              strokeWidth={3}
            />
          </g>
        ))}

        {/* Segmen Box Girder Tengah yang Diangkat dari Atas */}
        <g transform={`translate(486, ${1000 + liftY})`}>
          <line
            x1={52}
            y1={-212 - liftY}
            x2={52}
            y2={0}
            stroke="#e2e8f0"
            strokeWidth={4}
            strokeDasharray="8 6"
          />
          <polygon
            points="0,0 104,0 92,80 12,80"
            fill="#cbd5e1"
            stroke="#facc15"
            strokeWidth={4}
          />
          <text
            x={52}
            y={48}
            textAnchor="middle"
            fill="#0f172a"
            fontSize={22}
            fontWeight="bold"
          >
            PRECAST
          </text>
        </g>

        {/* Jalan Raya Padat di Bawah Tetap Berjalan Lancar */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
        <line
          x1={0}
          y1={1790}
          x2={1080}
          y2={1790}
          stroke="#facc15"
          strokeWidth={4}
          strokeDasharray="32 24"
        />

        {/* Mobil di Jalan Bawah */}
        <g transform={`translate(${trafficX}, 1730)`}>
          <rect x={0} y={8} width={96} height={28} rx={6} fill="#38bdf8" />
          <circle cx={22} cy={36} r={9} fill="#0f172a" />
          <circle cx={74} cy={36} r={9} fill="#0f172a" />
        </g>
      </svg>

      {/* Insinyur Mengawasi Perakitan */}
      <div style={{ position: "absolute", left: 120, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="KONSTRUKSI MODERN"
        title="Segmental Box Girder Pracetak"
        chips={[
          { label: "METODE", value: "Dirakit dari Atas" },
          { label: "LALU LINTAS", value: "Tetap Lancar", color: "#22c55e" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Peredam Gempa Lock-Up Device (LUD) Pertama di Indonesia           */
/* -------------------------------------------------------------------------- */
const Scene3LockUpDeviceQuake: React.FC = () => {
  const frame = useCurrentFrame();

  const sim = computeSeismicSimulation(frame, 45, 225);
  const shakeX = sim.quakeX * 1.4;
  const locked = frame >= 80 && frame <= 230;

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
        {/* Gelombang Sesar Aktif Bandung */}
        <SeismicFaultWave
          y={1540}
          frame={frame}
          active={sim.active}
          dustExpand={sim.dustExpand}
        />

        {/* Sambungan Jembatan & Peredam Gempa LUD */}
        <g transform={`translate(${shakeX}, 0)`}>
          {/* Balok Kiri & Kanan */}
          <rect
            x={80}
            y={1020}
            width={380}
            height={110}
            fill="#475569"
            stroke="#94a3b8"
            strokeWidth={3}
          />
          <rect
            x={620}
            y={1020}
            width={380}
            height={110}
            fill="#475569"
            stroke="#94a3b8"
            strokeWidth={3}
          />

          {/* Silinder Lock-Up Device (LUD) di Tengah Sambungan */}
          <rect
            x={440}
            y={1045}
            width={200}
            height={60}
            rx={12}
            fill={locked ? "#ef4444" : "#22c55e"}
            stroke="#f8fafc"
            strokeWidth={4}
          />
          <text
            x={540}
            y={1083}
            textAnchor="middle"
            fill="#ffffff"
            fontSize={24}
            fontWeight="bold"
          >
            {locked ? "LUD LOCKED!" : "LUD READY"}
          </text>
        </g>

        {/* Pijakan Bawah */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="REKAYASA GEMPA"
        title="Peredam Gempa Lock-Up Device (LUD)"
        chips={[
          { label: "INOVASI", value: "Pertama di Indonesia", color: "#facc15" },
          { label: "FUNGSI", value: "Redam Sesar Aktif Bandung" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Menara Kabel Pancang & Perawatan Sensor Modern                    */
/* -------------------------------------------------------------------------- */
const Scene4CableSensorMaintenance: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.18);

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
        {/* Menara Pilon */}
        <polygon points="510,580 570,580 590,1220 490,1220" fill="#cbd5e1" />
        <rect x={0} y={1220} width={1080} height={42} fill="#334155" />

        {/* Kabel Pancang dengan Titik Sensor */}
        {[
          [540, 640, 160, 1220],
          [540, 700, 280, 1220],
          [540, 760, 400, 1220],
          [540, 640, 920, 1220],
          [540, 700, 800, 1220],
          [540, 760, 680, 1220],
        ].map(([x1, y1, x2, y2], idx) => (
          <g key={idx}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#e2e8f0"
              strokeWidth={4}
            />
            <circle
              cx={(x1 + x2) / 2}
              cy={(y1 + y2) / 2}
              r={10 + pulse * 6}
              fill="#22c55e"
              opacity={0.85}
            />
          </g>
        ))}

        {/* Pijakan Bawah */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      {/* Teknisi Memeriksa Sensor */}
      <div style={{ position: "absolute", left: 220, top: 980 }}>
        <Stickman scale={0.15} />
      </div>

      <TimeForgeTopInfoCard
        category="PEMELIHARAAN MODERN"
        title="Sensor Kabel Pancang & Penguatan"
        chips={[
          { label: "MONITORING", value: "Sensor Getaran Kabel", color: "#22c55e" },
          { label: "PERAWATAN", value: "Penguatan Struktur" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup — Jalan Layang Prof. Dr. Mochtar Kusumaatmadja            */
/* -------------------------------------------------------------------------- */
const Scene5BandungLandmark: React.FC = () => {
  const frame = useCurrentFrame();
  const carX = interpolate(frame, [0, 353], [-180, 1220]);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #1a1b3a 0%, #3b2d5e 45%, #c2593f 100%)",
      }}
    >
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Siluet Pegunungan Senja Bandung */}
        <path
          d="M 0 1160 Q 270 1000 540 1120 Q 810 1010 1080 1140 L 1080 1700 L 0 1700 Z"
          fill="#1e1b38"
        />

        {/* Jembatan Pasupati Megah Saat Senja */}
        <polygon points="515,620 565,620 582,1180 498,1180" fill="#e2e8f0" />
        {[
          [540, 660, 140, 1180],
          [540, 710, 260, 1180],
          [540, 760, 380, 1180],
          [540, 660, 940, 1180],
          [540, 710, 820, 1180],
          [540, 760, 700, 1180],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#fde68a"
            strokeWidth={3}
            opacity={0.9}
          />
        ))}
        <rect x={0} y={1180} width={1080} height={38} fill="#334155" />

        {/* Mobil Melaju di Atas Jembatan */}
        <g transform={`translate(${carX}, 1146)`}>
          <rect x={0} y={8} width={86} height={24} rx={6} fill="#38bdf8" />
          <circle cx={20} cy={32} r={8} fill="#0f172a" />
          <circle cx={66} cy={32} r={8} fill="#0f172a" />
        </g>

        {/* Jalan Bawah */}
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="IKON KOTA BANDUNG"
        title="Prof. Dr. Mochtar Kusumaatmadja"
        chips={[
          { label: "PERAN", value: "Pengurai Kemacetan" },
          { label: "STATUS", value: "Mahakarya Teknik Sipil", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
