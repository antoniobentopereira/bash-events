/*
 * The four worlds together (ticket 82a, storyboard shot 19, "All at once"): the convention, the tennis open and
 * the garden wedding as lit miniatures, each on its plinth on one dark night stage, Ana's festa in the middle of
 * them still a wireframe, until the camera pushes into it and it turns real (the film's last build). `Stage` is the
 * scene inside a <World>; `StageCanvas` puts it on a canvas. The worlds are the real ones of tickets 78 to 81a,
 * each at its own size and on its own clock, cut to its plot like a model to its base.
 *
 * Light: each world brings its own (the festa's strings, uplights and moving heads; the convention's beams and
 * house lights; the tennis open's floodlights; the wedding's strings of bulbs), and each plinth stands in a soft
 * pool from a gallery light above it; a dim cool key over the whole stage casts the long soft shadows.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { createContext, useContext, useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { Convention } from "../convention/Convention";
import { ConventionContext, makeConvention } from "../convention/kit";
import type { CameraKey } from "../festa/cameras";
import { Guests } from "../festa/Guests";
import { Hall } from "../festa/Hall";
import { FestaContext, HUE, makeFesta } from "../festa/kit";
import { crowdSpec } from "../festa/layout";
import { Lights } from "../festa/Lights";
import { surface, useAssets } from "../festa/materials";
import type { RevealTiming } from "../festa/reveal";
import { Sparklers } from "../festa/Sparklers";
import { Wireframe } from "../festa/Wireframe";
import { LOOK, ShotCamera, useWorld, World, type Look } from "../festa/World";
import { makeOpen, OpenContext } from "../tennis/kit";
import { Open } from "../tennis/Open";
import { GardenContext, makeGarden } from "../wedding/kit";
import { Wedding } from "../wedding/Wedding";
import { FESTA_MIDDLE as MIDDLE, SPOTS } from "./layout";
import { Placed } from "./Placed";

/**
 * The look on the night stage: the night recipe with a tilt-shift lens (a band sharp across the middle, blurring
 * to the top and bottom), so the worlds read as models on a table; no lift (night blue is the stage itself);
 * seven samples a frame for the motion blur, not five (the push into the festa is the film's fastest move).
 */
export const STAGE_LOOK: Look = { ...LOOK, lift: false, tiltShift: 10, samples: 7 };

type Name = keyof typeof SPOTS;

/** Each world's clock, from the stage's (which is the film's, in seconds). */
export type StageClocks = Record<Name, (t: number) => number>;

/** The plinths stand 1.2 m above the stage floor; each world's ground sits on its plinth's top. */
const PLINTH = 1.2;

/** The night stage's air: night blue all round; a faint haze, thicker as the camera goes down into the festa. */
function Air() {
  const { scene, camera } = useThree();
  const { assets } = useStage();
  useLayoutEffect(() => {
    scene.background = new THREE.Color(HUE.night);
    scene.fog = new THREE.FogExp2(HUE.night, 0.0008);
    scene.environment = assets.room;
    scene.environmentIntensity = 0.05;
    scene.environmentRotation.set(0, 1.2, 0);
  }, [scene, assets]);
  useWorld(() => {
    // In the festa (the camera low over it), its own haze; high over the stage, a thin one that fades the far floor.
    const inside = (1 - THREE.MathUtils.smoothstep(camera.position.y, 8, 30)) * (1 - THREE.MathUtils.smoothstep(camera.position.distanceTo(FESTA_MIDDLE), 30, 80));
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.density = THREE.MathUtils.lerp(0.0008, 0.005, inside);
      scene.fog.color.set(inside > 0.5 ? "#120f1f" : HUE.night);
    }
  });
  return null;
}
const FESTA_MIDDLE = new THREE.Vector3(...MIDDLE);

/** The stage: its floor, a plinth under each world with a faint mist line round its top, and the gallery lights. */
function Floor() {
  const { mats } = useStage();
  const plinths = useMemo(() => Object.values(SPOTS).map((s) => s.lot), []);
  return (
    <>
      <mesh material={mats.floor} position={[-60, -PLINTH, -60]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2400, 2400]} />
      </mesh>
      {plinths.map((l, i) => {
        const w = l.x1 - l.x0 + 1.2;
        const d = l.z1 - l.z0 + 1.2;
        const x = (l.x0 + l.x1) / 2;
        const z = (l.z0 + l.z1) / 2;
        const edge = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.02, d));
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh material={mats.plinth} position={[0, -PLINTH / 2 - 0.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[w, PLINTH, d]} />
            </mesh>
            <lineSegments geometry={edge} material={mats.edge} position={[0, -0.01, 0]} />
          </group>
        );
      })}
    </>
  );
}

/**
 * A gallery light over each plinth: a soft warm pool sized to it, as a model under a spot (intensity by the square
 * of its height, so every world is lit alike); and a dim cool key from high over the stage casting soft shadows.
 */
function GalleryLights() {
  const lights = useMemo(
    () =>
      (Object.keys(SPOTS) as Name[])
        .filter((n) => n !== "festa")
        .map((n) => {
          const l = SPOTS[n].lot;
          const size = Math.max(l.x1 - l.x0, l.z1 - l.z0);
          const h = size * 1.6;
          return { from: [(l.x0 + l.x1) / 2 + size * 0.25, h, (l.z0 + l.z1) / 2 + size * 0.35] as THREE.Vector3Tuple, to: [(l.x0 + l.x1) / 2, 0, (l.z0 + l.z1) / 2] as THREE.Vector3Tuple, intensity: 0.5 * h * h * 1.3, angle: 0.42 };
        }),
    [],
  );
  const key = useMemo(() => {
    const l = new THREE.DirectionalLight("#aab8e0", 0.35);
    l.position.set(260, 420, 160);
    l.target.position.set(-80, 0, -80);
    l.castShadow = true;
    const cam = l.shadow.camera;
    [cam.left, cam.right, cam.top, cam.bottom, cam.near, cam.far] = [-300, 300, 300, -300, 50, 1100];
    l.shadow.mapSize.set(4096, 4096);
    l.shadow.bias = -0.0004;
    l.shadow.normalBias = 0.1;
    l.shadow.radius = 3;
    return l;
  }, []);
  return (
    <>
      <primitive object={key} />
      <primitive object={key.target} />
      {lights.map((g, i) => (
        <spotLight
          key={i}
          position={g.from}
          color="#fff0e0"
          intensity={g.intensity}
          angle={g.angle}
          penumbra={0.9}
          decay={2}
          ref={(l) => {
            if (!l) return;
            l.target.position.set(...g.to);
            l.target.updateMatrixWorld();
          }}
        />
      ))}
    </>
  );
}

type StageKit = { assets: NonNullable<ReturnType<typeof useAssets>>; mats: ReturnType<typeof stageMaterials> };
const StageContext = createContext<StageKit | null>(null);
const useStage = () => {
  const k = useContext(StageContext);
  if (!k) throw new Error("useStage outside the stage");
  return k;
};
function stageMaterials(assets: StageKit["assets"]) {
  return {
    floor: surface(assets, { texture: "concrete", tint: "#0c1024", roughness: 0.85, bump: 0.4 }),
    plinth: surface(assets, { texture: "plaster", tint: "#1a1f36", roughness: 0.6, bump: 0.3 }),
    edge: new THREE.LineBasicMaterial({ color: new THREE.Color(HUE.mist).multiplyScalar(0.55), transparent: true, opacity: 0.5 }),
  };
}

/** The festa's sparklers and cake moment (shot 20), the stage gives it from the film's timing. */
export type StageFesta = { reveal: RevealTiming; cakeAt: number };

/** The four worlds on the night stage, the festa revealed by `festa.reveal`. */
export function Stage({ clocks, festa }: { clocks: StageClocks; festa: StageFesta }) {
  const { assets } = useStage();
  const kits = useMemo(() => ({ festa: makeFesta(assets), convention: makeConvention(assets), open: makeOpen(assets), garden: makeGarden(assets) }), [assets]);
  const spec = useMemo(() => crowdSpec(festa.cakeAt), [festa.cakeAt]);
  return (
    <>
      <Placed at={SPOTS.convention.at} lot={SPOTS.convention.lot} clock={clocks.convention} shadows={false}>
        <ConventionContext.Provider value={kits.convention}>
          <Convention />
        </ConventionContext.Provider>
      </Placed>
      <Placed at={SPOTS.tennis.at} lot={SPOTS.tennis.lot} clock={clocks.tennis} shadows={false}>
        <OpenContext.Provider value={kits.open}>
          <Open variant="dusk" />
        </OpenContext.Provider>
      </Placed>
      <Placed at={SPOTS.wedding.at} lot={SPOTS.wedding.lot} clock={clocks.wedding}>
        <GardenContext.Provider value={kits.garden}>
          <Wedding night />
        </GardenContext.Provider>
      </Placed>
      <Placed at={SPOTS.festa.at} lot={SPOTS.festa.lot} clock={clocks.festa}>
        <FestaContext.Provider value={kits.festa}>
          <Lights cakeAt={festa.cakeAt} />
          <Hall />
          <Guests spec={spec} />
          <Sparklers cakeAt={festa.cakeAt} />
          <Wireframe timing={festa.reveal} />
        </FestaContext.Provider>
      </Placed>
      <Air />
      <Floor />
      <GalleryLights />
    </>
  );
}

/** The stage on a canvas: time `t` (the film's seconds), the camera as a function of it, the tilt-shift's share. */
export function StageCanvas({ t, frame, camera, clocks, festa, tilt = 1 }: { t: number; frame: number; camera: (t: number) => CameraKey; clocks: StageClocks; festa: StageFesta; tilt?: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const kit = useMemo(() => (assets ? { assets, mats: stageMaterials(assets) } : null), [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {kit && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 38, near: 0.3, far: 3000 }}>
          <StageContext.Provider value={kit}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={STAGE_LOOK} tilt={tilt}>
              <ShotCamera camera={camera} focus={focus} />
              <Stage clocks={clocks} festa={festa} />
            </World>
          </StageContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}
