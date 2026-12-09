/*
 * Clip C2's two frames (ticket 81b), from a blockout of the garden wedding: storyboard shot 12, "The aisle".
 * `C2Start`: from behind the last row of seated guests, down the blush aisle to the flower arch, the couple partway
 * down it; `C2End`: six seconds on (the clip plays it in four, the couple walking briskly), the camera pushed in a little, the couple at the arch and the guests rising.
 * Ticket 80a grows the blockout into the full world and frames the whole of shot 12 around these.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { HUE } from "../festa/kit";
import { useAssets } from "../festa/materials";
import { LOOK, useWorld, World, type Look } from "../festa/World";
import { c2 } from "./cameras";
import { Figures } from "./Figures";
import { Garden } from "./Garden";
import { GardenContext, makeGarden } from "./kit";
import { COUPLE_GAP, GROUND, SEATS, WALK } from "./layout";
import { couple, guests } from "./people";

/** The look recipe at golden hour: the sun lights the scene, so bloom only on the bulbs and the sun's glints. */
const GOLDEN_LOOK: Look = { ...LOOK, exposure: 0.85, bloom: 0.45, bloomThreshold: 3, bokeh: 0.8, focusRange: 1.2, lift: false };

/**
 * When the guests start to stand (world seconds: the couple set off at 0 and reach the arch at about 14.2), so the
 * end frame catches the room mid-rise.
 */
const RISE_AT = 13.1;
/** The two frames: world time, and the camera's place in its push. */
const FRAMES = { start: { t: 8, u: 0 }, end: { t: 14, u: 1 } };

function Camera({ u, focus }: { u: number; focus: THREE.Vector3 }) {
  const { camera } = useThree();
  useWorld(() => {
    const key = c2(u);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...key.position);
    cam.lookAt(...key.target);
    cam.fov = key.fov;
    cam.updateProjectionMatrix();
    focus.set(...key.target);
  });
  return null;
}

function Scene({ t, u, frame }: { t: number; u: number; frame: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const world = useMemo(() => (assets ? makeGarden(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const people = useMemo(() => [...couple(WALK, COUPLE_GAP, GROUND), ...guests(SEATS, WALK, RISE_AT, GROUND, 151)], []);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {world && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 38, near: 0.3, far: 600 }}>
          <GardenContext.Provider value={world}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={GOLDEN_LOOK}>
              <Camera u={u} focus={focus} />
              <Garden />
              <Figures people={people} />
            </World>
          </GardenContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

export const C2Start = () => <Scene t={FRAMES.start.t} u={FRAMES.start.u} frame={0} />;
export const C2End = () => <Scene t={FRAMES.end.t} u={FRAMES.end.u} frame={120} />;
