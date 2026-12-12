import React from "react";
import type { PersonProps } from "../art/Kit";
import { type Node } from "./engine";
import { FIGURE_H, Figure } from "./Figure";
import { H, W, project, turnSquash, v, type CamSpace, type Facing, type V3 } from "./proj";

// The person rig (art/Kit.tsx Person, with a back view in Figure.tsx) as world billboards, plus
// its seat and hand helpers. Other channels place their own cast with actor() from engine.tsx.

/**
 * Width of a figure this frame for the card turn: 1 while its facing is still, narrower while it turns through
 * the front/back swap (side on to the camera). `was` is the facing one frame earlier. figure() uses this number;
 * pass the same number to handAt() so a hand stays on its world target during the turn.
 */
export const figureWidth = (cs: CamSpace, pos: V3, face: Facing, was?: Facing) => {
  if (!was) return 1;
  const cx = cs.cam.pos.x - pos.x;
  const cz = cs.cam.pos.z - pos.z;
  const cl = Math.hypot(cx, cz) || 1;
  const turn = (f: Facing) => (f.x * cx + f.z * cz) / ((Math.hypot(f.x, f.z) || 1) * cl);
  return turnSquash(turn(face), turn(was), 0);
};

/**
 * Pass `was`, the figure's facing one frame earlier, for a card turn: the figure narrows while it turns through
 * the front/back swap, so the back view does not pop in. Without `was`, or while the facing is still, nothing
 * changes. Turn a facing with an eased `faceTurn` over 8+ frames. `extra` is drawn inside the same squash.
 */
export const figure = (
  cs: CamSpace,
  pos: V3,
  face: Facing,
  props: Omit<PersonProps, "x" | "y" | "scale">,
  key: string,
  extra?: (x: number, y: number, s: number) => React.ReactNode,
  ghost = 1,
  was?: Facing,
): Node | null => {
  const foot = project(cs, pos);
  if (!foot) return null;
  const head = project(cs, v(pos.x, pos.y + 1.72, pos.z));
  const sd = (cs.cam.f * 1.72) / foot.z / FIGURE_H;
  if (sd < 0.004 || foot.y < -600 || foot.y > H + 1600 || foot.x < -900 || foot.x > W + 900) return null;
  // billboards follow the projected vertical, so seen from above they lean out from the frame centre
  let s = sd;
  let ang = 0;
  if (head) {
    const dx = head.x - foot.x;
    const dy = head.y - foot.y;
    s = Math.max(sd * 0.45, Math.hypot(dx, dy) / FIGURE_H);
    ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
  }
  const toC = { x: cs.cam.pos.x - pos.x, z: cs.cam.pos.z - pos.z };
  const back = face.x * toC.x + face.z * toC.z < 0;
  const flip = props.flip ?? ((props.sit ?? 0) > 0.3 ? seatFlip(cs, pos, face) : undefined);
  const width = figureWidth(cs, pos, face, was);
  const lean = Math.abs(ang) > 0.5 ? `rotate(${ang.toFixed(2)} ${foot.x.toFixed(1)} ${foot.y.toFixed(1)})` : undefined;
  const squash = width < 1 ? `translate(${foot.x.toFixed(1)} 0) scale(${width.toFixed(3)} 1) translate(${(-foot.x).toFixed(1)} 0)` : undefined;
  return {
    d: foot.z,
    kamu: props.kind === "kamu",
    el: (
      <g key={key} opacity={ghost} transform={lean && squash ? `${lean} ${squash}` : lean ?? squash}>
        <Figure {...props} flip={flip} x={foot.x} y={foot.y} scale={s} back={back} />
        {extra?.(foot.x, foot.y, s)}
      </g>
    ),
  };
};
/** `sit` amount that puts a seated figure's hips at `seatH` metres above its anchor (the rig drops 118 units). */
export const sitFor = (seatH: number) => Math.max(0, Math.min(1, (250 - (seatH / 1.72) * FIGURE_H) / 118));
/** Height of the hips above the anchor for a seated figure at `sit`. */
export const hipAt = (sit: number) => ((250 - 118 * sit) / FIGURE_H) * 1.72;
/** Seated figures: thighs point the way they face on screen (the rig draws them toward screen right). */
export const seatFlip = (cs: CamSpace, pos: V3, face: { x: number; z: number }) => {
  const a = project(cs, pos);
  const b = project(cs, v(pos.x + face.x * 0.5, pos.y, pos.z + face.z * 0.5));
  return !!a && !!b && b.x < a.x - 0.5;
};
/** Screen frame of a figure billboard (same math as figure()). */
export const figureFrame = (cs: CamSpace, pos: V3) => {
  const foot = project(cs, pos);
  if (!foot) return null;
  const head = project(cs, v(pos.x, pos.y + 1.72, pos.z));
  let s = (cs.cam.f * 1.72) / foot.z / FIGURE_H;
  let ang = 0;
  if (head) {
    const dx = head.x - foot.x;
    const dy = head.y - foot.y;
    s = Math.max(s * 0.45, Math.hypot(dx, dy) / FIGURE_H);
    ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
  }
  return { foot, s, ang };
};
/**
 * A world point as a hand target in rig units for the figure standing (or seated, `sit`) at `pos`. `width` is the
 * figure's card-turn width this frame (figureWidth); leave it out for a figure that does not turn.
 */
export const handAt = (cs: CamSpace, pos: V3, world: V3, sit = 0, flip = false, width = 1) => {
  const fr = figureFrame(cs, pos);
  const p = project(cs, world);
  if (!fr || !p) return null;
  const dx = p.x - fr.foot.x;
  const dy = p.y - fr.foot.y;
  const a = (-fr.ang * Math.PI) / 180;
  return { x: ((dx * Math.cos(a) - dy * Math.sin(a)) / fr.s / width) * (flip ? -1 : 1), y: (dx * Math.sin(a) + dy * Math.cos(a)) / fr.s - 118 * sit };
};

