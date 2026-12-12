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
import subtitlesData from "../content/fort-rotterdam/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const FortRotterdamExplainer: React.FC = () => {
  const S1_START = 0;
  const S1_DUR = 416;
  const S2_START = 416;
  const S2_DUR = 422;
  const S3_START = 838;
  const S3_DUR = 324;
  const S4_START = 1162;
  const S4_DUR = 297;
  const S5_START = 1459;
  const S5_DUR = DURATION_IN_FRAMES - S5_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/fort_rotterdam_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="MAKASSAR • SULAWESI SELATAN"
      badgeTitle="FORT ROTTERDAM (1545 / 1667)"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* Scene 1: Sejarah Awal 1545 (Benteng Ujung Pandang, Raja Gowa ke-9) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <Scene1GowaFort1545 />
      </Sequence>

      {/* Scene 2: Renovasi VOC 1667–1679 & Denah Penyu Raksasa */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <Scene2TurtleBastionPlan />
      </Sequence>

      {/* Scene 3: Dinding Batu Karang 2 Meter & Gudang Kayu Ulin */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <Scene3CoralWallUlin />
      </Sequence>

      {/* Scene 4: Pemugaran Menyeluruh Tahun 1970-an */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <Scene4Restoration1970s />
      </Sequence>

      {/* Scene 5: Penutup & Warisan Sejarah Makassar */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <Scene5MakassarLandmark />
      </Sequence>
    </TimeForgeSceneShell>
  );
};

/* -------------------------------------------------------------------------- */
/* Komponen Fasad Kolonial Fort Rotterdam (Dinding Putih + Atap Genteng Merah)*/
/* -------------------------------------------------------------------------- */
const FortRotterdamFacadeSvg: React.FC = () => {
  return (
    <g>
      {/* Dinding Benteng Batu Karang */}
      <rect x={120} y={1360} width={840} height={340} fill="#e2e8f0" stroke="#475569" strokeWidth={4} />

      {/* Bangunan Gudang & Gereja Kolonial di Dalam Benteng */}
      <rect x={240} y={1140} width={600} height={220} fill="#f8fafc" stroke="#475569" strokeWidth={3} />
      <polygon points="210,1140 870,1140 810,1010 270,1010" fill="#b45309" stroke="#78350f" strokeWidth={4} />

      {/* Gerbang Utama */}
      <path d="M 480 1700 L 480 1480 A 60 60 0 0 1 600 1480 L 600 1700 Z" fill="#1e293b" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 1: Sejarah Awal 1545 (Benteng Ujung Pandang, Raja Gowa ke-9)         */
/* -------------------------------------------------------------------------- */
const Scene1GowaFort1545: React.FC = () => {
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
          {/* Dinding Tanah Liat & Batu Sungai 1545 */}
          <rect x={160} y={1340} width={760} height={360} fill="#78716c" stroke="#44403c" strokeWidth={5} />
          <path d="M 480 1700 L 480 1490 A 60 60 0 0 1 600 1490 L 600 1700 Z" fill="#1e293b" />
        </g>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 110, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="MAKASSAR • 1545"
        title="Benteng Ujung Pandang (Gowa)"
        chips={[
          { label: "PEMRAKARSA", value: "Raja Gowa ke-9", color: "#facc15" },
          { label: "MATERIAL", value: "Tanah Liat & Batu Sungai" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 2: Renovasi VOC 1667–1679 & Denah Penyu Raksasa                      */
/* -------------------------------------------------------------------------- */
const Scene2TurtleBastionPlan: React.FC = () => {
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
        {/* Denah Bastion Menyerupai Penyu Raksasa */}
        <polygon
          points="540,700 620,820 780,800 720,960 720,1160 800,1280 620,1240 540,1340 460,1240 280,1280 360,1160 360,960 300,800 460,820"
          fill="#475569"
          stroke="#facc15"
          strokeWidth={6}
        />
        <text x={540} y={1060} textAnchor="middle" fill="#f8fafc" fontSize={32} fontWeight="bold">
          DENAH PENYU (5 BASTION)
        </text>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="RENOVASI VOC (1667–1679)"
        title="Desain Bastion Penyu Raksasa"
        chips={[
          { label: "ARSITEK", value: "Cornelis Speelman", color: "#facc15" },
          { label: "NAMA BARU", value: "Fort Rotterdam" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 3: Dinding Batu Karang 2 Meter & Gudang Kayu Ulin                    */
/* -------------------------------------------------------------------------- */
const Scene3CoralWallUlin: React.FC = () => {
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
        {/* Dinding Batu Karang 2 Meter */}
        <rect x={240} y={840} width={600} height={220} rx={8} fill="#94a3b8" stroke="#cbd5e1" strokeWidth={4} />
        <text x={540} y={960} textAnchor="middle" fill="#0f172a" fontSize={32} fontWeight="bold">
          DINDING BATU KARANG 2M
        </text>

        {/* Lantai Kayu Ulin Tebal */}
        <rect x={240} y={1100} width={600} height={120} rx={8} fill="#78350f" stroke="#facc15" strokeWidth={4} />
        <text x={540} y={1170} textAnchor="middle" fill="#fef3c7" fontSize={28} fontWeight="bold">
          LANTAI KAYU ULIN GUDANG REMPAH
        </text>

        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <div style={{ position: "absolute", left: 130, top: 1455 }}>
        <Stickman scale={0.16} />
      </div>

      <TimeForgeTopInfoCard
        category="KONSTRUKSI PERTAHANAN"
        title="Batu Karang 2M & Kayu Ulin"
        chips={[
          { label: "KETEBALAN", value: "Hingga 2 Meter", color: "#38bdf8" },
          { label: "GUDANG", value: "Lantai Kayu Ulin" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 4: Pemugaran Menyeluruh Tahun 1970-an                                */
/* -------------------------------------------------------------------------- */
const Scene4Restoration1970s: React.FC = () => {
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
        <FortRotterdamFacadeSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="PELESTARIAN CAGAR BUDAYA"
        title="Pemugaran Menyeluruh (1970-an)"
        chips={[
          { label: "FOKUS", value: "Atap Genteng & Bastion", color: "#22c55e" },
          { label: "STATUS", value: "Cagar Budaya Nasional" },
        ]}
      />
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* SCENE 5: Penutup & Warisan Sejarah Makassar                                */
/* -------------------------------------------------------------------------- */
const Scene5MakassarLandmark: React.FC = () => {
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
        <FortRotterdamFacadeSvg />
        <rect x={0} y={1700} width={1080} height={220} fill="#1e293b" />
      </svg>

      <TimeForgeTopInfoCard
        category="IKON MAKASSAR"
        title="Saksi Kejayaan Maritim Nusantara"
        chips={[
          { label: "LOKASI", value: "Tepi Pantai Makassar" },
          { label: "SEJARAH", value: "Abad ke-16 – Kini", color: "#facc15" },
        ]}
      />
    </AbsoluteFill>
  );
};
