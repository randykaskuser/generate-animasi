import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CoverBadge } from "../timeforge/CoverBadge";
import { Watermark } from "../timeforge/Watermark";
import { DedaunSubtitle, WordCue } from "./DedaunSubtitle";
import { BackgroundBgm, SceneSfxCue, VehicleSfxCue } from "../shared/SceneAudio";

export { BackgroundBgm, SceneSfxCue, VehicleSfxCue };

// ============================================================================
// 1. STANDARD DEDAUN TOP INFO CARD (Y = 168, Z-TOP INSIDE SCENE SVG)
// ============================================================================
export interface DedaunTopInfoCardProps {
  title: string;
  line1: string;
  line2: string;
  line3?: string;
  bgColor?: string;
  strokeColor?: string;
  titleColor?: string;
  line1Color?: string;
  line2Color?: string;
  line3Color?: string;
  popScale?: number;
}

export const DedaunTopInfoCard: React.FC<DedaunTopInfoCardProps> = ({
  title,
  line1,
  line2,
  line3,
  bgColor = "rgba(254, 250, 224, 0.96)",
  strokeColor = "#d97706",
  titleColor = "#92400e",
  line1Color = "#1e293b",
  line2Color = "#15803d",
  line3Color = "#b45309",
  popScale = 1,
}) => {
  const cardHeight = line3 ? 232 : 195;
  return (
    <g transform={`translate(70, 168) scale(${popScale})`}>
      <rect
        x="0"
        y="0"
        width="940"
        height={cardHeight}
        rx="24"
        fill={bgColor}
        stroke={strokeColor}
        strokeWidth="5"
      />
      <text
        x="470"
        y="54"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="23"
        fontWeight="900"
        fill={titleColor}
      >
        {title}
      </text>
      <text
        x="470"
        y="106"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="21"
        fontWeight="800"
        fill={line1Color}
      >
        {line1}
      </text>
      <text
        x="470"
        y="148"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans"
        fontSize="21"
        fontWeight="900"
        fill={line2Color}
      >
        {line2}
      </text>
      {line3 && (
        <text
          x="470"
          y="194"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans"
          fontSize="18"
          fontWeight="900"
          fill={line3Color}
        >
          {line3}
        </text>
      )}
    </g>
  );
};

// ============================================================================
// 2. NATURAL OCCLUSION FOREGROUND DESK (tableY = 1435 covers char legs @ top 1075)
// ============================================================================
export interface DedaunForegroundDeskProps {
  x: number;
  width: number;
  tableY?: number;
  bodyFill?: string;
  panelFill?: string;
  trimFill?: string;
  children?: React.ReactNode;
}

export const DedaunForegroundDesk: React.FC<DedaunForegroundDeskProps> = ({
  x,
  width,
  tableY = 1435,
  bodyFill = "#92400e",
  panelFill = "#78350f",
  trimFill = "#b45309",
  children,
}) => (
  <g transform={`translate(${x}, ${tableY})`}>
    <rect
      x="24"
      y="30"
      width={width - 48}
      height="200"
      fill={bodyFill}
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x="48"
      y="52"
      width={width - 96}
      height="146"
      rx="8"
      fill={panelFill}
      stroke="#1e293b"
      strokeWidth="3.5"
    />
    <rect
      x="16"
      y="30"
      width="26"
      height="235"
      fill="#451a03"
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x={width - 42}
      y="30"
      width="26"
      height="235"
      fill="#451a03"
      stroke="#1e293b"
      strokeWidth="5"
    />
    <rect
      x="0"
      y="0"
      width={width}
      height="32"
      rx="8"
      fill={trimFill}
      stroke="#1e293b"
      strokeWidth="5"
    />
    {children}
  </g>
);

// ============================================================================
// 3. STANDARD FORWARD-MOVING VEHICLES (Facing direction === travel direction)
// ============================================================================
export const DedaunForwardBus: React.FC<{
  x: number;
  y?: number;
  wheelRot: number;
  bodyFill?: string;
  bannerText?: string;
}> = ({
  x,
  y = 1485,
  wheelRot,
  bodyFill = "#0284c7",
  bannerText = "ARMADA KOTA ✨",
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="170" cy="186" rx="160" ry="14" fill="rgba(15, 23, 42, 0.45)" />
    <path
      d="M 10 34 L 278 34 L 325 88 L 335 155 L 10 155 Z"
      fill={bodyFill}
      stroke="#0f172a"
      strokeWidth="5.5"
    />
    <rect x="30" y="54" width="66" height="48" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="112" y="54" width="66" height="48" rx="6" fill="#e0f2fe" stroke="#0f172a" strokeWidth="3.5" />
    <polygon points="196,54 256,54 298,102 196,102" fill="#bae6fd" stroke="#0f172a" strokeWidth="3.5" />
    <rect x="35" y="114" width="225" height="24" rx="5" fill="#0f172a" stroke="#facc15" strokeWidth="2.5" />
    <text x="147" y="131" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="900" fill="#fef08a">
      {bannerText}
    </text>
    <rect x="316" y="114" width="19" height="20" rx="4" fill="#fef08a" stroke="#0f172a" strokeWidth="3" />
    <g transform={`translate(84, 155) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="0" cy="0" r="14" fill="#64748b" />
    </g>
    <g transform={`translate(264, 155) rotate(${wheelRot})`}>
      <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="0" cy="0" r="14" fill="#64748b" />
    </g>
  </g>
);

// ============================================================================
// 4. MASTER DEDAUN SCENE SHELL (Narration + BGM + SFX + CoverBadge + Subtitle)
// ============================================================================
export interface DedaunSceneShellProps {
  narrationFile: string;
  subtitleWords: WordCue[];
  durationInFrames: number;
  badgeLabel: string;
  badgeTitle: string;
  bgmVolume?: number;
  sfxLayer?: React.ReactNode;
  children: React.ReactNode;
}

export const DedaunSceneShell: React.FC<DedaunSceneShellProps> = ({
  narrationFile,
  subtitleWords,
  durationInFrames,
  badgeLabel,
  badgeTitle,
  bgmVolume = 0.14,
  sfxLayer,
  children,
}) => (
  <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
    <Audio src={staticFile(narrationFile)} />
    <BackgroundBgm preset="dedaun_hangat" durationInFrames={durationInFrames} volume={bgmVolume} />
    {sfxLayer}

    {children}

    <CoverBadge
      label={badgeLabel}
      title={badgeTitle}
      titleUntil={45}
      dockAt={60}
    />
    <Watermark preset="negeri_dongeng" />
    <DedaunSubtitle words={subtitleWords} top="88.5%" />
  </AbsoluteFill>
);

// ============================================================================
// 5. DEDAUN CAMERA MOTION (AKAL & OTAK STYLE SMOOTH ZOOM & PAN)
// ============================================================================
export interface DedaunCameraProps {
  durationInFrames: number;
  zoomStart?: number;
  zoomEnd?: number;
  panXStart?: number;
  panXEnd?: number;
  panYStart?: number;
  panYEnd?: number;
  children: React.ReactNode;
}

export const DedaunCamera: React.FC<DedaunCameraProps> = ({
  durationInFrames,
  zoomStart = 1.0,
  zoomEnd = 1.06,
  panXStart = 0,
  panXEnd = 0,
  panYStart = 0,
  panYEnd = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, durationInFrames], [zoomStart, zoomEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, durationInFrames], [panXStart, panXEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panY = interpolate(frame, [0, durationInFrames], [panYStart, panYEnd], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// ============================================================================
// 6. DEDAUN CORKBOARD & PINNED NOTES (AKAL & OTAK EXPLANATION SCENE)
// ============================================================================
export const DedaunCorkboard: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => (
  <AbsoluteFill>
    {/* Textured wall & desk cabinet */}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
      <rect x={0} y={0} width={1080} height={1920} fill="#CBD5E1" />
      <rect x={0} y={980} width={1080} height={420} fill="#94A3B8" opacity={0.45} />
      {/* Wooden cabinet at bottom */}
      <rect x={60} y={1420} width={960} height={500} rx={12} fill="#785A40" stroke="#292524" strokeWidth={6} />
      <rect x={100} y={1470} width={410} height={450} fill="#8B6B4D" stroke="#292524" strokeWidth={4} />
      <rect x={570} y={1470} width={410} height={450} fill="#8B6B4D" stroke="#292524" strokeWidth={4} />
      <rect x={275} y={1520} width={60} height={16} rx={8} fill="#334155" />
      <rect x={745} y={1520} width={60} height={16} rx={8} fill="#334155" />

      {/* Corkboard frame */}
      <rect x={75} y={390} width={930} height={880} rx={18} fill="#5C4028" stroke="#1E293B" strokeWidth={8} />
      <rect x={105} y={420} width={870} height={820} rx={8} fill="#A68256" stroke="#3E2723" strokeWidth={4} />
      {children}
    </svg>
  </AbsoluteFill>
);

export const DedaunPinnedNote: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  pinColor?: string;
  title?: string;
  value?: string;
  valueColor?: string;
}> = ({
  x,
  y,
  w,
  h,
  rotate = 0,
  pinColor = "#EF4444",
  title,
  value,
  valueColor = "#DC2626",
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
    <rect x={6} y={8} width={w} height={h} rx={4} fill="rgba(0,0,0,0.2)" />
    <rect x={0} y={0} width={w} height={h} rx={4} fill="#F8FAFC" stroke="#1E293B" strokeWidth={4} />
    <circle cx={w / 2} cy={22} r={14} fill={pinColor} stroke="#1E293B" strokeWidth={3} />
    {title && (
      <text x={w / 2} y={90} textAnchor="middle" fill="#0F172A" fontSize={36} fontWeight="900" fontFamily="sans-serif">
        {title}
      </text>
    )}
    {value && (
      <text x={w / 2} y={165} textAnchor="middle" fill={valueColor} fontSize={54} fontWeight="900" fontFamily="sans-serif">
        {value}
      </text>
    )}
  </g>
);

export const DedaunStamp: React.FC<{
  x: number;
  y: number;
  text: string;
  color?: string;
  rotate?: number;
}> = ({ x, y, text, color = "#DC2626", rotate = -10 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
    <rect x={-160} y={-44} width={320} height={88} rx={12} fill="rgba(255,255,255,0.85)" stroke={color} strokeWidth={7} />
    <text x={0} y={18} textAnchor="middle" fill={color} fontSize={48} fontWeight="900" fontFamily="sans-serif">
      {text}
    </text>
  </g>
);
