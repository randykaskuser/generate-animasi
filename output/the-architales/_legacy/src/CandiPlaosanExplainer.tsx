import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
} from "remotion";
import {
  LivingBackdrop,
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/candi-plaosan/subtitles.json";

export const DURATION_IN_FRAMES = 1480;

const SinglePlaosanTemple: React.FC<{
  x: number;
  vajralepa?: boolean;
  shakeX?: number;
}> = ({ x, vajralepa = false, shakeX = 0 }) => {
  const stoneMain = vajralepa ? "#D6D3D1" : "#78716C";
  const stoneDark = vajralepa ? "#A8A29E" : "#57534E";
  const stoneStroke = "#44403C";

  return (
    <g transform={`translate(${x + shakeX}, 0)`}>
      {/* Base Foot (Batur) */}
      <rect x={-130} y={1560} width={260} height={140} fill={stoneDark} stroke={stoneStroke} strokeWidth={3} />
      <rect x={-110} y={1490} width={220} height={70} fill={stoneMain} stroke={stoneStroke} strokeWidth={3} />

      {/* Slender Hindu-style Temple Body */}
      <rect x={-85} y={1200} width={170} height={290} fill={stoneMain} stroke={stoneStroke} strokeWidth={3} />
      {/* Doorway / Portal */}
      <rect x={-26} y={1320} width={52} height={170} fill="#292524" />
      <polygon points="-38,1320 0,1275 38,1320" fill={stoneDark} stroke={stoneStroke} strokeWidth={2.5} />

      {/* Stepped Roof Tiers */}
      <rect x={-75} y={1140} width={150} height={60} fill={stoneDark} stroke={stoneStroke} strokeWidth={3} />
      <rect x={-60} y={1085} width={120} height={55} fill={stoneMain} stroke={stoneStroke} strokeWidth={3} />

      {/* Buddhist Stupa Bell Crown */}
      <path d="M -36 1085 Q -36 1015 0 995 Q 36 1015 36 1085 Z" fill={stoneMain} stroke={stoneStroke} strokeWidth={3} />
      <rect x={-6} y={960} width={12} height={38} fill={stoneDark} stroke={stoneStroke} strokeWidth={2} />
      {/* Corner Miniature Stupas */}
      <path d="M -68 1140 Q -68 1110 -56 1102 Q -44 1110 -44 1140 Z" fill={stoneMain} stroke={stoneStroke} strokeWidth={2} />
      <path d="M 44 1140 Q 44 1110 56 1102 Q 68 1110 68 1140 Z" fill={stoneMain} stroke={stoneStroke} strokeWidth={2} />
    </g>
  );
};

export const CandiPlaosanExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  const S1_START = 0;
  const S1_DUR = 544;
  const S2_START = 544;
  const S2_DUR = 284;
  const S3_START = 828;
  const S3_DUR = 329;
  const S4_START = 1157;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/candi_plaosan_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KLATEN • JAWA TENGAH"
      badgeTitle="CANDI PLAOSAN (840–850 M)"
      sfxLayer={
        <>
          <SceneSfxCue from={S3_START + 25} sfx="construction" />
          <SceneSfxCue from={S4_START + 20} sfx="earthquake" />
          <SceneSfxCue from={S4_START + 160} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: Twin Temples — Harmonisasi Hindu-Buddha */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <SinglePlaosanTemple x={310} />
            <SinglePlaosanTemple x={770} />
            <rect x={0} y={1700} width={1080} height={220} fill="#57534E" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#A8A29E" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 515, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="KLATEN • 840–850 M"
            title="Simbol Harmonisasi Hindu-Buddha"
            chips={[
              { label: "DINASTI", value: "Syailendra & Sanjaya", color: "#facc15" },
              { label: "PENDIRI", value: "Sri Kahulunnan & Rakai Pikatan" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Plaosan Lor & Kidul — Stupa + Tubuh Ramping */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_sunset" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <SinglePlaosanTemple x={310} />
            <SinglePlaosanTemple x={770} />
            <rect x={0} y={1700} width={1080} height={220} fill="#44403C" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#A8A29E" strokeWidth={4} />
            <g transform="translate(540, 740)">
              <rect x={-215} y={-44} width={430} height={88} rx={44} fill="#0F172A" opacity={0.9} stroke="#FACC15" strokeWidth={3} />
              <text x={0} y={10} textAnchor="middle" fill="#FDE047" fontSize={28} fontWeight="bold" fontFamily="sans-serif">
                Atap Stupa Buddha + Tubuh Hindu
              </text>
            </g>
          </svg>
          <div style={{ position: "absolute", left: 515, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="ARSITEKTUR KEMBAR"
            title="Plaosan Lor & Plaosan Kidul"
            chips={[
              { label: "ATAP", value: "Stupa Buddha", color: "#facc15" },
              { label: "TUBUH", value: "Ramping Gaya Hindu" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: Interlocking Andesite & Vajralepa */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <SinglePlaosanTemple x={310} vajralepa />
            <SinglePlaosanTemple x={770} vajralepa />
            <rect x={0} y={1700} width={1080} height={220} fill="#57534E" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#A8A29E" strokeWidth={4} />
            {/* Interlocking Takik-Pasak Diagram */}
            <g transform="translate(540, 740)">
              <rect x={-215} y={-44} width={430} height={88} rx={44} fill="#0F172A" opacity={0.92} stroke="#38BDF8" strokeWidth={3} />
              <text x={0} y={10} textAnchor="middle" fill="#38BDF8" fontSize={27} fontWeight="bold" fontFamily="sans-serif">
                Takik-Pasak Tanpa Semen + Vajralepa
              </text>
            </g>
          </svg>
          <div style={{ position: "absolute", left: 515, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="KONSTRUKSI BATU"
            title="Sistem Interlocking & Vajralepa"
            chips={[
              { label: "SAMBUNGAN", value: "Takik-Pasak", color: "#38bdf8" },
              { label: "PELAPIS", value: "Anti Lumut Vajralepa" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: 2006 Earthquake & Restoration */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            {(() => {
              const localF = Math.max(0, frame - S4_START);
              const shake = localF < 110 ? Math.sin(localF * 0.9) * 8 : 0;
              return (
                <>
                  <SinglePlaosanTemple x={310} vajralepa shakeX={shake} />
                  <SinglePlaosanTemple x={770} vajralepa shakeX={-shake} />
                </>
              );
            })()}
            <rect x={0} y={1700} width={1080} height={220} fill="#57534E" />
            <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#A8A29E" strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", left: 515, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="PEMUGARAN • PASCA 2006"
            title="Pemulihan Pasca Gempa Yogyakarta"
            chips={[
              { label: "PERISTIWA", value: "Gempa 2006", color: "#f87171" },
              { label: "STATUS", value: "Dipugar Kokoh Kembali" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>
    </TimeForgeSceneShell>
  );
};
