import React from "react";
import { Layer, ShotKey } from "../components/Camera";
import { Ground, Hills, LampPost, Sky, Warung } from "../art/Scenery";
import { LightState } from "../theme";

export const FAR_HORIZON = 960;

/** Far plane behind the front-facing car. */
export const CarBackdrop: React.FC<{ light: LightState; keys: ShotKey[]; id: string; onRoad?: boolean }> = ({ light, keys, id, onRoad = false }) => (
  <Layer keys={keys} depth={0.35}>
    <Sky light={light} horizon={FAR_HORIZON} id={id} />
    <Hills light={light} horizon={FAR_HORIZON} />
    {onRoad ? null : <Warung light={light} x={910} y={FAR_HORIZON} scale={0.9} />}
    <LampPost light={light} x={90} y={FAR_HORIZON} scale={1.1} />
    <Ground light={light} y={FAR_HORIZON} />
  </Layer>
);
