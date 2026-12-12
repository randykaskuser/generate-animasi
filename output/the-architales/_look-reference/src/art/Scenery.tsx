import React from "react";
import { getTheme, LightState } from "../theme";

const WIDTH = 1080;
const HEIGHT = 1920;

export const Sky: React.FC<{ light: LightState; horizon: number; id: string }> = ({ light, horizon, id }) => {
  const theme = getTheme(light);
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={theme.sky} />
          <stop offset="1" stopColor={theme.horizon} />
        </linearGradient>
      </defs>
      <rect x={-1200} y={-1200} width={WIDTH + 2400} height={horizon + 1200} fill={`url(#${id})`} />
    </g>
  );
};

export const Ground: React.FC<{ light: LightState; y: number; lines?: boolean }> = ({ light, y, lines = false }) => {
  const theme = getTheme(light);
  return (
    <g>
      <rect x={-1200} y={y} width={WIDTH + 2400} height={HEIGHT - y + 1200} fill={theme.ground} />
      <rect x={-1200} y={y} width={WIDTH + 2400} height={12} fill={theme.outline} opacity={0.25} />
      {lines
        ? [-60, 240, 540, 840, 1140].map((x) => (
            <path key={x} d={`M${x} ${y + 60} L${x - 40} ${y + 280}`} stroke={theme.text} strokeWidth={10} opacity={0.55} />
          ))
        : null}
    </g>
  );
};

export const Hills: React.FC<{ light: LightState; horizon: number }> = ({ light, horizon }) => {
  const theme = getTheme(light);
  return (
    <path
      d={`M-1200 ${horizon} Q-300 ${horizon - 120} 120 ${horizon - 70} T700 ${horizon - 90} T1400 ${horizon - 60} L2280 ${horizon} Z`}
      fill={theme.sky}
      opacity={0.55}
    />
  );
};

export const Warung: React.FC<{ light: LightState; x: number; y: number; scale?: number }> = ({ light, x, y, scale = 1 }) => {
  const theme = getTheme(light);
  const stroke = { stroke: theme.outline, strokeWidth: theme.strokeEnvironment, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-250} y={-300} width={500} height={300} fill={theme.wall} {...stroke} />
      <rect x={-200} y={-220} width={400} height={120} fill={theme.panel} {...stroke} />
      <rect x={-250} y={-90} width={500} height={90} fill={theme.structure} {...stroke} />
      {[-150, -60].map((cx) => (
        <g key={cx} transform={`translate(${cx} -100)`}>
          <rect x={-22} y={-58} width={44} height={58} fill={theme.text} {...stroke} />
        </g>
      ))}
      <path d="M-290 -300 L-250 -392 L250 -392 L290 -300 Z" fill={theme.structure} {...stroke} />
      {[-200, -100, 0, 100, 200].map((sx) => (
        <path key={sx} d={`M${sx} -392 L${sx * 1.16} -300`} stroke={theme.wall} strokeWidth={22} opacity={0.75} />
      ))}
      <rect x={-96} y={-470} width={192} height={70} rx={10} fill={theme.panel} {...stroke} />
      <text textAnchor="middle" y={-420} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={42} fill={theme.accent}>
        WARUNG
      </text>
    </g>
  );
};

export const LampPost: React.FC<{ light: LightState; x: number; y: number; scale?: number }> = ({ light, x, y, scale = 1 }) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 L0 -420 Q0 -470 66 -470" fill="none" stroke={theme.outline} strokeWidth={13} strokeLinecap="round" />
      <rect x={52} y={-484} width={66} height={22} rx={8} fill={theme.wall} stroke={theme.outline} strokeWidth={4} />
    </g>
  );
};

export const RoadSign: React.FC<{ light: LightState; x: number; y: number; scale?: number; top: string; bottom: string; opacity?: number }> = ({
  light,
  x,
  y,
  scale = 1,
  top,
  bottom,
  opacity = 1,
}) => {
  const theme = getTheme(light);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect x={-12} y={0} width={24} height={480} fill={theme.outline} />
      <rect x={-210} y={-170} width={420} height={210} rx={22} fill={theme.roadSign} stroke={theme.wall} strokeWidth={8} />
      <text textAnchor="middle" y={-88} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={60} fill={theme.text}>
        {top}
      </text>
      <text textAnchor="middle" y={4} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={82} fill={theme.accent}>
        {bottom}
      </text>
    </g>
  );
};

export const TollGate: React.FC<{ light: LightState; x: number; y: number; scale?: number }> = ({ light, x, y, scale = 1 }) => {
  const theme = getTheme(light);
  const stroke = { stroke: theme.outline, strokeWidth: 5, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-380} y={-290} width={760} height={84} rx={8} fill={theme.structure} {...stroke} />
      <text textAnchor="middle" y={-226} fontFamily={theme.fontDisplay} fontWeight={900} fontSize={56} fill={theme.accent}>
        GERBANG TOL
      </text>
      {[-300, -100, 100, 300].map((px) => (
        <rect key={px} x={px - 22} y={-206} width={44} height={206} fill={theme.wall} {...stroke} />
      ))}
    </g>
  );
};

export const Road: React.FC<{ light: LightState; horizon: number; frame: number }> = ({ light, horizon, frame }) => {
  const theme = getTheme(light);
  const cx = WIDTH / 2;
  const dashes = [0, 1, 2, 3, 4, 5, 6, 7];
  const perspective = (t: number) => horizon + (HEIGHT + 300 - horizon) * t * t;
  return (
    <g>
      <rect x={-1200} y={horizon} width={WIDTH + 2400} height={HEIGHT + 1200} fill={theme.series3} opacity={0.55} />
      <rect x={-1200} y={horizon} width={WIDTH + 2400} height={HEIGHT + 1200} fill={theme.structure} opacity={0.5} />
      <path d={`M${cx - 70} ${horizon} L${cx + 70} ${horizon} L${cx + 840} ${HEIGHT + 300} L${cx - 840} ${HEIGHT + 300} Z`} fill={theme.ground} />
      <path d={`M${cx - 70} ${horizon} L${cx - 840} ${HEIGHT + 300} M${cx + 70} ${horizon} L${cx + 840} ${HEIGHT + 300}`} stroke={theme.text} strokeWidth={10} opacity={0.8} />
      {dashes.map((i) => {
        const t = ((i + frame / 14) % 8) / 8;
        const y1 = perspective(t);
        const y2 = perspective(Math.min(1, t + 0.05));
        const w = 2 + 22 * t;
        return <path key={i} d={`M${cx - w / 2} ${y1} L${cx + w / 2} ${y1} L${cx + w * 0.6} ${y2} L${cx - w * 0.6} ${y2} Z`} fill={theme.text} opacity={0.85} />;
      })}
    </g>
  );
};
