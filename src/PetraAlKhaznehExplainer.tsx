import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  LivingBackdrop,
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/petra-alkhazneh/subtitles.json";

export const DURATION_IN_FRAMES = 1380;

const AlKhaznehCliffSvg: React.FC<{
  carveProgress?: number;
  showHydrology?: boolean;
}> = ({ carveProgress = 1, showHydrology = false }) => {
  const revealH = carveProgress * 820;

  return (
    <g>
      {/* Rose-red sandstone canyon cliff */}
      <path
        d="M 110 740 L 970 740 L 1010 1700 L 70 1700 Z"
        fill="#C26D53"
        stroke="#7C3A27"
        strokeWidth={4}
      />
      {/* Left & Right Canyon Walls */}
      <polygon points="0,780 140,740 120,1700 0,1700" fill="#9A4E38" />
      <polygon points="940,740 1080,780 1080,1700 960,1700" fill="#9A4E38" />

      {/* Recessed Carved Facade of Al-Khazneh */}
      <g opacity={carveProgress > 0.05 ? 1 : 0}>
        {/* Upper Tholos & Broken Pediment */}
        <rect x={470} y={920} width={140} height={190} fill="#E08E73" stroke="#7C3A27" strokeWidth={3} />
        <polygon points="445,920 540,860 635,920" fill="#D47D61" stroke="#7C3A27" strokeWidth={3} />
        <circle cx={540} cy={842} r={18} fill="#E08E73" stroke="#7C3A27" strokeWidth={3} />

        {/* Lower Classical Portico (6 Corinthian Columns) */}
        <rect x={280} y={1140} width={520} height={48} fill="#D47D61" stroke="#7C3A27" strokeWidth={3} />
        <polygon points="360,1140 540,1065 720,1140" fill="#E08E73" stroke="#7C3A27" strokeWidth={3} />

        {[310, 390, 470, 610, 690, 770].map((cx, idx) => (
          <rect
            key={idx}
            x={cx - 14}
            y={1188}
            width={28}
            height={440}
            fill="#E79B82"
            stroke="#7C3A27"
            strokeWidth={2.5}
          />
        ))}

        {/* Central Monumental Portal */}
        <rect x={498} y={1360} width={84} height={268} fill="#2A1812" />
        {/* Base Steps */}
        <rect x={260} y={1628} width={560} height={72} fill="#B55D43" stroke="#7C3A27" strokeWidth={3} />
      </g>

      {/* Top-Down Carving Mask */}
      {carveProgress < 1 && (
        <rect
          x={250}
          y={820 + revealH}
          width={580}
          height={880 - revealH}
          fill="#C26D53"
        />
      )}

      {/* Hydrology: Terracotta Pipes, Flash-Flood Dam & Underground Cistern */}
      {showHydrology && (
        <g>
          {/* Terracotta water channel along cliff */}
          <path
            d="M 80 1240 L 260 1240 L 260 1740 L 820 1740"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={12}
            strokeLinecap="round"
          />
          {/* Underground Cistern Tank */}
          <rect x={340} y={1735} width={400} height={110} rx={12} fill="#0284C7" stroke="#E0F2FE" strokeWidth={4} />
          <text x={540} y={1802} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight="bold" fontFamily="sans-serif">
            Tangki Bawah Tanah (Puluhan Juta Liter)
          </text>
        </g>
      )}
    </g>
  );
};

export const PetraAlKhaznehExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  const S1_START = 0;
  const S1_DUR = 401;
  const S2_START = 401;
  const S2_DUR = 306;
  const S3_START = 707;
  const S3_DUR = 362;
  const S4_START = 1069;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/petra_alkhazneh_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="YORDANIA • MA'AN"
      badgeTitle="PETRA — AL-KHAZNEH"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Rose-Red Sandstone Cliff */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <AlKhaznehCliffSvg carveProgress={1} />
            <rect x={0} y={1700} width={1080} height={220} fill="#D6A27E" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#8C5338" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="YORDANIA • ABAD 1 SM–1 M"
            title="Al-Khazneh di Tebing Petra"
            chips={[
              { label: "PERADABAN", value: "Nabatea", color: "#facc15" },
              { label: "MATERIAL", value: "Batu Pasir Merah Muda" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Top-Down Carving Without Scaffolding */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_sunset" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {(() => {
              const localF = Math.max(0, frame - S2_START);
              const prog = interpolate(localF, [15, 250], [0.15, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return <AlKhaznehCliffSvg carveProgress={prog} />;
            })()}
            <rect x={0} y={1700} width={1080} height={220} fill="#B88362" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#7C3A27" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="TEKNIK PAHAT"
            title="Top-Down Carving Tanpa Perancah"
            chips={[
              { label: "ARAH", value: "Atas ke Bawah", color: "#facc15" },
              { label: "PIJAKAN", value: "Ceruk Tebing Curam" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Desert Hydrology — Terracotta Pipes & Cistern */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <rect x={0} y={1700} width={1080} height={220} fill="#D6A27E" />
            <AlKhaznehCliffSvg carveProgress={1} showHydrology />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="REKAYASA HIDROLOGI"
            title="Sistem Air di Tengah Gurun"
            chips={[
              { label: "SALURAN", value: "Pipa Terakota", color: "#38bdf8" },
              { label: "PROTEKSI", value: "Bendungan Banjir" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: Conservation Against Salt Erosion & Wind */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <AlKhaznehCliffSvg carveProgress={1} />
            <rect x={0} y={1700} width={1080} height={220} fill="#D6A27E" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#8C5338" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <div style={{ position: "absolute", left: 820, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="KONSERVASI MODERN"
            title="Melawan Erosi Garam & Angin"
            chips={[
              { label: "ANCAMAN", value: "Garam & Angin Gurun", color: "#f87171" },
              { label: "STATUS", value: "Cagar Budaya Dunia" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>
    </TimeForgeSceneShell>
  );
};
