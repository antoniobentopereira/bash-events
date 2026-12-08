// The Venue twin builder: one component that turns any twin's parametric description (twinLayout.ts) into an
// model of the venue dressed for the party: the lawn, the pool, the columns and the roof come from the parameters;
// the walls, ground and surroundings from the one signature element each venue is known for. Matte volumes in
// Hero 2.0's festa colours (ticket 71): the plum carpet, stone terraces, mown grass and deep green trees; the only
// patterns are drawn in code, nothing is downloaded. Units are metres; the party floor is centred on the origin.

import { useMemo } from "react";
import { Shape } from "three";
import { centre, COLUMN_HEIGHT, COLUMN_SIZE, ENTRANCE_WIDTH, size, type Rect, type Roof as RoofKind, type TwinLayout } from "./twinLayout";
import { Block, COLOURS, Matte, pattern } from "./modelParts";

const WALL = { thick: 0.3, low: 1.1, tall: 4.2 };

/** `roof` false leaves the roof's frame out (the views from inside the room, critique F2). */
export function TwinModel({ layout, roof }: { layout: TwinLayout; roof: boolean }) {
  const { twin, floor } = layout;
  return (
    <group>
      {twin.garden && <Lawn around={floor} reach={14} />}
      <Signature layout={layout} />
      {twin.pool && <Pool rect={twin.pool} />}
      {twin.columns.map(([x, z]) => (
        <Block key={`${x}${z}`} x={x} z={z} w={COLUMN_SIZE} h={COLUMN_HEIGHT} d={COLUMN_SIZE} color={COLOURS.white} />
      ))}
      {roof && twin.roof && twin.roof !== "ceiling" && <Roof floor={floor} kind={twin.roof} />}
    </group>
  );
}

function Signature({ layout }: { layout: TwinLayout }) {
  const { twin, floor } = layout;
  switch (twin.signature) {
    case "glass-roof-lawn":
      return (
        <group>
          <Plinth floor={floor} />
          {/* The back opens onto the lawn: only short wall ends stand either side of the opening. */}
          <Walls floor={floor} back="open" />
          <Steps x0={floor.x0 + 3} x1={floor.x1 - 3} z={floor.z0 - 2.25} ground={-0.32} />
          <Trees spots={[[-24, -14], [-20, -22], [-8, -24], [6, -23], [19, -21], [25, -12], [26, 4], [-26, 6], [-25, 16], [24, 17]]} />
        </group>
      );
    case "deck-pool-sea":
      return <BeachHouse layout={layout} />;
    case "brick-mezzanine":
      return (
        <group>
          <Plinth floor={floor} />
          <Walls floor={floor} back="gable" colour={COLOURS.brick} />
          <Mezzanine floor={floor} layout={layout} />
        </group>
      );
    case "hall-in-trees":
      return <HillsideHall floor={floor} />;
    case "business-floor":
      return <BusinessFloor floor={floor} />;
  }
}

/** The ground the twin stands on, a stone terrace a step bigger than the floor, and the party's carpet on the floor. */
function Plinth({ floor, margin = 2 }: { floor: Rect; margin?: number }) {
  const { w, d } = size(floor);
  return (
    <group>
      <Block x={0} z={0} w={w + margin * 2} h={0.3} d={d + margin * 2} y={-0.3} color={COLOURS.stone} />
      <Carpet floor={floor} />
    </group>
  );
}

/** The festa's plum carpet over the whole floor, its diamond every metre (Hero 2.0). */
function Carpet({ floor }: { floor: Rect }) {
  const { w, d } = size(floor);
  return (
    <mesh position={[0, 0.01, 0]}>
      <boxGeometry args={[w, 0.02, d]} />
      <meshStandardMaterial map={pattern("carpet", w, d)} roughness={1} metalness={0} />
    </mesh>
  );
}

function Lawn({ around, reach, y = -0.32 }: { around: Rect; reach: number; y?: number }) {
  const { w, d } = size(around);
  return <Block x={0} z={0} w={w + reach * 2} h={0.02} d={d + reach * 2} y={y} color={COLOURS.grass} />;
}

/**
 * Cut-away walls (low, so the room reads from above) round the floor, with the entrance a gap in the front wall.
 * The back wall is low, tall (a full-height wall the stage end stands against), a brick gable, or open.
 */
function Walls({ floor, back, colour = COLOURS.white }: { floor: Rect; back: "low" | "tall" | "gable" | "open"; colour?: string }) {
  const { w, d } = size(floor);
  const t = WALL.thick;
  const side = (w - ENTRANCE_WIDTH) / 2;
  const behind = floor.z0 - t / 2;
  // Made once per width, not on every render of the scene (audit N2).
  const gableShape = useMemo(() => gable(w, 3), [w]);
  return (
    <group>
      <Block x={floor.x0 - t / 2} z={0} w={t} h={WALL.low} d={d + t * 2} color={colour} />
      <Block x={floor.x1 + t / 2} z={0} w={t} h={WALL.low} d={d + t * 2} color={colour} />
      <Block x={-(ENTRANCE_WIDTH + side) / 2} z={floor.z1 + t / 2} w={side} h={WALL.low} d={t} color={colour} />
      <Block x={(ENTRANCE_WIDTH + side) / 2} z={floor.z1 + t / 2} w={side} h={WALL.low} d={t} color={colour} />
      {back === "low" && <Block x={0} z={behind} w={w} h={WALL.low} d={t} color={colour} />}
      {back === "tall" && <Block x={0} z={behind} w={w} h={WALL.tall} d={t} color={colour} />}
      {back === "open" &&
        [-1, 1].map((s) => <Block key={s} x={s * (w / 2 - 1.5)} z={behind} w={3} h={WALL.tall} d={t} color={colour} />)}
      {back === "gable" && (
        <group>
          <Block x={0} z={behind} w={w} h={WALL.tall + 2} d={t} color={colour} />
          <mesh position={[0, WALL.tall + 2, behind - t / 2]}>
            {/* The warehouse's gable end: a triangle on top of the back wall, as high as the roof's ridge. */}
            <extrudeGeometry args={[gableShape, { depth: t, bevelEnabled: false }]} />
            <Matte color={colour} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/** Two wide steps from the floor (height 0) down to the ground at height `ground`, going towards negative or positive z. */
function Steps({ x0, x1, z, ground, out = -1 }: { x0: number; x1: number; z: number; ground: number; out?: -1 | 1 }) {
  return (
    <group>
      {[0, 1].map((i) => (
        <Block key={i} x={(x0 + x1) / 2} z={z + out * i * 0.5} w={x1 - x0} h={(-ground * (2 - i)) / 3} d={0.5} y={ground} color={COLOURS.stone} />
      ))}
    </group>
  );
}

/** How opaque the roof's frame is: faint, so it never draws ribs across the party (critique F2). */
const ROOF_OPACITY = 0.18;

/** Each roof's eave and ridge heights; the warehouse's eave meets its gable wall. */
const ROOF_HEIGHTS: Record<Exclude<RoofKind, "ceiling">, { eave: number; ridge: number }> = {
  glass: { eave: 4.4, ridge: 7 },
  rafters: { eave: 4, ridge: 6.5 },
  trusses: { eave: WALL.tall + 2, ridge: WALL.tall + 5 },
};

/**
 * A pitched roof along the room, drawn as its frame so the room stays in view: glass (Amendoeira: thin ribs and
 * faint mist panes), rafters (Bromélias' covered hall) or trusses (the warehouse); slim posts carry each rib. The
 * frame is faint, posts included, so from above the party, not the roof, is the subject (critique F1 and F2); the
 * views from inside the room leave it out.
 */
function Roof({ floor, kind }: { floor: Rect; kind: Exclude<RoofKind, "ceiling"> }) {
  const { eave, ridge } = ROOF_HEIGHTS[kind];
  const { w, d } = size(floor);
  const half = w / 2 + 0.3;
  const rise = ridge - eave;
  const slope = Math.hypot(half, rise);
  const tilt = Math.atan2(rise, half);
  const step = { glass: 3, rafters: 4, trusses: 6 }[kind];
  const beam = kind === "trusses" ? 0.2 : 0.16;
  const zs: number[] = [];
  for (let z = floor.z0; z <= floor.z1 + 0.01; z += step) zs.push(z);
  const colour = COLOURS.white;
  return (
    <group>
      <Block x={0} z={0} w={beam} h={beam} d={d} y={ridge - beam} color={colour} opacity={ROOF_OPACITY} />
      {[-1, 1].map((s) => (
        <Block key={s} x={s * half} z={0} w={beam} h={beam} d={d} y={eave - beam} color={colour} opacity={ROOF_OPACITY} />
      ))}
      {zs.map((z) => (
        <group key={z}>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[(s * half) / 2, (eave + ridge) / 2, z]} rotation={[0, 0, -s * tilt]}>
              <boxGeometry args={[slope, beam, beam]} />
              <Matte color={colour} opacity={ROOF_OPACITY} />
            </mesh>
          ))}
          {kind === "trusses" && <Block x={0} z={z} w={w} h={beam} d={beam} y={eave - beam} color={colour} opacity={ROOF_OPACITY} />}
        </group>
      ))}
      {kind === "glass" &&
        [-1, 1].map((s) => (
          <mesh key={s} position={[(s * half) / 2, (eave + ridge) / 2, (floor.z0 + floor.z1) / 2]} rotation={[0, 0, -s * tilt]}>
            <boxGeometry args={[slope, 0.04, d]} />
            <meshStandardMaterial color={COLOURS.mist} roughness={0.2} metalness={0} transparent opacity={0.1} depthWrite={false} />
          </mesh>
        ))}
      {zs.flatMap((z) => [-1, 1].map((s) => <Block key={`${z}${s}`} x={s * half} z={z} w={beam * 1.6} h={eave} d={beam * 1.6} color={colour} opacity={ROOF_OPACITY} />))}
    </group>
  );
}

/**
 * Round trees as in Hero 2.0: a wood trunk, a deep green crown and a lighter cap where the sun catches it. Low
 * enough that every crown stays under the roof's eave (critique F2: no lollipops over the roof).
 */
function Trees({ spots, base = 0 }: { spots: [number, number][]; base?: number }) {
  return (
    <group>
      {spots.map(([x, z], i) => {
        const r = 1.1 + (i % 3) * 0.25;
        const trunk = 1.2;
        return (
          <group key={`${x}${z}`} position={[x, base, z]}>
            <Block x={0} z={0} w={0.3} h={trunk} d={0.3} color={COLOURS.trunk} />
            <mesh position={[0, trunk + r * 0.8, 0]} scale={[1, 0.85, 1]}>
              <sphereGeometry args={[r, 18, 12]} />
              <Matte color={COLOURS.tree} />
            </mesh>
            <mesh position={[-r * 0.25, trunk + r * 1.15, r * 0.2]}>
              <sphereGeometry args={[r * 0.55, 14, 10]} />
              <Matte color={COLOURS.treeLight} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** Terraço da Lagoa: the house behind, its open deck with the pool, the sand, then the sea. */
function BeachHouse({ layout }: { layout: TwinLayout }) {
  const { floor } = layout;
  const { w, d } = size(floor);
  return (
    <group>
      <Block x={0} z={floor.z1 + 3} w={w + 80} h={0.02} d={5} y={-0.6} color={COLOURS.sand} />
      {/* The sea, lighter than the night sky so it reads as water, not as a hole under the model (critique F2). */}
      <Block x={0} z={floor.z1 + 45.5} w={w + 80} h={0.02} d={80} y={-0.62} color={COLOURS.sea} />
      {/* A wooden deck. */}
      <Block x={0} z={0} w={w + 1} h={0.6} d={d + 1} y={-0.6} color={COLOURS.wood} />
      <Block x={0} z={0} w={w} h={0.02} d={d} color={COLOURS.woodLight} />
      {/* A low glass rail along the sides and the front; steps down to the sand at the entrance. */}
      {[floor.x0 - 0.3, floor.x1 + 0.3].map((x) => (
        <Block key={x} x={x} z={0} w={0.08} h={1} d={d} color={COLOURS.mist} />
      ))}
      {[-1, 1].map((s) => (
        <Block key={s} x={s * (w / 4 + 1.5)} z={floor.z1 + 0.3} w={w / 2 - 3} h={1} d={0.08} color={COLOURS.mist} />
      ))}
      <Steps x0={-ENTRANCE_WIDTH / 2} x1={ENTRANCE_WIDTH / 2} z={floor.z1 + 0.75} ground={-0.6} out={1} />
      {/* The house: two storeys behind the deck, its upper floor stepped back to a terrace. */}
      <Block x={0} z={floor.z0 - 5} w={w * 0.8} h={3.4} d={10} y={-0.6} color={COLOURS.white} />
      <Block x={-w * 0.1} z={floor.z0 - 6.5} w={w * 0.5} h={3} d={7} y={2.8} color={COLOURS.white} />
      <Block x={0} z={floor.z0 - 0.4} w={w * 0.8} h={0.2} d={1} y={2.8} color={COLOURS.paper} />
      <Trees spots={[[-w / 2 - 3, floor.z0 - 2], [w / 2 + 3, floor.z0 - 4], [w / 2 + 4, floor.z1 + 3]]} base={-0.6} />
    </group>
  );
}

/** Water flush with the floor (a hair above it, so it shows), with a white coping round it. */
function Pool({ rect }: { rect: Rect }) {
  const [x, z] = centre(rect);
  const { w, d } = size(rect);
  return (
    <group>
      <Block x={x} z={z} w={w} h={0.03} d={d} color={COLOURS.pool} />
      {[
        [rect.x0, rect.z0, rect.x1, rect.z0],
        [rect.x0, rect.z1, rect.x1, rect.z1],
        [rect.x0, rect.z0, rect.x0, rect.z1],
        [rect.x1, rect.z0, rect.x1, rect.z1],
      ].map(([ax, az, bx, bz]) => (
        <Block key={`${ax}${az}${bx}${bz}`} x={(ax + bx) / 2} z={(az + bz) / 2} w={Math.max(bx - ax, 0.25)} h={0.06} d={Math.max(bz - az, 0.25)} color={COLOURS.white} />
      ))}
    </group>
  );
}

/** Galpão Recreio's mezzanine over the front left, on the twin's columns (which the layout keeps clear), with a rail. */
function Mezzanine({ floor, layout }: { floor: Rect; layout: TwinLayout }) {
  const level = COLUMN_HEIGHT;
  const edge = Math.max(...layout.twin.columns.map(([x]) => x)) + COLUMN_SIZE / 2;
  const back = Math.min(...layout.twin.columns.map(([, z]) => z)) - COLUMN_SIZE / 2;
  const w = edge - floor.x0;
  const d = floor.z1 - back;
  const x = (floor.x0 + edge) / 2;
  const z = (back + floor.z1) / 2;
  return (
    <group>
      <Block x={x} z={z} w={w} h={0.3} d={d} y={level} color={COLOURS.white} />
      <Block x={edge} z={z} w={0.08} h={1} d={d} y={level + 0.3} color={COLOURS.mist} />
      <Block x={x} z={back} w={w} h={1} d={0.08} y={level + 0.3} color={COLOURS.mist} />
    </group>
  );
}

/**
 * Sítio das Bromélias: the covered hall (a roof on posts, open sides) on a terrace cut into the hillside: lawns
 * step up behind it and down in front, a pool on each lower lawn, trees all round.
 */
function HillsideHall({ floor }: { floor: Rect }) {
  const { w, d } = size(floor);
  // Each terrace is solid down to below the lowest, so the steps between them read as banks, not gaps.
  // Mown grass, the terraces alternating its two greens as Hero 2.0's bands.
  const terrace = (z: number, depth: number, y: number) => (
    <Block x={0} z={z} w={w + 40} h={y + 4} d={depth} y={-4} color={Math.round(y / 1.6) % 2 === 0 ? COLOURS.grass : COLOURS.grassMown} />
  );
  return (
    <group>
      {terrace(0, d + 8, 0)}
      {terrace(floor.z0 - 10, 12, 1.6)}
      {terrace(floor.z0 - 20, 8, 3.2)}
      {terrace(floor.z1 + 9, 10, -1.6)}
      {terrace(floor.z1 + 19, 10, -3.2)}
      <Block x={10} z={floor.z1 + 9} w={9} h={0.03} d={5} y={-1.6} color={COLOURS.pool} />
      <Block x={-12} z={floor.z1 + 19} w={6} h={0.03} d={4} y={-3.2} color={COLOURS.pool} />
      <Plinth floor={floor} margin={1} />
      <Trees
        spots={[[-w / 2 - 5, -6], [-w / 2 - 6, 5], [w / 2 + 5, -4], [w / 2 + 6, 7], [-w / 2 - 4, floor.z0 - 3]]}
      />
      <Trees spots={[[-14, floor.z0 - 9], [-2, floor.z0 - 11], [9, floor.z0 - 8], [20, floor.z0 - 10]]} base={1.6} />
      <Trees spots={[[-22, floor.z0 - 20], [-6, floor.z0 - 21], [12, floor.z0 - 19], [26, floor.z0 - 21]]} base={3.2} />
      <Trees spots={[[-18, floor.z1 + 8], [22, floor.z1 + 10]]} base={-1.6} />
      <Trees spots={[[0, floor.z1 + 20], [18, floor.z1 + 19]]} base={-3.2} />
    </group>
  );
}

/**
 * Centro de Eventos Atlântico: a plain air-conditioned hall, one of four on a business-centre floor. The floor
 * plate stands on its own (a storey of a tower); the other three halls are empty rooms beside and behind ours, with
 * the lift core and corridor between them. Air-conditioning units sit high on our hall's back wall.
 */
function BusinessFloor({ floor }: { floor: Rect }) {
  const { w, d } = size(floor);
  const gap = 5;
  const halls: [number, number][] = [
    [-(w + gap), 0],
    [0, -(d + gap)],
    [-(w + gap), -(d + gap)],
  ];
  const plate: Rect = { x0: floor.x0 - w - gap - 2, x1: floor.x1 + 2, z0: floor.z0 - d - gap - 2, z1: floor.z1 + 4 };
  const { w: pw, d: pd } = size(plate);
  return (
    <group>
      <Block x={(plate.x0 + plate.x1) / 2} z={(plate.z0 + plate.z1) / 2} w={pw} h={0.8} d={pd} y={-0.8} color={COLOURS.paper} />
      <Carpet floor={floor} />
      <Walls floor={floor} back="tall" />
      {[-1, 0, 1].map((i) => (
        <Block key={i} x={i * (w / 3)} z={floor.z0 + 0.35} w={2.2} h={0.6} d={0.4} y={WALL.tall - 1.1} color={COLOURS.mist} />
      ))}
      {halls.map(([hx, hz]) => (
        <group key={`${hx}${hz}`} position={[hx, 0, hz]}>
          <Walls floor={floor} back="low" colour={COLOURS.white} />
        </group>
      ))}
      <Block x={-(w + gap) / 2} z={-(d + gap) / 2} w={4} h={WALL.tall} d={8} color={COLOURS.white} />
      <Block x={-(w + gap) / 2} z={-(d + gap) / 2} w={1.6} h={WALL.tall + 0.02} d={6} color={COLOURS.mist} />
    </group>
  );
}

function gable(width: number, height: number) {
  const shape = new Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();
  return shape;
}

