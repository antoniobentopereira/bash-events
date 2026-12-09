/*
 * The garden wedding (ticket 80a, grown from 81b's blockout): the realistic world the film's shots 11 and 12 place
 * and animate. `Wedding` is the scene inside a <World>: the garden at golden hour, everyone in it, and (given a
 * reveal's timing) the red line's wireframe and the wipe. The world's own clock is the `t` the World is given:
 * the couple set off down the aisle at 0 (layout.ts's TIMES).
 *
 * `C2Start` and `C2End` are clip C2's two frames (81b, storyboard shot 12, "The aisle"): from behind the last row
 * of seated guests, down the blush aisle to the flower arch, the couple partway down it; then six seconds on, the
 * camera pushed in a little, the couple near the arch and the guests rising. The clip was made from them, so they
 * stay as they are: shot 12 lands on `C2Start`'s framing at the cut.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import type { CameraKey } from "../festa/cameras";
import { HUE } from "../festa/kit";
import { useAssets } from "../festa/materials";
import type { RevealTiming } from "../festa/reveal";
import { LOOK, useWorld, World, type Look } from "../festa/World";
import { c2 } from "./cameras";
import { Figures } from "./Figures";
import { Garden } from "./Garden";
import { GardenContext, makeGarden } from "./kit";
import { COUPLE_GAP, GROUND, LATE, OFFICIANT, SEATS, TIMES, WALK } from "./layout";
import { bartenders, couple, guests, officiant, waiters } from "./people";
import { Wire } from "./Wire";

/** The look recipe at golden hour: the sun lights the scene, so bloom only on the bulbs and the sun's glints. */
export const GOLDEN_LOOK: Look = { ...LOOK, exposure: 0.85, bloom: 0.45, bloomThreshold: 3, bokeh: 0.8, focusRange: 1.2, lift: false };

/** The caterers' way: out of the marquee, round the long tables' far end, up the lane between the second and third tables. */
const WAITER_PATH: [number, number][] = [
  [24, 12],
  [31.4, 16.5],
  [31.4, 26],
  [21.5, 26],
];
/** Behind the bar, facing the garden. */
const BARTENDERS = [
  { x: 7, y: 31.9, facing: -Math.PI / 2 },
  { x: 10.2, y: 31.9, facing: -Math.PI / 2 },
];

/** Everyone at the wedding: the couple first (Figures dresses the first figure, the bride). */
function everyone() {
  return [
    ...couple(WALK, COUPLE_GAP, GROUND),
    ...guests(SEATS, WALK, TIMES.rise, GROUND, 151, 0.92, LATE),
    officiant(OFFICIANT.x, OFFICIANT.y, WALK, GROUND),
    ...waiters(WAITER_PATH, 4, GROUND),
    ...bartenders(BARTENDERS, GROUND),
  ];
}

/** The garden wedding inside a <World>: give `reveal` to draw it in wireframe first and wipe it real. */
export function Wedding({ reveal }: { reveal?: RevealTiming }) {
  const people = useMemo(everyone, []);
  return (
    <>
      <Garden />
      <Figures people={people} />
      {reveal && <Wire timing={reveal} />}
    </>
  );
}

/** Drives the camera from `camera` at the World's every sample (motion blur included), focusing on its target. */
export function WeddingCamera({ camera: key, focus }: { camera: (t: number) => CameraKey; focus: THREE.Vector3 }) {
  const { camera } = useThree();
  useWorld((t) => {
    const k = key(t);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...k.position);
    cam.lookAt(...k.target);
    cam.fov = k.fov;
    cam.updateProjectionMatrix();
    focus.set(...k.target);
  });
  return null;
}

/** The wedding on a canvas: world time `t`, the camera as a function of world time, an optional reveal. */
export function WeddingCanvas({ t, frame, camera, reveal }: { t: number; frame: number; camera: (t: number) => CameraKey; reveal?: RevealTiming }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const world = useMemo(() => (assets ? makeGarden(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {world && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 38, near: 0.3, far: 600 }}>
          <GardenContext.Provider value={world}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={GOLDEN_LOOK}>
              <WeddingCamera camera={camera} focus={focus} />
              <Wedding reveal={reveal} />
            </World>
          </GardenContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

export const C2Start = () => <WeddingCanvas t={TIMES.c2Start} frame={0} camera={() => c2(0)} />;
export const C2End = () => <WeddingCanvas t={TIMES.c2End} frame={120} camera={() => c2(1)} />;
