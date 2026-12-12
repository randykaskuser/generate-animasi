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
  LivingBackdrop,
  SceneSfxCue,
  Stickman,
  TimeForgeSceneShell,
  TimeForgeTopInfoCard,
} from "./components/timeforge";
import subtitlesData from "../content/jembatan-kartanegara/subtitles.json";

export const DURATION_IN_FRAMES = 1540;

const MahakamRiverAndBanks: React.FC = () => (
  <g>
    {/* Left & Right Riverbanks */}
    <rect x={0} y={1420} width={160} height={500} fill="#4D7C0F" />
    <rect x={920} y={1420} width={160} height={500} fill="#4D7C0F" />
    {/* Mahakam River */}
    <rect x={160} y={1460} width={760} height={460} fill="#1D4ED8" opacity={0.85} />
    {/* Water ripples */}
    {[0, 1, 2, 3, 4].map((i) => (
      <line
        key={i}
        x1={220 + i * 130}
        y1={1540 + (i % 2) * 50}
        x2={310 + i * 130}
        y2={1540 + (i % 2) * 50}
        stroke="#93C5FD"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.6}
      />
    ))}
    {/* Foreground riverbank road/plaza */}
    <rect x={0} y={1700} width={1080} height={220} fill="#334155" />
    <line x1={0} y1={1700} x2={1080} y2={1700} stroke="#94A3B8" strokeWidth={4} />
  </g>
);

const SuspensionBridge: React.FC<{ collapseProgress?: number }> = ({
  collapseProgress = 0,
}) => {
  const dropY = collapseProgress * 220;
  const tilt = collapseProgress * 12;

  return (
    <g>
      {/* Concrete Piers */}
      <rect x={230} y={1280} width={44} height={240} fill="#94A3B8" stroke="#475569" strokeWidth={3} />
      <rect x={806} y={1280} width={44} height={240} fill="#94A3B8" stroke="#475569" strokeWidth={3} />

      {/* Suspension Pylons (Yellow/Orange iconic old bridge) */}
      <rect x={238} y={920} width={28} height={360} fill="#F59E0B" stroke="#B45309" strokeWidth={3} />
      <rect x={814} y={920} width={28} height={360} fill="#F59E0B" stroke="#B45309" strokeWidth={3} />

      {/* Main Catenary Cable */}
      <path
        d={`M 40 1280 Q 140 1120 252 930 Q 540 ${1230 + dropY * 0.4} 828 930 Q 940 1120 1040 1280`}
        fill="none"
        stroke="#334155"
        strokeWidth={6}
      />

      {/* Vertical Hanger Cables */}
      {Array.from({ length: 11 }, (_, i) => {
        const x = 290 + i * 50;
        const t = (x - 252) / (828 - 252);
        const cableY = 930 + Math.sin(t * Math.PI) * 150;
        const broken = collapseProgress > 0.15 && i >= 3 && i <= 7;
        return (
          <line
            key={i}
            x1={x}
            y1={cableY}
            x2={x}
            y2={broken ? cableY + 80 : 1280 + dropY * (i >= 3 && i <= 7 ? 1 : 0.2)}
            stroke={broken ? "#EF4444" : "#64748B"}
            strokeWidth={broken ? 4 : 2.5}
            strokeDasharray={broken ? "6 6" : undefined}
          />
        );
      })}

      {/* Bridge Deck (tilts & drops during collapse) */}
      <g transform={`translate(540, ${1280 + dropY}) rotate(${tilt}) translate(-540, -1280)`}>
        <rect x={40} y={1272} width={1000} height={22} fill="#CBD5E1" stroke="#334155" strokeWidth={3} />
      </g>

      {/* Failure Clamp Highlight */}
      {collapseProgress > 0 && (
        <circle
          cx={540}
          cy={1120}
          r={28 + Math.sin(collapseProgress * 12) * 6}
          fill="none"
          stroke="#EF4444"
          strokeWidth={5}
        />
      )}
    </g>
  );
};

const SteelArchBridge: React.FC<{
  showFenders?: boolean;
  bargeX?: number;
}> = ({ showFenders = false, bargeX = 320 }) => (
  <g>
    {/* Deep Steel Pipe Pile Foundations */}
    {showFenders && (
      <g>
        {[220, 245, 270, 810, 835, 860].map((px, idx) => (
          <rect
            key={idx}
            x={px}
            y={1320}
            width={14}
            height={340}
            fill="#475569"
            stroke="#1E293B"
            strokeWidth={2}
          />
        ))}
        {/* Anti-Collision Barge Fenders */}
        <rect x={198} y={1450} width={108} height={38} rx={10} fill="#F59E0B" stroke="#92400E" strokeWidth={3} />
        <rect x={774} y={1450} width={108} height={38} rx={10} fill="#F59E0B" stroke="#92400E" strokeWidth={3} />
      </g>
    )}

    {/* Concrete Piers */}
    <rect x={224} y={1280} width={56} height={220} fill="#94A3B8" stroke="#334155" strokeWidth={3} />
    <rect x={800} y={1280} width={56} height={220} fill="#94A3B8" stroke="#334155" strokeWidth={3} />

    {/* Iconic Crimson/Red Steel Arch (270m main span, no suspension cables) */}
    <path
      d="M 252 1280 Q 540 940 828 1280"
      fill="none"
      stroke="#DC2626"
      strokeWidth={22}
    />
    <path
      d="M 252 1280 Q 540 960 828 1280"
      fill="none"
      stroke="#FCA5A5"
      strokeWidth={4}
      opacity={0.5}
    />

    {/* Vertical Steel Hangers under Arch */}
    {Array.from({ length: 13 }, (_, i) => {
      const x = 292 + i * 41;
      const t = (x - 252) / (828 - 252);
      const archY = 1280 - Math.sin(t * Math.PI) * 170;
      return (
        <line
          key={i}
          x1={x}
          y1={archY}
          x2={x}
          y2={1276}
          stroke="#991B1B"
          strokeWidth={4}
        />
      );
    })}

    {/* Bridge Deck */}
    <rect x={40} y={1272} width={1000} height={24} fill="#E2E8F0" stroke="#334155" strokeWidth={3} />

    {/* Coal Barge passing safely under the arch */}
    {showFenders && (
      <g transform={`translate(${bargeX}, 1485)`}>
        <polygon points="0,25 180,25 160,58 20,58" fill="#1E293B" stroke="#0F172A" strokeWidth={2.5} />
        <polygon points="20,25 55,6 125,6 155,25" fill="#0F172A" />
        <rect x={145} y={0} width={28} height={25} fill="#F8FAFC" stroke="#334155" strokeWidth={2} />
      </g>
    )}
  </g>
);

export const JembatanKartanegaraExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const S1_START = 0;
  const S1_DUR = 448;
  const S2_START = 448;
  const S2_DUR = 345;
  const S3_START = 793;
  const S3_DUR = 410;
  const S4_START = 1203;
  const S4_DUR = DURATION_IN_FRAMES - S4_START;

  return (
    <TimeForgeSceneShell
      narrationFile="audio/jembatan_kartanegara_narasi.mp3"
      subtitleWords={subtitlesData}
      durationInFrames={DURATION_IN_FRAMES}
      badgeLabel="KALIMANTAN TIMUR • TENGGARONG"
      badgeTitle="JEMBATAN KUTAI KARTANEGARA"
      sfxLayer={
        <>
          <SceneSfxCue from={S2_START + 45} sfx="earthquake" />
          <SceneSfxCue from={S3_START + 30} sfx="construction" />
          <SceneSfxCue from={S4_START + 40} sfx="stamp" />
        </>
      }
    >
      {/* SCENE 1: 1995-2001 Suspension Bridge (710m) */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <MahakamRiverAndBanks />
            <SuspensionBridge />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="TENGGARONG • 1995–2001"
            title="Jembatan Gantung 710 Meter"
            chips={[
              { label: "SUNGAI", value: "Mahakam", color: "#38bdf8" },
              { label: "TIPE AWAL", value: "Suspension Bridge" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 2: Nov 2011 Collapse */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_sunset" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <MahakamRiverAndBanks />
            {(() => {
              const localF = Math.max(0, frame - S2_START);
              const collapse = spring({
                frame: Math.max(0, localF - 45),
                fps,
                config: { damping: 10, stiffness: 45 },
              });
              return <SuspensionBridge collapseProgress={collapse} />;
            })()}
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="TRAGEDI • NOVEMBER 2011"
            title="Kegagalan Klem Kabel Vertikal"
            chips={[
              { label: "PENYEBAB", value: "Sambungan Klem", color: "#f87171" },
              { label: "KONDISI", value: "Saat Pemeliharaan" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 3: 2013-2015 Steel Arch Rebuild (270m) */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <MahakamRiverAndBanks />
            <SteelArchBridge />
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <div style={{ position: "absolute", left: 820, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="REKONSTRUKSI • 2013–2015"
            title="Pelengkung Baja 270 Meter"
            chips={[
              { label: "STRUKTUR", value: "Steel Arch Bridge", color: "#f87171" },
              { label: "SISTEM", value: "Tanpa Kabel Gantung" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* SCENE 4: Deep Steel Piles & Barge Fenders */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <AbsoluteFill>
          <LivingBackdrop preset="outdoor_day" />
          <svg
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
          >
            <MahakamRiverAndBanks />
            {(() => {
              const localF = Math.max(0, frame - S4_START);
              const bargeX = interpolate(localF, [0, S4_DUR], [300, 580], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return <SteelArchBridge showFenders bargeX={bargeX} />;
            })()}
          </svg>
          <div style={{ position: "absolute", left: 160, top: 1455 }}>
            <Stickman scale={0.16} />
          </div>
          <TimeForgeTopInfoCard
            category="PROTEKSI STRUKTUR"
            title="Tiang Pancang & Pelindung Tongkang"
            chips={[
              { label: "FONDASI", value: "Tiang Pancang Baja", color: "#facc15" },
              { label: "PROTEKSI", value: "Anti-Tabrakan Tongkang" },
            ]}
          />
        </AbsoluteFill>
      </Sequence>
    </TimeForgeSceneShell>
  );
};
