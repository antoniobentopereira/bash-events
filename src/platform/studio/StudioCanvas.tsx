// The 3D Studio's canvas: react-three-fiber and drei (ADR 0001), in a chunk of its own that only the Studio
// route loads (Studio.tsx imports it lazily), so the Site and the rest of the Platform download none of it.
// Every model is made here from simple shapes: the room dressed for the party in Hero 2.0's festa colours
// (ticket 71), matte volumes and two patterns drawn in code, nothing downloaded. Units are metres. The chosen
// venue's twin comes from TwinModel; where the event's objects (and the strings of lights) stand in it comes from
// twinLayout, the preset views from studioViews and the people from studioPeople (all three tested).

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { OrbitControls } from "@react-three/drei";
import { BufferGeometry, Color, Line, LineBasicMaterial, Matrix4, Vector3, type InstancedMesh, type MeshStandardMaterial, type PointLight } from "three";
import type { SceneObject, SpeakerSize, StudioScene } from "../../event-state/studioScene";
import { GUESTS } from "../../guests";
import { Block, COLOURS, CROWD_COLOURS, Highlighted, Matte, PARTY_COLOURS, pattern, Repeated, SELECTED_COLOUR, type Placement } from "./modelParts";
import { CHAIR_RADIUS, studioPeople, type Person, type StudioTime } from "./studioPeople";
import { focusPoint, framing, ORBIT, showsRoof, studioView, type Pose, type StudioViewId, type Vec3 } from "./studioViews";
import { TwinModel } from "./TwinModel";
import { centre as middle, STRING, stringLights, twinLayout, type LightString, type Rect, type TwinLayout } from "./twinLayout";

/** A preset view the visitor asked for; `ask` counts the asks, so choosing the same view again moves the camera back. */
export interface ViewRequest {
  id: StudioViewId;
  ask: number;
}

/** A feature the visitor picked in the list: the camera glides to frame its objects; `ask` counts the asks. */
export interface FocusRequest {
  featureId: string;
  ask: number;
}

/** Where the camera frames the focused feature's objects (null: nothing small to frame), and which ask it answers. */
type FocusAt = { point: Vec3 | null; ask: number };

/** The feature(s) under the pointer and where the pointer is on the page, or null when it is over none. */
export type Hover = { ids: string[]; x: number; y: number } | null;

export interface StudioCanvasProps {
  scene: StudioScene;
  label: string;
  view: ViewRequest;
  time: StudioTime;
  people: boolean;
  /** The visitor started turning the camera themselves, so it has left the preset view. */
  onOrbit: () => void;
  /**
   * Tour step 6 (ticket 46): the camera turns once, slowly, around the room; a new number turns it again. Null: the
   * camera never moves by itself. Under reduced motion it stays still.
   */
  orbit: number | null;
  /** The selected feature's id (its objects show in the selection colour), or null. */
  selected: string | null;
  /** Clicking a feature's object selects it; clicking empty space clears the selection (null). */
  onSelect: (featureId: string | null) => void;
  /** The last feature picked in the list, whose objects the camera frames; null before any. */
  focus: FocusRequest | null;
  /** The pointer moved over a feature's objects, or off them (null). */
  onHover: (hover: Hover) => void;
}

/** How long the camera takes to glide to a preset view (instant under reduced motion). */
const VIEW_SECONDS = 1.2;
/** How long Tour step 6's one slow turn around the room takes. */
const ORBIT_SECONDS = 24;
/** How long each party colour holds on a light rig before the next takes over. */
const COLOUR_SECONDS = 3;
/** A chair's seat height, where a seated token sits. */
const SEAT_HEIGHT = 0.48;

export default function StudioCanvas({ scene, label, view, time, people, onOrbit, orbit, selected, onSelect, focus, onHover }: StudioCanvasProps) {
  const layout = useMemo(() => twinLayout(scene), [scene]);
  const reduced = usePrefersReducedMotion();
  const night = time === "night";
  const objects = scene.inScene.map((item) => item.object);
  const has = (kind: SceneObject["kind"]) => objects.some((o) => o.kind === kind);
  const venue = objects.find((o): o is Extract<SceneObject, { kind: "venue" }> => o.kind === "venue");
  const speakers = objects.find((o): o is Extract<SceneObject, { kind: "speakers" }> => o.kind === "speakers");
  const crowd = useMemo(() => (venue ? studioPeople(layout, GUESTS, time) : []), [layout, time, venue]);
  /** The ids of the features that put this kind of object in the scene, in the plan's order. */
  const ids = (kind: SceneObject["kind"]) => scene.inScene.filter((item) => item.object.kind === kind).map((item) => item.feature.id);
  const selection = useMemo(() => ({ selected, onSelect, onHover }), [selected, onSelect, onHover]);
  /** Where the camera frames the focused feature's objects: null for the venue and the decoration (the whole room). */
  const focusAt = useMemo((): FocusAt | null => {
    if (!focus) return null;
    const item = scene.inScene.find((i) => i.feature.id === focus.featureId);
    if (!item) return null;
    const kind = item.object.kind;
    return { point: focusPoint(layout, kind, ids(kind).indexOf(focus.featureId)), ask: focus.ask };
    // `ids` reads the scene, which is a dependency.
  }, [focus, layout, scene]);
  // Leaving the Studio while over an object must not leave the page's pointer a hand, nor its name.
  useEffect(
    () => () => {
      document.body.style.cursor = "";
      onHover(null);
    },
    [onHover],
  );
  const wrapper = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(wrapper);
  const seats = useMemo(() => (venue ? chairs(layout.tables, venue.seatsPerTable) : []), [layout, venue]);
  const tableTops = useMemo(() => layout.tables.map(([x, z]) => ({ x, y: 0.38, z })), [layout]);
  const flowers = useMemo(() => layout.tables.map(([x, z]) => ({ x, y: 0.92, z })), [layout]);
  const strings = useMemo(() => stringLights(layout), [layout]);

  return (
    <div ref={wrapper} className={night ? "studio-canvas" : "studio-canvas is-day"} role="img" aria-label={label}>
      {/*
       * At night the lights move, so frames run all the time while the canvas is on screen; otherwise (and once it
       * is scrolled away) only when something changes.
       */}
      <Canvas
        camera={{ fov: 38, position: studioView("overview", layout, 16 / 9).position }}
        dpr={[1, 2]}
        frameloop={night && !reduced && onScreen ? "always" : "demand"}
        // A click (not a drag) that hits no feature's object clears the selection.
        onPointerMissed={() => onSelect(null)}
      >
        <Selection.Provider value={selection}>
        <OrbitControls makeDefault enableDamping {...ORBIT} />
        <CameraRig layout={layout} view={view} orbit={orbit} focus={focusAt} reduced={reduced} onOrbit={onOrbit} />
        {night ? (
          <>
            <color attach="background" args={[COLOURS.night]} />
            {/*
             * A real night (critique F2): the sky and the moon well below the day, so the party's own lights carry
             * the room: the rigs, the dance floor's glow and the string lights, which also warm the tables.
             */}
            <hemisphereLight args={[COLOURS.mist, COLOURS.night, 0.32]} />
            <directionalLight position={[12, 20, 10]} intensity={0.18} color={COLOURS.mist} />
          </>
        ) : (
          <>
            <color attach="background" args={[COLOURS.paper]} />
            <hemisphereLight args={[COLOURS.white, COLOURS.mist, 1.1]} />
            <directionalLight position={[12, 20, 10]} intensity={1.6} />
            <directionalLight position={[-14, 10, -6]} intensity={0.4} />
          </>
        )}

        {/* The room itself is not a feature: clicking it is a click on empty space, and it hides what is behind it. */}
        <Room layout={layout} roof={showsRoof(view.id)} />
        {venue && (
          // The venue's feature is its room's furniture: the dance floor and the round tables.
          <Selectable ids={ids("venue")}>
            <DanceFloor rect={layout.danceFloor} night={night} moving={!reduced} />
            {/* White cloths falling to the floor, and gold chairs round them. */}
            <Repeated at={tableTops}>
              <cylinderGeometry args={[0.82, 0.92, 0.76, 24]} />
            </Repeated>
            <Repeated at={seats} color={COLOURS.gold}>
              <boxGeometry args={[0.36, SEAT_HEIGHT, 0.36]} />
            </Repeated>
          </Selectable>
        )}
        {layout.booth && (
          <Selectable ids={ids("dj-booth")}>
            <DjBooth rect={layout.booth} />
          </Selectable>
        )}
        {speakers && (
          <Selectable ids={ids("speakers")}>
            {layout.speakers.map((rect) => (
              <SpeakerStack key={rect.x0} rect={rect} size={speakers.size} />
            ))}
          </Selectable>
        )}
        {/* Each bar and buffet feature has its own stretch of wall, in the plan's order. */}
        {layout.bars.map((rect, i) => (
          <Selectable key={rect.z0} ids={ids("bar").slice(i, i + 1)}>
            <Bar rect={rect} />
          </Selectable>
        ))}
        {layout.buffets.map((rect, i) => (
          <Selectable key={rect.z0} ids={ids("buffet").slice(i, i + 1)}>
            <Buffet rect={rect} />
          </Selectable>
        ))}
        {layout.cake && (
          <Selectable ids={ids("cake-table")}>
            <CakeTable rect={layout.cake} />
          </Selectable>
        )}
        {has("light-rigs") && (
          <Selectable ids={ids("light-rigs")}>
            <LightRigs rect={layout.danceFloor} night={night} moving={!reduced} />
          </Selectable>
        )}
        {has("decoration") && (
          <Selectable ids={ids("decoration")}>
            <Arch x={0} z={layout.floor.z1 - 0.6} width={5} />
            <Arch x={middle(layout.danceFloor)[0]} z={layout.danceFloor.z1 + 0.3} width={4} />
            {venue && (
              // The decoration's blush flowers in the middle of each round table.
              <Repeated at={flowers} color={COLOURS.blush}>
                <sphereGeometry args={[0.2, 16, 12]} />
              </Repeated>
            )}
            <StringLights strings={strings} night={night} />
          </Selectable>
        )}
        {people && <People crowd={crowd} />}
        </Selection.Provider>
      </Canvas>
    </div>
  );
}

const Selection = createContext<{ selected: string | null; onSelect: (featureId: string | null) => void; onHover: (hover: Hover) => void }>({
  selected: null,
  onSelect: () => {},
  onHover: () => {},
});

/** A drag that ends where it started still counts as turning the camera, not as a click. */
const isDrag = (event: ThreeEvent<MouseEvent>) => event.delta > 2;

/** The venue twin. A click on it is like a click on empty space (it clears the selection), and it stops at the wall. */
function Room({ layout, roof }: { layout: TwinLayout; roof: boolean }) {
  const { onSelect } = useContext(Selection);
  return (
    <group
      onClick={(event) => {
        event.stopPropagation();
        if (!isDrag(event)) onSelect(null);
      }}
    >
      <TwinModel layout={layout} roof={roof} />
    </group>
  );
}

/**
 * The objects a feature puts in the scene: clicking any of them selects the feature (the pointer turns into a hand
 * over them), and while it is selected its parts take the selection colour (Highlighted). Features can share
 * objects (DJ 1 and DJ 2 share the booth): selecting any of them highlights the objects, and a click on them keeps
 * the one already selected, else picks the first.
 */
function Selectable({ ids, children }: { ids: string[]; children: ReactNode }) {
  const { selected, onSelect, onHover } = useContext(Selection);
  if (ids.length === 0) return <>{children}</>;
  const isSelected = selected !== null && ids.includes(selected);
  return (
    <group
      onClick={(event) => {
        event.stopPropagation();
        if (!isDrag(event)) onSelect(isSelected ? selected : ids[0]);
      }}
      // Over a feature's objects the pointer turns into a hand and the Studio names the feature beside it.
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerMove={(event) => {
        event.stopPropagation();
        onHover({ ids, x: event.nativeEvent.clientX, y: event.nativeEvent.clientY });
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
        onHover(null);
      }}
    >
      <Highlighted.Provider value={isSelected}>{children}</Highlighted.Provider>
    </group>
  );
}

function usePrefersReducedMotion(): boolean {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const list = matchMedia(query);
    const change = () => setReduced(list.matches);
    list.addEventListener("change", change);
    return () => list.removeEventListener("change", change);
  }, []);
  return reduced;
}

/** Whether the element is on screen at all (an IntersectionObserver); true until the first answer. */
function useOnScreen(element: RefObject<HTMLElement | null>): boolean {
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const target = element.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [element]);
  return onScreen;
}

/** Every chair round every round table, facing it. */
function chairs(tables: [number, number][], seats: number): Placement[] {
  return tables.flatMap(([x, z]) =>
    Array.from({ length: seats }, (_, i) => {
      const angle = (i / seats) * Math.PI * 2;
      return { x: x + Math.cos(angle) * CHAIR_RADIUS, y: SEAT_HEIGHT / 2, z: z + Math.sin(angle) * CHAIR_RADIUS, turn: -angle };
    }),
  );
}

type Controls = { target: Vector3; update: () => void } & {
  addEventListener: (type: "start", listener: () => void) => void;
  removeEventListener: (type: "start", listener: () => void) => void;
};

const UP = new Vector3(0, 1, 0);
/** Scratch vector for the turn (no allocation per frame). */
const turnOffset = new Vector3();

/**
 * Moves the camera to the preset view the visitor chose: at once when the Studio opens and under reduced motion,
 * otherwise in an eased glide. The orbit controls stay on throughout; turning the camera mid-glide stops the glide.
 * At Tour step 6 it also turns the camera once around the room, easing in and out and ending where it began; the
 * visitor turning the camera or choosing a view stops the turn. A feature picked in the list brings the camera,
 * the same way, close to its objects (critique F4), so the highlight is never out of sight.
 */
function CameraRig({
  layout,
  view,
  orbit,
  focus,
  reduced,
  onOrbit,
}: {
  layout: TwinLayout;
  view: ViewRequest;
  orbit: number | null;
  focus: FocusAt | null;
  reduced: boolean;
  onOrbit: () => void;
}) {
  const { camera, size, invalidate } = useThree();
  const controls = useThree((state) => state.controls) as unknown as Controls | null;
  const glide = useRef<{ from: Pose; to: Pose; start: number } | null>(null);
  const turn = useRef<{ offset: Vector3; start: number } | null>(null);
  const placed = useRef(false);

  useLayoutEffect(() => {
    if (!controls) return;
    const to = studioView(view.id, layout, size.width / size.height);
    turn.current = null;
    if (!placed.current || reduced) {
      placed.current = true;
      glide.current = null;
      camera.position.set(...to.position);
      controls.target.set(...to.target);
      controls.update();
    } else {
      const from: Pose = { position: camera.position.toArray(), target: controls.target.toArray() as Pose["target"] };
      glide.current = { from, to, start: performance.now() };
    }
    invalidate();
    // Only a new ask moves the camera: a resize or a change of reduced motion leaves it where it is.
  }, [view, controls]);

  // A feature picked in the list: glide to frame its objects (at once under reduced motion). The camera has then
  // left the preset view. The venue and the decoration fill the room: the camera stays where it is.
  useEffect(() => {
    if (!controls || !focus?.point) return;
    const from: Pose = { position: camera.position.toArray(), target: controls.target.toArray() as Pose["target"] };
    const to = framing(focus.point, from);
    turn.current = null;
    onOrbit();
    if (reduced) {
      glide.current = null;
      camera.position.set(...to.position);
      controls.target.set(...to.target);
      controls.update();
    } else {
      glide.current = { from, to, start: performance.now() };
    }
    invalidate();
    // Only a new ask moves the camera.
  }, [focus?.ask, controls]);

  // Runs after the view is placed (a layout effect), so the turn starts from Overview.
  useEffect(() => {
    if (!controls || orbit === null || reduced) {
      turn.current = null;
      return;
    }
    turn.current = { offset: camera.position.clone().sub(controls.target), start: performance.now() };
    invalidate();
  }, [orbit, controls, reduced]);

  useEffect(() => {
    if (!controls) return;
    const start = () => {
      glide.current = null;
      turn.current = null;
      onOrbit();
    };
    controls.addEventListener("start", start);
    return () => controls.removeEventListener("start", start);
  }, [controls, onOrbit]);

  useFrame(() => {
    const turning = turn.current;
    if (turning && controls) {
      const progress = Math.min(1, (performance.now() - turning.start) / (ORBIT_SECONDS * 1000));
      const eased = (1 - Math.cos(progress * Math.PI)) / 2;
      turnOffset.copy(turning.offset).applyAxisAngle(UP, eased * Math.PI * 2);
      camera.position.copy(controls.target).add(turnOffset);
      controls.update();
      if (progress < 1) invalidate();
      else turn.current = null;
    }
    const current = glide.current;
    if (!current || !controls) return;
    const progress = Math.min(1, (performance.now() - current.start) / (VIEW_SECONDS * 1000));
    const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
    const mix = (a: number[], b: number[]) => a.map((v, i) => v + (b[i] - v) * eased) as Pose["position"];
    camera.position.set(...mix(current.from.position, current.to.position));
    controls.target.set(...mix(current.from.target, current.to.target));
    controls.update();
    if (progress < 1) invalidate();
    else glide.current = null;
  });
  return null;
}

const nextColour = new Color();

/**
 * A party colour at a time in seconds, fading from one to the next; `offset` shifts each light along the cycle (a
 * whole number at time 0 gives a pure party colour, which is how the lights hold still under reduced motion).
 */
function partyColour(target: Color, seconds: number, offset: number): Color {
  const step = seconds / COLOUR_SECONDS + offset;
  const i = Math.floor(step);
  const at = (n: number) => PARTY_COLOURS[n % PARTY_COLOURS.length];
  const fade = Math.min(1, (step - i) * 3); // hold, then a short fade into the next colour
  return target.set(at(i)).lerp(nextColour.set(at(i + 1)), fade);
}

/**
 * The parquet dance floor (Hero 2.0's 2 m boards); at night it glows warm from within, breathing slowly unless
 * motion is reduced, so it stays the brightest thing in the room.
 */
function DanceFloor({ rect, night, moving }: { rect: Rect; night: boolean; moving: boolean }) {
  const [x, z] = middle(rect);
  const w = rect.x1 - rect.x0;
  const d = rect.z1 - rect.z0;
  const material = useRef<MeshStandardMaterial>(null);
  const highlighted = useContext(Highlighted);
  const boards = pattern("parquet", w, d);
  useFrame(({ clock }) => {
    if (material.current && night && !highlighted) material.current.emissiveIntensity = moving ? 0.75 + 0.2 * Math.sin(clock.elapsedTime * 1.1) : 0.75;
  });
  return (
    <mesh position={[x, 0.04, z]}>
      <boxGeometry args={[w, 0.08, d]} />
      <meshStandardMaterial
        // A new material between selected and not, so the texture maps never linger.
        key={highlighted ? "selected" : "boards"}
        ref={material}
        color={highlighted ? SELECTED_COLOUR : COLOURS.white}
        map={highlighted ? null : boards}
        roughness={0.8}
        metalness={0}
        emissive={highlighted ? SELECTED_COLOUR : night ? COLOURS.white : "#000000"}
        emissiveMap={highlighted ? null : boards}
        emissiveIntensity={highlighted ? 0.35 : night ? 0.75 : 0}
      />
    </mesh>
  );
}

/** The DJ booth as in Hero 2.0: a night blue riser and desk with a red front, the decks on top. */
function DjBooth({ rect }: { rect: Rect }) {
  const [x, z] = middle(rect);
  return (
    <group>
      <Block x={x} z={z} w={rect.x1 - rect.x0} h={0.4} d={rect.z1 - rect.z0} color={COLOURS.night} />
      <Block x={x} z={z + 0.2} w={2.6} h={1.1} d={0.9} y={0.4} color={COLOURS.night} />
      <Block x={x} z={z + 0.66} w={2.4} h={0.8} d={0.04} y={0.55} color={COLOURS.red} />
      {[-0.6, 0.6].map((dx) => (
        <Block key={dx} x={x + dx} z={z + 0.2} w={0.7} h={0.06} d={0.5} y={1.5} color={COLOURS.slate} />
      ))}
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

/** A bar as in Hero 2.0: a night blue counter with a wood top facing the room, lit shelves on the back bar. */
function Bar({ rect }: { rect: Rect }) {
  const [, z] = middle(rect);
  const length = rect.z1 - rect.z0;
  return (
    <group>
      <Block x={rect.x0 + 0.5} z={z} w={1} h={1.04} d={length} color={COLOURS.night} />
      <Block x={rect.x0 + 0.45} z={z} w={1.2} h={0.08} d={length + 0.1} y={1.04} color={COLOURS.wood} />
      <Block x={rect.x1 - 0.25} z={z} w={0.5} h={1.9} d={length - 1} color={COLOURS.wood} />
      {[0.9, 1.4].map((y) => (
        <Block key={y} x={rect.x1 - 0.52} z={z} w={0.06} h={0.12} d={length - 1.4} y={y} color={COLOURS.window} />
      ))}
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
      {/* Three tiers, blush, white and blush, as Hero 2.0's cake. */}
      {[0.45, 0.34, 0.24].map((r, i) => (
        <mesh key={r} position={[0, 0.8 + 0.15 + i * 0.3, 0]}>
          <cylinderGeometry args={[r, r, 0.3, 24]} />
          <Matte color={i === 1 ? COLOURS.white : COLOURS.blush} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * A truss over the dance floor with spotlights hanging from it. By day the lights are off (world blue heads); at
 * night each head glows in one of Bash's party colours and slowly moves through them, and two coloured lights wash
 * the dance floor. Under reduced motion the colours hold still.
 */
function LightRigs({ rect, night, moving }: { rect: Rect; night: boolean; moving: boolean }) {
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
  const heads = [-0.375, -0.125, 0.125, 0.375].flatMap((f) => [-1, 1].map((side): [number, number] => [x + f * width, z + (side * depth) / 2]));
  const materials = useRef<(MeshStandardMaterial | null)[]>([]);
  const washes = useRef<(PointLight | null)[]>([]);
  const colour = useMemo(() => new Color(), []);

  useFrame(({ clock }) => {
    if (!night) return;
    const seconds = moving ? clock.elapsedTime : 0;
    materials.current.forEach((m, i) => {
      if (!m) return;
      partyColour(colour, seconds, moving ? i * 0.6 : i);
      m.color.copy(colour);
      m.emissive.copy(colour);
    });
    washes.current.forEach((light, i) => light && partyColour(light.color, seconds, moving ? i * 2.5 : i * 2));
  });

  return (
    <group>
      {corners.map(([cx, cz]) => (
        <Block key={`${cx}${cz}`} x={cx} z={cz} w={0.2} h={top} d={0.2} color={COLOURS.slate} />
      ))}
      <Block x={x} z={rect.z0} w={width} h={0.2} d={0.2} y={top} color={COLOURS.slate} />
      <Block x={x} z={rect.z1} w={width} h={0.2} d={0.2} y={top} color={COLOURS.slate} />
      <Block x={rect.x0} z={z} w={0.2} h={0.2} d={depth} y={top} color={COLOURS.slate} />
      <Block x={rect.x1} z={z} w={0.2} h={0.2} d={depth} y={top} color={COLOURS.slate} />
      {heads.map(([hx, hz], i) => (
        <mesh key={`${hx}${hz}`} position={[hx, top - 0.3, hz]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.22, 0.4, 12]} />
          {/* A new material at the change of day and night, so the day's starts unlit. */}
          <meshStandardMaterial
            key={night ? "night" : "day"}
            ref={(m) => {
              materials.current[i] = m;
            }}
            color={night ? PARTY_COLOURS[i % PARTY_COLOURS.length] : COLOURS.worldBlue}
            emissive={night ? PARTY_COLOURS[i % PARTY_COLOURS.length] : "#000000"}
            emissiveIntensity={night ? 1.2 : 0}
            roughness={0.95}
            metalness={0}
          />
        </mesh>
      ))}
      {night &&
        [-1, 1].map((side, i) => (
          <pointLight
            key={side}
            ref={(light) => {
              washes.current[i] = light;
            }}
            position={[x + (side * width) / 4, top - 0.6, z]}
            intensity={40}
            distance={12}
            decay={1.6}
          />
        ))}
    </group>
  );
}

/**
 * The guests as the Hero world's crowd: small round dots in its colours, no faces, no motion, so they read as a
 * crowd, not a fence (critique F2). One instanced shape for those sitting, one for those dancing.
 */
function People({ crowd }: { crowd: Person[] }) {
  const seated = crowd.filter((p) => p.seated);
  const dancing = crowd.filter((p) => !p.seated);
  return (
    <>
      {/* Sitting on a chair: a dot just above the seat. Standing on the dance floor: a short token. */}
      <Tokens people={seated} radius={0.2} length={0} y={SEAT_HEIGHT + 0.2} />
      <Tokens people={dancing} radius={0.18} length={0.2} y={0.08 + 0.18 + 0.1} />
    </>
  );
}

function Tokens({ people, radius, length, y }: { people: Person[]; radius: number; length: number; y: number }) {
  const mesh = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const place = new Matrix4();
    const tone = new Color();
    people.forEach((p, i) => {
      m.setMatrixAt(i, place.makeTranslation(p.x, y, p.z));
      m.setColorAt(i, tone.set(CROWD_COLOURS[p.tone % CROWD_COLOURS.length]));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    invalidate();
  }, [people, y, invalidate]);
  if (people.length === 0) return null;
  return (
    // A new mesh when the count changes (day and night), since an instanced mesh's size is fixed.
    <instancedMesh key={people.length} ref={mesh} args={[undefined, undefined, people.length]} frustumCulled={false}>
      <capsuleGeometry args={[radius, length, 4, 12]} />
      <Matte />
    </instancedMesh>
  );
}

/** Where the flower clusters sit along an arch's curve, and their colours (Hero 2.0: blush, white and red). */
const ARCH_FLOWERS = [0.06, 0.2, 0.34, 0.5, 0.66, 0.8, 0.94].map((f, i) => ({ f, colour: [COLOURS.blush, COLOURS.white, COLOURS.flowerRed][i % 3] }));

/** A flower arch in the moodboard's blush and ivory, with clusters of blush, white and red flowers over it: one at the entrance, one framing the dance floor. */
function Arch({ x, z, width }: { x: number; z: number; width: number }) {
  const radius = width / 2;
  return (
    <group position={[x, 0, z]}>
      {[-1, 1].map((side) => (
        <Block key={side} x={side * radius} z={0} w={0.3} h={2.2} d={0.3} color={COLOURS.ivory} />
      ))}
      <mesh position={[0, 2.2, 0]}>
        <torusGeometry args={[radius, 0.18, 10, 32, Math.PI]} />
        <Matte color={COLOURS.blush} />
      </mesh>
      {ARCH_FLOWERS.map(({ f, colour }) => (
        <mesh key={f} position={[Math.cos(f * Math.PI) * radius, 2.2 + Math.sin(f * Math.PI) * radius, 0.05]}>
          <sphereGeometry args={[0.24, 12, 10]} />
          <Matte color={colour} />
        </mesh>
      ))}
    </group>
  );
}

/** The strings' wire: a fine blue-grey line (Hero 2.0's concrete), seen by day and at night; shared. */
const WIRE = new LineBasicMaterial({ color: COLOURS.concrete });

/**
 * The strings of lights: warm bulbs lit at night (and a warm light under each string, so the tables glow in a
 * dark room), off by day; slim wood posts at the ends. Bright at night whatever the sky does.
 */
function StringLights({ strings, night }: { strings: LightString[]; night: boolean }) {
  const highlighted = useContext(Highlighted);
  const bulbs = useMemo(() => strings.flatMap((s) => s.bulbs), [strings]);
  const mesh = useRef<InstancedMesh>(null);
  const invalidate = useThree((state) => state.invalidate);
  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const place = new Matrix4();
    bulbs.forEach((b, i) => m.setMatrixAt(i, place.makeTranslation(b.x, b.y, b.z)));
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    invalidate();
  }, [bulbs, invalidate]);
  const colour = highlighted ? SELECTED_COLOUR : COLOURS.bulb;
  // The fine wire each string hangs on, through its bulbs from post to post.
  const wires = useMemo(
    () =>
      strings.map((s) => {
        const points = [s.ends[0], ...s.bulbs.map((b) => [b.x, b.y, b.z]), s.ends[1]].map(([x, y, z]) => new Vector3(x, y, z));
        const wire = new Line(new BufferGeometry().setFromPoints(points), WIRE);
        // A wire is too fine to aim at: clicks and hovers pass through it (a line's pick zone is wider than it looks).
        wire.raycast = () => {};
        return wire;
      }),
    [strings],
  );
  useEffect(() => () => wires.forEach((wire) => wire.geometry.dispose()), [wires]);
  return (
    <group>
      {wires.map((wire) => (
        <primitive key={wire.id} object={wire} />
      ))}
      {strings.flatMap((s) => s.ends).map(([x, y, z]) => (
        <Block key={`${x}${z}`} x={x} z={z} w={0.08} h={y} d={0.08} color={COLOURS.wood} />
      ))}
      {bulbs.length > 0 && (
        <instancedMesh key={bulbs.length} ref={mesh} args={[undefined, undefined, bulbs.length]}>
          <sphereGeometry args={[0.07, 8, 6]} />
          <meshStandardMaterial color={colour} emissive={colour} emissiveIntensity={night ? 1.1 : highlighted ? 0.35 : 0.1} roughness={0.6} metalness={0} />
        </instancedMesh>
      )}
      {/* Always there, dark by day: the number of lights never changes, so Day and Night switch without recompiling shaders. */}
      {strings.map((s) => {
        const [[x0, , z], [x1]] = s.ends;
        return <pointLight key={z} position={[(x0 + x1) / 2, STRING.top + 1.2, z]} color={COLOURS.bulb} intensity={night ? 14 : 0} distance={16} decay={1.2} />;
      })}
    </group>
  );
}
