// The 3D Studio's canvas: react-three-fiber and drei (ADR 0001), in a chunk of its own that only the Studio
// route loads (Studio.tsx imports it lazily), so the Site and the rest of the Platform download none of it.
// Every model is made here from simple shapes: an architectural massing model, matte paper-white volumes
// and flat colours from Bash's palette, no textures. Units are metres. The chosen venue's twin comes from
// TwinModel; where the event's objects stand in it comes from twinLayout (tested).

import { Canvas, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import { OrbitControls } from "@react-three/drei";
import type { SceneObject, SpeakerSize, StudioScene } from "../../event-state/studioScene";
import { Block, COLOURS, Matte } from "./modelParts";
import { TwinModel } from "./TwinModel";
import { centre as middle, twinLayout, type Rect } from "./twinLayout";

/** Where the camera starts: above the entrance, looking at the whole room, for a room of OVERVIEW_ROOM's size. */
const OVERVIEW: [number, number, number] = [0, 27, 37];
/** The room size OVERVIEW frames; a twin wider or deeper than this starts the camera proportionally further back. */
const OVERVIEW_ROOM = { width: 32, depth: 22 };

export default function StudioCanvas({ scene, label }: { scene: StudioScene; label: string }) {
  const layout = useMemo(() => twinLayout(scene), [scene]);
  const objects = scene.inScene.map((item) => item.object);
  const has = (kind: SceneObject["kind"]) => objects.some((o) => o.kind === kind);
  const venue = objects.find((o): o is Extract<SceneObject, { kind: "venue" }> => o.kind === "venue");
  const speakers = objects.find((o): o is Extract<SceneObject, { kind: "speakers" }> => o.kind === "speakers");
  const decorated = has("decoration");
  const scale = Math.max(layout.twin.width / OVERVIEW_ROOM.width, layout.twin.depth / OVERVIEW_ROOM.depth);

  return (
    <div className="studio-canvas" role="img" aria-label={label}>
      <Canvas camera={{ position: OVERVIEW, fov: 38 }} dpr={[1, 2]} frameloop="demand">
        <FitOverview key={scene.venueTwin} scale={scale} />
        <color attach="background" args={[COLOURS.night]} />
        <hemisphereLight args={[COLOURS.white, COLOURS.mist, 1.1]} />
        <directionalLight position={[12, 20, 10]} intensity={1.6} />
        <directionalLight position={[-14, 10, -6]} intensity={0.4} />
        <OrbitControls makeDefault enableDamping target={[0, 0, 0]} minDistance={8} maxDistance={90} maxPolarAngle={Math.PI / 2.15} />

        <TwinModel layout={layout} />
        {venue && <DanceFloor rect={layout.danceFloor} />}
        {venue && layout.tables.map(([x, z], i) => <RoundTable key={i} x={x} z={z} seats={venue.seatsPerTable} decorated={decorated} />)}
        {layout.booth && <DjBooth rect={layout.booth} />}
        {speakers && layout.speakers.map((rect) => <SpeakerStack key={rect.x0} rect={rect} size={speakers.size} />)}
        {layout.bars.map((rect) => <Bar key={rect.z0} rect={rect} />)}
        {layout.buffets.map((rect) => <Buffet key={rect.z0} rect={rect} />)}
        {layout.cake && <CakeTable rect={layout.cake} />}
        {has("light-rigs") && <LightRigs rect={layout.danceFloor} />}
        {decorated && (
          <group>
            <Arch x={0} z={layout.floor.z1 - 0.6} width={5} />
            <Arch x={middle(layout.danceFloor)[0]} z={layout.danceFloor.z1 + 0.3} width={4} />
          </group>
        )}
      </Canvas>
    </div>
  );
}

/**
 * Starts the camera over the entrance, further back for a bigger twin and on a canvas narrower than it is wide
 * enough for the room (a phone held upright). Runs when the Studio opens or the venue changes: afterwards the
 * camera is the visitor's.
 */
function FitOverview({ scale }: { scale: number }) {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const stepBack = scale * Math.max(1, 1.5 / (size.width / size.height));
    camera.position.set(OVERVIEW[0], OVERVIEW[1] * stepBack, OVERVIEW[2] * stepBack);
    camera.lookAt(0, 0, 0);
  }, []);
  return null;
}

function DanceFloor({ rect }: { rect: Rect }) {
  const [x, z] = middle(rect);
  return <Block x={x} z={z} w={rect.x1 - rect.x0} h={0.08} d={rect.z1 - rect.z0} color={COLOURS.mist} />;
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

function DjBooth({ rect }: { rect: Rect }) {
  const [x, z] = middle(rect);
  return (
    <group>
      <Block x={x} z={z} w={rect.x1 - rect.x0} h={0.4} d={rect.z1 - rect.z0} color={COLOURS.paper} />
      <Block x={x} z={z + 0.2} w={2.6} h={1.1} d={0.9} y={0.4} color={COLOURS.deepBlue} />
    </group>
  );
}

const SPEAKER_SIZES: Record<SpeakerSize, { w: number; h: number }> = {
  Small: { w: 0.6, h: 1.5 },
  Large: { w: 0.95, h: 2.9 },
};

/** A stack beside the booth: its size follows the Sound Package, so the Guardian's tip shows. */
function SpeakerStack({ rect, size }: { rect: Rect; size: SpeakerSize }) {
  const { w, h } = SPEAKER_SIZES[size];
  const [x, z] = middle(rect);
  return (
    <group>
      <Block x={x} z={z} w={w * 1.3} h={w * 0.9} d={w * 1.3} color={COLOURS.night} />
      <Block x={x} z={z} w={w} h={h} d={w} y={w * 0.9} color={COLOURS.night} />
    </group>
  );
}

/** A bar counter facing the room, the back bar against the wall behind it. */
function Bar({ rect }: { rect: Rect }) {
  const [, z] = middle(rect);
  const length = rect.z1 - rect.z0;
  return (
    <group>
      <Block x={rect.x0 + 0.5} z={z} w={1} h={1.1} d={length} color={COLOURS.white} />
      <Block x={rect.x1 - 0.25} z={z} w={0.5} h={1.9} d={length - 1} color={COLOURS.paper} />
    </group>
  );
}

/** Two buffet tables in a row along the wall. */
function Buffet({ rect }: { rect: Rect }) {
  const [x] = middle(rect);
  return (
    <group>
      {[rect.z0 + 1.1, rect.z1 - 1.1].map((z) => (
        <Block key={z} x={x} z={z} w={rect.x1 - rect.x0} h={0.8} d={2.2} color={COLOURS.white} />
      ))}
    </group>
  );
}

/** A round table with a three-tier cake, beside the dance floor. */
function CakeTable({ rect }: { rect: Rect }) {
  const [x, z] = middle(rect);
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
function LightRigs({ rect }: { rect: Rect }) {
  const [x, z] = middle(rect);
  const width = rect.x1 - rect.x0;
  const depth = rect.z1 - rect.z0;
  const top = 4.2;
  const corners: [number, number][] = [
    [rect.x0, rect.z0],
    [rect.x1, rect.z0],
    [rect.x0, rect.z1],
    [rect.x1, rect.z1],
  ];
  return (
    <group>
      {corners.map(([cx, cz]) => (
        <Block key={`${cx}${cz}`} x={cx} z={cz} w={0.2} h={top} d={0.2} color={COLOURS.mist} />
      ))}
      <Block x={x} z={rect.z0} w={width} h={0.2} d={0.2} y={top} color={COLOURS.mist} />
      <Block x={x} z={rect.z1} w={width} h={0.2} d={0.2} y={top} color={COLOURS.mist} />
      <Block x={rect.x0} z={z} w={0.2} h={0.2} d={depth} y={top} color={COLOURS.mist} />
      <Block x={rect.x1} z={z} w={0.2} h={0.2} d={depth} y={top} color={COLOURS.mist} />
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

/** A flower arch in the moodboard's blush and ivory: one at the entrance, one framing the dance floor. */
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
