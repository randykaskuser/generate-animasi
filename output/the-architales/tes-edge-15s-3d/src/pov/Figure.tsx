import React from "react";
import { Person, RIG, type PersonProps } from "../art/Kit";
import { costumeOf } from "../art/costumes";
import { T } from "../theme";

// The channel's faceless figure plus a back view. From behind, hair (or her hijab) covers the whole head and the
// kamu collar is hidden. Geometry matches art/Kit.tsx: head centre at RIG.head (-566), radius RIG.headR.
export const FIGURE_H = 624;

export const Figure: React.FC<PersonProps & { back?: boolean }> = ({ back = false, ...p }) => {
  const C = T.c;
  const hipDrop = (p.sit ?? 0) * 118;
  const headX = (p.look ?? 0) * 12;
  const dressed = costumeOf(p.costume);
  const cover = p.kind === "istri" ? C.wifeHijab : dressed?.head ? dressed.head.color : C.shoe;
  return (
    <g>
      <Person {...p} />
      {back && (
        <g opacity={p.opacity ?? 1} transform={`translate(${p.x} ${p.y - (p.bob ?? 0) * p.scale}) scale(${p.flip ? -p.scale : p.scale} ${p.scale}) rotate(${p.lean ?? 0})`}>
          <g transform={`translate(0 ${hipDrop})`}>
            {p.kind === "kamu" && !dressed && <path d={`M-32 ${RIG.torsoTop + 1} L0 ${RIG.torsoTop + 42} L32 ${RIG.torsoTop + 1} Z`} fill={C.kamuJacket} />}
            <g transform={`translate(${headX} ${RIG.head + 52}) rotate(${p.tilt ?? 0}) translate(0 -52)`}>
              {p.kind === "istri" ? (
                <path d="M-74 6 Q-72 -84 0 -84 Q72 -84 74 6 Q88 64 64 78 L-64 78 Q-88 64 -74 6 Z" fill={cover} stroke={T.outline} strokeWidth={T.stroke} strokeLinejoin="round" />
              ) : (
                <circle r={RIG.headR + 1} fill={cover} stroke={T.outline} strokeWidth={T.stroke} />
              )}
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
