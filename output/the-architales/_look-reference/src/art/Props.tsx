import React from "react";
import { getTheme, LightState } from "../theme";

interface Placed {
  light: LightState;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
}

export const Cup: React.FC<Placed & { level?: number; steam?: number | null }> = ({ light, x, y, scale = 1, opacity = 1, level = 0.8, steam = null }) => {
  const theme = getTheme(light);
  const top = -92;
  const fillTop = level <= 0 ? 0 : top + 8 + (1 - level) * 76;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {steam !== null
        ? [-16, 14].map((dx, i) => (
            <path
              key={dx}
              d={`M${dx} ${top - 16} q${10 * Math.sin(steam * 0.12 + i)} -22 0 -44`}
              fill="none"
              stroke={theme.text}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={0.75}
            />
          ))
        : null}
      <path d={`M-36 ${top} L-28 0 L28 0 L36 ${top} Z`} fill={theme.text} opacity={0.55} />
      {level > 0 ? (
        <path d={`M${-36 + ((fillTop - top) / 92) * 8} ${fillTop} L-28 0 L28 0 L${36 - ((fillTop - top) / 92) * 8} ${fillTop} Z`} fill={theme.coffee} />
      ) : null}
      <path d={`M-36 ${top} L-28 0 L28 0 L36 ${top} Z`} fill="none" stroke={theme.outline} strokeWidth={theme.strokeCharacter} strokeLinejoin="round" />
    </g>
  );
};

export const Zzz: React.FC<Placed & { frame: number; grow?: number }> = ({ light, x, y, scale = 1, opacity = 1, frame, grow = 1 }) => {
  const theme = getTheme(light);
  const sizes = [44, 62, 84];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {sizes.map((size, i) => {
        const phase = ((frame + i * 16) % 48) / 48;
        const shown = grow * 3 > i ? 1 : 0;
        return (
          <text
            key={size}
            x={i * 48 + Math.sin(frame * 0.08 + i) * 5}
            y={-i * 60 - phase * 18}
            fontFamily={theme.fontDisplay}
            fontWeight={900}
            fontSize={size}
            fill={theme.text}
            stroke={theme.outline}
            strokeWidth={8}
            paintOrder="stroke fill"
            opacity={shown}
          >
            Z
          </text>
        );
      })}
    </g>
  );
};

/** Top-of-frame prop for a story number. */
export const Chip: React.FC<Placed & { text: string; size?: number; fill?: string; ink?: string; pad?: number }> = ({
  light,
  x,
  y,
  scale = 1,
  opacity = 1,
  text,
  size = 58,
  fill,
  ink,
  pad = 34,
}) => {
  const theme = getTheme(light);
  const width = text.length * size * 0.62 + pad * 2;
  const height = size * 1.55;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={height / 2}
        fill={fill ?? theme.panel}
        stroke={theme.outline}
        strokeWidth={theme.strokePanel}
      />
      <text textAnchor="middle" y={size * 0.35} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={size} fill={ink ?? theme.accent}>
        {text}
      </text>
    </g>
  );
};

export const Bubble: React.FC<Placed & { width: number; height: number; tailX?: number; children?: React.ReactNode }> = ({
  light,
  x,
  y,
  scale = 1,
  opacity = 1,
  width,
  height,
  tailX = 0,
  children,
}) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d={`M${-width / 2 + 40} ${-height / 2} H${width / 2 - 40} Q${width / 2} ${-height / 2} ${width / 2} ${-height / 2 + 40} V${height / 2 - 40} Q${width / 2} ${height / 2} ${width / 2 - 40} ${height / 2} H${tailX + 34} L${tailX} ${height / 2 + 56} L${tailX - 34} ${height / 2} H${-width / 2 + 40} Q${-width / 2} ${height / 2} ${-width / 2} ${height / 2 - 40} V${-height / 2 + 40} Q${-width / 2} ${-height / 2} ${-width / 2 + 40} ${-height / 2} Z`}
        fill={theme.wall}
        stroke={theme.outline}
        strokeWidth={theme.strokeCharacter}
        strokeLinejoin="round"
      />
      {children}
    </g>
  );
};

/** Open-eye glyph inside a speech bubble. It stands for "melek" and is never drawn on a head. */
export const EyeIcon: React.FC<Placed> = ({ light, x, y, scale = 1 }) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-70 0 Q0 -66 70 0 Q0 66 -70 0 Z" fill={theme.text} stroke={theme.outline} strokeWidth={7} strokeLinejoin="round" />
      <circle r={26} fill={theme.outline} />
    </g>
  );
};

export const Question: React.FC<Placed & { size?: number }> = ({ light, x, y, scale = 1, opacity = 1, size = 130 }) => {
  const theme = getTheme(light);
  return (
    <text
      transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={opacity}
      textAnchor="middle"
      fontFamily={theme.fontDisplay}
      fontWeight={900}
      fontSize={size}
      fill={theme.accent}
      stroke={theme.outline}
      strokeWidth={10}
      paintOrder="stroke fill"
    >
      ?
    </text>
  );
};

export const Sparkle: React.FC<Placed> = ({ light, x, y, scale = 1, opacity = 1 }) => {
  const theme = getTheme(light);
  return (
    <path
      transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={opacity}
      d="M0 -46 Q7 -7 46 0 Q7 7 0 46 Q-7 7 -46 0 Q-7 -7 0 -46 Z"
      fill={theme.accent}
      stroke={theme.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  );
};

export const Notes: React.FC<Placed & { frame: number }> = ({ light, x, y, scale = 1, opacity = 1, frame }) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {[0, 1, 2, 3].map((i) => {
        const phase = ((frame + i * 13) % 52) / 52;
        return (
          <text
            key={i}
            x={-70 + i * 58 + Math.sin(frame * 0.14 + i) * 14}
            y={-phase * 170}
            opacity={Math.sin(phase * Math.PI)}
            fontFamily="serif"
            fontWeight={700}
            fontSize={i % 2 === 0 ? 76 : 60}
            fill={theme.accent}
            stroke={theme.outline}
            strokeWidth={6}
            paintOrder="stroke fill"
          >
            {i % 2 === 0 ? "♪" : "♫"}
          </text>
        );
      })}
    </g>
  );
};

export const Phone: React.FC<Placed & { text: string; alarm?: boolean }> = ({ light, x, y, scale = 1, opacity = 1, text, alarm = false }) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect x={-210} y={-400} width={420} height={800} rx={56} fill={theme.outline} />
      <rect x={-188} y={-372} width={376} height={744} rx={36} fill={alarm ? theme.series1 : theme.panel} />
      <text textAnchor="middle" y={-160} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={44} fill={theme.textSoft}>
        TIMER
      </text>
      <text textAnchor="middle" y={30} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={124} fill={alarm ? theme.text : theme.accent}>
        {text}
      </text>
      <circle cy={230} r={66} fill={alarm ? theme.text : theme.accent} stroke={theme.outline} strokeWidth={theme.strokePanel} />
      {alarm ? (
        <path d="M-26 -22 L26 22 M26 -22 L-26 22" transform="translate(0 230)" stroke={theme.series1} strokeWidth={13} strokeLinecap="round" />
      ) : (
        <path d="M-18 -28 L30 0 L-18 28 Z" transform="translate(0 230)" fill={theme.panel} />
      )}
    </g>
  );
};

export const RiceCooker: React.FC<Placed & { frame: number; on: number; done: number }> = ({ light, x, y, scale = 1, frame, on, done }) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {on > 0
        ? [-40, 0, 40].map((dx, i) => (
            <path
              key={dx}
              d={`M${dx} -262 q${18 * Math.sin(frame * 0.09 + i)} -40 0 -80 q${-18 * Math.sin(frame * 0.09 + i)} -40 0 -80`}
              fill="none"
              stroke={theme.text}
              strokeWidth={10}
              strokeLinecap="round"
              opacity={0.55 * on}
            />
          ))
        : null}
      <path d="M-150 -188 Q-150 -256 0 -256 Q150 -256 150 -188 Z" fill={theme.text} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} strokeLinejoin="round" />
      <circle cy={-264} r={18} fill={theme.roof} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
      <rect x={-164} y={-190} width={328} height={190} rx={44} fill={theme.wall} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
      <rect x={-112} y={-130} width={224} height={78} rx={18} fill={theme.panel} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
      <text textAnchor="middle" y={-79} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={38} fill={done > 0.5 ? theme.series3 : on > 0 ? theme.accent2 : theme.textSoft}>
        {done > 0.5 ? "MATANG" : "MASAK"}
      </text>
      <circle cx={0} cy={-26} r={11} fill={on > 0 ? (done > 0.5 ? theme.series3 : theme.accent2) : theme.roof} stroke={theme.outline} strokeWidth={3} />
    </g>
  );
};

export const Sleeper: React.FC<Placed & { breath: number }> = ({ light, x, y, scale = 1, opacity = 1, breath }) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect x={-300} y={-40} width={620} height={40} rx={14} fill={theme.accent2} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
      <rect x={-290} y={-92} width={150} height={54} rx={24} fill={theme.wall} stroke={theme.outline} strokeWidth={theme.strokeEnvironment} />
      <path
        d={`M-150 -40 Q-140 ${-126 - breath * 6} 20 ${-120 - breath * 8} Q200 -112 300 -40 Z`}
        fill={theme.structure}
        stroke={theme.outline}
        strokeWidth={theme.strokeEnvironment}
        strokeLinejoin="round"
      />
      <circle cx={-190} cy={-122} r={62} fill={theme.skin} stroke={theme.outline} strokeWidth={theme.strokeCharacter} />
    </g>
  );
};
