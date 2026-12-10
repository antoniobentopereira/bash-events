/*
 * The tennis open in the film's middle (the realistic world of ticket 79a):
 *   shot 7 (B16.2 to B17.1): the beat cuts, all wireframe on night blue: the swarm's line draws the courts (B16.2),
 *     the grandstands (B16.3) and the food stalls (B16.4), each from its own angle; the club stays a drawing here
 *     (Antonio, 79a: the turn to solid must not be rushed);
 *   shots 9 and 10 (B18.3 to B19.3): behind the Wallet the club is seen whole from high behind the back grandstand,
 *     still wireframe; from B19.1 the wipe turns it real across the whole view (1.3 s, the camera swooping down onto
 *     clip C1's framing), so it is first solid in shot 10 and lands on C1's start frame on B19.3, where the clip cuts in.
 */
import { ThreeCanvas } from "@remotion/three";
import { useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { BEAT, bar } from "../beats";
import { toScreen, type CameraKey, type Vec3 } from "../festa/cameras";
import { HUE } from "../festa/kit";
import { useAssets } from "../festa/materials";
import { drawnCount, type RevealTiming } from "../festa/reveal";
import { ShotCamera, World } from "../festa/World";
import { clamp, lerp } from "../motion";
import { throughKeys, type TimedKey } from "./timeline";
import { shot10, shot7 } from "../tennis/cameras";
import { makeOpen, OpenContext } from "../tennis/kit";
import { Open } from "../tennis/Open";
import { DAY_LOOK, DUSK_LOOK, type Variant } from "../tennis/Sky";
import { openParts, Wire } from "../tennis/Wire";
import { C } from "../theme";
import { Cursor } from "../ui/Cursor";

const mix = (a: Vec3, b: Vec3, u: number): Vec3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

/* ---------- Shot 7: the beat cuts ---------- */

/** Each beat cut's framing, drifting a little across its beat (`u`, 0 to 1). */
const CUTS: { at: number; camera: (u: number) => CameraKey }[] = [
  // The courts, from high over the club's front corner (79a's shot 7).
  { at: bar(16, 2), camera: (u) => shot7(u) },
  // The grandstands, from over the centre court's far side, looking back at the stepped rows.
  { at: bar(16, 3), camera: (u) => ({ position: mix([74, 17, 56], [71, 16, 53], u), target: mix([40, 3, 23], [40, 3, 24], u), fov: 38 }) },
  // The food stalls along the food court, from over the outer court.
  { at: bar(16, 4), camera: (u) => ({ position: mix([36, 14, 90], [34, 13, 87], u), target: mix([9, 1.5, 62], [9, 1.5, 63], u), fov: 38 }) },
];
export const SHOT7_WIRE = { from: bar(16, 2), to: bar(17) };

/** The framing at film time `t` (a hard cut on each beat: shot 7 is the drop's beat-cut passage). */
export function shot7Camera(t: number): CameraKey {
  const i = CUTS.reduce((k, c, j) => (t >= c.at ? j : k), 0);
  const end = CUTS[i + 1]?.at ?? SHOT7_WIRE.to;
  return CUTS[i].camera(clamp((t - CUTS[i].at) / (end - CUTS[i].at)));
}

/** The line draws a part a beat, from B16.2; the club never turns real in shot 7. */
const SHOT7_REVEAL: RevealTiming = { drawFrom: bar(16, 2), perPart: BEAT, parts: 3, wipeFrom: 1e6, wipeFor: 1 };

/** The food stalls' corners (three.js metres), where the contract card grows from (Drop.tsx). */
export const STALLS_BOX: Vec3[] = [
  [7, 0.3, 54],
  [10, 2.9, 54],
  [7, 0.3, 72],
  [10, 2.9, 72],
];

/* ---------- Shots 9 and 10: the club turns real onto C1 ---------- */

/** Where clip C1 cuts in (B19.3): the world's clock is 0 there, the camera on C1's start framing (C1Start). */
export const C1_AT = bar(19, 3);
export const LIVE = { from: bar(18, 3), to: C1_AT };

/**
 * The wipe, in the world's clock: from B19.1 (the club is first solid in shot 10) over 1.3 s; by C1's cut (B19.3)
 * the view is all but real, and the last of it finishes under the clip.
 */
const LIVE_REVEAL: RevealTiming = { drawFrom: -100, perPart: 0.01, parts: 3, wipeFrom: bar(19) - C1_AT, wipeFor: 1.3 };

const LIVE_KEYS: TimedKey[] = [
  [bar(18, 3), [44, 42, -16], [43, 0, 46], 40],
  [bar(19), [43.5, 31, -6], [43.5, 0.6, 43], 41],
  [C1_AT, shot10(0).position, shot10(0).target, shot10(0).fov],
];

/** The camera at film time `t`: high behind the back grandstand, swooping down onto C1's framing by B19.3. */
export const liveCamera = (t: number): CameraKey => throughKeys(t, LIVE_KEYS);

/* ---------- The canvas ---------- */

/**
 * The open on a canvas, at world time `t`, its camera a function of world time: in daylight revealed by `reveal`, or
 * at dusk (shot 13) with the tent crew setting off at `crewFrom` (world seconds).
 */
export function OpenCanvas({ t, frame, camera, reveal, variant = "day", crewFrom }: { t: number; frame: number; camera: (t: number) => CameraKey; reveal?: RevealTiming; variant?: Variant; crewFrom?: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const open = useMemo(() => (assets ? makeOpen(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {open && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 38, near: 0.3, far: 900 }}>
          <OpenContext.Provider value={open}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={variant === "day" ? DAY_LOOK : DUSK_LOOK}>
              <ShotCamera camera={camera} focus={focus} />
              <Open variant={variant} crewFrom={crewFrom} />
              {reveal && <Wire timing={reveal} />}
            </World>
          </OpenContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}

/** Shot 7's wireframe club with the swarm's cursor on the pen (the world's clock is the film's). */
export function Shot7Wire({ t, frame }: { t: number; frame: number }) {
  const { width, height } = useVideoConfig();
  const parts = useMemo(openParts, []);
  const count = drawnCount(SHOT7_REVEAL, parts.map((p) => p.length), t);
  const segs = parts.flat();
  const pen = toScreen(shot7Camera(t), segs[Math.max(0, count - 1)][1], width, height);
  return (
    <AbsoluteFill>
      <OpenCanvas t={t} frame={frame} camera={shot7Camera} reveal={SHOT7_REVEAL} />
      {count > 0 && pen.front && <Cursor x={pen.x} y={pen.y} colour={C.red} label="Bash" scale={1.5} />}
    </AbsoluteFill>
  );
}

/** Shots 9 and 10's club, from B18.3 to C1's cut: wireframe behind the Wallet, then the wipe as the camera swoops in. */
export function LiveOpen({ t, frame }: { t: number; frame: number }) {
  const world = t - C1_AT;
  const fadeIn = clamp((t - LIVE.from) / 0.35);
  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <OpenCanvas t={world} frame={frame} camera={(w) => liveCamera(w + C1_AT)} reveal={LIVE_REVEAL} />
    </AbsoluteFill>
  );
}
