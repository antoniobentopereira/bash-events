/*
 * Ticket 78's look test (7.5 s): the realistic festa, judged by Antonio against real photos of a festa de 15
 * before any other world is built. Three passages, each on its storyboard shot's camera move, compressed:
 *   0 to 3 s, shot 4: the red line draws the hall in wireframe and the wipe turns it into the realistic room;
 *   3 to 5.4 s, shot 5: the room alive at a guest's eye height by the bar, rising to the high three-quarter view;
 *   5.4 to 7.5 s, shot 20: the beams swing onto the cake and the sparklers light (6.2 s).
 * The cuts between passages are the test's, not the film's (the film hands over without hard breaks).
 * `C5Start` and `C5End` are ticket 79e's real clip's two frames (stills): the dance floor from a high corner, the
 * party in full swing well before the cake (the beams still sweeping), 3.5 s apart on the same small drift.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { BAR, FPS } from "../beats";
import { c5, shot20, shot4, shot5, type CameraKey } from "./cameras";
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
/** Where each passage starts, and its camera move; the last runs to `end`. */
type Passages = { starts: [number, (u: number) => CameraKey][]; end: number };
const PASSAGES: Passages = {
  starts: [
    [0, shot4],
    [3, shot5],
    [5.4, shot20],
  ],
  end: LOOK_TEST_SECONDS,
};
const CAKE_AT = 6.2;
const REVEAL: RevealTiming = { drawFrom: 0.05, perPart: 0.28, parts: 4, wipeFrom: 1.05, wipeFor: BAR };

/** The passage a frame belongs to (by the frame's own time, so motion blur never smears across a cut). */
const passageOf = (p: Passages, t: number) => p.starts.reduce((k, [start], i) => (t >= start ? i : k), 0);

function Camera({ frameT, focus, passages }: { frameT: number; focus: THREE.Vector3; passages: Passages }) {
  const { camera } = useThree();
  const now = useRef(frameT);
  now.current = frameT;
  useWorld((t) => {
    const i = passageOf(passages, now.current);
    const start = passages.starts[i][0];
    const end = passages.starts[i + 1]?.[0] ?? passages.end;
    const key = passages.starts[i][1]((t - start) / (end - start));
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...key.position);
    cam.lookAt(...key.target);
    cam.fov = key.fov;
    cam.updateProjectionMatrix();
    focus.set(...key.target);
  });
  return null;
}

/** The festa at time `t` (seconds), on its passages' camera moves, the sparklers lighting at `cakeAt`. */
function Scene({ passages, cakeAt, t, frame }: { passages: Passages; cakeAt: number; t: number; frame: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const festa = useMemo(() => (assets ? makeFesta(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const spec = useMemo(() => crowdSpec(cakeAt), [cakeAt]);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {festa && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 35, near: 0.1, far: 300 }}>
          <FestaContext.Provider value={festa}>
            <World t={t} frame={frame} fps={fps} focus={focus}>
              <Camera frameT={t} focus={focus} passages={passages} />
              <Lights cakeAt={cakeAt} />
              <Hall />
              <Guests spec={spec} />
              <Sparklers cakeAt={cakeAt} />
              <Wireframe timing={REVEAL} />
            </World>
          </FestaContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

export const LookTest = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Scene passages={PASSAGES} cakeAt={CAKE_AT} t={frame / fps} frame={frame} />;
};

/**
 * C5's two frames: the party at 8 s and 11.5 s (everyone in, the floor full, the beams sweeping; the reveal long
 * done), on `c5`'s drift across those 3.5 s. The cake stays far off, so nobody turns to it.
 */
const C5_FROM = 8;
const C5_FOR = 3.5;
const C5_PASSAGES: Passages = { starts: [[C5_FROM, c5]], end: C5_FROM + C5_FOR };
const C5_CAKE_AT = 600;
export const C5Start = () => <Scene passages={C5_PASSAGES} cakeAt={C5_CAKE_AT} t={C5_FROM} frame={Math.round(C5_FROM * FPS)} />;
export const C5End = () => <Scene passages={C5_PASSAGES} cakeAt={C5_CAKE_AT} t={C5_FROM + C5_FOR} frame={Math.round((C5_FROM + C5_FOR) * FPS)} />;
