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
  DedaunCharacter,
  DedaunForegroundDesk,
  DedaunSceneShell,
  LivingBackdrop,
  SceneSfxCue,
} from "./components/dedaun";
import subtitlesData from "../content/menguap-menular/subtitles.json";

export const DURATION_IN_FRAMES = subtitlesData.totalFrames;

export const MenguapMenularExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const S1_START = 0;
  const S1_DUR = 240;
  const S2_START = 240;
  const S2_DUR = 280;
  const S3_START = 520;
  const S3_DUR = 260;
  const S4_START = 780;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <DedaunSceneShell
      narrationFile="audio/menguap_menular_narasi.mp3"
      subtitleWords={subtitlesData.words}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="NEUROSAINS • EMPATI"
      badgeTitle="KENAPA MENGUAP ITU MENULAR?"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 25} sfx="stamp" />
          <SceneSfxCue from={S4_START + 30} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Ruang Keluarga — Satu Orang Menguap Lebar */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="indoor_room" />
          {/* Karakter kiri menguap lebar, karakter kanan masih santai */}
          <div style={{ position: "absolute", left: 170, top: 1045 }}>
            <DedaunCharacter role="sarjana" scale={0.72} />
          </div>
          <div style={{ position: "absolute", left: 610, top: 1045 }}>
            <DedaunCharacter role="ibu_warung" scale={0.72} />
          </div>
          <DedaunForegroundDesk x={120} width={840} tableY={1435} />
          {/* Efek gelembung kantuk "Hooaaam..." minimal di atas kepala */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <g transform="translate(260, 880)">
              <rect x={0} y={0} width={220} height={68} rx={34} fill="#1E293B" opacity={0.9} />
              <text
                x={110}
                y={45}
                textAnchor="middle"
                fill="#FDE047"
                fontSize={30}
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Hooaaam...
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Efek Berantai — Orang Sebelah Ikut Menguap */}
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
          {/* Gelombang penularan dari kiri ke kanan */}
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {(() => {
              const localF = Math.max(0, frame - S2_START);
              const waveX = interpolate(localF, [10, 90], [340, 740], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <g>
                  <path
                    d={`M 340 1030 Q 540 940 ${waveX} 1030`}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth={6}
                    strokeDasharray="12 10"
                  />
                  {localF > 70 && (
                    <g transform="translate(650, 880)">
                      <rect x={0} y={0} width={230} height={68} rx={34} fill="#1E293B" opacity={0.9} />
                      <text
                        x={115}
                        y={45}
                        textAnchor="middle"
                        fill="#34D399"
                        fontSize={30}
                        fontWeight="bold"
                        fontFamily="sans-serif"
                      >
                        Ikut menguap!
                      </text>
                    </g>
                  )}
                </g>
              );
            })()}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Penjelasan Neurosains — Mirror Neuron System */}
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
              const pulse = spring({
                frame: localF,
                fps,
                config: { damping: 12, stiffness: 80 },
              });
              return (
                <g transform={`translate(540, 740) scale(${0.85 + pulse * 0.15})`}>
                  <circle cx={0} cy={0} r={145} fill="#0F172A" opacity={0.88} stroke="#38BDF8" strokeWidth={5} />
                  <circle cx={-40} cy={-20} r={22} fill="#FDE047" />
                  <circle cx={40} cy={-20} r={22} fill="#34D399" />
                  <line x1={-40} y1={-20} x2={40} y2={-20} stroke="#38BDF8" strokeWidth={5} />
                  <text
                    x={0}
                    y={55}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize={28}
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    Mirror Neuron
                  </text>
                </g>
              );
            })()}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: Ikatan Emosional & Empati Sosial */}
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
            <g transform="translate(540, 920)">
              <path
                d="M 0 35 C -45 -10, -80 35, 0 85 C 80 35, 45 -10, 0 35 Z"
                fill="#F43F5E"
                opacity={0.92}
              />
            </g>
          </svg>
        </AbsoluteFill>
      </Sequence>
    </DedaunSceneShell>
  );
};
