import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

/** Spec CLAUDE.md: tiap shot 80–110 frame (2.7–3.7 detik @ 30 FPS). */
export const MIN_SHOT_FRAMES = 80;
export const MAX_SHOT_FRAMES = 110;

/**
 * Bagi durasi sebuah beat menjadi sub-shot ideal 80–110 frame.
 * Jika durasi berada di batas transisi (misal 230 frame), fungsi ini
 * otomatis membagi rata mendekati target 95 frame secara mulus tanpa crash/error.
 */
export const splitShots = (durationInFrames: number): number[] => {
  if (durationInFrames <= 0) return [1];
  if (durationInFrames < MIN_SHOT_FRAMES) return [durationInFrames];

  const minCount = Math.ceil(durationInFrames / MAX_SHOT_FRAMES);
  const maxCount = Math.floor(durationInFrames / MIN_SHOT_FRAMES);

  // Jika durasi berada dalam rentang ideal, gunakan minCount
  let count = minCount;
  if (minCount > maxCount) {
    // Fallback cerdas: bagi merata ke target median (95 frame per shot)
    count = Math.max(1, Math.round(durationInFrames / ((MIN_SHOT_FRAMES + MAX_SHOT_FRAMES) / 2)));
  }

  const base = Math.floor(durationInFrames / count);
  const remainder = durationInFrames - base * count;
  return Array.from({ length: count }, (_, i) => base + (i < remainder ? 1 : 0));
};

type Move = "push_in" | "punch_in" | "pan_left" | "pan_right" | "pull_out" | "dutch";

const MOVE_CYCLE: Move[] = ["push_in", "punch_in", "pan_left", "pull_out", "pan_right", "dutch"];

const ease = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
  easing: Easing.bezier(0.22, 1, 0.36, 1),
};

/**
 * Pecah satu beat panjang menjadi beberapa camera cut 80–110 frame.
 * Isi adegan (children) tetap sama dan kontinu tanpa me-reset context frame (tanpa Series.Sequence)
 * sehingga animasi objek di dalamnya (seperti kereta api, katrol, partikel) bergerak linear
 * secara kontinu, sementara tiap sub-shot tetap menerapkan efek cut kamera berbeda.
 * Harus dipakai sebagai isi <Series.Sequence durationInFrames={durationInFrames}>.
 */
export const CameraShots: React.FC<{
  durationInFrames: number;
  children: React.ReactNode;
  /** Geser awal siklus gerak kamera agar beat berurutan tidak identik. */
  offset?: number;
  /** Titik fokus kamera dalam persen layar (default 50/48, area karakter). */
  focusX?: number;
  focusY?: number;
  /** Mode gerakan kamera: subtle (default, halus & tidak memotong elemen), dramatic, atau off. */
  mode?: "subtle" | "dramatic" | "off";
}> = ({ durationInFrames, children, offset = 0, focusX = 50, focusY = 48, mode = "subtle" }) => {
  const frame = useCurrentFrame();

  if (mode === "off") {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const shots = splitShots(durationInFrames);

  // Cari shot aktif dan frame relatif di dalam shot tersebut tanpa Series.Sequence
  let accumulated = 0;
  let activeShotIndex = 0;
  let currentShotDuration = shots[0] || 1;
  let localFrame = 0;

  for (let i = 0; i < shots.length; i++) {
    const len = shots[i];
    if (frame < accumulated + len || i === shots.length - 1) {
      activeShotIndex = i;
      currentShotDuration = len;
      localFrame = Math.max(0, frame - accumulated);
      break;
    }
    accumulated += len;
  }

  const move = MOVE_CYCLE[(activeShotIndex + offset) % MOVE_CYCLE.length];
  const t = interpolate(localFrame, [0, currentShotDuration], [0, 1], ease);
  const punch = interpolate(localFrame, [0, 8], [0, 1], ease);

  let scale = 1;
  let x = 0;
  let rotate = 0;

  if (mode === "subtle") {
    // Gerakan halus & aman (maksimal zoom 1.025x, pan halus 15px) agar TIDAK MEMOTONG elemen visual
    switch (move) {
      case "push_in":
        scale = interpolate(t, [0, 1], [1.0, 1.025]);
        break;
      case "punch_in":
        scale = interpolate(punch, [0, 1], [1.035, 1.01]);
        break;
      case "pan_left":
        scale = 1.015;
        x = interpolate(t, [0, 1], [12, -12]);
        break;
      case "pan_right":
        scale = 1.015;
        x = interpolate(t, [0, 1], [-12, 12]);
        break;
      case "pull_out":
        scale = interpolate(t, [0, 1], [1.025, 1.0]);
        break;
      case "dutch":
        scale = 1.015;
        rotate = interpolate(t, [0, 1], [-0.6, 0]);
        break;
    }
  } else {
    // Dramatic mode (untuk aksi ekstrem terukur)
    switch (move) {
      case "push_in":
        scale = interpolate(t, [0, 1], [1.02, 1.06]);
        break;
      case "punch_in":
        scale = interpolate(punch, [0, 1], [1.08, 1.03]) + t * 0.01;
        break;
      case "pan_left":
        scale = 1.04;
        x = interpolate(t, [0, 1], [25, -25]);
        break;
      case "pan_right":
        scale = 1.04;
        x = interpolate(t, [0, 1], [-25, 25]);
        break;
      case "pull_out":
        scale = interpolate(t, [0, 1], [1.06, 1.02]);
        break;
      case "dutch":
        scale = 1.04;
        rotate = interpolate(t, [0, 1], [-1.5, 0]);
        break;
    }
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${x}px) rotate(${rotate}deg) scale(${scale})`,
        transformOrigin: `${focusX}% ${focusY}%`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
