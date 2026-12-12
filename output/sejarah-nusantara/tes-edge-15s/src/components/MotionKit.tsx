import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type CameraPresetId =
  | "static-locked"
  | "slow-push-in"
  | "focus-dive"
  | "parallax-2-5d"
  | "seismic-handheld";

export type ObjectMotionPresetId =
  | "spring-pop"
  | "staggered-cascade"
  | "puppet-sway"
  | "kinetic-whip"
  | "pulse-ripple";

export type MotionPackageId =
  | "calm-documentary"
  | "explorer-2-5d"
  | "dramatic-cinematic"
  | "clean-technical";

export type ParallaxDepth = "background" | "midground" | "foreground" | "lens";

const CAMERA_PRESET_DEFAULTS: Record<
  CameraPresetId,
  {
    startScale: number;
    endScale: number;
    panX: number;
    panY: number;
    shakeAmplitude: number;
    shakeFrequency: number;
  }
> = {
  "static-locked": {
    startScale: 1.0,
    endScale: 1.0,
    panX: 0,
    panY: 0,
    shakeAmplitude: 0,
    shakeFrequency: 0,
  },
  "slow-push-in": {
    startScale: 1.0,
    endScale: 1.14,
    panX: 0,
    panY: -24,
    shakeAmplitude: 0,
    shakeFrequency: 0,
  },
  "focus-dive": {
    startScale: 1.0,
    endScale: 1.32,
    panX: 0,
    panY: -110,
    shakeAmplitude: 0,
    shakeFrequency: 0,
  },
  "parallax-2-5d": {
    startScale: 1.04,
    endScale: 1.16,
    panX: -64,
    panY: -28,
    shakeAmplitude: 0,
    shakeFrequency: 0,
  },
  "seismic-handheld": {
    startScale: 1.02,
    endScale: 1.18,
    panX: 0,
    panY: -18,
    shakeAmplitude: 7,
    shakeFrequency: 0.22,
  },
};

const PARALLAX_FACTORS: Record<ParallaxDepth, number> = {
  background: 0.2,
  midground: 0.55,
  foreground: 1.0,
  lens: 1.35,
};

export interface CameraRigProps {
  preset?: CameraPresetId;
  durationInFrames?: number;
  intensity?: number;
  focusOffset?: [number, number];
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Leaf-level virtual camera wrapper.
 * Uses CSS `scale`, `translate`, and `rotate` shorthands driven purely by `useCurrentFrame()`.
 */
export const CameraRig: React.FC<CameraRigProps> = ({
  preset = "slow-push-in",
  durationInFrames,
  intensity = 1,
  focusOffset = [0, 0],
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames: compositionDuration } = useVideoConfig();
  const totalFrames = durationInFrames ?? compositionDuration;
  const config = CAMERA_PRESET_DEFAULTS[preset];

  const startScale = 1 + (config.startScale - 1) * intensity;
  const targetScale =
    startScale + (config.endScale - config.startScale) * intensity;
  const targetPanX = (config.panX + focusOffset[0]) * intensity;
  const targetPanY = (config.panY + focusOffset[1]) * intensity;

  const currentScale = interpolate(
    frame,
    [0, totalFrames],
    [startScale, targetScale],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  const basePanX = interpolate(frame, [0, totalFrames], [0, targetPanX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const basePanY = interpolate(frame, [0, totalFrames], [0, targetPanY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const shakeX =
    config.shakeAmplitude > 0
      ? Math.sin(frame * config.shakeFrequency) *
        config.shakeAmplitude *
        intensity
      : 0;
  const shakeY =
    config.shakeAmplitude > 0
      ? Math.cos(frame * config.shakeFrequency * 1.37) *
        config.shakeAmplitude *
        0.75 *
        intensity
      : 0;
  const shakeRotateDeg =
    config.shakeAmplitude > 0
      ? Math.sin(frame * config.shakeFrequency * 0.7) * 0.45 * intensity
      : 0;

  return (
    <AbsoluteFill
      style={{
        scale: `${currentScale}`,
        translate: `${(basePanX + shakeX).toFixed(2)}px ${(basePanY + shakeY).toFixed(2)}px`,
        rotate: `${shakeRotateDeg.toFixed(2)}deg`,
        transformOrigin: "50% 50%",
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export interface ParallaxLayerProps {
  depth: ParallaxDepth;
  panX?: number;
  panY?: number;
  durationInFrames?: number;
  customFactor?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Multi-plane 2.5D parallax layer.
 * Moves background slower (0.2x), midground medium (0.55x), foreground 1.0x, lens 1.35x.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  depth,
  panX = -64,
  panY = -28,
  durationInFrames,
  customFactor,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames: compositionDuration } = useVideoConfig();
  const totalFrames = durationInFrames ?? compositionDuration;
  const factor = customFactor ?? PARALLAX_FACTORS[depth];

  const offsetX = interpolate(frame, [0, totalFrames], [0, panX * factor], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const offsetY = interpolate(frame, [0, totalFrames], [0, panY * factor], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        translate: `${offsetX.toFixed(2)}px ${offsetY.toFixed(2)}px`,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export interface MotionItemProps {
  preset?: Exclude<ObjectMotionPresetId, "puppet-sway">;
  index?: number;
  startFrame?: number;
  staggerFrames?: number;
  fromTranslateX?: number;
  fromTranslateY?: number;
  periodFrames?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Reusable object entrance & emphasis wrapper.
 * Supports `spring-pop`, `staggered-cascade`, `kinetic-whip`, and `pulse-ripple`.
 */
export const MotionItem: React.FC<MotionItemProps> = ({
  preset = "spring-pop",
  index = 0,
  startFrame = 0,
  staggerFrames = 16,
  fromTranslateX = -72,
  fromTranslateY,
  periodFrames = 75,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const itemStart = startFrame + index * staggerFrames;
  const localFrame = Math.max(0, frame - itemStart);
  const resolvedTranslateY =
    fromTranslateY ?? (preset === "staggered-cascade" ? 32 : 28);

  if (preset === "spring-pop") {
    const prog = spring({
      frame: localFrame,
      fps,
      config: { damping: 14, stiffness: 140, mass: 0.8 },
    });
    const scaleVal = interpolate(prog, [0, 1], [0.82, 1]);
    const translateY = interpolate(prog, [0, 1], [resolvedTranslateY, 0]);
    const opacity = interpolate(localFrame, [0, 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          opacity,
          scale: `${scaleVal}`,
          translate: `0px ${translateY.toFixed(2)}px`,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  if (preset === "staggered-cascade") {
    const opacity = interpolate(localFrame, [0, 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const translateY = interpolate(
      localFrame,
      [0, 24],
      [resolvedTranslateY, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.spring({ damping: 180 }),
      }
    );

    return (
      <div
        style={{
          opacity,
          translate: `0px ${translateY.toFixed(2)}px`,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  if (preset === "kinetic-whip") {
    const opacity = interpolate(localFrame, [0, 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const translateX = interpolate(localFrame, [0, 22], [fromTranslateX, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });

    return (
      <div
        style={{
          opacity,
          translate: `${translateX.toFixed(2)}px 0px`,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }

  // pulse-ripple breathing emphasis aligned with periodFrames
  const safePeriod = Math.max(1, periodFrames);
  const pulseScale =
    1 + Math.sin((localFrame * 2 * Math.PI) / safePeriod) * 0.035;
  return (
    <div
      style={{
        scale: `${pulseScale.toFixed(4)}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export interface PuppetMotionOptions {
  swaySpeed?: number;
  speed?: number;
  headAmplitudeDeg?: number;
  armAmplitudeDeg?: number;
  legAmplitudeDeg?: number;
  bobAmplitudePx?: number;
  breatheScale?: number;
  phaseOffset?: number;
}

export interface PuppetMotionPose {
  headRotate: string;
  leftArmRotate: string;
  rightArmRotate: string;
  leftLegRotate: string;
  rightLegRotate: string;
  bodyTranslate: string;
  bodyScale: string;
}

/**
 * Hook for multi-joint 2D character rigs (`puppet-sway`).
 * Returns CSS shorthand strings (`rotate`, `translate`, `scale`) for head, limbs, and torso.
 */
export const usePuppetMotion = (
  options: PuppetMotionOptions = {}
): PuppetMotionPose => {
  const frame = useCurrentFrame();
  const {
    swaySpeed,
    speed,
    headAmplitudeDeg = 4.5,
    armAmplitudeDeg = 8.0,
    legAmplitudeDeg = 5.0,
    bobAmplitudePx = 3.5,
    breatheScale = 0.025,
    phaseOffset = 0,
  } = options;
  const resolvedSpeed = swaySpeed ?? speed ?? 0.09;

  const t = frame * resolvedSpeed + phaseOffset;
  const headDeg = Math.sin(t) * headAmplitudeDeg;
  const leftArmDeg = Math.sin(t * 1.15 + 0.8) * armAmplitudeDeg;
  const rightArmDeg = Math.cos(t * 1.15 + 0.4) * armAmplitudeDeg;
  const leftLegDeg = Math.sin(t * 0.95) * legAmplitudeDeg;
  const rightLegDeg = -Math.sin(t * 0.95) * legAmplitudeDeg;
  const bobY = Math.sin(t * 1.4) * bobAmplitudePx;
  const scaleY = 1 + Math.sin(t * 0.85) * breatheScale;

  return {
    headRotate: `${headDeg.toFixed(2)}deg`,
    leftArmRotate: `${leftArmDeg.toFixed(2)}deg`,
    rightArmRotate: `${rightArmDeg.toFixed(2)}deg`,
    leftLegRotate: `${leftLegDeg.toFixed(2)}deg`,
    rightLegRotate: `${rightLegDeg.toFixed(2)}deg`,
    bodyTranslate: `0px ${bobY.toFixed(2)}px`,
    bodyScale: `1 ${scaleY.toFixed(4)}`,
  };
};

export interface PulseRippleSVGProps {
  cx: number;
  cy: number;
  color?: string;
  periodFrames?: number;
  minRadius?: number;
  maxRadius?: number;
  maxOpacity?: number;
  strokeWidth?: number;
}

/**
 * Periodic concentric SVG shockwave/glow ripple (`pulse-ripple`).
 */
export const PulseRippleSVG: React.FC<PulseRippleSVGProps> = ({
  cx,
  cy,
  color = "#E9C46A",
  periodFrames = 75,
  minRadius = 24,
  maxRadius = 130,
  maxOpacity = 0.78,
  strokeWidth = 3.5,
}) => {
  const frame = useCurrentFrame();
  const safePeriod = Math.max(3, periodFrames);
  const peakFrame = Math.max(
    1,
    Math.min(14, Math.floor((safePeriod - 1) * 0.2))
  );
  const endFrame = Math.max(peakFrame + 1, safePeriod - 1);

  const primaryPhase = frame % safePeriod;
  const secondaryPhase = (frame + Math.floor(safePeriod / 2)) % safePeriod;

  const r1 = interpolate(primaryPhase, [0, endFrame], [minRadius, maxRadius], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const op1 = interpolate(
    primaryPhase,
    [0, peakFrame, endFrame],
    [0, maxOpacity, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const r2 = interpolate(
    secondaryPhase,
    [0, endFrame],
    [minRadius, maxRadius],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const op2 = interpolate(
    secondaryPhase,
    [0, peakFrame, endFrame],
    [0, maxOpacity * 0.7, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r1}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        opacity={op1}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r2}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth * 0.75}
        opacity={op2}
      />
    </g>
  );
};
