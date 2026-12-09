/*
 * Ticket 79a's test of the tennis open, its storyboard shots one after another at their real lengths:
 *   shot 7 (1.95 s): the club seen from high over its front corner (the swarm's beat cuts are the film's edit);
 *   shot 10 (1.96 s): held behind the back grandstand's top row over the rally (C1's framing), then pulling away;
 *   shot 13 (7.81 s): the open at dusk under rain clouds, Marina's cursor and ring over it.
 * `C1Start` and `C1End` are the real clip's two frames (stills): shot 10's framing, the second mid-applause.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { useMemo, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, easeOut } from "../motion";
import { C } from "../theme";
import { Cursor } from "../ui/Cursor";
import * as THREE from "three";
import { HUE } from "../festa/kit";
import { useAssets } from "../festa/materials";
import { useWorld, World } from "../festa/World";
import type { CameraKey } from "../festa/cameras";
import { shot10, shot13, shot7 } from "./cameras";
import { makeOpen, OpenContext } from "./kit";
import { Open } from "./Open";
import { DAY_LOOK, DUSK_LOOK, type Variant } from "./Sky";
import { CLUBHOUSE } from "./layout";
import { Wire } from "./Wire";
import type { RevealTiming } from "../festa/reveal";

type Passage = { start: number; length: number; camera: (u: number) => CameraKey; variant: Variant };
const PASSAGES: Passage[] = [
  { start: 0, length: 1.95, camera: shot7, variant: "day" },
  { start: 1.95, length: 1.96, camera: shot10, variant: "day" },
  { start: 3.91, length: 7.81, camera: shot13, variant: "dusk" },
];
export const TENNIS_TEST_SECONDS = PASSAGES.reduce((end, p) => Math.max(end, p.start + p.length), 0);

const passageOf = (t: number) => PASSAGES.reduce((k, p, i) => (t >= p.start ? i : k), 0);

function Camera({ frameT, focus, passages }: { frameT: number; focus: THREE.Vector3; passages: Passage[] }) {
  const { camera } = useThree();
  const now = useRef(frameT);
  now.current = frameT;
  useWorld((t) => {
    const p = passages[passageOf(now.current)] ?? passages[0];
    const key = p.camera((t - p.start) / p.length);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...key.position);
    cam.lookAt(...key.target);
    cam.fov = key.fov;
    cam.updateProjectionMatrix();
    focus.set(...key.target);
  });
  return null;
}

/**
 * Shot 7's reveal, compressed for the test as the festa's was: the line draws the courts, the grandstands and the
 * stalls (a part every 0.45 s; the storyboard's beats are 0.49 s), and the wipe turns the club real in its last
 * 0.55 s, so shot 10 opens on the solid open.
 */
const REVEAL: RevealTiming = { drawFrom: 0.05, perPart: 0.45, parts: 3, wipeFrom: 1.4, wipeFor: 0.55 };

/** When the tent crew sets off (world seconds): so they reach the clubhouse as shot 13 ends. */
const CREW_FROM = -40;

/** Where a world point lands on screen (pixels) under a camera key. */
function toScreen(key: CameraKey, point: THREE.Vector3Tuple, width: number, height: number) {
  const cam = new THREE.PerspectiveCamera(key.fov, width / height, 0.3, 900);
  cam.position.set(...key.position);
  cam.lookAt(...key.target);
  cam.updateMatrixWorld();
  const p = new THREE.Vector3(...point).project(cam);
  return { x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height };
}

/**
 * Marina over the open at dusk (shot 13): her white cursor glides onto the clubhouse's veranda, and on her click
 * (`ringAt` seconds into the shot; B27.1 in the film) her ring spreads from it. The film's own UI (alert, reply,
 * "Solved") is its build ticket's; this shows the cursor and ring read on the dusk world.
 */
function Marina({ p, t, width, height }: { p: Passage; t: number; width: number; height: number }) {
  const local = t - p.start;
  const u = local / p.length;
  const key = p.camera(u);
  const veranda = toScreen(key, [CLUBHOUSE.main.x1 + 1.7, 3.2, (CLUBHOUSE.main.y0 + CLUBHOUSE.main.y1) / 2], width, height);
  const glide = easeOut(clamp((local - 0.4) / 1.6));
  const x = veranda.x + (1 - glide) * 260;
  const y = veranda.y + (1 - glide) * 140;
  const ringAt = 5;
  const r = easeOut(clamp((local - ringAt) / 1.4));
  return (
    <>
      {local > ringAt && (
        <div
          style={{
            position: "absolute",
            left: veranda.x - 20 - r * 220,
            top: veranda.y - 20 - r * 220,
            width: 40 + r * 440,
            height: 40 + r * 440,
            borderRadius: "50%",
            border: `2px solid ${C.white}`,
            opacity: 1 - r * 0.85,
          }}
        />
      )}
      <Cursor x={x} y={y} colour={C.white} label="Marina · Guardian" press={local > ringAt - 0.15 && local < ringAt + 0.15 ? 1 : 0} opacity={clamp(local / 0.3)} />
    </>
  );
}

function Scene({ passages, claps, reveal, t, frame }: { passages: Passage[]; claps?: [number, number][]; reveal?: RevealTiming; t: number; frame: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const open = useMemo(() => (assets ? makeOpen(assets) : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const variant = passages[passageOf(t)].variant;
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {open && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 38, near: 0.3, far: 900 }}>
          <OpenContext.Provider value={open}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={variant === "day" ? DAY_LOOK : DUSK_LOOK}>
              <Camera frameT={t} focus={focus} passages={passages} />
              <Open variant={variant} claps={claps} crewFrom={CREW_FROM} />
              {reveal && variant === "day" && <Wire timing={reveal} />}
            </World>
          </OpenContext.Provider>
        </ThreeCanvas>
      )}
      {variant === "dusk" && <Marina p={passages[passageOf(t)]} t={t} width={width} height={height} />}
    </AbsoluteFill>
  );
}

export const TennisTest = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <Scene passages={PASSAGES} reveal={REVEAL} t={frame / fps} frame={frame} />;
};

/** C1's start frame: shot 10's first framing, the rally on. */
const C1_PASSAGE: Passage[] = [{ start: 0, length: 1.96, camera: shot10, variant: "day" }];
export const C1Start = () => <Scene passages={C1_PASSAGE} t={0} frame={0} />;
/** C1's end frame: the same framing a moment later, the stands mid-applause. */
const CLAPS: [number, number][] = [[0.2, 9]];
export const C1End = () => <Scene passages={[{ ...C1_PASSAGE[0], camera: () => shot10(0.4) }]} claps={CLAPS} t={1.2} frame={36} />;
