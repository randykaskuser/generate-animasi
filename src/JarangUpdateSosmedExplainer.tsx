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
import subtitlesData from "../content/jarang-update-sosmed/subtitles.json";

export const DURATION_IN_FRAMES = 1380;

export const JarangUpdateSosmedExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const S1_START = 0;
  const S1_DUR = 302;
  const S2_START = 302;
  const S2_DUR = 340;
  const S3_START = 642;
  const S3_DUR = 438;
  const S4_START = 1080;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/jarang_update_sosmed_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="PSIKOLOGI • RUMAH TANGGA"
      badgeTitle="JARANG UPDATE, LEBIH HANGAT"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 30} sfx="stamp" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Meja Makan Tenang & Hangat */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 170, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <div style={{ position: "absolute", left: 610, top: 1045 }}>
            <DedaunCharacter role="ibu_warung" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {/* Dua piring makan & teh hangat di meja */}
            <ellipse cx={360} cy={1415} rx={52} ry={14} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={3} />
            <ellipse cx={720} cy={1415} rx={52} ry={14} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={3} />
            {/* Hati hangat di tengah */}
            <g transform="translate(540, 920)">
              <path
                d="M 0 32 C -42 -10, -76 32, 0 80 C 76 32, 42 -10, 0 32 Z"
                fill="#F43F5E"
                opacity={0.9}
              />
            </g>
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Ponsel Diletakkan vs Sibuk Cari Like */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 170, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <div style={{ position: "absolute", left: 610, top: 1045 }}>
            <DedaunCharacter role="ibu_warung" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {/* Ponsel tertelungkup mati di meja */}
            <rect x={495} y={1402} width={90} height={24} rx={6} fill="#1E293B" stroke="#475569" strokeWidth={2.5} />
            {/* Ikon like di atas melayang */}
            <g transform="translate(540, 860)">
              <rect x={-95} y={-34} width={190} height={68} rx={34} fill="#1E293B" opacity={0.9} />
              <text
                x={0}
                y={11}
                textAnchor="middle"
                fill="#F43F5E"
                fontSize={30}
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                ♥ 999+ Like
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Penjelasan Relationship Visibility */}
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
                    x={-210}
                    y={-65}
                    width={420}
                    height={130}
                    rx={28}
                    fill="#0F172A"
                    opacity={0.9}
                    stroke="#38BDF8"
                    strokeWidth={4}
                  />
                  <text
                    x={0}
                    y={-10}
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize={28}
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    Relationship Visibility
                  </text>
                  <text
                    x={0}
                    y={34}
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize={24}
                    fontFamily="sans-serif"
                  >
                    Aman = Tak Butuh Validasi
                  </text>
                </g>
              );
            })()}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: Hangat Saat Layar Ponsel Dimatikan */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          <div style={{ position: "absolute", left: 190, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <div style={{ position: "absolute", left: 590, top: 1045 }}>
            <DedaunCharacter role="ibu_warung" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <g transform="translate(540, 910)">
              <path
                d="M 0 35 C -45 -10, -80 35, 0 85 C 80 35, 45 -10, 0 35 Z"
                fill="#F43F5E"
                opacity={0.95}
              />
            </g>
          </svg>
        </AbsoluteFill>
      </Sequence>
    </DedaunSceneShell>
  );
};
