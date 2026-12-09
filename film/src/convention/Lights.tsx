/*
 * The convention's light, all of it from somewhere, as the festa's: the house lights down to a faint fill (the
 * hall's light map, very low), the LED screen's glow spilling onto the stage and the front rows, a warm wash on
 * the deck from the truss, the truss's five moving heads sweeping the audience through the haze (the festa's beam
 * in haze, at a hall's scale), and the haze itself.
 */
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { HUE } from "../festa/kit";
import { at } from "../festa/layout";
import { beamMaterial, HAZE } from "../festa/Lights";
import { useWorld } from "../festa/World";
import { sweepTarget } from "./audience";
import { useConvention } from "./kit";
import { DECK, FACING, FLOOR, HALL, HEADS, SCREEN, SWEEP, TRUSS } from "./layout";

/** A beam's half-angle (radians): a hall's moving heads throw a narrow beam a long way. */
const BEAM = 0.05;
const COLOURS = { pink: HUE.pink, yellow: HUE.yellow, blue: HUE.worldBlue };
/** Each head hangs under the truss's beam. */
const heads = HEADS.map((h) => ({ pos: at(h.x, TRUSS.y, TRUSS.top - 1.1), colour: COLOURS[h.colour] }));

function MovingHeads() {
  const { mats, real } = useConvention();
  const rigs = useRef<THREE.Group[]>([]);
  const parts = useRef<{ head: THREE.Group; beam: THREE.Mesh; spot: THREE.SpotLight }[]>([]);
  const g = useMemo(
    () => ({
      cone: new THREE.ConeGeometry(1, 1, 40, 1, true).translate(0, -0.5, 0),
      yoke: new THREE.BoxGeometry(0.5, 0.12, 0.45),
      body: new THREE.CylinderGeometry(0.24, 0.2, 0.55, 24).rotateX(Math.PI / 2),
      lens: new THREE.CircleGeometry(0.17, 24),
      beams: heads.map((h) => {
        const m = beamMaterial(h.colour);
        m.uniforms.strength.value = 0.4;
        return m;
      }),
      lenses: heads.map((h) => new THREE.MeshBasicMaterial({ color: new THREE.Color(h.colour).multiplyScalar(8) })),
    }),
    [],
  );
  useLayoutEffect(() => {
    for (const p of parts.current) p.spot.target = new THREE.Object3D();
  }, []);
  useWorld((t) => {
    // The beams are shaders the reveal's clipping plane does not reach: each head shows once the wipe has passed it.
    const wiped = real.constant * Math.SQRT2;
    rigs.current.forEach((r, i) => (r.visible = heads[i].pos[0] + heads[i].pos[2] < wiped));
    parts.current.forEach((p, i) => {
      const [x, y] = sweepTarget(i, t, SWEEP);
      const from = new THREE.Vector3(...heads[i].pos);
      const to = new THREE.Vector3(...at(x, y, FLOOR + 1.6));
      const dir = to.clone().sub(from);
      const len = dir.length();
      dir.normalize();
      p.head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
      p.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
      const r = Math.tan(BEAM) * len;
      p.beam.scale.set(r, len, r);
      p.spot.target.position.copy(to);
      p.spot.target.updateMatrixWorld();
    });
  });
  return (
    <>
      {heads.map((h, i) => (
        <group
          key={i}
          position={h.pos}
          ref={(r) => {
            if (r) rigs.current[i] = r;
          }}
        >
          <mesh geometry={g.yoke} material={mats.black} position={[0, 0.55, 0]} />
          <group
            ref={(head) => {
              if (head) parts.current[i] = { ...parts.current[i], head };
            }}
          >
            <mesh geometry={g.body} material={mats.black} />
            <mesh geometry={g.lens} material={g.lenses[i]} position={[0, 0, 0.276]} />
          </group>
          <mesh
            geometry={g.cone}
            material={g.beams[i]}
            ref={(beam) => {
              if (beam) parts.current[i] = { ...parts.current[i], beam };
            }}
          />
          <spotLight
            ref={(spot) => {
              if (spot) parts.current[i] = { ...parts.current[i], spot };
            }}
            color={h.colour}
            intensity={26000}
            angle={BEAM * 1.3}
            penumbra={0.4}
            decay={2}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0004}
          />
        </group>
      ))}
    </>
  );
}

/** A light aimed from `from` at `to` (both three.js metres). */
function Aimed({ from, to, ...light }: { from: THREE.Vector3Tuple; to: THREE.Vector3Tuple; color: string; intensity: number; angle: number; penumbra: number; castShadow?: boolean }) {
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(...to);
    o.updateMatrixWorld();
    return o;
  }, [to]);
  return (
    <>
      <primitive object={target} />
      <spotLight position={from} target={target} decay={2} shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} {...light} />
    </>
  );
}

const SCREEN_MID = (SCREEN.x0 + SCREEN.x1) / 2;
const DECK_MID = (DECK.x0 + DECK.x1) / 2;

/** The screen's spill (violet and blue, across the deck and over the front of the crowd) and the deck's warm wash. */
function StageLight() {
  return (
    <>
      <Aimed from={at(SCREEN_MID, SCREEN.y + 3, 9)} to={at(FACING.x, 34, FLOOR)} color="#7b6cff" intensity={5000} angle={0.75} penumbra={1} />
      {[-18, 0, 18].map((dx) => (
        <Aimed key={dx} from={at(DECK_MID + dx, TRUSS.y, TRUSS.top - 1)} to={at(DECK_MID + dx * 0.8, (DECK.y0 + DECK.y1) / 2, DECK.top)} color="#ffc896" intensity={2600} angle={0.32} penumbra={0.8} />
      ))}
    </>
  );
}

/** The haze inside the hall; from outside (the pull back) the camera sees the hall through clear night air. */
const HAZE_IN = 0.006;
const HAZE_OUT = 0.0007;

/**
 * The world around: night blue outside the hall (the four worlds' night stage), the haze, the light map turned
 * down to a faint fill. The haze thins as the camera rises out through the roof.
 */
function Air() {
  const { scene, camera } = useThree();
  const { assets } = useConvention();
  useLayoutEffect(() => {
    scene.background = new THREE.Color(HUE.night);
    scene.fog = new THREE.FogExp2(HAZE.color, HAZE_IN);
    scene.environment = assets.room;
    scene.environmentIntensity = 0.04;
    scene.environmentRotation.set(0, 1.2, 0);
  }, [scene, assets]);
  useWorld(() => {
    const out = Math.min(1, Math.max(0, (camera.position.y - HALL.height) / 30));
    if (scene.fog instanceof THREE.FogExp2) scene.fog.density = HAZE_IN + (HAZE_OUT - HAZE_IN) * out;
  });
  return null;
}

/**
 * The expo floor's house lights (a show day: the halls lit, the main stage's end dark for the panel): a grid of
 * wide warm-white lights from the roof over the booths, artist alley and the food courts, and a dim warm key from
 * high above the whole hall casting soft shadows (the roof casts none).
 */
function HouseLights() {
  const key = useMemo(() => {
    const light = new THREE.DirectionalLight("#ffe2c0", 0.7);
    light.position.set(HALL.x0 + 30, 140, HALL.y1 + 20);
    light.target.position.set((HALL.x0 + HALL.x1) / 2, 0, (HALL.y0 + HALL.y1) / 2 + 10);
    light.castShadow = true;
    const cam = light.shadow.camera;
    [cam.left, cam.right, cam.top, cam.bottom, cam.near, cam.far] = [-115, 115, 115, -115, 10, 400];
    light.shadow.mapSize.set(4096, 4096);
    light.shadow.bias = -0.0004;
    light.shadow.normalBias = 0.05;
    light.shadow.radius = 3;
    return light;
  }, []);
  const bays: [number, number][] = [];
  for (const y of [92, 128, 162]) for (const x of [32, 74, 116]) bays.push([x, y]);
  return (
    <>
      <primitive object={key} />
      <primitive object={key.target} />
      {bays.map(([x, y]) => (
        <Aimed key={`${x},${y}`} from={at(x, y, HALL.height - 6)} to={at(x, y + 0.01, FLOOR)} color="#fff4e8" intensity={2000} angle={1} penumbra={1} />
      ))}
    </>
  );
}

export function Lights() {
  return (
    <>
      <Air />
      <StageLight />
      <HouseLights />
      <hemisphereLight args={["#5a6cff", "#120f1f", 0.35]} />
      <MovingHeads />
    </>
  );
}
