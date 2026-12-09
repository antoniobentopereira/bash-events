/*
 * Ticket 78's look test (7.5 s): the realistic festa, judged by Antonio against real photos of a festa de 15
 * before any other world is built. Three passages, each on its storyboard shot's camera move, compressed:
 *   0 to 3 s, shot 4: the red line draws the hall in wireframe and the wipe turns it into the realistic room;
 *   3 to 5.4 s, shot 5: the room alive at a guest's eye height by the bar, rising to the high three-quarter view;
 *   5.4 to 7.5 s, shot 20: the beams swing onto the cake and the sparklers light (6.2 s).
 * The cuts between passages are the test's, not the film's (the film hands over without hard breaks).
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { BAR } from "../beats";
import { shot20, shot4, shot5, type CameraKey } from "./cameras";
import { Guests } from "./Guests";
import { Hall } from "./Hall";
import { FestaContext, HUE, makeFesta } from "./kit";
import { crowdSpec } from "./layout";
import { Lights } from "./Lights";
import { useAssets } from "./materials";
import type { RevealTiming } from "./reveal";
import { Sparklers } from "./Sparklers";
import { Wireframe } from "./Wireframe";
import { useWorld, World } from "./World";

export const LOOK_TEST_SECONDS = 7.5;
/** Where each passage starts, and its camera move. */
const PASSAGES: [number, (u: number) => CameraKey][] = [
  [0, shot4],
  [3, shot5],
  [5.4, shot20],
];
const CAKE_AT = 6.2;
const REVEAL: RevealTiming = { drawFrom: 0.05, perPart: 0.28, parts: 4, wipeFrom: 1.05, wipeFor: BAR };

/** The passage a frame belongs to (by the frame's own time, so motion blur never smears across a cut). */
const passageOf = (t: number) => PASSAGES.reduce((k, [start], i) => (t >= start ? i : k), 0);

function Camera({ frameT, focus }: { frameT: number; focus: THREE.Vector3 }) {
  const { camera } = useThree();
  const now = useRef(frameT);
  now.current = frameT;
  useWorld((t) => {
    const i = passageOf(now.current);
    const start = PASSAGES[i][0];
    const end = PASSAGES[i + 1]?.[0] ?? LOOK_TEST_SECONDS;
    const key = PASSAGES[i][1]((t - start) / (end - start));
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...key.position);
    cam.lookAt(...key.target);
    cam.fov = key.fov;
    cam.updateProjectionMatrix();
    focus.set(...key.target);
  });
  return null;
}

export const LookTest = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const festa = useMemo(() => (assets ? makeFesta(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const spec = useMemo(() => crowdSpec(CAKE_AT), []);
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {festa && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 35, near: 0.1, far: 300 }}>
          <FestaContext.Provider value={festa}>
            <World t={t} frame={frame} fps={fps} focus={focus}>
              <Camera frameT={t} focus={focus} />
              <Lights cakeAt={CAKE_AT} />
              <Hall />
              <Guests spec={spec} />
              <Sparklers cakeAt={CAKE_AT} />
              <Wireframe timing={REVEAL} />
            </World>
          </FestaContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
};
