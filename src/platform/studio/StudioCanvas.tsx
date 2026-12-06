// The 3D Studio's canvas: react-three-fiber and drei (ADR 0001), in a chunk of its own that only the Studio
// route loads (Studio.tsx imports it lazily), so the Site and the rest of the Platform download none of it.
// Every model is made here from simple shapes: an architectural massing model, matte paper-white volumes
// and flat colours from Bash's palette, no textures. Units are metres.

import { Canvas, useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import { OrbitControls } from "@react-three/drei";
import type { SceneObject, SpeakerSize, StudioScene } from "../../event-state/studioScene";

/**
 * The scene's colours: Bash's palette for the model (copied from src/styles/tokens.css, which WebGL cannot read;
 * keep them in step), Sofia's moodboard (blush, ivory, gold; DESIGN.md) for the decoration. The floor is a step
 * greyer than paper so the white volumes stand out.
 */
const COLOURS = {
  night: "#0e1632",
  paper: "#f6f8fc",
  white: "#ffffff",
  floor: "#dfe6f1",
  mist: "#c3d3ec",
  worldBlue: "#4c97de",
  deepBlue: "#255191",
  blush: "#e3aeb0",
  ivory: "#f3ead8",
  gold: "#c9a45c",
};

/** The plain, generic hall every scene stands in until each venue has its own twin (ticket 43). */
const HALL = { width: 32, depth: 22, wall: 1.1 };
/** Where the room's parts go, in a hall centred on the origin: the stage end is at the back (negative z). */
const DANCE_FLOOR = { x: 0, z: -5, width: 10, depth: 7 };
const BOOTH_Z = -9.6;
/** Where the camera starts: above the entrance, looking at the whole room. */
const OVERVIEW: [number, number, number] = [0, 27, 37];
const CAKE: [number, number] = [-10, -8.4];

export default function StudioCanvas({ scene, label }: { scene: StudioScene; label: string }) {
  const objects = scene.inScene.map((item) => item.object);
  const venue = objects.find((o): o is Extract<SceneObject, { kind: "venue" }> => o.kind === "venue");
  const count = (kind: SceneObject["kind"]) => objects.filter((o) => o.kind === kind).length;
  const speakers = objects.find((o): o is Extract<SceneObject, { kind: "speakers" }> => o.kind === "speakers");
  const decorated = count("decoration") > 0;

  return (
    <div className="studio-canvas" role="img" aria-label={label}>
      <Canvas camera={{ position: OVERVIEW, fov: 38 }} dpr={[1, 2]} frameloop="demand">
        <FitOverview />
        <color attach="background" args={[COLOURS.night]} />
        <hemisphereLight args={[COLOURS.white, COLOURS.mist, 1.1]} />
        <directionalLight position={[12, 20, 10]} intensity={1.6} />
        <directionalLight position={[-14, 10, -6]} intensity={0.4} />
        <OrbitControls makeDefault enableDamping target={[0, 0, 0]} minDistance={8} maxDistance={70} maxPolarAngle={Math.PI / 2.15} />

        <Hall />
        {venue && <DanceFloor />}
        {venue && tablePositions(venue.tables).map(([x, z], i) => <RoundTable key={i} x={x} z={z} seats={venue.seatsPerTable} decorated={decorated} />)}
        {count("dj-booth") > 0 && <DjBooth />}
        {speakers && <Speakers size={speakers.size} />}
        {Array.from({ length: count("bar") }, (_, i) => <Bar key={i} index={i} />)}
        {Array.from({ length: count("buffet") }, (_, i) => <Buffet key={i} index={i} />)}
        {count("cake-table") > 0 && <CakeTable />}
        {count("light-rigs") > 0 && <LightRigs />}
        {decorated && <FlowerArches />}
      </Canvas>
    </div>
  );
}

/** On a canvas narrower than it is wide enough for the room (a phone held upright), the camera starts further back. */
function FitOverview() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const stepBack = Math.max(1, 1.5 / (size.width / size.height));
    camera.position.set(OVERVIEW[0], OVERVIEW[1] * stepBack, OVERVIEW[2] * stepBack);
    camera.lookAt(0, 0, 0);
    // Only when the Studio opens: afterwards the camera is the visitor's.
  }, []);
  return null;
}

function Matte({ color = COLOURS.white }: { color?: string }) {
  return <meshStandardMaterial color={color} roughness={0.95} metalness={0} />;
}

/** A box resting on the floor at (x, z). */
function Block({ x, z, w, h, d, y = 0, color }: { x: number; z: number; w: number; h: number; d: number; y?: number; color?: string }) {
  return (
    <mesh position={[x, y + h / 2, z]}>
      <boxGeometry args={[w, h, d]} />
      <Matte color={color} />
    </mesh>
  );
}

function Hall() {
  const { width: w, depth: d, wall } = HALL;
  const t = 0.3;
  const entrance = 6;
  const side = (w - entrance) / 2;
  return (
    <group>
      <Block x={0} z={0} w={w + 4} h={0.3} d={d + 4} y={-0.3} color={COLOURS.paper} />
      <Block x={0} z={0} w={w} h={0.02} d={d} color={COLOURS.floor} />
      {/* Low cut-away walls, so the room reads from above; the entrance is a gap in the front wall. */}
      <Block x={0} z={-d / 2} w={w} h={wall} d={t} />
      <Block x={-w / 2} z={0} w={t} h={wall} d={d} />
      <Block x={w / 2} z={0} w={t} h={wall} d={d} />
      <Block x={-(entrance + side) / 2} z={d / 2} w={side} h={wall} d={t} />
      <Block x={(entrance + side) / 2} z={d / 2} w={side} h={wall} d={t} />
      {[-w / 2, -w / 6, w / 6, w / 2].flatMap((x) => [-d / 2, d / 2].map((z) => <Block key={`${x}${z}`} x={x} z={z} w={0.6} h={3} d={0.6} />))}
    </group>
  );
}

function DanceFloor() {
  const { x, z, width, depth } = DANCE_FLOOR;
  return <Block x={x} z={z} w={width} h={0.08} d={depth} color={COLOURS.mist} />;
}

/** Round tables in rows in front of the dance floor and beside it, nearest to it first. */
function tablePositions(count: number): [number, number][] {
  const spots: [number, number][] = [];
  for (let z = -8; z <= 9; z += 2.8) {
    for (let x = -11.5; x <= 11.5; x += 2.9) {
      const onDanceFloor = Math.abs(x - DANCE_FLOOR.x) < DANCE_FLOOR.width / 2 + 1.4 && z < DANCE_FLOOR.z + DANCE_FLOOR.depth / 2 + 1.2;
      const atEntrance = Math.abs(x) < 3.5 && z > 8;
      const byCake = Math.hypot(x - CAKE[0], z - CAKE[1]) < 2.6;
      if (!onDanceFloor && !atEntrance && !byCake) spots.push([x, z]);
    }
  }
  const distance = ([x, z]: [number, number]) => Math.hypot(x - DANCE_FLOOR.x, z - DANCE_FLOOR.z);
  return spots.sort((a, b) => distance(a) - distance(b)).slice(0, count);
}

function RoundTable({ x, z, seats, decorated }: { x: number; z: number; seats: number; decorated: boolean }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.76, 24]} />
        <Matte />
      </mesh>
      {Array.from({ length: seats }, (_, i) => {
        const angle = (i / seats) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 1.12, 0.24, Math.sin(angle) * 1.12]} rotation={[0, -angle, 0]}>
            <boxGeometry args={[0.36, 0.48, 0.36]} />
            <Matte color={COLOURS.paper} />
          </mesh>
        );
      })}
      {decorated && (
        <mesh position={[0, 0.92, 0]}>
          <sphereGeometry args={[0.2, 16, 12]} />
          <Matte color={COLOURS.blush} />
        </mesh>
      )}
    </group>
  );
}

function DjBooth() {
  return (
    <group>
      <Block x={0} z={BOOTH_Z} w={5} h={0.4} d={2} color={COLOURS.paper} />
      <Block x={0} z={BOOTH_Z + 0.2} w={2.6} h={1.1} d={0.9} y={0.4} color={COLOURS.deepBlue} />
    </group>
  );
}

const SPEAKER_SIZES: Record<SpeakerSize, { w: number; h: number }> = {
  Small: { w: 0.6, h: 1.5 },
  Large: { w: 0.95, h: 2.9 },
};

/** A stack each side of the booth: its size follows the Sound Package, so the Guardian's tip shows. */
function Speakers({ size }: { size: SpeakerSize }) {
  const { w, h } = SPEAKER_SIZES[size];
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block x={side * 3.6} z={BOOTH_Z} w={w * 1.3} h={w * 0.9} d={w * 1.3} color={COLOURS.night} />
          <Block x={side * 3.6} z={BOOTH_Z} w={w} h={h} d={w} y={w * 0.9} color={COLOURS.night} />
        </group>
      ))}
    </group>
  );
}

/** Bars along the right wall, one after another. */
function Bar({ index }: { index: number }) {
  const z = -1 + index * -6.5;
  return (
    <group>
      <Block x={HALL.width / 2 - 1.6} z={z + 2} w={1} h={1.1} d={6} color={COLOURS.white} />
      <Block x={HALL.width / 2 - 0.5} z={z + 2} w={0.5} h={1.9} d={5} color={COLOURS.paper} />
    </group>
  );
}

/** Buffet tables along the left wall. */
function Buffet({ index }: { index: number }) {
  const z = 1 + index * -7;
  return (
    <group>
      {[0, 2.6].map((dz) => (
        <Block key={dz} x={-HALL.width / 2 + 1.5} z={z + dz} w={1} h={0.8} d={2.2} color={COLOURS.white} />
      ))}
    </group>
  );
}

/** A round table with a three-tier cake, in the back corner by the dance floor. */
function CakeTable() {
  const [x, z] = CAKE;
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.8, 24]} />
        <Matte />
      </mesh>
      {[0.45, 0.34, 0.24].map((r, i) => (
        <mesh key={r} position={[0, 0.8 + 0.15 + i * 0.3, 0]}>
          <cylinderGeometry args={[r, r, 0.3, 24]} />
          <Matte color={i === 1 ? COLOURS.gold : COLOURS.ivory} />
        </mesh>
      ))}
    </group>
  );
}

/** A truss over the dance floor with spotlights hanging from it. Lit only at night (ticket 44). */
function LightRigs() {
  const { x, z, width, depth } = DANCE_FLOOR;
  const top = 4.2;
  const corners: [number, number][] = [
    [x - width / 2, z - depth / 2],
    [x + width / 2, z - depth / 2],
    [x - width / 2, z + depth / 2],
    [x + width / 2, z + depth / 2],
  ];
  return (
    <group>
      {corners.map(([cx, cz]) => (
        <Block key={`${cx}${cz}`} x={cx} z={cz} w={0.2} h={top} d={0.2} color={COLOURS.mist} />
      ))}
      <Block x={x} z={z - depth / 2} w={width} h={0.2} d={0.2} y={top} color={COLOURS.mist} />
      <Block x={x} z={z + depth / 2} w={width} h={0.2} d={0.2} y={top} color={COLOURS.mist} />
      <Block x={x - width / 2} z={z} w={0.2} h={0.2} d={depth} y={top} color={COLOURS.mist} />
      <Block x={x + width / 2} z={z} w={0.2} h={0.2} d={depth} y={top} color={COLOURS.mist} />
      {[-0.375, -0.125, 0.125, 0.375].flatMap((f) =>
        [-1, 1].map((side) => (
          <mesh key={`${f}${side}`} position={[x + f * width, top - 0.3, z + (side * depth) / 2]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.22, 0.4, 12]} />
            <Matte color={COLOURS.worldBlue} />
          </mesh>
        )),
      )}
    </group>
  );
}

/** Two flower arches in the moodboard's blush and ivory: one at the entrance, one framing the dance floor. */
function FlowerArches() {
  return (
    <group>
      <Arch x={0} z={HALL.depth / 2 - 0.6} width={5} />
      <Arch x={DANCE_FLOOR.x} z={DANCE_FLOOR.z + DANCE_FLOOR.depth / 2 + 0.3} width={4} />
    </group>
  );
}

function Arch({ x, z, width }: { x: number; z: number; width: number }) {
  const radius = width / 2;
  return (
    <group position={[x, 0, z]}>
      {[-1, 1].map((side) => (
        <Block key={side} x={side * radius} z={0} w={0.3} h={2.2} d={0.3} color={COLOURS.ivory} />
      ))}
      <mesh position={[0, 2.2, 0]}>
        <torusGeometry args={[radius, 0.22, 10, 32, Math.PI]} />
        <Matte color={COLOURS.blush} />
      </mesh>
    </group>
  );
}
