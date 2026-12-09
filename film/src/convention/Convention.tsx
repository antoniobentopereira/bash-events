/*
 * The convention (ticket 81a, grown from 82b's blockout of the main hall): the realistic world the film's shots 16
 * to 18 place and animate. `Convention` is the scene inside a <World>: the hall, its stage and floor, everyone in
 * it, the light, and (given a reveal's timing) the red line's wireframe and the wipe. The world's own clock is the
 * `t` the World is given: 0 is clip C3's start frame (layout.ts's TIMES), where the beams start their sweep.
 *
 * `C3Start` and `C3End` keep clip C3's two camera framings and moments, but now render the grown world (the seated
 * audience, the panel, the dressed stage): the frames the clip was actually made from are the PNGs already in
 * `film/public/clips/frames/` (running `stills:c3` again would overwrite them with this world).
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { toFrame } from "../beats";
import type { CameraKey } from "../festa/cameras";
import { HUE } from "../festa/kit";
import { useAssets } from "../festa/materials";
import type { RevealTiming } from "../festa/reveal";
import { LOOK, useWorld, World, type Look } from "../festa/World";
import { SWEEP_FOR } from "./audience";
import { c3 } from "./cameras";
import { ARTIST_SPOTS, BOOTH_STAFF, CAFE_CHAIRS, Expo, KIOSK_STAFF, PODS, STAR_SPOT } from "./Expo";
import { Figures } from "./Figures";
import { Hall } from "./Hall";
import { ConventionContext, makeConvention } from "./kit";
import { BROWSE, DECK, FLOOR, FLOWS, FOOD_TABLES, PANEL, QUEUE, SEATING, TIMES } from "./layout";
import { Lights } from "./Lights";
import { audience, browsers, panel, sitters, staff, streams } from "./people";
import { seats } from "./plan";
import { Wire } from "./Wire";

/**
 * The look recipe at night, as the festa's, without the lift (the hall's own darks stay dark, and the night blue
 * outside the hall would fog every frame of the pull back).
 */
export const CONVENTION_LOOK: Look = { ...LOOK, lift: false };

/** Everyone at the convention. */
function everyone() {
  const seated = audience(seats(SEATING), FLOOR, 181);
  const onStage = panel(PANEL, DECK.top);
  const walking = streams(FLOWS, FLOOR);
  // A check-in host behind every other pod (on its inner side), facing the gate.
  const podStaff = PODS.filter((_, i) => i % 2 === 0).map((p) => ({ x: p.x - Math.cos(p.facing) * 0.7, y: p.y - Math.sin(p.facing) * 0.7, facing: p.facing }));
  const keepClear = [...FOOD_TABLES.map((t) => ({ ...t, r: 1.6 })), ...PODS.map((p) => ({ ...p, r: 0.8 }))];
  const browsing = browsers({ count: 900, seed: 812, mingle: BROWSE, keepClear, queue: QUEUE }, FLOOR);
  const working = [...staff(BOOTH_STAFF, FLOOR, 31), ...staff(KIOSK_STAFF, FLOOR, 47, "#f2efe9"), ...staff(podStaff, FLOOR, 53, "#a84a3c")];
  // The artists at their tables (all but a few), and people eating at about two seats in three.
  const artists = sitters([...ARTIST_SPOTS.filter((_, i) => i % 7 !== 3), STAR_SPOT], FLOOR, 61, "lean");
  const diners = sitters(CAFE_CHAIRS.filter((_, i) => (i * 7) % 3 !== 0), FLOOR, 71, "talk");
  return [...seated, ...onStage, ...walking, ...browsing, ...working, ...artists, ...diners];
}

/** The convention inside a <World>: give `reveal` to draw it in wireframe first and wipe it real. */
export function Convention({ reveal }: { reveal?: RevealTiming }) {
  const people = useMemo(everyone, []);
  return (
    <>
      <Lights />
      <Hall />
      <Expo />
      <Figures people={people} />
      {reveal && <Wire timing={reveal} />}
    </>
  );
}


/** Drives the camera from `camera` (a function of world time) at every sample, focusing on its target. */
export function ConventionCamera({ camera: key, focus }: { camera: (t: number) => CameraKey; focus: THREE.Vector3 }) {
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

/** The convention on a canvas: world time `t`, the camera as a function of world time, an optional reveal. */
export function ConventionCanvas({ t, frame, camera, reveal }: { t: number; frame: number; camera: (t: number) => CameraKey; reveal?: RevealTiming }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const world = useMemo(() => (assets ? makeConvention(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {world && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 38, near: 0.5, far: 900 }}>
          <ConventionContext.Provider value={world}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={CONVENTION_LOOK}>
              <ConventionCamera camera={camera} focus={focus} />
              <Convention reveal={reveal} />
            </World>
          </ConventionContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

/** C3's start frame: the beams at one side of their sweep. */
export const C3Start = () => <ConventionCanvas t={TIMES.c3Start} frame={0} camera={() => c3(0)} />;
/** C3's end frame, 3.5 s on: the camera a little further forward, the beams swung across to the other side. */
export const C3End = () => <ConventionCanvas t={TIMES.c3Start + SWEEP_FOR} frame={toFrame(SWEEP_FOR)} camera={() => c3(1)} />;
