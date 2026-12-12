import React from "react";
import { useCurrentFrame } from "remotion";
import spec from "../../.motion/production-spec.json";
import type { GlowLight, LightBeat, MoodKey, RayLight } from "../components/Cinema";
import { Motes, type DepthKey } from "../components/DepthStage";
import { GROUND_Y, Label, Person } from "../art/Kit";
import {
  BUTON,
  CoastSea,
  CoastSky,
  Cross,
  FortHill,
  FrontGrass,
  MapBoard,
  Pin,
  Ridge,
  Stage,
  StudyFloor,
  StudyFront,
  StudyOutside,
  StudyWall,
  TitleCard,
} from "../art/World";
import { themeAt } from "../theme";
import { pop, ramp, sceneClock } from "../timing";

type SpecScene = (typeof spec.scenes)[number] & {
  anchor: { x: number; y: number };
  lighting: { mood: MoodKey[]; lights?: GlowLight[]; rays?: RayLight[]; beats?: LightBeat[] };
  drift?: number;
  impacts?: number[];
};
const scene = (id: string) => spec.scenes.find((s) => s.id === id) as unknown as SpecScene;
const stageProps = (id: string) => {
  const s = scene(id);
  return {
    keys: s.cameraKeys as DepthKey[],
    anchor: s.anchor,
    mood: s.lighting.mood,
    lights: s.lighting.lights,
    rays: s.lighting.rays,
    beats: s.lighting.beats,
    drift: s.drift,
    impacts: s.impacts,
  };
};

const breathe = (frame: number) => Math.sin(frame / 20) * 2;

/** S01 "Bukan di Eropa atau Tiongkok." Kamu shakes the head, points at EROPA, then TIONGKOK; both get stamped out. */
export const S01_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const c = sceneClock("S01_Hook");
  const t = themeAt(frame + c.start);
  const eropa = pop(frame, c.word("eropa") - 3);
  const china = pop(frame, c.word("tiongkok") - 3);
  const crossA = ramp(frame, c.word("tiongkok") + 10, 10);
  const crossB = ramp(frame, c.word("tiongkok") + 18, 10);
  const shake = frame < 14 ? Math.sin(frame / 1.6) * 12 : 0;
  const toLeft = ramp(frame, c.word("eropa") - 4, 8) * (1 - ramp(frame, c.word("tiongkok") - 6, 8));
  const toRight = ramp(frame, c.word("tiongkok") - 6, 8) * (1 - ramp(frame, c.word("tiongkok") + 22, 12));
  const shrug = ramp(frame, c.word("tiongkok") + 26, 10);
  return (
    <Stage
      {...stageProps("S01_Hook")}
      planes={[
        { k: 8, node: <StudyOutside t={t} /> },
        { k: 1.25, node: <StudyWall t={t} /> },
        {
          k: 1,
          node: (
            <StudyFloor t={t} frame={frame}>
              <Motes x={60} y={520} w={600} h={600} count={26} />
              <Person
                t={t}
                x={600}
                shirt={t.shirtA}
                facing={toLeft > 0.5 ? -1 : 1}
                armR={(toLeft + toRight) * 150 - shrug * 40}
                armL={-shrug * 40}
                turn={shake - (toLeft + toRight) * 6}
                lean={(toLeft + toRight) * 4}
                bob={breathe(frame) + shrug * 6}
              />
              <Label t={t} x={430} y={540} text="EROPA" pop={eropa} fill={t.bubble} color={t.outline} size={64} rotate={-4} />
              <Cross t={t} x={430} y={570} draw={crossA} size={150} />
              <Label t={t} x={800} y={540} text="TIONGKOK" pop={china} fill={t.bubble} color={t.outline} size={64} rotate={3} />
              <Cross t={t} x={800} y={570} draw={crossB} size={170} />
            </StudyFloor>
          ),
        },
        { k: 0.62, blur: 3, node: <StudyFront t={t} /> },
      ]}
    />
  );
};

/** S02 "Benteng terluas versi rekor MURI justru berdiri di Indonesia." Kamu walks to the wall map; REKOR MURI pops; a pin drops on Buton. */
export const S02_Rekor: React.FC = () => {
  const frame = useCurrentFrame();
  const c = sceneClock("S02_Rekor");
  const t = themeAt(frame + c.start);
  const walkOn = ramp(frame, c.word("benteng") - 4, 4) * (1 - ramp(frame, c.word("rekor") + 4, 4));
  const x = 600 + ramp(frame, c.word("benteng") - 4, 44) * 420;
  const point = ramp(frame, c.word("berdiri") - 6, 10);
  const muri = pop(frame, c.word("muri") - 4) * (1 - ramp(frame, c.word("indonesia") - 4, 8));
  const pin = pop(frame, c.word("indonesia") - 2);
  const glow = ramp(frame, c.word("indonesia") + 6, 12);
  const map = { x: 1080, y: 630 };
  return (
    <Stage
      {...stageProps("S02_Rekor")}
      planes={[
        { k: 8, node: <StudyOutside t={t} /> },
        {
          k: 1.25,
          node: (
            <StudyWall t={t}>
              <MapBoard t={t} x={map.x} y={map.y} glow={glow} />
              <Pin t={t} x={map.x + BUTON.x} y={map.y + BUTON.y} drop={pin} />
              <Label t={t} x={map.x + BUTON.x} y={map.y + BUTON.y + 70} text="BUTON" pop={pop(frame, c.word("indonesia") + 8)} size={30} />
            </StudyWall>
          ),
        },
        {
          k: 1,
          node: (
            <StudyFloor t={t} frame={frame + c.start}>
              <Motes x={60} y={520} w={600} h={600} count={26} />
              <Person
                t={t}
                x={x}
                shirt={t.shirtA}
                facing={1}
                walk={walkOn > 0 ? frame / 2.2 : 0}
                armR={point * 165}
                armL={-point * 10}
                turn={-point * 12}
                lean={-point * 3}
                bob={breathe(frame)}
              />
              <TitleCard t={t} x={1000} y={250} lines={["REKOR MURI"]} pop={muri} size={70} />
            </StudyFloor>
          ),
        },
        { k: 0.62, blur: 3, node: <StudyFront t={t} /> },
      ]}
    />
  );
};

/** S03 "Inilah Benteng Keraton Buton di Kota Baubau." Pull back from Kamu to the whole fortress; Kamu presents it. */
export const S03_Benteng: React.FC = () => {
  const frame = useCurrentFrame();
  const c = sceneClock("S03_Benteng");
  const t = themeAt(frame + c.start);
  const f = frame + c.start;
  const present = ramp(frame, c.word("inilah") - 4, 14);
  return (
    <Stage
      {...stageProps("S03_Benteng")}
      planes={[
        { k: 30, node: <CoastSky t={t} /> },
        { k: 5, node: <CoastSea t={t} frame={f} /> },
        { k: 1.6, node: <FortHill t={t} frame={f} x0={380} x1={1460} y={520} /> },
        {
          k: 1,
          node: (
            <Ridge t={t}>
              <Person
                t={t}
                x={380}
                y={GROUND_Y + 40}
                shirt={t.shirtA}
                facing={1}
                armR={present * 150 + Math.sin(frame / 10) * 4 * present}
                armL={present * 20}
                turn={-present * 14}
                lean={-present * 3}
                bob={breathe(frame)}
              />
              <Label t={t} x={900} y={300} text="KERATON BUTON" pop={pop(frame, c.word("keraton") - 2)} size={52} rotate={-3} />
              <Label t={t} x={900} y={410} text="BAUBAU · SULTRA" pop={pop(frame, c.word("baubau") - 4)} fill={t.bubble} color={t.outline} size={40} rotate={2} />
            </Ridge>
          ),
        },
        { k: 0.6, blur: 3, node: <FrontGrass t={t} from={-600} to={2200} /> },
      ]}
    />
  );
};

/** S04 "Kelilingnya hampir tiga kilometer, dengan dua belas gerbang dan enam belas bastion." Kamu walks the wall; the numbers become props. */
export const S04_Angka: React.FC = () => {
  const frame = useCurrentFrame();
  const c = sceneClock("S04_Angka");
  const t = themeAt(frame + c.start);
  const f = frame + c.start;
  const stop = c.word("bastion") + 6;
  const walking = frame < stop;
  const x = 300 + Math.min(frame, stop) * 9.2;
  const ruler = ramp(frame, c.word("kelilingnya") - 2, 34);
  const gates = ramp(frame, c.word("gerbang") - 4, 8);
  const bastions = ramp(frame, c.word("bastion") - 4, 8);
  const proud = ramp(frame, stop, 12);
  return (
    <Stage
      {...stageProps("S04_Angka")}
      planes={[
        { k: 30, node: <CoastSky t={t} /> },
        { k: 5, node: <CoastSea t={t} frame={f} /> },
        { k: 1.35, node: <FortHill t={t} frame={f} x0={-200} x1={2600} y={480} gates={gates} bastions={bastions} /> },
        {
          k: 1,
          node: (
            <Ridge t={t}>
              {ruler > 0 && (
                <g>
                  <path d={`M 120 430 H ${120 + ruler * 2160}`} stroke={t.outline} strokeWidth={22} strokeLinecap="round" />
                  <path d={`M 120 430 H ${120 + ruler * 2160}`} stroke={t.accent} strokeWidth={12} strokeLinecap="round" strokeDasharray="40 24" />
                  <circle cx={120 + ruler * 2160} cy={430} r={20} fill={t.accent} stroke={t.outline} strokeWidth={5} />
                </g>
              )}
              <Label t={t} x={980} y={330} text="± 2,7 KM KELILING" pop={pop(frame, c.word("kilometer") - 2)} size={50} rotate={-3} />
              <Label t={t} x={1120} y={250} text="12 GERBANG" pop={pop(frame, c.word("gerbang") - 2)} fill={t.accent2} color={t.outline} size={52} rotate={3} />
              <Label t={t} x={1440} y={360} text="16 BASTION" pop={pop(frame, c.word("bastion") - 2)} fill={t.accent2} color={t.outline} size={52} rotate={-2} />
              <Person
                t={t}
                x={x}
                y={GROUND_Y + 40}
                shirt={t.shirtA}
                facing={1}
                walk={walking ? frame / 2.2 : 0}
                armR={walking ? 0 : -proud * 40}
                armL={walking ? 0 : -proud * 40}
                turn={-proud * 16}
                lean={-proud * 3}
                bob={breathe(frame) + proud * 4}
              />
            </Ridge>
          ),
        },
        { k: 0.6, blur: 3, node: <FrontGrass t={t} from={-600} to={3000} /> },
      ]}
    />
  );
};
