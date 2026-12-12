import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { CoverBadge } from "./CoverBadge";
import { KineticSubtitle, KineticWord } from "./KineticSubtitle";
import { Watermark } from "./Watermark";
import { BackgroundBgm, SceneSfxCue, VehicleSfxCue } from "../shared/SceneAudio";

export { BackgroundBgm, SceneSfxCue, VehicleSfxCue };

// ============================================================================
// 1. STANDARD TIMEFORGE TOP INFO CARD (Y = 168..373, Z-TOP INSIDE SCENE SVG)
// ============================================================================
export interface TimeForgeTopInfoCardProps {
  category: string;
  title: string;
  chips: Array<{ label: string; value: string; color?: string }>;
  accentColor?: string;
  popScale?: number;
}

export const TimeForgeTopInfoCard: React.FC<TimeForgeTopInfoCardProps> = ({
  category,
  title,
  chips,
  accentColor = "#facc15",
  popScale = 1,
}) => (
  <g transform={`translate(55, 168) scale(${popScale})`}>
    <rect
      x="0"
      y="0"
      width="970"
      height="205"
      rx="24"
      fill="rgba(15, 23, 42, 0.96)"
      stroke={accentColor}
      strokeWidth="5"
    />
    <text
      x="28"
      y="48"
      fontFamily="Plus Jakarta Sans"
      fontSize="19"
      fontWeight="900"
      fill={accentColor}
      letterSpacing="2"
    >
      {category}
    </text>
    <text
      x="942"
      y="48"
      textAnchor="end"
      fontFamily="Plus Jakarta Sans"
      fontSize="21"
      fontWeight="900"
      fill="#ffffff"
    >
      {title}
    </text>
    <line
      x1="24"
      y1="68"
      x2="946"
      y2="68"
      stroke="rgba(255,255,255,0.16)"
      strokeWidth="2"
    />
    {chips.map((chip, idx) => {
      const cw = 296;
      const cx = 24 + idx * 313;
      return (
        <g key={`tf-chip-${idx}`} transform={`translate(${cx}, 86)`}>
          <rect
            x="0"
            y="0"
            width={cw}
            height="94"
            rx="14"
            fill="rgba(30, 41, 59, 0.85)"
            stroke="rgba(148, 163, 184, 0.25)"
            strokeWidth="2"
          />
          <text
            x={cw / 2}
            y="34"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize="15"
            fontWeight="800"
            fill="#94a3b8"
          >
            {chip.label}
          </text>
          <text
            x={cw / 2}
            y="68"
            textAnchor="middle"
            fontFamily="Plus Jakarta Sans"
            fontSize={chip.value.length > 20 ? 15.5 : 18}
            fontWeight="900"
            fill={chip.color || "#ffffff"}
          >
            {chip.value}
          </text>
        </g>
      );
    })}
  </g>
);

// ============================================================================
// 2. REUSABLE EARTHQUAKE & STRUCTURAL COLLAPSE SIMULATION (Taj Mahal Pattern)
// Renders seismic shockwaves, realistic outward tower tilt/fall & dust puffs!
// ============================================================================
export const computeSeismicSimulation = (
  frame: number,
  quakeStartFrame: number,
  collapseEndFrame: number,
  baseOutwardDeg = 2.5,
  maxFallDeg = 68,
) => {
  const active = frame >= quakeStartFrame;
  const elapsed = Math.max(0, frame - quakeStartFrame);
  const progress = active
    ? interpolate(frame, [quakeStartFrame, collapseEndFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  // Accelerating gravity curve (slow lean -> fast fall outward away from center!)
  const fallBoostDeg = Math.pow(progress, 2.2) * maxFallDeg;
  const shakeDecay = interpolate(progress, [0, 0.7, 1], [1, 0.85, 0.15]);
  const quakeX = active ? Math.sin(elapsed * 1.55) * 6.5 * shakeDecay : 0;
  const quakeY = active ? Math.cos(elapsed * 2.1) * 3.2 * shakeDecay : 0;
  const dustExpand = active ? interpolate(progress, [0.55, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;

  return {
    active,
    progress,
    effectiveTiltDeg: baseOutwardDeg + fallBoostDeg,
    quakeX,
    quakeY,
    dustExpand,
  };
};

export const SeismicFaultWave: React.FC<{
  y: number;
  frame: number;
  active: boolean;
  dustExpand?: number;
  dustPositionsX?: number[];
}> = ({ y, frame, active, dustExpand = 0, dustPositionsX = [165, 915] }) => {
  if (!active) return null;
  const amp = Math.sin(frame * 1.1) * 18;
  return (
    <g>
      <path
        d={`M 0 ${y} Q 180 ${y - amp} 360 ${y} T 720 ${y} T 1080 ${y}`}
        fill="none"
        stroke="#ef4444"
        strokeWidth="6"
      />
      {dustExpand > 0.05 &&
        dustPositionsX.map((dx, i) => (
          <g key={`dust-${i}`} transform={`translate(${dx}, ${y - 10})`} opacity={(1 - dustExpand * 0.45) * 0.85}>
            <circle cx={-28 * dustExpand} cy={-12 * dustExpand} r={18 + 26 * dustExpand} fill="#cbd5e1" />
            <circle cx={26 * dustExpand} cy={-16 * dustExpand} r={16 + 22 * dustExpand} fill="#e2e8f0" />
            <circle cx={0} cy={-26 * dustExpand} r={20 + 28 * dustExpand} fill="#f8fafc" />
          </g>
        ))}
    </g>
  );
};

// ============================================================================
// 3. MASTER TIMEFORGE SCENE SHELL (Narration + BGM + SFX + CoverBadge + Kinetic)
// ============================================================================
export interface TimeForgeSceneShellProps {
  narrationFile: string;
  subtitleWords: KineticWord[];
  durationInFrames: number;
  badgeLabel: string;
  badgeTitle: string;
  bgmVolume?: number;
  sfxLayer?: React.ReactNode;
  children: React.ReactNode;
}

export const TimeForgeSceneShell: React.FC<TimeForgeSceneShellProps> = ({
  narrationFile,
  subtitleWords,
  durationInFrames,
  badgeLabel,
  badgeTitle,
  bgmVolume = 0.16,
  sfxLayer,
  children,
}) => (
  <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
    <Audio src={staticFile(narrationFile)} />
    <BackgroundBgm preset="timeforge_epik" durationInFrames={durationInFrames} volume={bgmVolume} />
    {sfxLayer}

    {children}

    <CoverBadge
      label={badgeLabel}
      title={badgeTitle}
      titleUntil={45}
      dockAt={60}
    />
    <Watermark />
    <KineticSubtitle words={subtitleWords} />
  </AbsoluteFill>
);
