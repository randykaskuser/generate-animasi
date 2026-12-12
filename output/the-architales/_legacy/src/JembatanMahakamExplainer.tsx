import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  CoverBadge,
  KineticSubtitle,
  KineticWord,
  Stickman,
  Watermark,
} from "./components/timeforge";
import kineticSubtitlesData from "../content/jembatan-mahakam/kinetic_subtitles.json";

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const DURATION_IN_FRAMES = 3066; // 101.21s @ 30 FPS + 30f padding

const SUBTITLE_WORDS: KineticWord[] = kineticSubtitlesData;

// ============================================================================
// STYLED INFO CONTAINER COMPONENT (Z-INDEX TOP, GUARANTEED VISIBLE)
// Placed at Y = 168 - 388, well above the bridge and monument structures
// ============================================================================
interface InfoContainerProps {
  category: string;
  title: string;
  items: Array<{ label: string; value: string; color?: string }>;
  accentColor?: string;
}

const InfoContainer: React.FC<InfoContainerProps> = ({
  category,
  title,
  items,
  accentColor = "#38bdf8",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: "168px",
        left: "45px",
        right: "45px",
        backgroundColor: "rgba(10, 25, 47, 0.92)",
        border: `3px solid ${accentColor}`,
        borderRadius: "18px",
        padding: "16px 24px",
        boxShadow: `0 12px 35px rgba(0, 0, 0, 0.75), 0 0 25px ${accentColor}33`,
        zIndex: 90,
        pointerEvents: "none",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
          paddingBottom: "8px",
        }}
      >
        <span
          style={{
            fontSize: "20px",
            fontWeight: 800,
            letterSpacing: "2px",
            color: accentColor,
            textTransform: "uppercase",
          }}
        >
          {category}
        </span>
        <span
          style={{
            fontSize: "22px",
            fontWeight: 900,
            color: "#f8fafc",
            letterSpacing: "1px",
          }}
        >
          {title}
        </span>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "space-between",
        }}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              backgroundColor: "rgba(15, 23, 42, 0.8)",
              borderRadius: "10px",
              padding: "10px 14px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#94a3b8",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "4px",
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: item.color || "#ffffff",
                letterSpacing: "0.5px",
              }}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// COMMENT STICKER COMPONENT (Requested explicitly for @abproject1792)
// ============================================================================
const CommentSticker: React.FC<{
  frame: number;
  username: string;
  comment: string;
  likes?: string;
}> = ({ frame, username, comment, likes = "1.9K" }) => {
  const pop = spring({
    frame,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  const floatY = Math.sin(frame / 12) * 5;
  const opacity = interpolate(frame, [0, 8, 280, 310], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (opacity <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "430px",
        left: "55px",
        right: "55px",
        transform: `translateY(${floatY}px) scale(${pop})`,
        opacity,
        zIndex: 88,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          padding: "18px 24px",
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.55), 0 0 0 2px rgba(255, 255, 255, 0.9)",
          display: "flex",
          alignItems: "flex-start",
          gap: "18px",
          fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "58px",
            height: "58px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #0284c7, #0369a1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            fontWeight: 900,
            fontSize: "26px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.25)",
            flexShrink: 0,
          }}
        >
          A
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "4px",
            }}
          >
            <span
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              {username}
            </span>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              • Penonton Setia
            </span>
          </div>

          <div
            style={{
              fontSize: "23px",
              fontWeight: 700,
              color: "#1e293b",
              lineHeight: 1.25,
            }}
          >
            "{comment}"
          </div>
        </div>

        {/* Heart / Likes */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2px",
            paddingLeft: "6px",
          }}
        >
          <span style={{ fontSize: "24px", color: "#ef4444" }}>❤️</span>
          <span style={{ fontSize: "14px", fontWeight: 700, color: "#64748b" }}>
            {likes}
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// REUSABLE ARCHITECTURAL COMPONENT: JEMBATAN MAHAKAM I (1986 STEEL TRUSS)
// Complete with dual pier towers, 400m curved through-truss arch,
// crash impact protective fenders, and river clearance gauge!
// ============================================================================
interface MahakamBridgeTrussProps {
  deckY?: number; // Y level of roadway deck (default: 820)
  archHeight?: number; // Height of arch above deck (default: 230)
  showFenders?: boolean;
  fenderDamage?: boolean;
  bargeHitX?: number; // If barge is near pier
  color?: string; // Steel color: #ca8a04 or #94a3b8 or #eab308
  scale?: number;
  xOffset?: number;
  yOffset?: number;
}

const MahakamBridgeTruss: React.FC<MahakamBridgeTrussProps> = ({
  deckY = 820,
  archHeight = 230,
  showFenders = true,
  fenderDamage = false,
  color = "#ca8a04", // Industrial Mahakam ochre yellow-orange steel
  scale = 1.0,
  xOffset = 0,
  yOffset = 0,
}) => {
  // Bridge geometry:
  // Central span covers X: 220 to 860 (width 640px, representing 400m central span)
  // Left approach span: X: 30 to 220
  // Right approach span: X: 860 to 1050
  // Left Pier: X: 190 to 250 (center 220)
  // Right Pier: X: 830 to 890 (center 860)
  const pierLeftX = 220;
  const pierRightX = 860;
  const waterLevel = deckY + 180; // Waterline Y = 1000

  // 12 bays across the 640px arch = ~53px per bay
  const numBays = 12;
  const bayWidth = (pierRightX - pierLeftX) / numBays;

  const archNodes: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= numBays; i++) {
    const x = pierLeftX + i * bayWidth;
    // Parabolic arch formula: y = 4 * h * (x/L) * (1 - x/L)
    const t = i / numBays;
    const archY = deckY - archHeight * Math.sin(Math.PI * t);
    archNodes.push({ x, y: archY });
  }

  return (
    <g
      transform={`translate(${xOffset}, ${yOffset}) scale(${scale})`}
      style={{ filter: "drop-shadow(0 14px 20px rgba(0, 0, 0, 0.45))" }}
    >
      {/* 1. UNDERWATER FOUNDATION PILES & SUBMERGED CAISSONS */}
      {/* Left Pier Foundation in Mud */}
      <rect
        x={pierLeftX - 38}
        y={waterLevel + 40}
        width="76"
        height="190"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="4"
      />
      {/* Left Foundation Steel Piles deep in mud */}
      {[-24, -8, 8, 24].map((px, idx) => (
        <line
          key={`lp-${idx}`}
          x1={pierLeftX + px}
          y1={waterLevel + 190}
          x2={pierLeftX + px}
          y2={waterLevel + 360}
          stroke="#1e293b"
          strokeWidth="6"
          strokeDasharray="8 4"
        />
      ))}

      {/* Right Pier Foundation in Mud */}
      <rect
        x={pierRightX - 38}
        y={waterLevel + 40}
        width="76"
        height="190"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="4"
      />
      {/* Right Foundation Steel Piles deep in mud */}
      {[-24, -8, 8, 24].map((px, idx) => (
        <line
          key={`rp-${idx}`}
          x1={pierRightX + px}
          y1={waterLevel + 190}
          x2={pierRightX + px}
          y2={waterLevel + 360}
          stroke="#1e293b"
          strokeWidth="6"
          strokeDasharray="8 4"
        />
      ))}

      {/* 2. REINFORCED CONCRETE BRIDGE PIERS (Columns rising from water to deck) */}
      {/* Left Pier Column */}
      <path
        d={`M ${pierLeftX - 34} ${waterLevel + 40} L ${pierLeftX - 26} ${deckY} L ${pierLeftX + 26} ${deckY} L ${pierLeftX + 34} ${waterLevel + 40} Z`}
        fill="#64748b"
        stroke="#0f172a"
        strokeWidth="4"
      />
      {/* Left Pier Cap */}
      <rect
        x={pierLeftX - 38}
        y={deckY - 8}
        width="76"
        height="18"
        rx="4"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="3"
      />

      {/* Right Pier Column */}
      <path
        d={`M ${pierRightX - 34} ${waterLevel + 40} L ${pierRightX - 26} ${deckY} L ${pierRightX + 26} ${deckY} L ${pierRightX + 34} ${waterLevel + 40} Z`}
        fill="#64748b"
        stroke="#0f172a"
        strokeWidth="4"
      />
      {/* Right Pier Cap */}
      <rect
        x={pierRightX - 38}
        y={deckY - 8}
        width="76"
        height="18"
        rx="4"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="3"
      />

      {/* 3. PROTECTIVE PIER FENDERS (Dolphin impact barrier to absorb coal barge hits) */}
      {showFenders && (
        <>
          {/* Left Pier Fender Dolphins */}
          <g transform={`translate(${pierLeftX}, ${waterLevel - 15})`}>
            {/* Wooden/Rubber Bumper Cluster */}
            <rect
              x="-54"
              y="-10"
              width="108"
              height="60"
              rx="12"
              fill={fenderDamage ? "#78350f" : "#1e293b"}
              stroke="#0f172a"
              strokeWidth="4"
            />
            {/* Rubber Fender Stripes */}
            {[-38, -19, 0, 19, 38].map((fx, idx) => (
              <rect
                key={`l-fend-${idx}`}
                x={fx - 6}
                y="-6"
                width="12"
                height="52"
                rx="3"
                fill="#0f172a"
              />
            ))}
            {/* Warning yellow-black hazard stripes on top of fender */}
            <rect
              x="-50"
              y="-10"
              width="100"
              height="10"
              fill="#eab308"
              stroke="#0f172a"
              strokeWidth="2"
            />
          </g>

          {/* Right Pier Fender Dolphins */}
          <g transform={`translate(${pierRightX}, ${waterLevel - 15})`}>
            <rect
              x="-54"
              y="-10"
              width="108"
              height="60"
              rx="12"
              fill={fenderDamage ? "#78350f" : "#1e293b"}
              stroke="#0f172a"
              strokeWidth="4"
            />
            {[-38, -19, 0, 19, 38].map((fx, idx) => (
              <rect
                key={`r-fend-${idx}`}
                x={fx - 6}
                y="-6"
                width="12"
                height="52"
                rx="3"
                fill="#0f172a"
              />
            ))}
            <rect
              x="-50"
              y="-10"
              width="100"
              height="10"
              fill="#eab308"
              stroke="#0f172a"
              strokeWidth="2"
            />
          </g>
        </>
      )}

      {/* 4. STEEL THROUGH-TRUSS ARCH STRUCTURE */}
      {/* Top Parabolic Curved Chord */}
      <path
        d={`M ${archNodes.map((n) => `${n.x} ${n.y}`).join(" L ")}`}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${archNodes.map((n) => `${n.x} ${n.y + 7}`).join(" L ")}`}
        fill="none"
        stroke="#78350f"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Vertical Hangers & Diagonal Truss Bracing */}
      <g stroke={color} strokeWidth="5.5" strokeLinecap="round">
        {archNodes.map((node, i) => {
          if (i === 0 || i === numBays) return null;
          return (
            <React.Fragment key={`truss-bay-${i}`}>
              {/* Vertical suspender/hanger */}
              <line x1={node.x} y1={node.y} x2={node.x} y2={deckY} />

              {/* Diagonal cross bracing */}
              {i < numBays && (
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={archNodes[i + 1].x}
                  y2={deckY}
                  stroke="#a16207"
                  strokeWidth="4"
                />
              )}
              {i > 0 && (
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={archNodes[i - 1].x}
                  y2={deckY}
                  stroke="#a16207"
                  strokeWidth="4"
                />
              )}
            </React.Fragment>
          );
        })}
      </g>

      {/* Approach Spans (Left & Right Trusses) */}
      {/* Left Approach Span Truss */}
      <g stroke={color} strokeWidth="6">
        <line x1="30" y1={deckY - 55} x2={pierLeftX} y2={deckY - 55} />
        {[60, 110, 160].map((ax, idx) => (
          <React.Fragment key={`lat-${idx}`}>
            <line x1={ax} y1={deckY - 55} x2={ax} y2={deckY} strokeWidth="4" />
            <line
              x1={ax - 25}
              y1={deckY}
              x2={ax + 25}
              y2={deckY - 55}
              stroke="#a16207"
              strokeWidth="3.5"
            />
          </React.Fragment>
        ))}
      </g>

      {/* Right Approach Span Truss */}
      <g stroke={color} strokeWidth="6">
        <line x1={pierRightX} y1={deckY - 55} x2="1050" y2={deckY - 55} />
        {[910, 960, 1010].map((ax, idx) => (
          <React.Fragment key={`rat-${idx}`}>
            <line x1={ax} y1={deckY - 55} x2={ax} y2={deckY} strokeWidth="4" />
            <line
              x1={ax - 25}
              y1={deckY}
              x2={ax + 25}
              y2={deckY - 55}
              stroke="#a16207"
              strokeWidth="3.5"
            />
          </React.Fragment>
        ))}
      </g>

      {/* 5. ROADWAY DECK & ASPHALT */}
      {/* Solid lower deck girder */}
      <rect
        x="20"
        y={deckY}
        width="1040"
        height="22"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth="3"
      />
      {/* Asphalt road surface */}
      <rect x="20" y={deckY + 6} width="1040" height="10" fill="#1e293b" />
      {/* Road markings */}
      <line
        x1="25"
        y1={deckY + 11}
        x2="1055"
        y2={deckY + 11}
        stroke="#facc15"
        strokeWidth="2.5"
        strokeDasharray="16 12"
      />

      {/* Guardrails & Lamp Posts */}
      <line
        x1="20"
        y1={deckY - 8}
        x2="1060"
        y2={deckY - 8}
        stroke="#94a3b8"
        strokeWidth="3"
      />
      {[120, 310, 540, 770, 960].map((lx, idx) => (
        <g key={`lamp-${idx}`}>
          <line
            x1={lx}
            y1={deckY - 35}
            x2={lx}
            y2={deckY}
            stroke="#cbd5e1"
            strokeWidth="3"
          />
          <circle cx={lx} cy={deckY - 37} r="5" fill="#fef08a" />
        </g>
      ))}

      {/* Navigational Clearance Gauge in the center */}
      <g transform={`translate(540, ${deckY + 45})`}>
        <rect
          x="-95"
          y="0"
          width="190"
          height="28"
          rx="6"
          fill="rgba(15, 23, 42, 0.85)"
          stroke="#38bdf8"
          strokeWidth="2"
        />
        <text
          x="0"
          y="19"
          fill="#38bdf8"
          fontSize="14"
          fontWeight="900"
          textAnchor="middle"
          fontFamily="monospace"
        >
          CLEARANCE 15 M • JALUR NAVIGASI
        </text>
      </g>
    </g>
  );
};

// ============================================================================
// REUSABLE ARCHITECTURAL COMPONENT: JEMBATAN MAHAKAM IV (2020 TWIN ARCH)
// Built in parallel right beside Mahakam I, cable-tied arch with red arches & LEDs
// ============================================================================
const MahakamBridgeIV: React.FC<{
  deckY?: number;
  scale?: number;
  xOffset?: number;
  yOffset?: number;
  showLEDs?: boolean;
}> = ({
  deckY = 740,
  scale = 1.0,
  xOffset = 0,
  yOffset = 0,
  showLEDs = true,
}) => {
  const pierLeftX = 220;
  const pierRightX = 860;
  const archHeight = 210;
  const numCables = 14;
  const cableStep = (pierRightX - pierLeftX) / numCables;

  return (
    <g
      transform={`translate(${xOffset}, ${yOffset}) scale(${scale})`}
      opacity={0.96}
    >
      {/* Approach Piers */}
      <rect
        x={pierLeftX - 25}
        y={deckY}
        width="50"
        height="180"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="3"
      />
      <rect
        x={pierRightX - 25}
        y={deckY}
        width="50"
        height="180"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="3"
      />

      {/* Parabolic Red Steel Tubing Arch */}
      <path
        d={`M ${pierLeftX} ${deckY} Q 540 ${deckY - archHeight * 2} ${pierRightX} ${deckY}`}
        fill="none"
        stroke="#dc2626" // Vivid Scarlet Red of Mahakam IV
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d={`M ${pierLeftX} ${deckY} Q 540 ${deckY - archHeight * 2 + 8} ${pierRightX} ${deckY}`}
        fill="none"
        stroke="#f87171"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Tension Stay Cables */}
      <g stroke="#e2e8f0" strokeWidth="2.5" opacity="0.85">
        {Array.from({ length: numCables - 1 }).map((_, i) => {
          const cx = pierLeftX + (i + 1) * cableStep;
          // Calculate arch Y at this X using parabola equation
          const t = (i + 1) / numCables;
          const archY = deckY - 4 * archHeight * t * (1 - t);
          return (
            <line
              key={`m4-cable-${i}`}
              x1={cx}
              y1={archY}
              x2={cx}
              y2={deckY}
            />
          );
        })}
      </g>

      {/* Deck Girder */}
      <rect
        x="120"
        y={deckY}
        width="840"
        height="18"
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth="3"
      />

      {/* Decorative Night LED Ribbon */}
      {showLEDs && (
        <path
          d={`M ${pierLeftX} ${deckY} Q 540 ${deckY - archHeight * 2} ${pierRightX} ${deckY}`}
          fill="none"
          stroke="#38bdf8"
          strokeWidth="3"
          strokeDasharray="10 8"
          style={{ filter: "drop-shadow(0 0 8px #38bdf8)" }}
        />
      )}
    </g>
  );
};

// ============================================================================
// REALISTIC COAL BARGE (*TONGKANG BATU BARA*) & TUGBOAT (*KAPAL TUNDA*)
// Essential iconic element of Sungai Mahakam!
// ============================================================================
const CoalBargeAndTug: React.FC<{
  x: number;
  y: number;
  scale?: number;
  showWake?: boolean;
  smokeFrame?: number;
}> = ({ x, y, scale = 1.0, showWake = true, smokeFrame = 0 }) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Water Wakes / Ripples */}
      {showWake && (
        <g opacity="0.5" stroke="#e0f2fe" strokeWidth="3" fill="none">
          <ellipse cx="70" cy="55" rx="90" ry="14" />
          <path d="M -180 50 Q -100 65 0 52" />
          <path d="M -180 40 Q -100 25 0 38" />
        </g>
      )}

      {/* 1. COAL BARGE (TONGKANG) - Long flat heavy hull, X: -260 to 50 */}
      {/* Barge Main Hull (Matte dark grey/black industrial steel) */}
      <path
        d="M -260 15 L -230 48 L 40 48 L 65 15 Z"
        fill="#18181b"
        stroke="#09090b"
        strokeWidth="4"
      />
      {/* Steel coaming sidewall retaining coal */}
      <rect
        x="-245"
        y="-8"
        width="295"
        height="24"
        fill="#27272a"
        stroke="#09090b"
        strokeWidth="3"
      />

      {/* Huge Mounds of Dark Black Coal (*Batu Bara*) */}
      <path
        d="M -240 5 Q -200 -28 -160 5 Q -120 -38 -75 5 Q -30 -32 15 5 Q 35 -15 48 5 Z"
        fill="#09090b"
      />
      {/* Highlight reflections on coal heaps */}
      <path
        d="M -235 2 Q -200 -24 -165 2 M -155 2 Q -120 -34 -80 2 M -70 2 Q -30 -28 10 2"
        stroke="#3f3f46"
        strokeWidth="3"
        fill="none"
      />

      {/* Waterline Draft Marks */}
      {[-200, -100, 0].map((dx, idx) => (
        <line
          key={`draft-${idx}`}
          x1={dx}
          y1="38"
          x2={dx + 12}
          y2="38"
          stroke="#ef4444"
          strokeWidth="3"
        />
      ))}

      {/* Towing Cable / Hawser Connecting Barge to Tugboat */}
      <line
        x1="65"
        y1="12"
        x2="115"
        y2="20"
        stroke="#78350f"
        strokeWidth="4"
      />

      {/* 2. TUGBOAT (KAPAL TUNDA) - X: 110 to 220 */}
      {/* Tugboat Red & White Hull */}
      <path
        d="M 110 20 L 125 48 L 195 48 L 220 22 L 180 20 Z"
        fill="#dc2626"
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      {/* Rubber bow fender on tugboat */}
      <ellipse cx="215" cy="28" rx="8" ry="12" fill="#0f172a" />

      {/* Tugboat Wheelhouse / Cabin */}
      <rect
        x="135"
        y="-5"
        width="55"
        height="26"
        rx="4"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="3"
      />
      {/* Wheelhouse Glass Windows */}
      <rect x="142" y="-1" width="12" height="12" rx="2" fill="#38bdf8" />
      <rect x="158" y="-1" width="12" height="12" rx="2" fill="#38bdf8" />
      <rect x="174" y="-1" width="12" height="12" rx="2" fill="#38bdf8" />

      {/* Radar Mast & Navigation Light */}
      <line
        x1="162"
        y1="-5"
        x2="162"
        y2="-22"
        stroke="#0f172a"
        strokeWidth="3"
      />
      <circle cx="162" cy="-22" r="3" fill="#eab308" />

      {/* Exhaust Funnel with Smoke Puffs */}
      <rect
        x="142"
        y="-16"
        width="10"
        height="12"
        fill="#0f172a"
        rx="2"
      />
      {/* Animated Smoke Puffs */}
      {[-8, -20, -32].map((sy, idx) => {
        const drift = Math.sin((smokeFrame + idx * 8) / 6) * 4;
        return (
          <circle
            key={`smoke-${idx}`}
            cx={138 + drift - idx * 6}
            cy={-20 + sy}
            r={5 + idx * 2.5}
            fill="#94a3b8"
            opacity={0.6 - idx * 0.15}
          />
        );
      })}
    </g>
  );
};

// ============================================================================
// REAL-WORLD PROPORTIONAL SEDAN CAR COMPONENT (470 x 175 px)
// Driving forward with rotating wheels, ground shadow, windows & headlights!
// ============================================================================
const ProportionalVehicle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  type?: "sedan" | "pickup" | "truck";
  color?: string;
  wheelRotation?: number;
}> = ({
  x,
  y,
  scale = 0.55,
  type = "sedan",
  color = "#dc2626",
  wheelRotation = 0,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground Shadow */}
      <ellipse cx="230" cy="175" rx="220" ry="18" fill="rgba(0,0,0,0.4)" />

      {type === "sedan" ? (
        <>
          {/* Main Car Body */}
          <path
            d="M 30 145 L 80 145 L 130 95 L 320 95 L 380 120 L 440 125 L 450 145 L 430 155 L 30 155 Z"
            fill={color}
            stroke="#0f172a"
            strokeWidth="6"
          />
          {/* Windows */}
          <path
            d="M 140 102 L 230 102 L 230 135 L 95 135 Z"
            fill="#38bdf8"
            stroke="#0f172a"
            strokeWidth="4"
          />
          <path
            d="M 245 102 L 315 102 L 365 135 L 245 135 Z"
            fill="#38bdf8"
            stroke="#0f172a"
            strokeWidth="4"
          />
          {/* Headlights & Taillights */}
          <polygon points="435,128 450,135 440,145" fill="#fef08a" />
          <polygon points="30,138 40,135 40,148 30,148" fill="#ef4444" />
        </>
      ) : (
        <>
          {/* Pickup / Cargo Truck */}
          <path
            d="M 40 145 L 260 145 L 260 85 L 360 85 L 410 115 L 440 125 L 440 155 L 40 155 Z"
            fill={color}
            stroke="#0f172a"
            strokeWidth="6"
          />
          <rect
            x="50"
            y="65"
            width="200"
            height="75"
            fill="#94a3b8"
            stroke="#0f172a"
            strokeWidth="4"
          />
          <path
            d="M 275 92 L 350 92 L 395 125 L 275 125 Z"
            fill="#38bdf8"
            stroke="#0f172a"
            strokeWidth="4"
          />
        </>
      )}

      {/* Wheels */}
      {[105, 365].map((wx, idx) => (
        <g
          key={`wh-${idx}`}
          transform={`translate(${wx}, 155) rotate(${wheelRotation})`}
        >
          <circle cx="0" cy="0" r="32" fill="#18181b" stroke="#0f172a" strokeWidth="5" />
          <circle cx="0" cy="0" r="18" fill="#94a3b8" />
          <line x1="-15" y1="0" x2="15" y2="0" stroke="#0f172a" strokeWidth="4" />
          <line x1="0" y1="-15" x2="0" y2="15" stroke="#0f172a" strokeWidth="4" />
        </g>
      ))}
    </g>
  );
};

// ============================================================================
// MAIN TIMEFORGE EXPLAINER: JEMBATAN MAHAKAM KALTIM
// ============================================================================
export const JembatanMahakamExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene Boundaries derived from audio subtitle alignment:
  // Scene 1: 0 - 335 (0 - 11.1s) [Hook & Map]
  // Scene 2: 335 - 840 (11.1 - 28.0s) [Sejarah Sebelum Jembatan]
  // Scene 3: 840 - 1720 (28.0 - 57.3s) [Konstruksi 1982 & Truss 400m]
  // Scene 4: 1720 - 2740 (57.3 - 91.3s) [Peresmian 1986, Tabrakan, Mahakam IV]
  // Scene 5: 2740 - 3066 (91.3 - 102.2s) [CTA Senja & Outro]

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16", overflow: "hidden" }}>
      {/* 1. MASTER AUDIO TRACK */}
      <Audio
        src={staticFile("audio/jembatan_mahakam_narasi.mp3")}
        volume={1.0}
      />

      {/* 2. HEADER: COVERBADGE & WATERMARK (SEJAJAR HORIZONTAL) */}
      <CoverBadge
        label="BEDAH ARSITEKTUR & REKAYASA"
        title="JEMBATAN MAHAKAM!"
        titleUntil={45}
        dockAt={60}
        accentColor="#eab308"
        panelColor="#090d16"
      />
      <Watermark
        preset="architales"
        top={65}
        right={45}
        scale={1.0}
      />

      {/* 3. SCENE SEQUENCING */}
      <Series>
        {/* ================================================================== */}
        {/* SCENE 1: HOOK - MERESPONS KOMENTAR & PETA KALTIM / MAHAKAM         */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={335}>
          <Scene1HookComment frame={frame} />
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 2: SEJARAH SEBELUM JEMBATAN - DERMAGA FERI SAMARINDA         */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={505}>
          <Scene2SebelumJembatan frame={frame - 335} />
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 3: PROSES KONSTRUKSI 1982 & RANGKA BAJA 400M                 */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={880}>
          <Scene3Konstruksi frame={frame - 840} />
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 4: PERESMIAN 1986, TABRAKAN TONGKANG, FENDER & MAHAKAM IV    */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={1020}>
          <Scene4InsidenDanMahakamIV frame={frame - 1720} />
        </Series.Sequence>

        {/* ================================================================== */}
        {/* SCENE 5: PENUTUP / CTA SENJA DUA JEMBATAN KEMBAR                   */}
        {/* ================================================================== */}
        <Series.Sequence durationInFrames={326}>
          <Scene5PenutupCTA frame={frame - 2740} />
        </Series.Sequence>
      </Series>

      {/* 4. KINETIC SUBTITLES OVERLAY */}
      <KineticSubtitle words={SUBTITLE_WORDS} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 1: HOOK - MERESPONS KOMENTAR & PETA SUNGAI MAHAKAM
// ============================================================================
const Scene1HookComment: React.FC<{ frame: number }> = ({ frame }) => {
  // Comment sticker @abproject1792 pops in first, then river panoramic view expands
  const mapZoom = interpolate(frame, [40, 160], [1, 1.25], {
    extrapolateRight: "clamp",
  });
  const bargeX = interpolate(frame, [60, 335], [1150, -250]);

  return (
    <AbsoluteFill>
      {/* Background: River Valley & Sky */}
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="sc1Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#082f49" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="mahakamWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="1080" height="950" fill="url(#sc1Sky)" />

        {/* Samarinda Hills in the distant background */}
        <path
          d="M 0 680 Q 240 580 520 640 Q 800 590 1080 660 L 1080 950 L 0 950 Z"
          fill="#0f2b38"
          opacity="0.75"
        />
        <path
          d="M 0 740 Q 320 660 680 720 Q 940 680 1080 730 L 1080 950 L 0 950 Z"
          fill="#133e4f"
        />

        {/* Vast Murky Waters of Sungai Mahakam (Y: 880 to 1700) */}
        <rect
          x="0"
          y="880"
          width="1080"
          height="820"
          fill="url(#mahakamWater)"
        />

        {/* River Water Surface Ripples */}
        {[940, 1060, 1180, 1320, 1480, 1620].map((wy, idx) => (
          <ellipse
            key={`w-sc1-${idx}`}
            cx={540 + Math.sin((frame + idx * 25) / 15) * 80}
            cy={wy}
            rx={420 + idx * 50}
            ry="14"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            opacity={0.35}
          />
        ))}

        {/* Riverbank Foreground (Y: 1700 - 1920) - Compact, safe bottom proportion! */}
        <path
          d="M 0 1700 Q 400 1675 750 1710 Q 950 1690 1080 1700 L 1080 1920 L 0 1920 Z"
          fill="#1c1917"
          stroke="#292524"
          strokeWidth="4"
        />
        <rect x="0" y="1720" width="1080" height="200" fill="#292524" />

        {/* Coal Barge Passing along the River */}
        <CoalBargeAndTug
          x={bargeX}
          y={1180}
          scale={0.88}
          smokeFrame={frame}
        />
      </svg>

      {/* Stylized Kalimantan Timur Technical Map Inset (Frame 90 - 320) */}
      {frame >= 75 && (
        <div
          style={{
            position: "absolute",
            top: "520px",
            left: "60px",
            right: "60px",
            height: "440px",
            backgroundColor: "rgba(10, 25, 47, 0.88)",
            border: "3px solid #0284c7",
            borderRadius: "20px",
            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.8), 0 0 25px rgba(2, 132, 199, 0.3)",
            overflow: "hidden",
            zIndex: 40,
            transform: `scale(${interpolate(frame, [75, 95], [0.8, 1], { extrapolateRight: "clamp" }) * mapZoom})`,
            opacity: interpolate(frame, [75, 95], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {/* Map Content SVG */}
          <svg width="960" height="440" viewBox="0 0 960 440">
            {/* Blueprint Grid Lines */}
            <defs>
              <pattern
                id="mapGrid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.15)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="960" height="440" fill="url(#mapGrid)" />

            {/* Kalimantan Island Outline Contour (Stylized) */}
            <path
              d="M 120 380 Q 80 280 180 180 Q 280 80 480 90 Q 680 70 820 180 Q 880 290 740 380 Q 520 420 300 400 Z"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="3.5"
            />

            {/* Glowing Winding Mahakam River Pathway */}
            <path
              d="M 240 260 Q 380 220 510 270 Q 620 320 720 250 Q 800 230 850 250"
              fill="none"
              stroke="#0284c7"
              strokeWidth="14"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 10px #38bdf8)" }}
            />
            <path
              d="M 240 260 Q 380 220 510 270 Q 620 320 720 250 Q 800 230 850 250"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Location Pin for Samarinda */}
            <g transform="translate(680, 240)">
              <circle cx="0" cy="0" r="14" fill="#ef4444" />
              <circle cx="0" cy="0" r="24" fill="none" stroke="#ef4444" strokeWidth="3" opacity="0.6">
                <animate
                  attributeName="r"
                  values="14;32;14"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <text
                x="28"
                y="6"
                fill="#ffffff"
                fontSize="22"
                fontWeight="900"
                fontFamily="'Segoe UI', Roboto, sans-serif"
              >
                SAMARINDA (JEMBATAN MAHAKAM)
              </text>
            </g>

            {/* Province Title Tag */}
            <rect
              x="30"
              y="25"
              width="360"
              height="40"
              rx="8"
              fill="rgba(15, 23, 42, 0.9)"
              stroke="#eab308"
              strokeWidth="2"
            />
            <text
              x="45"
              y="52"
              fill="#facc15"
              fontSize="20"
              fontWeight="900"
              fontFamily="'Segoe UI', Roboto, sans-serif"
            >
              📍 PROVINSI KALIMANTAN TIMUR
            </text>
          </svg>
        </div>
      )}

      {/* Engineers on the Riverbank (Stickman Scale 0.16) */}
      <div style={{ position: "absolute", left: "140px", top: "1490px", zIndex: 60 }}>
        <Stickman
          scale={0.16}
          pose="point_forward"
          accessory="hard_hat"
          face="confident"
        />
      </div>
      <div style={{ position: "absolute", left: "260px", top: "1500px", zIndex: 60 }}>
        <Stickman
          scale={0.15}
          pose="proud"
          accessory="hard_hat"
          face="determined"
        />
      </div>

      {/* User-Requested Comment Sticker */}
      <CommentSticker
        frame={frame}
        username="@abproject1792"
        comment="Bahas Jembatan mahakam kaltim min"
        likes="2.4K"
      />

      {/* Info Container at Y = 168 (Guaranteed 100% visible) */}
      <InfoContainer
        category="PROFIL MEGASTRUKTUR"
        title="JEMBATAN MAHAKAM I"
        accentColor="#eab308"
        items={[
          { label: "LOKASI", value: "SAMARINDA, KALTIM", color: "#facc15" },
          { label: "SUNGAI", value: "MAHAKAM (LEBAR 400M+)", color: "#38bdf8" },
          { label: "TANTANGAN", value: "ARUS DERAS & LUMPUR", color: "#f87171" },
        ]}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: SEJARAH SEBELUM JEMBATAN - DERMAGA PENYEBERANGAN FERI
// ============================================================================
const Scene2SebelumJembatan: React.FC<{ frame: number }> = ({ frame }) => {
  // Ferry boat rocking in the river current
  const rocking = Math.sin(frame / 10) * 2;
  const waterFlow = (frame * 4) % 180;

  return (
    <AbsoluteFill>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="sc2Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="60%" stopColor="#334155" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="muddyRiver" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e2b23" />
            <stop offset="50%" stopColor="#3d3729" />
            <stop offset="100%" stopColor="#252219" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="1080" height="820" fill="url(#sc2Sky)" />

        {/* Distant Opposing Riverbank: Samarinda Seberang */}
        <path
          d="M 0 680 Q 300 660 650 690 Q 900 670 1080 685 L 1080 780 L 0 780 Z"
          fill="#1c1917"
        />
        {/* Distant Trees & Warehouse Sheds */}
        {[80, 220, 380, 540, 720, 890].map((tx, idx) => (
          <ellipse
            key={`tree-${idx}`}
            cx={tx}
            cy="665"
            rx="35"
            ry="25"
            fill="#1e3a1e"
          />
        ))}

        {/* River Water Surface (Y: 760 to 1420) - Mahakam Brown Turbid Water */}
        <rect
          x="0"
          y="760"
          width="1080"
          height="680"
          fill="url(#muddyRiver)"
        />

        {/* Swift River Currents Streaks */}
        {[810, 890, 980, 1070, 1180, 1290].map((ry, idx) => (
          <path
            key={`curr-${idx}`}
            d={`M ${-100 + ((frame * 6 + waterFlow + idx * 160) % 1280)} ${ry} Q ${500} ${ry + 10} ${1200} ${ry - 5}`}
            stroke="#a16207"
            strokeWidth="3.5"
            strokeDasharray="40 25"
            fill="none"
            opacity="0.45"
          />
        ))}

        {/* Traditional Wooden Klotok Boat crossing with current */}
        <g transform={`translate(${480 + Math.sin(frame / 12) * 30}, ${880 + rocking})`}>
          <path
            d="M 0 10 L 25 35 L 140 35 L 165 10 Z"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth="3"
          />
          <rect x="35" y="-10" width="90" height="20" fill="#b45309" rx="3" />
          <text x="80" y="5" fill="#fef3c7" fontSize="12" fontWeight="900" textAnchor="middle">
            KLOTOK
          </text>
        </g>

        {/* 1. VINTAGE CAR FERRY (FERI PENYEBERANGAN RORO) */}
        <g transform={`translate(140, ${1040 + rocking})`}>
          {/* Ferry Hull */}
          <path
            d="M 50 40 L 90 120 L 780 120 L 820 40 Z"
            fill="#0284c7"
            stroke="#0f172a"
            strokeWidth="5"
          />
          {/* Loading Ramp touching wooden dock */}
          <polygon
            points="770,60 890,110 885,130 765,85"
            fill="#64748b"
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* Ferry Upper Cabin Deck */}
          <rect
            x="120"
            y="-40"
            width="280"
            height="80"
            fill="#f8fafc"
            stroke="#0f172a"
            strokeWidth="4"
            rx="6"
          />
          {/* Passenger Windows */}
          {[140, 190, 240, 290, 340].map((wx, idx) => (
            <rect
              key={`fw-${idx}`}
              x={wx}
              y="-20"
              width="32"
              height="25"
              rx="4"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="2"
            />
          ))}
          {/* Ferry Funnel */}
          <rect x="230" y="-75" width="30" height="35" fill="#dc2626" rx="3" />
          <line x1="225" y1="-55" x2="265" y2="-55" stroke="#fef08a" strokeWidth="4" />

          {/* Vehicles on Ferry Deck */}
          <ProportionalVehicle
            x={430}
            y={-50}
            scale={0.42}
            type="pickup"
            color="#2563eb"
          />
          <ProportionalVehicle
            x={570}
            y={-45}
            scale={0.4}
            type="sedan"
            color="#ca8a04"
          />
        </g>

        {/* 2. WOODEN IRONWOOD JETTY / DOCK (DERMAGA KAYU ULIN) */}
        {/* Wooden Piles in Mud */}
        {[680, 780, 880, 980].map((px, idx) => (
          <rect
            key={`wp-${idx}`}
            x={px}
            y="1140"
            width="22"
            height="320"
            fill="#451a03"
            stroke="#1c1917"
            strokeWidth="3"
          />
        ))}

        {/* Pier Deck Platform (Y: 1420 - 1700) */}
        <polygon
          points="620,1420 1080,1380 1080,1720 540,1720"
          fill="#78350f"
          stroke="#292524"
          strokeWidth="5"
        />
        {/* Wood Planks Lines */}
        {[1460, 1510, 1560, 1610, 1660, 1710].map((py, idx) => (
          <line
            key={`plank-${idx}`}
            x1="550"
            y1={py}
            x2="1080"
            y2={py - 30}
            stroke="#451a03"
            strokeWidth="3"
          />
        ))}

        {/* Pier Railing */}
        <line
          x1="620"
          y1="1380"
          x2="1080"
          y2="1340"
          stroke="#a16207"
          strokeWidth="6"
        />

        {/* Bottom Riverbank Ground (Y: 1700 - 1920) */}
        <rect x="0" y="1720" width="1080" height="200" fill="#1c1917" />
      </svg>

      {/* Waiting Vehicles Queue on the Pier Approach (Realistic scale, moving slowly) */}
      <div style={{ position: "absolute", left: "640px", top: "1470px", zIndex: 60 }}>
        <ProportionalVehicle
          x={0}
          y={0}
          scale={0.48}
          type="sedan"
          color="#16a34a"
        />
      </div>
      <div style={{ position: "absolute", left: "840px", top: "1440px", zIndex: 58 }}>
        <ProportionalVehicle
          x={0}
          y={0}
          scale={0.44}
          type="pickup"
          color="#dc2626"
        />
      </div>

      {/* Impatient Passengers & Motorcyclists waiting at dock */}
      <div style={{ position: "absolute", left: "550px", top: "1380px", zIndex: 65 }}>
        <Stickman
          scale={0.16}
          pose="point_forward"
          accessory="none"
          face="determined"
        />
      </div>
      <div style={{ position: "absolute", left: "620px", top: "1390px", zIndex: 65 }}>
        <Stickman
          scale={0.15}
          pose="proud"
          accessory="headband"
          face="shocked"
        />
      </div>

      {/* Warning Alert Badge: ARUS DERAS & ANTREAN */}
      <div
        style={{
          position: "absolute",
          top: "430px",
          left: "60px",
          backgroundColor: "rgba(185, 28, 28, 0.92)",
          border: "2px solid #fecaca",
          borderRadius: "14px",
          padding: "12px 20px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
          zIndex: 85,
        }}
      >
        <span style={{ color: "#ffffff", fontWeight: 900, fontSize: "20px" }}>
          ⚠️ PERINGATAN: ARUS MAHAKAM DERAS • PENYEBERANGAN TERHAMBAT
        </span>
      </div>

      {/* Info Container at Y = 168 (100% visible) */}
      <InfoContainer
        category="SEJARAH PRA-1982"
        title="ISOLASI SAMARINDA SEBERANG"
        accentColor="#f59e0b"
        items={[
          { label: "AKSES UTAMA", value: "KAPAL FERI & KLOTOK", color: "#fef08a" },
          { label: "WAKTU TUNGGU", value: "1 - 3 JAM ANTREAN", color: "#f87171" },
          { label: "KENDALA", value: "BANJIR & ARUS DERAS", color: "#f87171" },
        ]}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: PROSES KONSTRUKSI 1982 & RANGKA BAJA PELENGKUNG 400M
// ============================================================================
const Scene3Konstruksi: React.FC<{ frame: number }> = ({ frame }) => {
  // Construction Phase Transitions:
  // Phase A (0 - 280): Blueprint & Engineering Table (with Natural Occlusion Modesty Panel!)
  // Phase B (280 - 580): Deep Pier Piling into Riverbed Mud
  // Phase C (580 - 880): 400m Arch Truss Assembly with Crane & Welding
  const showBlueprint = frame < 290;
  const showPiling = frame >= 280 && frame < 590;
  const showTrussAssembly = frame >= 580;

  // Crane hoisting truss segment
  const craneHookY = interpolate(frame, [580, 720, 880], [620, 680, 680], {
    extrapolateRight: "clamp",
  });
  // Welding spark flicker
  const weldSpark = Math.sin(frame * 2.5) > 0.2;

  return (
    <AbsoluteFill>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="sc3Sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="60%" stopColor="#075985" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <pattern
            id="blueprintGrid3"
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 36 0 L 0 0 0 36"
              fill="none"
              stroke="rgba(56, 189, 248, 0.2)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {showBlueprint ? (
          // ==================== PHASE A: BLUEPRINT 1982 ====================
          <g>
            <rect width="1080" height="1920" fill="#082f49" />
            <rect width="1080" height="1920" fill="url(#blueprintGrid3)" />

            {/* Technical Bridge Blueprint Draft */}
            <g transform="translate(0, 160)">
              <MahakamBridgeTruss
                deckY={740}
                archHeight={220}
                color="#38bdf8"
                showFenders={false}
              />
            </g>

            {/* Technical Blueprint Annotations */}
            <g transform="translate(540, 560)">
              <rect
                x="-180"
                y="-25"
                width="360"
                height="50"
                rx="10"
                fill="rgba(15, 23, 42, 0.9)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />
              <text
                x="0"
                y="8"
                fill="#38bdf8"
                fontSize="22"
                fontWeight="900"
                textAnchor="middle"
                fontFamily="monospace"
              >
                📐 BENTANG TENGAH: 400 METER
              </text>
            </g>
          </g>
        ) : (
          // ==================== PHASE B & C: ACTIVE RIVER SITE ====================
          <g>
            {/* Sky */}
            <rect x="0" y="0" width="1080" height="880" fill="url(#sc3Sky)" />

            {/* River Water Surface (Y: 880 to 1480) */}
            <rect x="0" y="880" width="1080" height="600" fill="#1e3a5f" />

            {/* Cutaway Mud Layer below Riverbed (for Phase B Under-water Foundation) */}
            {showPiling && (
              <g transform="translate(0, 1260)">
                <rect x="0" y="0" width="1080" height="240" fill="#451a03" />
                <text x="540" y="110" fill="#d97706" fontSize="24" fontWeight="900" textAnchor="middle">
                  DASAR SUNGAI BERLUMPUR TEBAL (KEDALAMAN EKSTREM)
                </text>
              </g>
            )}

            {/* Bridge Structure in Construction */}
            <MahakamBridgeTruss
              deckY={820}
              archHeight={220}
              color="#ca8a04"
              showFenders={true}
            />

            {/* Derrick Construction Crane (Phase C) */}
            {showTrussAssembly && (
              <g transform="translate(420, 420)">
                {/* Heavy Crane Mast */}
                <line x1="0" y1="380" x2="160" y2="40" stroke="#f59e0b" strokeWidth="12" />
                <line x1="20" y1="380" x2="160" y2="40" stroke="#d97706" strokeWidth="8" />
                {/* Crane Lattice Lacing */}
                {[80, 160, 240, 320].map((ly, idx) => (
                  <line
                    key={`crane-l-${idx}`}
                    x1="10"
                    y1={ly}
                    x2={idx * 35}
                    y2={ly - 40}
                    stroke="#1c1917"
                    strokeWidth="3"
                  />
                ))}
                {/* Hoisting Cable */}
                <line x1="160" y1="40" x2="160" y2={craneHookY - 420} stroke="#94a3b8" strokeWidth="4" />
                {/* Hoisted Steel Truss Segment */}
                <g transform={`translate(160, ${craneHookY - 420})`}>
                  <rect x="-45" y="0" width="90" height="14" fill="#eab308" stroke="#0f172a" strokeWidth="3" />
                  <line x1="-35" y1="0" x2="35" y2="0" stroke="#ca8a04" strokeWidth="6" />
                </g>
              </g>
            )}

            {/* Arc-Welding Sparks Effect */}
            {showTrussAssembly && weldSpark && (
              <g transform="translate(580, 680)">
                <circle cx="0" cy="0" r="14" fill="#ffffff" />
                <circle cx="0" cy="0" r="28" fill="#38bdf8" opacity="0.6" />
                {[-18, -8, 8, 18].map((sx, idx) => (
                  <line
                    key={`spark-${idx}`}
                    x1="0"
                    y1="0"
                    x2={sx * 2}
                    y2={idx * 8 + 15}
                    stroke="#fef08a"
                    strokeWidth="3"
                  />
                ))}
              </g>
            )}

            {/* Riverbank Floor (Y: 1700 - 1920) */}
            <rect x="0" y="1720" width="1080" height="200" fill="#1c1917" />
          </g>
        )}
      </svg>

      {/* Blueprint Table with Natural Occlusion Modesty Panel (Phase A) */}
      {showBlueprint && (
        <div
          style={{
            position: "absolute",
            left: "80px",
            right: "80px",
            top: "1400px",
            zIndex: 60,
          }}
        >
          {/* Engineers Standing Behind Table (Properly Elevated, natural seating/standing) */}
          <div style={{ position: "absolute", left: "140px", top: "-235px", zIndex: 10 }}>
            <Stickman
              scale={0.16}
              pose="point_forward"
              accessory="hard_hat"
              face="determined"
            />
          </div>
          <div style={{ position: "absolute", left: "440px", top: "-235px", zIndex: 10 }}>
            <Stickman
              scale={0.16}
              pose="proud"
              accessory="hard_hat"
              face="confident"
            />
          </div>
          <div style={{ position: "absolute", left: "680px", top: "-235px", zIndex: 10 }}>
            <Stickman
              scale={0.15}
              pose="point_forward"
              accessory="hard_hat"
              face="determined"
            />
          </div>

          {/* Tabletop & Solid Modesty Panel Rendered IN FRONT of characters! */}
          <div
            style={{
              position: "relative",
              zIndex: 20,
              backgroundColor: "#78350f",
              borderRadius: "14px",
              border: "4px solid #451a03",
              boxShadow: "0 18px 35px rgba(0,0,0,0.75)",
            }}
          >
            {/* Table Surface with Blueprint roll */}
            <div
              style={{
                height: "38px",
                backgroundColor: "#92400e",
                borderBottom: "4px solid #451a03",
                display: "flex",
                alignItems: "center",
                paddingLeft: "30px",
              }}
            >
              <div
                style={{
                  width: "180px",
                  height: "16px",
                  backgroundColor: "#0284c7",
                  borderRadius: "4px",
                  border: "2px solid #38bdf8",
                }}
              />
            </div>
            {/* Solid Modesty Panel Extending all the way down */}
            <div
              style={{
                height: "220px",
                backgroundColor: "#5c2b09",
                borderTop: "2px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 900,
                  color: "#fde68a",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                }}
              >
                PROYEK JEMBATAN MAHAKAM • KONTRAKTOR BUMN & DAERAH
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Info Container at Y = 168 (100% visible, not covered by bridge) */}
      <InfoContainer
        category="REKAYASA STRUKTUR 1982"
        title="BENTANG RANGKA BAJA 400 METER"
        accentColor="#0284c7"
        items={[
          { label: "PONDASI", value: "TIANG PANCANG LUMPUR", color: "#facc15" },
          { label: "BENTANG TENGAH", value: "400 M MELENGKUNG", color: "#38bdf8" },
          { label: "CLEARANCE", value: "LEWAT TONGKANG BATU BARA", color: "#4ade80" },
        ]}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: PERESMIAN 1986, INSIDEN TABRAKAN, FENDER & JEMBATAN KEMBAR MAHAKAM IV
// ============================================================================
const Scene4InsidenDanMahakamIV: React.FC<{ frame: number }> = ({ frame }) => {
  // Phase 1 (0 - 240): 1986 Ribbon Inauguration & Economic Boom
  // Phase 2 (240 - 580): Coal Barge Collision Simulation & Structural Alert
  // Phase 3 (580 - 780): Protective Fender Dolphins Installation
  // Phase 4 (780 - 1020): Twin Jembatan Mahakam IV (2020) Revealed!
  const isPhase1Ribbon = frame < 240;
  const isPhase2Collision = frame >= 240 && frame < 580;
  const isPhase3Fender = frame >= 580 && frame < 780;
  const isPhase4MahakamIV = frame >= 780;

  // Barge drift movement toward the pier during collision phase
  const bargeCrashX = interpolate(frame, [240, 360, 420, 580], [60, 195, 205, 230], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Collision Impact Flash
  const impactFlash = frame >= 360 && frame <= 400 && frame % 4 < 2;
  // Pier shake vibration on impact
  const pierShake = frame >= 360 && frame <= 420 ? Math.sin(frame * 3) * 6 : 0;

  return (
    <AbsoluteFill>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="sc4Sky" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isPhase2Collision ? "#450a0a" : isPhase4MahakamIV ? "#172554" : "#0f172a"}
            />
            <stop
              offset="100%"
              stopColor={isPhase2Collision ? "#7f1d1d" : isPhase4MahakamIV ? "#1e1b4b" : "#1e293b"}
            />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect x="0" y="0" width="1080" height="880" fill="url(#sc4Sky)" />

        {/* River Water Surface (Y: 880 to 1700) */}
        <rect
          x="0"
          y="880"
          width="1080"
          height="820"
          fill={isPhase2Collision ? "#1a2e3b" : "#1e3a5f"}
        />

        {/* TWIN BRIDGE: MAHAKAM IV (Rendered behind or alongside Mahakam I during Phase 4) */}
        {isPhase4MahakamIV && (
          <MahakamBridgeIV
            deckY={740}
            showLEDs={true}
          />
        )}

        {/* JEMBATAN MAHAKAM I (Main Historic Bridge) */}
        <g transform={`translate(${pierShake}, 0)`}>
          <MahakamBridgeTruss
            deckY={820}
            archHeight={220}
            color="#ca8a04"
            showFenders={true}
            fenderDamage={isPhase2Collision && frame >= 360}
          />
        </g>

        {/* Phase 1: Vehicles crossing the bridge on 1986 Inauguration */}
        {isPhase1Ribbon && (
          <g>
            <ProportionalVehicle
              x={interpolate(frame, [0, 240], [-200, 1100])}
              y={695}
              scale={0.34}
              type="sedan"
              color="#dc2626"
            />
            <ProportionalVehicle
              x={interpolate(frame, [40, 240], [-250, 950])}
              y={690}
              scale={0.32}
              type="pickup"
              color="#2563eb"
            />
          </g>
        )}

        {/* Phase 2: Coal Barge Colliding with the Pier */}
        {isPhase2Collision && (
          <g>
            <CoalBargeAndTug
              x={bargeCrashX}
              y={1060}
              scale={0.92}
              smokeFrame={frame}
            />

            {/* Impact Shockwave Circles at Left Pier (X: 220, Y: 1000) */}
            {frame >= 360 && frame <= 440 && (
              <g transform="translate(220, 1000)">
                <circle
                  cx="0"
                  cy="0"
                  r={(frame - 360) * 4}
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="6"
                  opacity={1 - (frame - 360) / 80}
                />
                <circle
                  cx="0"
                  cy="0"
                  r={(frame - 360) * 2.5}
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="4"
                  opacity={1 - (frame - 360) / 80}
                />
              </g>
            )}
          </g>
        )}

        {/* Impact Flash Overlay */}
        {impactFlash && (
          <rect width="1080" height="1920" fill="rgba(239, 68, 68, 0.25)" />
        )}

        {/* Riverbank Floor (Y: 1700 - 1920) */}
        <rect x="0" y="1720" width="1080" height="200" fill="#1c1917" />
      </svg>

      {/* Phase 1 Ribbon / Opening Banner */}
      {isPhase1Ribbon && (
        <div
          style={{
            position: "absolute",
            top: "430px",
            left: "60px",
            right: "60px",
            backgroundColor: "rgba(22, 163, 74, 0.95)",
            border: "3px solid #bbf7d0",
            borderRadius: "16px",
            padding: "16px 24px",
            textAlign: "center",
            boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
            zIndex: 75,
          }}
        >
          <span style={{ fontSize: "26px", fontWeight: 900, color: "#ffffff" }}>
            🎉 RESMI BEROPERASI 1986: REVOLUSI EKONOMI KALTIM!
          </span>
        </div>
      )}

      {/* Phase 2 Collision Alert Banner */}
      {isPhase2Collision && (
        <div
          style={{
            position: "absolute",
            top: "420px",
            left: "50px",
            right: "50px",
            backgroundColor: "rgba(185, 28, 28, 0.95)",
            border: "3px solid #fecaca",
            borderRadius: "16px",
            padding: "16px 24px",
            textAlign: "center",
            boxShadow: "0 12px 35px rgba(0,0,0,0.8)",
            zIndex: 85,
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#ffffff", marginBottom: "4px" }}>
            ⚠️ TERCATAT LEBIH DARI 20 KALI TERTABRAK TONGKANG!
          </div>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#fef08a" }}>
            Muatan 8.000+ Ton Batu Bara & Arus Deras Mengancam Fondasi Pilar
          </div>
        </div>
      )}

      {/* Phase 3 Fender Reinforcement Banner */}
      {isPhase3Fender && (
        <div
          style={{
            position: "absolute",
            top: "420px",
            left: "50px",
            right: "50px",
            backgroundColor: "rgba(180, 83, 9, 0.95)",
            border: "3px solid #fde68a",
            borderRadius: "16px",
            padding: "16px 24px",
            textAlign: "center",
            boxShadow: "0 12px 35px rgba(0,0,0,0.8)",
            zIndex: 85,
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: 900, color: "#ffffff", marginBottom: "4px" }}>
            🛡️ PEMASANGAN FENDER PELINDUNG PILAR EKSTRA TEBAL!
          </div>
          <div style={{ fontSize: "18px", fontWeight: 700, color: "#fef3c7" }}>
            Struktur Rangka Baja Diperkuat & Diberi Peredam Benturan Kapal
          </div>
        </div>
      )}

      {/* Phase 4 Twin Bridges Tag */}
      {isPhase4MahakamIV && (
        <div
          style={{
            position: "absolute",
            top: "420px",
            left: "50px",
            right: "50px",
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "3px solid #38bdf8",
            borderRadius: "16px",
            padding: "14px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 85,
          }}
        >
          <div style={{ textAlign: "left" }}>
            <span style={{ fontSize: "20px", fontWeight: 900, color: "#facc15" }}>
              JEMBATAN KEMBAR (TWIN BRIDGES)
            </span>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#94a3b8" }}>
              Mahakam I (1986) + Mahakam IV (2020)
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#0284c7",
              color: "#ffffff",
              padding: "6px 14px",
              borderRadius: "8px",
              fontWeight: 900,
              fontSize: "18px",
            }}
          >
            BEBAN LALU LINTAS TERBAGI DUA
          </div>
        </div>
      )}

      {/* Info Container at Y = 168 (100% visible) */}
      <InfoContainer
        category="DARI INSIDEN MENUJU SOLUSI"
        title="PENGUATAN STRUKTUR & MAHAKAM IV"
        accentColor="#ef4444"
        items={[
          { label: "INSIDEN", value: "> 20x DITABRAK TONGKANG", color: "#f87171" },
          { label: "RENOVASI", value: "FENDER PELINDUNG TEBAL", color: "#facc15" },
          { label: "SOLUSI 2020", value: "JEMBATAN MAHAKAM IV", color: "#38bdf8" },
        ]}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5: PENUTUP / CTA SENJA DUA JEMBATAN KEMBAR
// ============================================================================
const Scene5PenutupCTA: React.FC<{ frame: number }> = ({ frame }) => {
  // Zoom out sunset panorama of both twin bridges
  const zoom = interpolate(frame, [0, 326], [1.0, 1.08]);

  return (
    <AbsoluteFill>
      <svg
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "center 60%",
        }}
      >
        <defs>
          <linearGradient id="sc5SunsetSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="40%" stopColor="#831843" />
            <stop offset="70%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="sunsetWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9a3412" />
            <stop offset="45%" stopColor="#7c2d12" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
        </defs>

        {/* Twilight / Sunset Sky */}
        <rect x="0" y="0" width="1080" height="920" fill="url(#sc5SunsetSky)" />

        {/* Setting Sun Orb */}
        <circle
          cx="380"
          cy="740"
          r="80"
          fill="#fef08a"
          style={{ filter: "drop-shadow(0 0 45px #f59e0b)" }}
        />

        {/* Distant Hills Silhouette */}
        <path
          d="M 0 760 Q 350 710 680 750 Q 940 720 1080 760 L 1080 920 L 0 920 Z"
          fill="#1c1917"
          opacity="0.85"
        />

        {/* Golden Sparkling River Water (Y: 880 to 1700) */}
        <rect
          x="0"
          y="880"
          width="1080"
          height="820"
          fill="url(#sunsetWater)"
        />

        {/* Golden Sunlight Shimmer on Mahakam River */}
        {[930, 1020, 1140, 1270, 1420, 1580].map((sy, idx) => (
          <ellipse
            key={`sunset-shimmer-${idx}`}
            cx={380 + Math.sin((frame + idx * 20) / 10) * 40}
            cy={sy}
            rx={160 + idx * 35}
            ry="10"
            fill="#fde047"
            opacity={0.38}
          />
        ))}

        {/* Modern Jembatan Mahakam IV (Cable-Tied Arch with Glowing LEDs) */}
        <MahakamBridgeIV deckY={730} showLEDs={true} />

        {/* Historic Jembatan Mahakam I (Truss Arch with Floodlights) */}
        <MahakamBridgeTruss
          deckY={820}
          archHeight={220}
          color="#ca8a04"
          showFenders={true}
        />

        {/* Coal Barge Passing Safely in the Central Clearance Span */}
        <CoalBargeAndTug
          x={interpolate(frame, [0, 326], [750, 150])}
          y={1160}
          scale={0.84}
          smokeFrame={frame}
        />

        {/* Riverbank Floor (Y: 1700 - 1920) */}
        <rect x="0" y="1720" width="1080" height="200" fill="#18181b" />
      </svg>

      {/* Outro CTA Card Overlay */}
      <div
        style={{
          position: "absolute",
          top: "430px",
          left: "50px",
          right: "50px",
          backgroundColor: "rgba(10, 25, 47, 0.94)",
          border: "3px solid #eab308",
          borderRadius: "24px",
          padding: "24px 28px",
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(0,0,0,0.85), 0 0 30px rgba(234, 179, 8, 0.3)",
          zIndex: 85,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#dc2626",
            color: "#ffffff",
            padding: "6px 18px",
            borderRadius: "999px",
            fontWeight: 900,
            fontSize: "18px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          DISKUSI ARCHITALES
        </div>

        <div
          style={{
            fontSize: "30px",
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1.25,
            marginBottom: "14px",
          }}
        >
          WARGA KALTIM MANA SUARANYA? 🌉
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "#94a3b8",
            marginBottom: "18px",
          }}
        >
          Infrastruktur kebanggaan Kalimantan mana lagi yang wajib kita bedah?
        </div>

        {/* Suggestion Chips */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {["Tol Balsam", "Jembatan Pulau Balang IKN", "Jembatan Kukar"].map(
            (chip, idx) => (
              <span
                key={idx}
                style={{
                  backgroundColor: "rgba(30, 41, 59, 0.8)",
                  border: "1px solid #38bdf8",
                  borderRadius: "999px",
                  padding: "8px 16px",
                  fontSize: "17px",
                  fontWeight: 800,
                  color: "#38bdf8",
                }}
              >
                {chip}
              </span>
            )
          )}
        </div>

        <div
          style={{
            marginTop: "18px",
            fontSize: "22px",
            fontWeight: 900,
            color: "#facc15",
          }}
        >
          👇 TULIS DI KOLOM KOMENTAR! 👇
        </div>
      </div>

      {/* Info Container at Y = 168 (100% visible) */}
      <InfoContainer
        category="IKON KALIMANTAN TIMUR"
        title="JEMBATAN MAHAKAM I & IV"
        accentColor="#facc15"
        items={[
          { label: "STATUS", value: "DUA JEMBATAN KEMBAR", color: "#facc15" },
          { label: "LALU LINTAS", value: "LANCAR & TERBAGI", color: "#4ade80" },
          { label: "NAVIGASI", value: "FENDER TERLINDUNGI", color: "#38bdf8" },
        ]}
      />
    </AbsoluteFill>
  );
};
