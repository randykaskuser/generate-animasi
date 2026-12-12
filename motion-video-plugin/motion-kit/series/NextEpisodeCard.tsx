import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

/**
 * Closing card for a `stage` series episode (first used by Mudik Pakai Otak, 2026-11-20): the last
 * finished episodes as dark pills with a tick, the next one as a large glowing pill with a tag,
 * its icon and the bible title, a path between them, and a "Bersambung …" footer. Without `nextId`
 * it becomes the series-complete card: every stage ticked and `finishedLabel`.
 * The road with the family car is optional (`showRoad`); add icons for new stage ids in `Icon`.
 * Copy into the project's src/components/ and mount it in the closing scene
 * (see NextEpisodeScene.example.tsx, which finds its words by text).
 */

export interface CardStage {
  id: string;
  label: string;
}

export interface NextEpisodeCardProps {
  stages: CardStage[];
  currentId: string;
  /** Omit on the last episode. */
  nextId?: string | null;
  /** Full title from the series bible, shown on the glowing pill. */
  nextTitle?: string | null;
  /** Frame at which the finished pills start to appear. */
  startFrame?: number;
  /** Frame at which the current episode gets its tick (narration says "Kok bisa, nomor N"). */
  checkAt: number;
  /** Frame at which the next pill lights up (narration says "Berikutnya"). */
  nextAt?: number;
  fontFamily: string;
  panelColor: string;
  accentColor: string;
  textColor: string;
  mutedColor: string;
  groundColor: string;
  outlineColor: string;
  /** Tag above the next pill. A reverent series might use "BAGIAN SELANJUTNYA" or "TAHAP SELANJUTNYA". */
  nextTag?: string;
  /** Footer under the next pill; `{n}` is replaced by the next episode number. */
  footer?: string;
  /** Label on the series-complete card. */
  finishedLabel?: string;
  /** Road and family car at the bottom (Mudik Pakai Otak). */
  showRoad?: boolean;
}

const EASE = Easing.bezier(0.33, 0, 0.67, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (frame: number, at: number, length = 12) =>
  interpolate(frame, [at, at + length * 0.6, at + length], [0, 1.12, 1], { ...clamp, easing: EASE });
const fade = (frame: number, at: number, length = 10) => interpolate(frame, [at, at + length], [0, 1], { ...clamp, easing: EASE });

/** Small line icons, drawn in a 100×100 box centred on 0,0. */
const Icon: React.FC<{ id: string; color: string; size?: number }> = ({ id, color, size = 100 }) => {
  const s = { fill: "none", stroke: color, strokeWidth: 7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const k = size / 100;
  const body = (() => {
    switch (id) {
      case "kopi-lalu-tidur":
        return (
          <>
            <path d="M-30 -5 H22 V22 Q22 38 6 38 H-14 Q-30 38 -30 22 Z" {...s} />
            <path d="M22 4 Q38 4 38 16 Q38 28 22 26" {...s} />
            <path d="M-14 -20 Q-20 -30 -14 -40 M4 -20 Q-2 -30 4 -40" {...s} />
          </>
        );
      case "ngantuk-di-tol":
        return (
          <>
            <path d="M-12 -40 L-40 40 M12 -40 L40 40" {...s} />
            <path d="M0 -30 V-16 M0 -2 V14 M0 28 V40" {...s} />
          </>
        );
      case "gapura-di-tol":
        return (
          <>
            <path d="M-34 40 V-18 M34 40 V-18 M-44 -18 H44 M-38 -32 H38 L44 -18 M-38 -32 L-44 -18" {...s} />
            <circle cx={0} cy={6} r={8} {...s} />
          </>
        );
      case "kaget-melek-sebentar":
        return <path d="M8 -42 L-22 6 H2 L-8 42 L24 -8 H0 Z" {...s} />;
      case "nasi-padang-rest-area":
        return (
          <>
            <path d="M-42 6 H42 Q38 38 0 38 Q-38 38 -42 6 Z" {...s} />
            <path d="M-26 6 Q-22 -22 0 -24 Q22 -22 26 6" {...s} />
            <path d="M-6 -36 Q0 -44 6 -36" {...s} />
          </>
        );
      case "dibonceng-kesentak":
        return (
          <>
            <path d="M-40 20 L-24 0 L-10 22 L4 -4 L16 18" {...s} />
            <path d="M18 -36 H40 L18 -12 H40" {...s} />
          </>
        );
      case "macet-tanpa-sebab":
        return (
          <>
            <rect x={-44} y={-30} width={34} height={22} rx={6} {...s} />
            <rect x={10} y={-30} width={34} height={22} rx={6} {...s} />
            <rect x={-17} y={12} width={34} height={22} rx={6} {...s} />
            <path d="M-40 -2 H-36 M14 -2 H18 M-13 40 H-9" {...s} />
          </>
        );
      case "mual-main-hp":
        return (
          <>
            <rect x={-24} y={-40} width={48} height={80} rx={9} {...s} />
            <path d="M0 6 m-12 0 a12 12 0 1 0 12 -12 a6 6 0 1 0 6 6" {...s} />
          </>
        );
      case "kesemutan-motoran":
        return (
          <>
            <path d="M-30 30 V-6 Q-30 -14 -22 -14 M-22 -14 V-32 Q-22 -38 -16 -38 Q-10 -38 -10 -32 V-10 M-10 -24 Q-10 -30 -4 -30 Q2 -30 2 -24 V-8 M2 -18 Q2 -24 8 -24 Q14 -24 14 -18 V-2 Q14 30 -10 34 H-30" {...s} />
            <circle cx={28} cy={-30} r={3} fill={color} />
            <circle cx={36} cy={-14} r={3} fill={color} />
            <circle cx={26} cy={2} r={3} fill={color} />
          </>
        );
      case "bayi-tidur-di-mobil":
        return (
          <>
            <circle cx={-8} cy={6} r={28} {...s} />
            <path d="M-20 4 Q-16 8 -12 4 M0 4 Q4 8 8 4" {...s} />
            <path d="M22 -42 H38 L22 -26 H38" {...s} strokeWidth={5} />
          </>
        );
      default:
        return <circle r={30} {...s} />;
    }
  })();
  return <g transform={`scale(${k})`}>{body}</g>;
};

const Tick: React.FC<{ x: number; y: number; color: string; scale: number }> = ({ x, y, color, scale }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r={30} fill="none" stroke={color} strokeWidth={6} />
    <path d="M-14 1 L-4 11 L15 -10" fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Splits a title into at most two lines, at a comma when there is one near the middle. */
const twoLines = (title: string) => {
  const comma = title.indexOf(", ");
  if (comma > title.length * 0.25 && comma < title.length * 0.75) return [title.slice(0, comma + 1), title.slice(comma + 2)];
  const words = title.split(" ");
  let best = 1;
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (diff < bestDiff) [best, bestDiff] = [i, diff];
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
};

/** Road to the horizon with the family car driving away. Drawn behind the pills. */
const Road: React.FC<{ frame: number; ground: string; panel: string; accent: string; outline: string }> = ({ frame, ground, panel, accent, outline }) => {
  const horizon = 1440;
  const drive = interpolate(frame, [0, 170], [0, 1], clamp);
  const carY = 1800 - drive * 150;
  const carScale = 1 - drive * 0.35;
  const dash = (frame * 6) % 120;
  return (
    <g>
      <path d={`M0 ${horizon + 30} Q200 ${horizon - 40} 420 ${horizon} T1080 ${horizon - 10} V1920 H0 Z`} fill={ground} opacity={0.55} />
      <path d={`M500 ${horizon} L560 ${horizon} L980 1920 L100 1920 Z`} fill={panel} opacity={0.88} />
      <path d={`M530 ${horizon + 10} L540 1920`} stroke={accent} strokeWidth={10} strokeDasharray="60 60" strokeDashoffset={-dash} opacity={0.7} />
      <g transform={`translate(560 ${carY}) scale(${carScale})`}>
        <rect x={-120} y={-150} width={240} height={30} rx={10} fill={panel} stroke={outline} strokeWidth={6} />
        <path d="M-150 -40 Q-150 -120 -100 -128 H100 Q150 -120 150 -40 V30 H-150 Z" fill={ground} stroke={outline} strokeWidth={7} />
        <path d="M-100 -110 H100 L120 -60 H-120 Z" fill={panel} stroke={outline} strokeWidth={6} />
        <rect x={-140} y={-20} width={56} height={22} rx={8} fill="#e2463a" />
        <rect x={84} y={-20} width={56} height={22} rx={8} fill="#e2463a" />
        <rect x={-130} y={30} width={60} height={34} rx={8} fill={outline} />
        <rect x={70} y={30} width={60} height={34} rx={8} fill={outline} />
      </g>
    </g>
  );
};

export const NextEpisodeCard: React.FC<NextEpisodeCardProps> = ({
  stages,
  currentId,
  nextId,
  nextTitle,
  startFrame = 0,
  checkAt,
  nextAt,
  fontFamily,
  panelColor,
  accentColor,
  textColor,
  mutedColor,
  groundColor,
  outlineColor,
  nextTag = "EPISODE SELANJUTNYA",
  footer = "Bersambung di Episode {n}",
  finishedLabel = "SELESAI",
  showRoad = true,
}) => {
  const frame = useCurrentFrame();
  const currentIndex = stages.findIndex((stage) => stage.id === currentId);
  if (currentIndex < 0) throw new Error(`Unknown stage ${currentId}`);
  const nextIndex = nextId ? stages.findIndex((stage) => stage.id === nextId) : -1;
  if (nextId && nextIndex < 0) throw new Error(`Unknown stage ${nextId}`);
  const lightAt = nextAt ?? checkAt + 30;

  const glowId = `card-glow-${currentId}`;
  const defs = (
    <defs>
      <filter id={glowId} x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation={18} />
      </filter>
    </defs>
  );

  // Series complete: every stage ticked in two columns.
  if (nextIndex < 0) {
    const cols = 2;
    const rows = Math.ceil(stages.length / cols);
    return (
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {defs}
        {showRoad ? <Road frame={frame} ground={groundColor} panel={panelColor} accent={accentColor} outline={outlineColor} /> : null}
        {stages.map((stage, index) => {
          const col = Math.floor(index / rows);
          const row = index % rows;
          const x = col === 0 ? 70 : 560;
          const y = 360 + row * 128;
          const appear = fade(frame, startFrame + index * 5);
          const tick = pop(frame, index === currentIndex ? checkAt : startFrame + index * 5 + 6);
          return (
            <g key={stage.id} opacity={appear} transform={`translate(${(1 - appear) * -30} 0)`}>
              <rect x={x + 40} y={y - 46} width={420} height={92} rx={46} fill={panelColor} opacity={0.92} stroke={index === currentIndex ? accentColor : "none"} strokeWidth={5} />
              <circle cx={x + 40} cy={y} r={46} fill={panelColor} stroke={accentColor} strokeWidth={6} />
              <text x={x + 40} y={y + 15} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={42} fill={accentColor}>
                {index + 1}
              </text>
              <text x={x + 102} y={y + 13} fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={textColor} textLength={stage.label.length * 19 > 270 ? 270 : undefined} lengthAdjust="spacingAndGlyphs">
                {stage.label}
              </text>
              <Tick x={x + 418} y={y} color={accentColor} scale={tick * 0.75} />
            </g>
          );
        })}
        <g opacity={pop(frame, checkAt + 8, 16) > 0 ? 1 : 0} transform={`translate(540 1010) scale(${pop(frame, checkAt + 8, 16)})`}>
          <rect x={-250} y={-70} width={500} height={120} rx={60} fill={accentColor} />
          <text x={0} y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={70} fill={panelColor} letterSpacing={6}>
            {finishedLabel}
          </text>
        </g>
      </svg>
    );
  }

  // Up to three finished stages (the current one last), then the next one.
  const doneFirst = Math.max(0, currentIndex - 2);
  const done = stages.slice(doneFirst, currentIndex + 1);
  const pillTop = 380;
  const pillGap = 130;
  const nodeX = (i: number) => (i % 2 === 0 ? 170 : 130);
  const doneY = (i: number) => pillTop + (3 - done.length) * pillGap * 0.5 + i * pillGap;
  const nextY = doneY(done.length - 1) + 240;
  const nextNodeX = 160;

  const light = fade(frame, lightAt, 14);
  const nextScale = pop(frame, lightAt, 16);
  const pulse = 0.5 + 0.5 * Math.sin((frame - lightAt) * 0.22);
  const lineDraw = interpolate(frame, [lightAt - 12, lightAt + 2], [0, 1], { ...clamp, easing: EASE });
  const [line1, line2] = twoLines(nextTitle ?? stages[nextIndex].label);
  const titleSize = Math.max(line1.length, line2.length) > 18 ? 50 : 58;
  const titleFit = (line: string) => (line.length * titleSize * 0.56 > 500 ? 500 : undefined);

  const pathPoints = [...done.map((_, i) => ({ x: nodeX(i), y: doneY(i) })), { x: nextNodeX, y: nextY }];
  const pathD = pathPoints.slice(1).reduce((d, p, i) => {
    const a = pathPoints[i];
    const midY = (a.y + p.y) / 2;
    return `${d} C${a.x - 40} ${midY} ${p.x + 40} ${midY} ${p.x} ${p.y}`;
  }, `M${pathPoints[0].x} ${pathPoints[0].y}`);
  const doneLength = done.length - 1;

  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {defs}
      {showRoad ? <Road frame={frame} ground={groundColor} panel={panelColor} accent={accentColor} outline={outlineColor} /> : null}
      <path
        d={pathD}
        fill="none"
        stroke={accentColor}
        strokeWidth={8}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={`${interpolate(frame, [startFrame, startFrame + 20], [0, doneLength / (doneLength + 1)], clamp) + lineDraw / (doneLength + 1)} 1`}
        opacity={0.85}
      />
      {done.map((stage, i) => {
        const index = doneFirst + i;
        const isCurrent = index === currentIndex;
        const y = doneY(i);
        const x = nodeX(i);
        const appear = fade(frame, startFrame + i * 6);
        const tick = isCurrent ? pop(frame, checkAt) : appear;
        return (
          <g key={stage.id} opacity={appear} transform={`translate(${(1 - appear) * 40} 0)`}>
            <rect x={x + 20} y={y - 50} width={930 - x} height={100} rx={50} fill={panelColor} opacity={0.9} stroke={isCurrent ? accentColor : "none"} strokeWidth={4} />
            <circle cx={x} cy={y} r={52} fill={panelColor} stroke={accentColor} strokeWidth={7} />
            <text x={x} y={y + 18} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={52} fill={accentColor}>
              {index + 1}
            </text>
            <text
              x={x + 90}
              y={y + 16}
              fontFamily={fontFamily}
              fontWeight={800}
              fontSize={46}
              fill={textColor}
              textLength={stage.label.length * 25 > 600 - x ? 600 - x : undefined}
              lengthAdjust="spacingAndGlyphs"
            >
              {stage.label}
            </text>
            <Tick x={880} y={y} color={accentColor} scale={tick} />
          </g>
        );
      })}
      <g opacity={light}>
        <rect x={nextNodeX - 20} y={nextY - 110} width={980 - nextNodeX} height={220} rx={110} fill={accentColor} opacity={0.35 + pulse * 0.25} filter={`url(#${glowId})`} />
        <g transform={`translate(560 ${nextY}) scale(${nextScale}) translate(-560 ${-nextY})`}>
          <rect x={nextNodeX} y={nextY - 100} width={960 - nextNodeX} height={200} rx={100} fill={panelColor} stroke={accentColor} strokeWidth={7} />
          <g transform={`translate(${nextNodeX + 170} ${nextY - 126})`}>
            <rect x={0} y={-34} width={nextTag.length * 20 + 90} height={68} rx={34} fill={accentColor} />
            <path d="M28 -15 L50 0 L28 15 Z" fill={panelColor} />
            <text x={66} y={13} fontFamily={fontFamily} fontWeight={900} fontSize={34} fill={panelColor} letterSpacing={1}>
              {nextTag}
            </text>
          </g>
          <text x={nextNodeX + 130} y={nextY - 8} fontFamily={fontFamily} fontWeight={900} fontSize={titleSize} fill={accentColor} textLength={titleFit(line1)} lengthAdjust="spacingAndGlyphs">
            {line1}
          </text>
          <text x={nextNodeX + 130} y={nextY + titleSize + 2} fontFamily={fontFamily} fontWeight={900} fontSize={titleSize} fill={accentColor} textLength={titleFit(line2)} lengthAdjust="spacingAndGlyphs">
            {line2}
          </text>
          <g transform={`translate(890 ${nextY}) rotate(${Math.sin((frame - lightAt) * 0.15) * 8})`}>
            <Icon id={stages[nextIndex].id} color={accentColor} size={96} />
          </g>
        </g>
        <circle cx={nextNodeX} cy={nextY} r={78 + pulse * 26} fill={accentColor} opacity={0.25 * (1 - pulse)} />
        <circle cx={nextNodeX} cy={nextY} r={72 * nextScale} fill={accentColor} stroke={panelColor} strokeWidth={6} />
        <text x={nextNodeX} y={nextY + 24} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={70} fill={panelColor} opacity={nextScale > 0.5 ? 1 : 0}>
          {nextIndex + 1}
        </text>
      </g>
      <g opacity={fade(frame, lightAt + 12, 12)}>
        <path d={`M200 ${nextY + 158} H330 M750 ${nextY + 158} H880`} stroke={textColor} strokeWidth={4} opacity={0.7} />
        <text x={540} y={nextY + 170} textAnchor="middle" fontFamily={fontFamily} fontStyle="italic" fontWeight={700} fontSize={38} fill={textColor}>
          {footer.replace("{n}", String(nextIndex + 1))}
        </text>
      </g>
    </svg>
  );
};
