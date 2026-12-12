import React from "react";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  LivingBackdrop,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/size-weight-illusion/subtitles.json";

export const DURATION_IN_FRAMES = 1460;

export const SizeWeightIllusionExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const S1_START = 0;
  const S1_DUR = 297;
  const S2_START = 297;
  const S2_DUR = 400;
  const S3_START = 697;
  const S3_DUR = 485;
  const S4_START = 1182;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/size_weight_illusion_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="EKSPERIMEN • SARAF"
      badgeTitle="ILUSI UKURAN & BERAT"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 120} sfx="stamp" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Kotak Kecil vs Kardus Besar (500g = 500g) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 380, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {/* Kotak Kecil (500g) */}
            <rect x={280} y={1355} width={90} height={80} rx={6} fill="#D97706" stroke="#78350F" strokeWidth={4} />
            <text x={325} y={1405} textAnchor="middle" fill="#FEF3C7" fontSize={24} fontWeight="bold" fontFamily="sans-serif">
              500g
            </text>
            {/* Kardus Besar (500g) */}
            <rect x={610} y={1245} width={210} height={190} rx={8} fill="#B45309" stroke="#78350F" strokeWidth={4} />
            <text x={715} y={1350} textAnchor="middle" fill="#FEF3C7" fontSize={32} fontWeight="bold" fontFamily="sans-serif">
              500g
            </text>
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Angkat Bergantian — Yang Kecil Terasa Jauh Lebih Berat */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 380, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {/* Kotak Kecil terasa berat (di bawah, panah turun) */}
            <rect x={280} y={1355} width={90} height={80} rx={6} fill="#D97706" stroke="#EF4444" strokeWidth={5} />
            <text x={325} y={1330} textAnchor="middle" fill="#EF4444" fontSize={28} fontWeight="bold" fontFamily="sans-serif">
              Terasa Berat!
            </text>
            {/* Kardus Besar terasa ringan (terangkat lebih tinggi) */}
            <rect x={610} y={1145} width={210} height={190} rx={8} fill="#B45309" stroke="#10B981" strokeWidth={5} />
            <text x={715} y={1120} textAnchor="middle" fill="#10B981" fontSize={28} fontWeight="bold" fontFamily="sans-serif">
              Terasa Ringan!
            </text>
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Penjelasan Ilmiah — Size-Weight Illusion */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_sunset" />
          <div style={{ position: "absolute", left: 380, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {(() => {
              const localF = Math.max(0, frame - S3_START);
              const pop = spring({
                frame: localF,
                fps,
                config: { damping: 14, stiffness: 80 },
              });
              return (
                <g transform={`translate(540, 740) scale(${0.85 + pop * 0.15})`}>
                  <rect
                    x={-215}
                    y={-65}
                    width={430}
                    height={130}
                    rx={28}
                    fill="#0F172A"
                    opacity={0.9}
                    stroke="#FACC15"
                    strokeWidth={4}
                  />
                  <text
                    x={0}
                    y={-10}
                    textAnchor="middle"
                    fill="#FACC15"
                    fontSize={28}
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    Size-Weight Illusion
                  </text>
                  <text
                    x={0}
                    y={34}
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize={24}
                    fontFamily="sans-serif"
                  >
                    Mata Menebak Sebelum Mengangkat
                  </text>
                </g>
              );
            })()}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: Makna — Ekspektasi Pikiran */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 380, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <rect x={280} y={1355} width={90} height={80} rx={6} fill="#D97706" stroke="#78350F" strokeWidth={4} />
            <rect x={610} y={1245} width={210} height={190} rx={8} fill="#B45309" stroke="#78350F" strokeWidth={4} />
            <text x={495} y={1345} textAnchor="middle" fill="#1E293B" fontSize={44} fontWeight="bold" fontFamily="sans-serif">
              =
            </text>
          </svg>
        </AbsoluteFill>
      </Sequence>
    </DedaunSceneShell>
  );
};
