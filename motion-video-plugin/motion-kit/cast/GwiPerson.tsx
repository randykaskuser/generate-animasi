// Faceless person rig (GWI = name kept from the source repo), the one source for this cast style.
// Copy it to src/cast/GwiPerson.tsx. Colours come in as props; it imports nothing from the project.
// Add per-video props in the project copy; bring rig fixes back here.
import React from "react";

/** Floor line (world y of the feet) and ink of the reference world; pass `ground` / `ink` when a world differs. */
export const GWI_GROUND = 1300;
export const GWI_INK = "#140E18";

// Faceless flat figures in the sepatu-dan-anjing style: round head with no features, line limbs.
export type Pose = "stand" | "sit" | "kneel";
export interface PersonSpec {
  x: number;
  s: number; // scale
  f: 1 | -1; // facing
  pose: Pose;
  armA: number; // front arm: 0 down, 90 forward, 180 up (degrees)
  armB: number; // back arm
  walk?: number; // walk phase (radians), amplitude by walkAmp
  walkAmp?: number;
  lean?: number;
}
const DIM = {
  stand: { hip: -190, sh: -322, head: -398 },
  sit: { hip: -120, sh: -252, head: -328 },
  kneel: { hip: -130, sh: -262, head: -338 },
};
const ARM = 142;
/** World position of a hand ("A" front arm, "B" back arm). Pass the world's floor line as `ground` when it is not GWI_GROUND. */
export const handAt = (p: PersonSpec, which: "A" | "B" = "A", ground = GWI_GROUND) => {
  const a = ((which === "A" ? p.armA : p.armB) * Math.PI) / 180;
  const d = DIM[p.pose];
  return [p.x + Math.sin(a) * ARM * p.f * p.s, ground + (d.sh + Math.cos(a) * ARM) * p.s] as const;
};

export const Person: React.FC<{ p: PersonSpec; cloth: string; accent: string; head: "hair" | "scarf" | "cap"; hair?: string; skin?: string; opacity?: number; ground?: number; ink?: string }> = ({ p, cloth, accent, head, hair = "#2A1E1A", skin = "#C99A72", opacity = 1, ground = GWI_GROUND, ink: INK = GWI_INK }) => {
  const d = DIM[p.pose];
  const amp = p.walkAmp ?? 0;
  const sw = Math.sin(p.walk ?? 0) * amp;
  const limb = { stroke: INK, strokeWidth: 16, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  const inner = { stroke: cloth, strokeWidth: 9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  const arm = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    const hx = Math.sin(a) * ARM, hy = d.sh + Math.cos(a) * ARM;
    return (
      <g>
        <path d={`M 0 ${d.sh + 8} L ${hx} ${hy}`} {...limb} />
        <path d={`M 0 ${d.sh + 8} L ${hx * 0.9} ${d.sh + 8 + (hy - d.sh - 8) * 0.9}`} {...inner} />
        <circle cx={hx} cy={hy} r={14} fill={skin} stroke={INK} strokeWidth={5} />
      </g>
    );
  };
  const legs =
    p.pose === "stand" ? (
      <>
        {[sw, -sw].map((a, i) => (
          <g key={i} transform={`translate(0 ${d.hip}) rotate(${-a})`}>
            <path d="M 0 0 L 0 186 L 30 186" {...limb} />
          </g>
        ))}
      </>
    ) : p.pose === "sit" ? (
      <path d={`M 0 ${d.hip} L 118 ${d.hip} L 118 0 L 146 0`} {...limb} />
    ) : (
      // one knee down: front thigh forward, foot flat; back knee on the floor, shin behind
      <>
        <path d={`M 0 ${d.hip} L -4 -14 L -118 -10`} {...limb} />
        <path d={`M 0 ${d.hip} L 78 ${d.hip + 8} L 82 0 L 110 0`} {...limb} />
      </>
    );
  const long = head === "scarf";
  return (
    <g transform={`translate(${p.x} ${ground}) scale(${p.s * p.f} ${p.s}) rotate(${p.lean ?? 0} 0 ${d.hip})`} opacity={opacity}>
      <ellipse cx={20} cy={4} rx={110} ry={13} fill="#000" opacity={0.2} />
      {!long && legs}
      {arm(p.armB)}
      {long ? (
        // long dress: covers the legs
        p.pose === "stand" ? (
          <path d={`M -42 ${d.sh - 14} Q 0 ${d.sh - 30} 42 ${d.sh - 14} L ${78 + sw * 0.6} -6 Q 0 8 ${-78 + sw * 0.6} -6 Z`} fill={cloth} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        ) : (
          <path d={`M -42 ${d.sh - 14} Q 0 ${d.sh - 30} 42 ${d.sh - 14} L 46 ${d.hip} L ${p.pose === "sit" ? 150 : 100} ${p.pose === "sit" ? d.hip + 10 : -4} L ${p.pose === "sit" ? 150 : -60} ${p.pose === "sit" ? -4 : -4} L -54 -4 Z`} fill={cloth} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        )
      ) : (
        <path d={`M -40 ${d.sh - 14} Q 0 ${d.sh - 32} 40 ${d.sh - 14} L 56 ${d.hip + (p.pose === "kneel" ? 26 : 60)} Q 0 ${d.hip + (p.pose === "kneel" ? 40 : 74)} -56 ${d.hip + (p.pose === "kneel" ? 26 : 60)} Z`} fill={cloth} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      )}
      <path d={`M -48 ${d.hip + 12} Q 0 ${d.hip + 24} 48 ${d.hip + 12}`} fill="none" stroke={accent} strokeWidth={9} opacity={long ? 0 : 1} />
      {arm(p.armA)}
      {/* head: faceless */}
      {head === "scarf" ? (
        <g>
          <path d={`M -70 ${d.sh + 20} Q -76 ${d.head - 76} 0 ${d.head - 66} Q 76 ${d.head - 76} 70 ${d.sh + 20} Q 0 ${d.sh + 40} -70 ${d.sh + 20} Z`} fill={accent} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={14} cy={d.head + 4} rx={32} ry={40} fill={skin} stroke={INK} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <circle cx={0} cy={d.head} r={50} fill={skin} stroke={INK} strokeWidth={6} />
          {head === "hair" && <path d={`M -50 ${d.head - 2} Q -54 ${d.head - 60} 2 ${d.head - 56} Q 48 ${d.head - 56} 50 ${d.head - 10} Q 20 ${d.head - 30} -50 ${d.head - 2} Z`} fill={hair} stroke={INK} strokeWidth={5} />}
          {head === "cap" && <path d={`M -48 ${d.head - 12} Q -50 ${d.head - 58} 0 ${d.head - 58} Q 50 ${d.head - 58} 48 ${d.head - 12} Z`} fill={hair} stroke={INK} strokeWidth={5} />}
        </g>
      )}
    </g>
  );
};
