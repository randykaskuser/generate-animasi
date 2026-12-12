import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  DedaunCharacter,
  DedaunSubtitle,
  Watermark,
  WordCue,
} from "./components/dedaun";
import { CoverBadge } from "./components/timeforge/CoverBadge";
import subtitlesData from "../content/kursi-kosong-transportasi/subtitles.json";

export const DURATION_IN_FRAMES = 2329; // 76.43s @ 30 FPS + 36f padding
export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

const SUBTITLE_WORDS: WordCue[] = subtitlesData.words;

// ============================================================================
// REUSABLE FOREGROUND INFO CONTAINER (Y = 168..363)
// ============================================================================
interface TopInfoCardProps {
  title: string;
  line1: string;
  line2: string;
  bgColor?: string;
  strokeColor?: string;
  titleColor?: string;
  line1Color?: string;
  line2Color?: string;
  popScale?: number;
}

const TopInfoCard: React.FC<TopInfoCardProps> = ({
  title,
  line1,
  line2,
  bgColor = "rgba(254, 250, 224, 0.96)",
  strokeColor = "#0284c7",
  titleColor = "#0369a1",
  line1Color = "#1e293b",
  line2Color = "#b45309",
  popScale = 1,
}) => (
  <g transform={`translate(70, 168) scale(${popScale})`}>
    <rect
      x="0"
      y="0"
      width="940"
      height="195"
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
  </g>
);

// ============================================================================
// COMMUTER TRAIN INTERIOR BACKGROUND & LONGITUDINAL BENCH
// Includes moving city skyline outside windows, hanging hand straps,
// Priority Seat sign sticker, and padded bench ready for seated commuters!
// ============================================================================
const CommuterTrainInterior: React.FC<{
  frame: number;
  moving?: boolean;
  doorOpen?: number; // 0 = closed, 1 = slid open at dusk station
  seatGlowLeft?: boolean;
  warmAura?: boolean;
}> = ({
  frame,
  moving = true,
  doorOpen = 0,
  seatGlowLeft = false,
  warmAura = false,
}) => {
  const skylineOffset = moving ? -((frame * 8) % 900) : 0;
  const strapSway = moving ? Math.sin(frame * 0.14) * 5 : 0;

  return (
    <g>
      {/* Train Ceiling & Interior Cream Wall */}
      <rect x="0" y="0" width="1080" height="1580" fill="#e2e8f0" />
      <rect x="0" y="380" width="1080" height="175" fill="#f8fafc" stroke="#94a3b8" strokeWidth="4" />

      {/* Warm Ceiling LED Strip Lights */}
      <rect x="140" y="405" width="800" height="22" rx="11" fill={warmAura ? "#fef08a" : "#e0f2fe"} stroke="#94a3b8" strokeWidth="2.5" />

      {/* Stainless Overhead Grab Rail (Y = 485) */}
      <rect x="0" y="480" width="1080" height="12" fill="#94a3b8" stroke="#475569" strokeWidth="2.5" />

      {/* Route Map Strip Above Windows */}
      <g transform="translate(360, 520)">
        <rect x="0" y="0" width="580" height="44" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="3" />
        <line x1="45" y1="22" x2="535" y2="22" stroke="#38bdf8" strokeWidth="4" />
        {[45, 165, 290, 415, 535].map((sx, idx) => (
          <circle
            key={`st-dot-${idx}`}
            cx={sx}
            cy="22"
            r="7"
            fill={idx === 2 ? "#facc15" : "#ffffff"}
            stroke="#0284c7"
            strokeWidth="2.5"
          />
        ))}
        <text x="290" y="15" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="10" fontWeight="900" fill="#cbd5e1">
          SUDIRMAN — MANGGARAI — DEPOK — BOGOR
        </text>
      </g>

      {/* ================================================================== */}
      {/* TRAIN WINDOWS & SLIDING DOOR (X: 55..1025, Y: 590..1040)           */}
      {/* ================================================================== */}
      <defs>
        <clipPath id="trainWindowClip">
          <rect x="380" y="595" width="640" height="425" rx="22" />
        </clipPath>
        <linearGradient id="duskHorizonSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="55%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Main Panoramic Window Backdrop (Moving Evening Skyline!) */}
      <rect x="380" y="595" width="640" height="425" rx="22" fill="url(#duskHorizonSky)" stroke="#475569" strokeWidth="8" />
      <g clipPath="url(#trainWindowClip)">
        {[0, 900].map((baseX) => (
          <g key={`sky-${baseX}`} transform={`translate(${baseX + skylineOffset}, 660)`}>
            {[
              { x: 40, w: 95, h: 250, c: "#1e293b" },
              { x: 150, w: 120, h: 310, c: "#0f172a" },
              { x: 295, w: 85, h: 220, c: "#334155" },
              { x: 410, w: 135, h: 340, c: "#1e293b" },
              { x: 575, w: 105, h: 260, c: "#0f172a" },
              { x: 710, w: 140, h: 290, c: "#334155" },
            ].map((b, bIdx) => (
              <g key={`bldg-${baseX}-${bIdx}`}>
                <rect x={b.x} y={360 - b.h} width={b.w} height={b.h} fill={b.c} />
                <rect x={b.x + 18} y={385 - b.h} width="18" height="22" fill="#fef08a" opacity="0.65" />
                <rect x={b.x + 48} y={420 - b.h} width="18" height="22" fill="#fde047" opacity="0.55" />
              </g>
            ))}
          </g>
        ))}
        {/* Vertical Window Glass Reflection */}
        <polygon points="440,595 520,595 450,1020 380,1020" fill="rgba(255,255,255,0.12)" />
      </g>

      {/* Window Vertical Mullion Bar */}
      <rect x="690" y="595" width="22" height="425" fill="#cbd5e1" stroke="#475569" strokeWidth="3.5" />

      {/* Left Carriage Door Frame (Y: 585..1580, slides open at Station!) */}
      <rect x="45" y="585" width="290" height="995" rx="14" fill="url(#duskHorizonSky)" stroke="#475569" strokeWidth="7" />
      {/* Station Canopy Visible When Door Open */}
      <rect x="45" y="585" width="290" height="115" fill="#1e293b" />
      <rect x="45" y="1380" width="290" height="200" fill="#94a3b8" />
      <line x1="45" y1="1420" x2="335" y2="1420" stroke="#facc15" strokeWidth="6" />

      {/* Sliding Door Leaf (Slides Left as doorOpen 0 -> 1) */}
      <g transform={`translate(${-doorOpen * 230}, 0)`}>
        <rect x="48" y="588" width="284" height="990" rx="10" fill="#cbd5e1" stroke="#334155" strokeWidth="5" />
        <rect x="85" y="630" width="210" height="390" rx="14" fill="rgba(15, 23, 42, 0.45)" stroke="#475569" strokeWidth="5" />
      </g>

      {/* KURSI PRIORITAS Decal Sticker Above Bench Left (X = 395, Y = 1045) */}
      <g transform="translate(385, 1048)">
        <rect x="0" y="0" width="245" height="62" rx="10" fill="#1d4ed8" stroke="#ffffff" strokeWidth="3.5" />
        <text x="122" y="27" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="900" fill="#fef08a">
          ★ KURSI PRIORITAS
        </text>
        <text x="122" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="13" fontWeight="800" fill="#ffffff">
          Lansia • Ibu Hamil • Anak
        </text>
      </g>

      {/* Stainless Steel Vertical Grab Pole beside Door (X = 348) */}
      <rect x="342" y="485" width="16" height="1095" fill="#94a3b8" stroke="#475569" strokeWidth="3" />

      {/* Swaying Overhead Hanging Hand Straps */}
      {[210, 440, 620, 810, 960].map((hx, idx) => (
        <g
          key={`strap-${idx}`}
          transform={`translate(${hx}, 488) rotate(${strapSway + (idx % 2 === 0 ? 1.5 : -1.5)})`}
        >
          <rect x="-4" y="0" width="8" height="44" fill="#334155" />
          <polygon points="-22,44 22,44 16,84 -16,84" fill="none" stroke="#f8fafc" strokeWidth="7" strokeLinejoin="round" />
          <polygon points="-22,44 22,44 16,84 -16,84" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinejoin="round" />
        </g>
      ))}

      {/* ================================================================== */}
      {/* LONGITUDINAL COMMUTER BENCH (X: 375..1045, Seat Top Y = 1400)      */}
      {/* Rendered BEHIND seated passengers so legs drop IN FRONT cleanly!   */}
      {/* ================================================================== */}
      <g>
        {/* Padded Seat Backrest (Y: 1215..1400) */}
        <rect x="375" y="1215" width="665" height="185" rx="16" fill="#1e3a8a" stroke="#0f172a" strokeWidth="5" />
        {/* Seat Division Lines (3 Seats: 375..595 | 595..815 | 815..1040) */}
        <line x1="595" y1="1225" x2="595" y2="1400" stroke="#1e293b" strokeWidth="3" opacity="0.45" />
        <line x1="815" y1="1225" x2="815" y2="1400" stroke="#1e293b" strokeWidth="3" opacity="0.45" />
        {/* Highlight Priority First Seat (Left: 375..595) */}
        <rect
          x="382"
          y="1222"
          width="206"
          height="172"
          rx="12"
          fill={seatGlowLeft ? "#f59e0b" : "#0284c7"}
          opacity={seatGlowLeft ? 0.95 : 0.7}
        />

        {/* Horizontal Bench Seat Cushion (Y: 1395..1445) */}
        <rect x="368" y="1395" width="678" height="48" rx="12" fill="#1e40af" stroke="#0f172a" strokeWidth="5" />
        {seatGlowLeft && (
          <rect x="374" y="1398" width="214" height="40" rx="10" fill="#fbbf24" stroke="#fef08a" strokeWidth="3" />
        )}

        {/* Solid Stainless Under-Seat Heater/Frame Box (Y: 1443..1580) */}
        <rect x="385" y="1443" width="645" height="137" fill="#64748b" stroke="#0f172a" strokeWidth="5" />
        <rect x="425" y="1475" width="565" height="22" rx="4" fill="#475569" />
      </g>

      {/* Compact Commuter Train Floor (Y: 1580..1920) */}
      <rect x="0" y="1580" width="1080" height="340" fill="#334155" stroke="#0f172a" strokeWidth="6" />
      <rect x="0" y="1580" width="1080" height="24" fill="#475569" />
      <line x1="35" y1="1635" x2="345" y2="1635" stroke="#facc15" strokeWidth="6" />
    </g>
  );
};

// ============================================================================
// CUSTOM SEATED COMMUTER CHARACTERS (GENUINELY SITTING ON BENCH, LEGS IN FRONT!)
// ============================================================================
type SeatedVariant = "tired_hero" | "phone_addict" | "fake_sleeper" | "elderly_nenek";

const SeatedCommuter: React.FC<{
  x: number; // Horizontal center X of seat
  variant: SeatedVariant;
  standProgress?: number; // 0 = seated on bench (1400), 1 = stood up on floor (1580)!
  offerHand?: boolean;
  peekSide?: boolean;
}> = ({ x, variant, standProgress = 0, offerHand = false, peekSide = false }) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.1) * 2;

  // When seated (0): torso anchor Y = 1405 (hips resting on bench top), knees forward at 1425, feet at 1575.
  // When standing up (1): torso rises up slightly and steps leftward slightly onto floor Y=1580!
  const hipY = interpolate(standProgress, [0, 1], [1405, 1345]);
  const shiftX = interpolate(standProgress, [0, 1], [0, -55]);
  const kneeBend = 1 - standProgress;

  // Character palette by role
  const isHero = variant === "tired_hero";
  const isPhone = variant === "phone_addict";
  const isSleeper = variant === "fake_sleeper";
  const isNenek = variant === "elderly_nenek";

  const shirtColor = isHero
    ? "#475569"
    : isPhone
    ? "#0284c7"
    : isSleeper
    ? "#334155"
    : "#7e6d78";
  const pantsColor = isHero
    ? "#1e293b"
    : isPhone
    ? "#0f172a"
    : isSleeper
    ? "#1e293b"
    : "#78350f";

  return (
    <g transform={`translate(${x + shiftX}, ${hipY + breathe})`}>
      {/* Floor Shadow under Shoes */}
      <ellipse cx="0" cy={1578 - hipY} rx="65" ry="12" fill="rgba(0,0,0,0.35)" />

      {/* ================================================================ */}
      {/* LEGS & SHOES (Dropped cleanly IN FRONT of bench down to floor!)  */}
      {/* ================================================================ */}
      {/* Left Leg */}
      <rect
        x="-42"
        y={kneeBend * 12}
        width="34"
        height={1575 - hipY - kneeBend * 12}
        rx="10"
        fill={pantsColor}
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      <ellipse cx="-25" cy={1572 - hipY} rx="22" ry="10" fill="#0f172a" />
      {/* Right Leg */}
      <rect
        x="8"
        y={kneeBend * 12}
        width="34"
        height={1575 - hipY - kneeBend * 12}
        rx="10"
        fill={pantsColor}
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      <ellipse cx="25" cy={1572 - hipY} rx="22" ry="10" fill="#0f172a" />

      {/* Seated Thigh Lap Cushion Perspective */}
      {kneeBend > 0.3 && (
        <rect
          x="-48"
          y="-14"
          width="96"
          height="32"
          rx="12"
          fill={pantsColor}
          stroke="#0f172a"
          strokeWidth="3.5"
        />
      )}

      {/* ================================================================ */}
      {/* TORSO & CLOTHING                                                 */}
      {/* ================================================================ */}
      <rect
        x="-54"
        y="-145"
        width="108"
        height="136"
        rx="18"
        fill={shirtColor}
        stroke="#0f172a"
        strokeWidth="4"
      />

      {/* Hero Backpack Straps & Jacket Zipper */}
      {isHero && (
        <g>
          <rect x="-38" y="-145" width="14" height="132" fill="#78350f" rx="4" />
          <rect x="24" y="-145" width="14" height="132" fill="#78350f" rx="4" />
          <line x1="0" y1="-130" x2="0" y2="-10" stroke="#94a3b8" strokeWidth="3" />
        </g>
      )}

      {/* Nenek Batik Shawl Across Shoulder */}
      {isNenek && (
        <path d="M -42 -145 L -8 -145 L 38 -12 L 4 -12 Z" fill="#92400e" stroke="#451a03" strokeWidth="3" />
      )}

      {/* ================================================================ */}
      {/* HEAD & FACE                                                      */}
      {/* ================================================================ */}
      <g transform={`translate(0, ${isPhone ? -198 : -205})`}>
        {/* Hair / Sanggul / Cap */}
        {isNenek ? (
          <>
            <circle cx="-48" cy="-8" r="20" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
            <circle cx="0" cy="-12" r="54" fill="#cbd5e1" stroke="#64748b" strokeWidth="3.5" />
          </>
        ) : isSleeper ? (
          <>
            {/* Cap pulled low & Headphones */}
            <circle cx="0" cy="-10" r="52" fill="#1e293b" />
            <ellipse cx="-56" cy="4" rx="10" ry="22" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
            <ellipse cx="56" cy="4" rx="10" ry="22" fill="#dc2626" stroke="#0f172a" strokeWidth="3" />
          </>
        ) : (
          <circle cx="0" cy="-10" r="54" fill="#1e293b" />
        )}

        {/* Face Base */}
        <circle cx="0" cy="4" r="48" fill="#f5d0b5" stroke="#0f172a" strokeWidth="3" />

        {/* Cap brim pulled over eyes for Fake Sleeper */}
        {isSleeper && (
          <path d="M -50 -14 Q 0 -32 50 -14 L 56 2 Q 0 -10 -56 2 Z" fill="#334155" stroke="#0f172a" strokeWidth="3" />
        )}

        {/* Facial Expressions */}
        {isHero && (
          <g>
            {/* Tired eye bags & kind eyes */}
            {standProgress > 0.5 ? (
              <>
                <circle cx="-18" cy="0" r="5" fill="#0f172a" />
                <circle cx="18" cy="0" r="5" fill="#0f172a" />
                <path d="M -12 22 Q 0 32 12 22" fill="none" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <path d="M -25 -2 Q -18 -8 -11 -2" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 11 -2 Q 18 -8 25 -2" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M -24 8 Q -18 12 -12 8" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
                <path d="M 12 8 Q 18 12 24 8" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
                <line x1="-10" y1="24" x2="10" y2="24" stroke="#64748b" strokeWidth="3.5" strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {isPhone && (
          <g>
            {/* Eyes looking down at phone (or peeking sideways!) */}
            <circle cx={peekSide ? -22 : -16} cy={peekSide ? 2 : 10} r="5" fill="#0f172a" />
            <circle cx={peekSide ? 12 : 18} cy={peekSide ? 2 : 10} r="5" fill="#0f172a" />
            <line x1="-8" y1="26" x2="8" y2="26" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {isSleeper && (
          <g>
            {/* Tightly closed eyes (fake sleeping) */}
            <line x1="-24" y1="8" x2="-10" y2="8" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="10" y1="8" x2="24" y2="8" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="-8" y1="26" x2="8" y2="26" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {isNenek && (
          <g>
            <path d="M -25 2 Q -18 -5 -11 2" fill="none" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 11 2 Q 18 -5 25 2" fill="none" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M -14 22 Q 0 34 14 22" fill="none" stroke="#b91c1c" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* Warm Blush */}
        <ellipse cx="-26" cy="14" rx="8" ry="5" fill="rgba(244, 114, 182, 0.35)" />
        <ellipse cx="26" cy="14" rx="8" ry="5" fill="rgba(244, 114, 182, 0.35)" />
      </g>

      {/* ================================================================ */}
      {/* ARMS & SPECIAL PROPS (Smartphone Glow / Offer Gesture)           */}
      {/* ================================================================ */}
      {isPhone ? (
        <g>
          {/* Arms holding bright glowing smartphone right in front */}
          <rect x="-52" y="-110" width="22" height="65" rx="8" fill={shirtColor} transform="rotate(-35 -52 -110)" />
          <rect x="30" y="-110" width="22" height="65" rx="8" fill={shirtColor} transform="rotate(35 52 -110)" />
          {/* Glowing Blue Smartphone */}
          <rect x="-22" y="-95" width="44" height="62" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <rect x="-16" y="-88" width="32" height="46" rx="3" fill="#7dd3fc" />
          {/* Blue Screen Glow on Face */}
          <ellipse cx="0" cy="-145" rx="45" ry="30" fill="#38bdf8" opacity="0.16" />
        </g>
      ) : offerHand ? (
        <g>
          {/* Welcoming Gesture Extending Right Toward Vacated Priority Seat */}
          <rect x="-66" y="-130" width="20" height="72" rx="8" fill={shirtColor} />
          <rect x="46" y="-115" width="22" height="72" rx="8" fill={shirtColor} transform="rotate(-48 46 -115)" />
          <circle cx="105" cy="-76" r="11" fill="#f5d0b5" />
        </g>
      ) : (
        <g>
          <rect x="-66" y="-130" width="20" height="72" rx="8" fill={shirtColor} />
          <rect x="46" y="-130" width="20" height="72" rx="8" fill={shirtColor} />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// STANDING PRIORITY PASSENGERS (NEK LANSIA WITH CANE & IBU CARRYING TODDLER)
// Scaled natively to match DedaunCharacter on commuter floor (feet Y = 1585!)
// ============================================================================
const StandingElderlyNenek: React.FC<{
  x: number;
  y?: number; // Feet Y (default: 1585)
  sway?: number;
}> = ({ x, y = 1585, sway = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${sway}, 0, -150)`}>
    <ellipse cx="0" cy="0" rx="60" ry="10" fill="rgba(0,0,0,0.3)" />
    {/* Jarik Skirt & Shoes */}
    <rect x="-34" y="-85" width="26" height="80" rx="6" fill="#78350f" stroke="#0f172a" strokeWidth="3" />
    <rect x="8" y="-85" width="26" height="80" rx="6" fill="#78350f" stroke="#0f172a" strokeWidth="3" />
    <ellipse cx="-21" cy="-2" rx="18" ry="8" fill="#451a03" />
    <ellipse cx="21" cy="-2" rx="18" ry="8" fill="#451a03" />
    {/* Kebaya Body & Batik Selendang */}
    <rect x="-46" y="-215" width="92" height="135" rx="16" fill="#7e6d78" stroke="#0f172a" strokeWidth="3.5" />
    <path d="M -38 -215 L -8 -215 L 34 -85 L 4 -85 Z" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
    {/* Head & Silver Hair Bun */}
    <g transform="translate(0, -268)">
      <circle cx="-42" cy="-6" r="18" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
      <circle cx="0" cy="-10" r="46" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
      <circle cx="0" cy="2" r="42" fill="#f5d0b5" stroke="#0f172a" strokeWidth="2.5" />
      <path d="M -22 -2 Q -16 -7 -10 -2" fill="none" stroke="#475569" strokeWidth="3" />
      <path d="M 10 -2 Q 16 -7 22 -2" fill="none" stroke="#475569" strokeWidth="3" />
      <line x1="-10" y1="20" x2="10" y2="20" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
    </g>
    {/* Wooden Walking Cane */}
    <line x1="58" y1="-130" x2="58" y2="0" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
    <path d="M 46 -130 Q 58 -148 70 -130" fill="none" stroke="#78350f" strokeWidth="7" strokeLinecap="round" />
    <circle cx="54" cy="-130" r="10" fill="#f5d0b5" />
  </g>
);

const StandingIbuWithChild: React.FC<{
  x: number;
  y?: number; // Feet Y (default: 1595)
  happy?: boolean;
}> = ({ x, y = 1595, happy = false }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="0" cy="0" rx="64" ry="10" fill="rgba(0,0,0,0.3)" />
    {/* Legs */}
    <rect x="-34" y="-85" width="26" height="80" rx="6" fill="#0f172a" stroke="#0f172a" strokeWidth="2.5" />
    <rect x="8" y="-85" width="26" height="80" rx="6" fill="#0f172a" stroke="#0f172a" strokeWidth="2.5" />
    {/* Sage Cardigan & Dress */}
    <rect x="-48" y="-220" width="96" height="140" rx="16" fill="#16a34a" stroke="#0f172a" strokeWidth="3.5" />
    {/* Mother Head */}
    <g transform="translate(0, -272)">
      <circle cx="-40" cy="-6" r="18" fill="#1e293b" />
      <circle cx="0" cy="-10" r="46" fill="#1e293b" />
      <circle cx="0" cy="2" r="42" fill="#f5d0b5" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="-15" cy="0" r="4.5" fill="#0f172a" />
      <circle cx="15" cy="0" r="4.5" fill="#0f172a" />
      {happy ? (
        <path d="M -12 18 Q 0 28 12 18" fill="none" stroke="#b91c1c" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <line x1="-10" y1="20" x2="10" y2="20" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      )}
    </g>
    {/* Carrier Sling & Cute Toddler Held in Arms! */}
    <path d="M -45 -205 L 48 -110" stroke="#fde047" strokeWidth="14" strokeLinecap="round" opacity="0.9" />
    <g transform="translate(36, -155)">
      <rect x="-24" y="0" width="48" height="58" rx="14" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
      <circle cx="0" cy="-22" r="24" fill="#f5d0b5" stroke="#0f172a" strokeWidth="3" />
      <path d="M -22 -26 A 22 22 0 0 1 22 -26 Z" fill="#1e293b" />
      <circle cx="-8" cy="-22" r="3" fill="#0f172a" />
      <circle cx="8" cy="-22" r="3" fill="#0f172a" />
      <path d="M -6 -12 Q 0 -6 6 -12" fill="none" stroke="#b91c1c" strokeWidth="2.5" />
    </g>
  </g>
);

// ============================================================================
// SCENE 1 (0 - 352f | 352f): KERETA KOMUTER PENUH SESAK JAM PULANG KERJA
// ============================================================================
const Scene1KeretaPenuhJamPulang: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <CommuterTrainInterior frame={frame} moving={true} doorOpen={0} />
        {/* 3 Seated Exhausted Commuters on Longitudinal Bench */}
        <SeatedCommuter x={485} variant="tired_hero" />
        <SeatedCommuter x={705} variant="phone_addict" />
        <SeatedCommuter x={925} variant="fake_sleeper" />
      </svg>

      {/* Standing Exhausted Commuters Holding Overhead Grab Area in Aisle (feet Y = 1600) */}
      <div style={{ position: "absolute", left: 75, top: 1150 }}>
        <DedaunCharacter role="pekerja_harian" action="idle" facing="right" scale={0.62} />
      </div>
      <div style={{ position: "absolute", left: 215, top: 1165 }}>
        <DedaunCharacter role="ibu_warung" action="idle" facing="left" scale={0.6} hideProps />
      </div>

      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
        <TopInfoCard
          title="🚆 JAM PULANG KERJA DI KERETA PENUH SESAK"
          line1="Di antara deretan penumpang yang sama-sama lelah berdiri seharian,"
          line2="satu kursi kosong menjadi tempat istirahat yang begitu berharga."
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (352 - 790f | 438f): PEMUDA PALING LELAH VS PENUMPANG PRIORITAS NAIK
// ============================================================================
const Scene2PemudaLelahDanPrioritasNaik: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const doorOpen = interpolate(frame, [20, 90, 320, 400], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterX = interpolate(frame, [60, 220], [85, 195], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <CommuterTrainInterior frame={frame} moving={frame > 360} doorOpen={doorOpen} />

        {/* Exhausted Young Worker Sitting on Priority Edge Seat, Beside Phone & Sleeper */}
        <SeatedCommuter x={485} variant="tired_hero" />
        <SeatedCommuter x={705} variant="phone_addict" />
        <SeatedCommuter x={925} variant="fake_sleeper" />

        {/* Elderly Grandmother & Mother with Toddler Entering Through Sliding Door */}
        <StandingElderlyNenek x={enterX} y={1590} />
        <StandingIbuWithChild x={enterX + 105} y={1600} />

        {/* Callout Badge Highlighting Hero's Exhaustion */}
        <g transform={`translate(565, 925) scale(${cardPop})`}>
          <rect x="0" y="0" width="410" height="92" rx="18" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" strokeWidth="4" />
          <text x="205" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#fde047">
            😪 PEMUDA INI PALING TERLIHAT LELAH
          </text>
          <text x="205" y="68" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="15" fontWeight="800" fill="#ffffff">
            Baru saja duduk setelah bekerja seharian
          </text>
        </g>

        <TopInfoCard
          title="🪑 SAAT PENUMPANG PRIORITAS BARU SAJA NAIK"
          line1="Ketika pintu gerbong terbuka, masuklah lansia dan orang tua beranak,"
          line2="berdiri rapuh di tengah lorong gerbong yang sudah penuh sesak."
          strokeColor="#f59e0b"
          titleColor="#b45309"
          line2Color="#dc2626"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (790 - 1200f | 410f): PURA-PURA TERTIDUR & SIBUK MENATAP PONSEL
// ============================================================================
const Scene3PuraPuraTidurDanLayarPonsel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const sway = Math.sin(frame * 0.14) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <CommuterTrainInterior frame={frame} moving={true} doorOpen={0} />

        <SeatedCommuter x={485} variant="tired_hero" />
        <SeatedCommuter x={705} variant="phone_addict" />
        <SeatedCommuter x={925} variant="fake_sleeper" />

        {/* Elderly Nenek & Mother Balancing in Swaying Train Aisle */}
        <StandingElderlyNenek x={175} y={1590} sway={sway} />
        <StandingIbuWithChild x={295} y={1600} />

        {/* Contrasting Ironic Speech Clouds Above Phone & Sleeper Passengers */}
        <g transform={`translate(515, 920) scale(${cardPop})`}>
          <rect x="0" y="0" width="245" height="90" rx="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
          <text x="122" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#7dd3fc">
            📱 SIBUK LAYAR PONSEL
          </text>
          <text x="122" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#cbd5e1">
            Menunduk kaku tak menoleh
          </text>
        </g>

        <g transform={`translate(780, 920) scale(${cardPop})`}>
          <rect x="0" y="0" width="255" height="90" rx="18" fill="#450a0a" stroke="#ef4444" strokeWidth="4" />
          <text x="127" y="38" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="17" fontWeight="900" fill="#fecaca">
            💤 PURA-PURA TERTIDUR
          </text>
          <text x="127" y="66" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="14" fontWeight="700" fill="#fca5a5">
            Tarik topi rapat &amp; pejam mata
          </text>
        </g>

        <TopInfoCard
          title="😶 PURA-PURA TIDUR & TERPAKU LAYAR PONSEL"
          line1="Penumpang lain menyadari ada lansia dan ibu menggendong balita,"
          line2="namun memilih memejamkan mata atau sibuk menatap layar ponsel."
          bgColor="rgba(15, 23, 42, 0.96)"
          strokeColor="#ef4444"
          titleColor="#fde047"
          line1Color="#ffffff"
          line2Color="#fca5a5"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (1200 - 1590f | 390f): JUSTU YANG PALING LELAH BANGKIT BERDIRI
// Hero rises smoothly from his seat and warmly offers it to Nenek Lansia!
// ============================================================================
const Scene4PemudaBangkitBerdiri: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const standProgress = interpolate(frame, [25, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const offerReady = standProgress > 0.7;

  return (
    <AbsoluteFill style={{ backgroundColor: "#334155", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <CommuterTrainInterior
          frame={frame}
          moving={true}
          doorOpen={0}
          seatGlowLeft={offerReady}
        />

        {/* Hero Standing Up Smoothly & Extending Kind Welcoming Gesture */}
        <SeatedCommuter
          x={485}
          variant="tired_hero"
          standProgress={standProgress}
          offerHand={offerReady}
        />
        <SeatedCommuter x={705} variant="phone_addict" peekSide={offerReady} />
        <SeatedCommuter x={925} variant="fake_sleeper" />

        <StandingElderlyNenek x={175} y={1590} />
        <StandingIbuWithChild x={295} y={1600} happy={offerReady} />

        {/* Warm Dialogue Bubble from Exhausted Hero */}
        {offerReady && (
          <g transform={`translate(340, 895) scale(${cardPop})`}>
            <rect x="0" y="0" width="380" height="96" rx="22" fill="#fef3c7" stroke="#f59e0b" strokeWidth="4.5" />
            <text x="190" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#92400e">
              &quot;Silakan duduk di sini saja, Bu...&quot;
            </text>
            <text x="190" y="74" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
              ✨ Inisiatif Tulus Meski Sama-Sama Lelah
            </text>
          </g>
        )}

        <TopInfoCard
          title="🤍 JUSTRU YANG PALING CAPEK YANG BANGKIT BERDIRI"
          line1="Tanpa banyak bicara, pemuda paling lelah itu menarik napas pelan,"
          line2="lalu bangkit tersenyum mempersilakan kursinya untuk ditempati."
          strokeColor="#16a34a"
          titleColor="#15803d"
          line2Color="#0369a1"
          popScale={cardPop}
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1590 - 1974f | 384f): HANGATNYA EMPATI DI TENGAH LELAHNYA KOTA
// ============================================================================
const Scene5HangatnyaEmpatiDiGerbong: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <CommuterTrainInterior frame={frame} moving={true} doorOpen={0} warmAura={true} />

        {/* Nenek Seated Comfortably on the Offered Seat! */}
        <SeatedCommuter x={485} variant="elderly_nenek" />
        {/* Sheepish Commuters Looking On Warmly */}
        <SeatedCommuter x={705} variant="phone_addict" peekSide={true} />
        <SeatedCommuter x={925} variant="fake_sleeper" />

        {/* Mother Carrying Smiling Child Standing Happily Beside */}
        <StandingIbuWithChild x={315} y={1600} happy={true} />

        {/* Gratitude Heart Badge Floating Above */}
        <g transform={`translate(455, 885) scale(${cardPop})`}>
          <rect x="0" y="0" width="465" height="92" rx="22" fill="#dcfce7" stroke="#16a34a" strokeWidth="4.5" />
          <text x="232" y="40" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="20" fontWeight="900" fill="#166534">
            💛 SUASANA CAIR PENUH HARU &amp; RASA SYUKUR
          </text>
          <text x="232" y="70" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="16" fontWeight="800" fill="#15803d">
            Hati Jauh Lebih Ringan Setelah Berbagi Kebaikan
          </text>
        </g>

        <TopInfoCard
          title="✨ EMPATI MENCAIRKAN DINGINNYA SUASANA GERBONG"
          line1="Nenek itu duduk dengan napas lega, sang anak pun tersenyum tenang,"
          line2="sementara pemuda itu berdiri dengan hati yang jauh lebih ringan."
          strokeColor="#f59e0b"
          titleColor="#92400e"
          line2Color="#15803d"
          popScale={cardPop}
        />
      </svg>

      {/* Hero Standing Serenely in Foreground Aisle Holding Strap Area (feet at 1590) */}
      <div style={{ position: "absolute", left: 65, top: 1150 }}>
        <DedaunCharacter role="perantau" action="proud" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1974 - 2329f | 355f): PENUTUP — KEBAIKAN TAK MENUNGGU TENAGA BERLEBIH
// ============================================================================
const Scene6PenutupEmpatiTakMenunggu: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14 } });
  const sunGlow = 1 + Math.sin(frame * 0.1) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#fef3c7", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="empatiSunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#fef9c3" />
          </linearGradient>
        </defs>

        {/* Warm Sunset Station Overlook */}
        <rect x="0" y="0" width="1080" height="1520" fill="url(#empatiSunsetSky)" />

        {/* Radiant Golden Sunset Orb */}
        <g transform={`translate(540, 560) scale(${sunGlow})`}>
          <circle cx="0" cy="0" r="145" fill="#fde047" opacity="0.35" />
          <circle cx="0" cy="0" r="98" fill="#facc15" opacity="0.78" />
        </g>

        {/* Distant Commuter Train Silhouette Resting on Elevated Track */}
        <g transform="translate(80, 990)">
          <rect x="0" y="75" width="920" height="30" fill="#475569" stroke="#1e293b" strokeWidth="4" />
          <rect x="65" y="0" width="790" height="75" rx="18" fill="#e2e8f0" stroke="#1e293b" strokeWidth="5" />
          <rect x="65" y="45" width="790" height="16" fill="#dc2626" />
          {[115, 225, 335, 445, 555, 665, 775].map((wx, idx) => (
            <rect key={`ext-win-${idx}`} x={wx} y="14" width="68" height="26" rx="6" fill="#fef08a" stroke="#334155" strokeWidth="2.5" />
          ))}
        </g>

        {/* Station Promenade Railing & Warm Concrete Terrace Floor */}
        <g transform="translate(0, 1360)">
          <rect x="0" y="0" width="1080" height="20" fill="#78350f" stroke="#1e293b" strokeWidth="4" />
          {[70, 210, 350, 490, 630, 770, 910, 1020].map((rx) => (
            <rect key={rx} x={rx} y="20" width="18" height="140" fill="#92400e" stroke="#1e293b" strokeWidth="3" />
          ))}
        </g>
        <rect x="0" y="1520" width="1080" height="400" fill="#fed7aa" stroke="#78350f" strokeWidth="6" />

        {/* Elderly Nenek & Mother Waving Gratefully on Platform Plaza */}
        <StandingElderlyNenek x={655} y={1595} />
        <StandingIbuWithChild x={815} y={1605} happy={true} />

        {/* Closing Reflection Card Above */}
        <g transform={`translate(60, 168) scale(${cardPop})`}>
          <rect
            x="0"
            y="0"
            width="960"
            height="230"
            rx="28"
            fill="rgba(254, 250, 224, 0.97)"
            stroke="#d97706"
            strokeWidth="6"
          />
          <text x="480" y="54" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="24" fontWeight="900" fill="#92400e">
            💛 KEBAIKAN TAK MENUNGGU TENAGA BERLEBIH
          </text>
          <text x="480" y="108" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="21" fontWeight="800" fill="#1e293b">
            Terkadang satu kursi yang kita relakan hari ini adalah wujud syukur terbaik
          </text>
          <text x="480" y="152" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="22" fontWeight="900" fill="#15803d">
            bahwa kaki kita masih diberi kekuatan untuk mengasihi sesama. 🤍
          </text>
          <text x="480" y="198" textAnchor="middle" fontFamily="Plus Jakarta Sans" fontSize="18" fontWeight="900" fill="#b45309">
            Pernahkah kamu mengalami atau melakukan momen hangat ini di jalan?
          </text>
        </g>
      </svg>

      {/* Hero Walking Cheerfully on Sunset Station Terrace (feet at 1595) */}
      <div style={{ position: "absolute", left: 225, top: 1155 }}>
        <DedaunCharacter role="perantau" action="laugh" facing="right" scale={0.68} hideProps />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION: KURSI KOSONG DI TRANSPORTASI UMUM (DEDAUN STYLE)
// ============================================================================
export const KursiKosongTransportasiExplainer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fefae0" }}>
      <Audio src={staticFile("audio/kursi_kosong_transportasi_narasi.mp3")} />

      <CoverBadge
        label="REALITA SOSIAL & EMPATI"
        title="KURSI KOSONG DI KERETA"
        titleUntil={45}
        dockAt={60}
      />

      <Watermark preset="negeri_dongeng" />

      <Series>
        <Series.Sequence durationInFrames={352}>
          <Scene1KeretaPenuhJamPulang />
        </Series.Sequence>
        <Series.Sequence durationInFrames={438}>
          <Scene2PemudaLelahDanPrioritasNaik />
        </Series.Sequence>
        <Series.Sequence durationInFrames={410}>
          <Scene3PuraPuraTidurDanLayarPonsel />
        </Series.Sequence>
        <Series.Sequence durationInFrames={390}>
          <Scene4PemudaBangkitBerdiri />
        </Series.Sequence>
        <Series.Sequence durationInFrames={384}>
          <Scene5HangatnyaEmpatiDiGerbong />
        </Series.Sequence>
        <Series.Sequence durationInFrames={355}>
          <Scene6PenutupEmpatiTakMenunggu />
        </Series.Sequence>
      </Series>

      <DedaunSubtitle words={SUBTITLE_WORDS} top="86%" />
    </AbsoluteFill>
  );
};
