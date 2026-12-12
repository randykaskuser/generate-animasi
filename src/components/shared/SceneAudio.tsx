import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";

export type BgmPreset = "dedaun_hangat" | "timeforge_epik";

export interface BackgroundBgmProps {
  preset: BgmPreset;
  durationInFrames: number;
  /** Default calibrated subtle volume so BGM supports narration clearly without drowning it. */
  volume?: number;
}

const BGM_PATHS: Record<BgmPreset, string> = {
  dedaun_hangat: "audio/bgm_dedaun_hangat.wav",
  timeforge_epik: "audio/bgm_timeforge_epik.wav",
};

/**
 * Reusable Background Music (BGM) layer for both Dedaun and TimeForge explainers.
 * Automatically loops cleanly with smooth fade-in and fade-out under voiceover.
 */
export const BackgroundBgm: React.FC<BackgroundBgmProps> = ({
  preset,
  durationInFrames,
  volume = preset === "dedaun_hangat" ? 0.14 : 0.16,
}) => {
  const safeEndFadeStart = Math.max(25, durationInFrames - 30);
  return (
    <Audio
      src={staticFile(BGM_PATHS[preset])}
      loop
      loopVolumeCurveBehavior="extend"
      volume={(f) =>
        interpolate(f, [0, 20, safeEndFadeStart, durationInFrames], [0, volume, volume, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

export type VehicleSfxKind = "car_pass" | "motorcycle" | "horn";

export interface VehicleSfxCueProps {
  /** Frame when the vehicle passes or approaches in the composition timeline. */
  from: number;
  durationInFrames?: number;
  kind?: VehicleSfxKind;
  volume?: number;
}

const VEHICLE_SFX_PATHS: Record<VehicleSfxKind, string> = {
  car_pass: "audio/sfx_kendaraan_lewat.wav",
  motorcycle: "audio/sfx_motor_lewat.wav",
  horn: "audio/klakson_motor.wav",
};

/**
 * Plays vehicle SFX wrapped cleanly inside `<Sequence>` per AGENTS.md rule 5.
 */
export const VehicleSfxCue: React.FC<VehicleSfxCueProps> = ({
  from,
  durationInFrames = 84,
  kind = "car_pass",
  volume = kind === "horn" ? 0.36 : 0.42,
}) => (
  <Sequence from={from} durationInFrames={durationInFrames}>
    <Audio src={staticFile(VEHICLE_SFX_PATHS[kind])} volume={volume} />
  </Sequence>
);

export type SceneSfxKind = "earthquake" | "construction" | "stamp" | "rain";

export interface SceneSfxCueProps {
  from: number;
  durationInFrames?: number;
  sfx: SceneSfxKind;
  volume?: number;
}

const SCENE_SFX_PATHS: Record<SceneSfxKind, string> = {
  earthquake: "audio/sfx_gempa_runtuh.wav",
  construction: "audio/sfx_konstruksi_palu.wav",
  stamp: "audio/sfx_stempel_notif.wav",
  rain: "audio/sfx_hujan_rintik.wav",
};

/**
 * Plays environmental or structural simulation SFX (e.g., earthquake rumble, hammering, rain, stamp)
 * safely inside `<Sequence from={from}>` so sound cues stay synchronized and unclipped.
 */
export const SceneSfxCue: React.FC<SceneSfxCueProps> = ({
  from,
  durationInFrames = 105,
  sfx,
  volume = sfx === "rain" ? 0.25 : 0.48,
}) => (
  <Sequence from={from} durationInFrames={durationInFrames}>
    <Audio src={staticFile(SCENE_SFX_PATHS[sfx])} volume={volume} />
  </Sequence>
);
