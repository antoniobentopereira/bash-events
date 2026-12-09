/*
 * Ticket 82b's blockout of the convention's main hall, for clip C3 (shot 18, "Run."): `C3Start` and `C3End` are
 * the real clip's two frames (stills), high at the back of the hall over the audience onto the stage, 3.5 s
 * apart on the same small push forward; the moving heads sweep across the audience between them. Ticket 81a
 * grows this into the full convention world.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { FPS } from "../beats";
import type { CameraKey } from "../festa/cameras";
import { useAssets } from "../festa/materials";
import { useWorld, World } from "../festa/World";
import { SWEEP_FOR } from "./audience";
import { c3 } from "./cameras";
import { Crowd } from "./Crowd";
import { Hall } from "./Hall";
import { ConventionContext, makeConvention } from "./kit";
import { AUDIENCE_SPEC, REAR, WINGS } from "./layout";
import { Lights } from "./Lights";

const SPECS = [AUDIENCE_SPEC, ...WINGS, REAR];

/** The camera on `move`, `u` from 0 at `from` to 1 at `from + length` (world seconds). */
function Camera({ move, from, length, focus }: { move: (u: number) => CameraKey; from: number; length: number; focus: THREE.Vector3 }) {
  const { camera } = useThree();
  const args = useRef({ move, from, length });
  args.current = { move, from, length };
  useWorld((t) => {
    const { move, from, length } = args.current;
    const key = move((t - from) / length);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...key.position);
    cam.lookAt(...key.target);
    cam.fov = key.fov;
    cam.updateProjectionMatrix();
    focus.set(...key.target);
  });
  return null;
}

function Scene({ t }: { t: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const convention = useMemo(() => (assets ? makeConvention(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  return (
    <AbsoluteFill style={{ background: "#05060c" }}>
      {convention && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 40, near: 0.5, far: 400 }}>
          <ConventionContext.Provider value={convention}>
            <World t={t} frame={Math.round(t * FPS)} fps={fps} focus={focus}>
              <Camera move={c3} from={0} length={SWEEP_FOR} focus={focus} />
              <Lights />
              <Hall />
              <Crowd specs={SPECS} />
            </World>
          </ConventionContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

/** C3's start frame: the beams at one side of their sweep. */
export const C3Start = () => <Scene t={0} />;
/** C3's end frame, 3.5 s on: the camera a little further forward, the beams swung across to the other side. */
export const C3End = () => <Scene t={SWEEP_FOR} />;
