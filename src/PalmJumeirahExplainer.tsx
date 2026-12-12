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
import subtitlesData from "../content/palm-jumeirah/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const PalmJumeirahExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 430;
  const S2_START = 430;
  const S2_DUR = 463;
  const S3_START = 893;
  const S3_DUR = 313;
  const S4_START = 1206;
  const S4_DUR = 294;
  const S5_START = 1500;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/palm_jumeirah_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="DUBAI • UNI EMIRAT ARAB"
      badgeTitle="PALM JUMEIRAH (2001–2006)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="construction" />
          <SceneSfxCue from={S5_START + 20} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Pembukaan & Sejarah (2001–2006, 17 Pelepah Daun, +50 km) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1PalmOverview />
      </Sequence>

      {/* Scene 2: Teknik Rainbowing (94 Juta m³ Pasir) & Vibro-Compaction */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2RainbowingVibro />
      </Sequence>

      {/* Scene 3: Tanggul Pemecah Gelombang (11 km, 7 Juta Ton Batu Gunung) */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3CrescentBreakwater />
      </Sequence>

      {/* Scene 4: Celah Sirkulasi Air Laut */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4WaterCirculation />
      </Sequence>

      {/* Scene 5: Penutup & Ikon Rekayasa Maritim Dunia */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5DubaiLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Siluet Pulau Palm Jumeirah (Batang + 17 Pelepah + Tanggul)        */
/* -------------------------------------------------------------------------- */
const PalmIslandSvg: React.FC<{ showFlow?: boolean; flowOffset?: number }> = ({
  showFlow = false,
  flowOffset = 0,
}) => {
  return (
    <g>
      {/* Tanggul Pemecah Gelombang Melingkar (Crescent) dengan 2 Celah Sirkulasi */}
      <path
        d="M 220 1120 A 350 350 0 0 1 490 730"
        fill="none"
        stroke="#d6d3d1"
        strokeWidth={28}
        strokeLinecap="round"
      />
      <path
        d="M 590 730 A 350 350 0 0 1 860 1120"
        fill="none"
        stroke="#d6d3d1"
        strokeWidth={28}
        strokeLinecap="round"
      />

      {/* Batang Utama Pulau Palem */}
      <rect x={516} y={960} width={48} height={460} rx={14} fill="#fde68a" />

      {/* Pelepah Daun Kiri & Kanan */}
      {[-130, -90, -50, -10, 30, 70, 110, 150].map((dy, idx) => {
        const len = 190 - Math.abs(dy) * 0.45;
        return (
          <g key={idx}>
            <path
              d={`M 520 ${1060 + dy} Q ${520 - len * 0.6} ${1020 + dy} ${520 - len} ${1050 + dy}`}
              fill="none"
              stroke="#fde68a"
              strokeWidth={18}
              strokeLinecap="round"
            />
            <path
              d={`M 560 ${1060 + dy} Q ${560 + len * 0.6} ${1020 + dy} ${560 + len} ${1050 + dy}`}
              fill="none"
              stroke="#fde68a"
              strokeWidth={18}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Panah Sirkulasi Air Laut Masuk Lewat Celah */}
      {showFlow && (
        <g>
          <path
            d="M 540 650 L 540 840"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={8}
            strokeDasharray="18 14"
            strokeDashoffset={-flowOffset}
          />
          <path
            d="M 200 1220 Q 340 1280 460 1240"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={7}
            strokeDasharray="16 12"
            strokeDashoffset={-flowOffset}
          />
        </g>
      )}
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Pembukaan & Sejarah (2001–2006, 17 Pelepah Daun, +50 km)          */
/* -------------------------------------------------------------------------- */
const Scene1PalmOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const reveal = spring({ frame: frame - 8, fps, config: { damping: 16 } });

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
        <g opacity={reveal}>
          <PalmIslandSvg />
        </g>
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="DUBAI • UNI EMIRAT ARAB"
        title="Palm Jumeirah (2001–2006)"
        chips={[
          { label: "BENTUK", value: "17 Pelepah Palem", color: "#facc15" },
          { label: "GARIS PANTAI", value: "+50 KM Baru" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Teknik Rainbowing (94 Juta m³ Pasir) & Vibro-Compaction           */
/* -------------------------------------------------------------------------- */
const Scene2RainbowingVibro: React.FC = () => {
  const frame = useCurrentFrame();
  const vibro = Math.sin(frame * 0.9) * 6;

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
        {/* Kapal Keruk Menyemprotkan Pasir (Rainbowing) */}
        <polygon points="100,1260 360,1260 330,1340 130,1340" fill="#334155" />
        <path
          d="M 320 1240 Q 500 920 720 1260"
          fill="none"
          stroke="#fde047"
          strokeWidth={18}
          strokeDasharray="16 10"
        />

        {/* Tumpukan Pasir yang Dipadatkan Vibro-Compaction */}
        <polygon
          points={`560,1340 940,1340 840,${1200 + vibro} 660,${1200 + vibro}`}
          fill="#fde68a"
          stroke="#d97706"
          strokeWidth={4}
        />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="REKAYASA PASIR"
        title="Rainbowing & Vibro-Compaction"
        chips={[
          { label: "VOLUME", value: "94 Juta m³ Pasir", color: "#fde047" },
          { label: "STRUKTUR", value: "Tanpa Beton / Baja" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Tanggul Pemecah Gelombang (11 km, 7 Juta Ton Batu Gunung)         */
/* -------------------------------------------------------------------------- */
const Scene3CrescentBreakwater: React.FC = () => {
  const frame = useCurrentFrame();
  const waveX = Math.sin(frame * 0.25) * 20;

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
        {/* Tanggul Batu Gunung */}
        <polygon
          points="420,1360 660,1360 580,1040 500,1040"
          fill="#78716c"
          stroke="#d6d3d1"
          strokeWidth={4}
        />

        {/* Gelombang Badai Teluk Persia Tertahan di Kiri */}
        <path
          d={`M ${60 + waveX} 1200 Q 200 1080 390 1200`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth={14}
          strokeLinecap="round"
        />

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="PERLINDUNGAN BADAI"
        title="Tanggul Pemecah Gelombang 11 KM"
        chips={[
          { label: "MATERIAL", value: "7 Juta Ton Batu Gunung", color: "#d6d3d1" },
          { label: "FUNGSI", value: "Tahan Badai Teluk Persia" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Celah Sirkulasi Air Laut                                          */
/* -------------------------------------------------------------------------- */
const Scene4WaterCirculation: React.FC = () => {
  const frame = useCurrentFrame();
  const flowOffset = (frame * 10) % 200;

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
        <PalmIslandSvg showFlow flowOffset={flowOffset} />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="EKOLOGI MARITIM"
        title="Celah Pembuka Sirkulasi Air"
        chips={[
          { label: "DESAIN", value: "2 Celah pada Tanggul", color: "#38bdf8" },
          { label: "HASIL", value: "Air Terus Segar & Mengalir" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Ikon Rekayasa Maritim Dunia                             */
/* -------------------------------------------------------------------------- */
const Scene5DubaiLandmark: React.FC = () => {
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
        <PalmIslandSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="IKON DUNIA"
        title="Keajaiban Rekayasa Maritim Modern"
        chips={[
          { label: "LOKASI", value: "Lepas Pantai Dubai" },
          { label: "SKALA", value: "Terlihat dari Luar Angkasa", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
