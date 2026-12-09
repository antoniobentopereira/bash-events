/*
 * The city at night (ticket 82a, storyboard shot 14, "Every one"): the realistic aerial the film pulls back to
 * from the tennis open at dusk, its venues lit among the streets for the Guardians' ticks, Ana's festa still a
 * wireframe on its lot in the middle. `City` is the scene inside a <World>; `CityCanvas` puts it on a canvas.
 * Its plan (streets, buildings, venues, cars) is plan.ts; what it is made of, kit.ts.
 *
 * The light comes from where it does at night: the street lamps' pools along every kerb, the windows, the cars'
 * lamps, the venues (strings of bulbs, lit marquees, floodlit stadiums, halls with coloured light), a low moon
 * and the haze lit orange by all of it. The tennis open is the real world of ticket 79a at dusk (its floodlights
 * on), set in its block; the festa is ticket 78's wireframe, drawn and not yet turned real.
 */
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { createContext, useContext, useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import type { CameraKey } from "../festa/cameras";
import { box, merge, metresUV } from "../festa/geometry";
import { FestaContext, HUE, makeFesta } from "../festa/kit";
import { surface, useAssets, type Assets } from "../festa/materials";
import type { RevealTiming } from "../festa/reveal";
import { Wireframe } from "../festa/Wireframe";
import { ShotCamera, useWorld, World, type Look } from "../festa/World";
import { DUSK_LOOK } from "../tennis/Sky";
import { drift } from "../motion";
import { Placed } from "../stage/Placed";
import { makeOpen, OpenContext } from "../tennis/kit";
import { Open } from "../tennis/Open";
import { buildingMaterial, glowing, glowTexture, lightMaterial, streakTexture, type CityUniforms } from "./kit";
import { BANKS, bridge, isAvenue, line, lineIndex, STREET_LINES, touchesWater, width, BLOCKS, BUILDINGS, CARS, carAt, drives, onWater, RIVER_HALF, riverZ, DOWNTOWN, EXTENT, FESTA_LOT, LAMPS, PARK, PARK_TREES, PARKS, ROOF_PLANT, TENNIS_AT, VENUES, type Venue } from "./plan";

/**
 * The tennis open's dusk look (DUSK_LOOK: exposure 1.1, bloom 0.6 above 2.5, no lift), so the cut from shot 13's
 * canvas lands on the same exposure and bloom; at night the lamps, bulbs and floods are far brighter than 2.5.
 */
export const CITY_LOOK: Look = DUSK_LOOK;

/** The haze and the sky at dusk (the tennis open's, shot 13) and at night over the city. */
const AIR = {
  dusk: { fog: new THREE.Color("#5b6474"), near: 60, far: 330, zenith: new THREE.Color("#3b4252"), horizon: new THREE.Color("#7c7f88") },
  night: { fog: new THREE.Color("#2a2230"), near: 300, far: 2900, zenith: new THREE.Color("#060a1c"), horizon: new THREE.Color("#3c2c30") },
};
/** How far into the night the air is, by the camera's height: dusk at the open's height, night once well above the roofs. */
export const nightBy = (height: number) => THREE.MathUtils.smoothstep(height, 30, 260);

/** The sky: a dome from the haze's colour at the horizon to deep blue overhead, darkening from dusk to night. */
function Air({ uniforms }: { uniforms: CityUniforms }) {
  const { scene, camera } = useThree();
  const { assets } = useCity();
  const dome = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: { zenith: { value: new THREE.Color() }, horizon: { value: new THREE.Color() } },
        vertexShader: "varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",
        fragmentShader:
          "uniform vec3 zenith; uniform vec3 horizon; varying vec3 vDir; void main() { float h = max(vDir.y, 0.0); gl_FragColor = vec4(mix(horizon, zenith, pow(h, 0.45)), 1.0); }",
      }),
    [],
  );
  const domeMesh = useRef<THREE.Mesh>(null);
  useLayoutEffect(() => {
    scene.fog = new THREE.Fog(AIR.night.fog, AIR.night.near, AIR.night.far);
    scene.background = AIR.night.fog.clone();
    scene.environment = assets.hdris.dusk;
    scene.environmentIntensity = 0.03;
    scene.environmentRotation.set(0, 0.4, 0);
  }, [scene, assets]);
  useWorld((t) => {
    uniforms.uTime.value = t;
    const n = nightBy(camera.position.y);
    const fog = scene.fog as THREE.Fog;
    fog.color.copy(AIR.dusk.fog).lerp(AIR.night.fog, n);
    fog.near = THREE.MathUtils.lerp(AIR.dusk.near, AIR.night.near, n);
    fog.far = THREE.MathUtils.lerp(AIR.dusk.far, AIR.night.far, n);
    (scene.background as THREE.Color).copy(fog.color);
    dome.uniforms.zenith.value.copy(AIR.dusk.zenith).lerp(AIR.night.zenith, n);
    dome.uniforms.horizon.value.copy(AIR.dusk.horizon).lerp(AIR.night.horizon, n);
    domeMesh.current?.position.copy(camera.position);
  });
  return (
    <mesh ref={domeMesh} material={dome} frustumCulled={false} renderOrder={-1}>
      <sphereGeometry args={[4000, 32, 16]} />
    </mesh>
  );
}

/** A low moon behind thin cloud: a cool key with long soft shadows over the middle of the city, and the sky's fill. */
function Moon() {
  const light = useMemo(() => {
    const l = new THREE.DirectionalLight("#9fb2d6", 0.08);
    l.position.set(-900, 700, 400);
    l.target.position.set(60, 0, 120);
    l.castShadow = true;
    const cam = l.shadow.camera;
    [cam.left, cam.right, cam.top, cam.bottom, cam.near, cam.far] = [-1000, 1000, 1000, -1000, 100, 2600];
    l.shadow.mapSize.set(4096, 4096);
    l.shadow.bias = -0.0005;
    l.shadow.normalBias = 0.6;
    l.shadow.radius = 2;
    return l;
  }, []);
  return (
    <>
      <primitive object={light} />
      <primitive object={light.target} />
      <hemisphereLight args={["#27304f", "#3a2a1c", 0.12]} />
    </>
  );
}

/** The city's materials, made once per canvas. */
function cityMaterials(assets: Assets, uniforms: CityUniforms) {
  const s = (o: Parameters<typeof surface>[1]) => surface(assets, o);
  const glow = glowTexture();
  const streak = streakTexture();
  return {
    asphalt: s({ texture: "asphalt", tint: "#3a3a3d", bump: 0.6, roughness: 0.9 }),
    pavement: s({ texture: "concrete", tint: "#6e6a66", bump: 0.6 }),
    lot: s({ texture: "concrete", tint: "#2c2e34", bump: 0.4 }),
    plant: s({ texture: "metal", tint: "#4a4c50", metalness: 0.3, roughness: 0.6, bump: 0.3 }),
    grass: s({ texture: "lawn", tint: "#26331f", bump: 0.8 }),
    water: new THREE.MeshPhysicalMaterial({ color: "#04060b", roughness: 0.12, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08 }),
    reflection: lightMaterial(glow, "#ffcf9a", 1.4),
    paving: s({ texture: "concrete", tint: "#9b8f80", bump: 0.5 }),
    pitch: s({ texture: "lawn", tint: "#3f7a3a", bump: 0.6 }),
    stands: s({ texture: "concrete", tint: "#7d7b78", bump: 0.6 }),
    canvas: s({ texture: "linen", tint: "#f4efe6", bump: 0.5, emissive: "#ffd9a8", emissiveIntensity: 2.6 }),
    leaves: s({ texture: "lawn", tint: "#2d3f26", bump: 0.8, roughness: 0.9 }),
    pole: s({ texture: "metal", tint: "#3a3d42", metalness: 0.6, roughness: 0.5, bump: 0.2 }),
    paint: s({ color: "#1d2026", roughness: 0.35, metalness: 0.6 }),
    buildings: buildingMaterial(assets, uniforms),
    sodium: glowing("#ffb25e", 9),
    led: glowing("#fff1dc", 9),
    bulb: glowing("#ffc070", 16),
    flood: glowing("#fff6ea", 30),
    beacon: glowing("#ff2a1a", 14),
    poolSodium: lightMaterial(glow, "#ff9a3c", 0.55),
    poolLed: lightMaterial(glow, "#f2ecff", 0.17),
    poolWarm: lightMaterial(glow, "#ffb46a", 2.2),
    poolWhite: lightMaterial(glow, "#f4f2ff", 1.4),
    poolColour: lightMaterial(glow, "#ffffff", 2.0),
    headlight: lightMaterial(streak, "#fff4e2", 6),
    taillight: lightMaterial(streak, "#ff1d10", 5),
    beam: lightMaterial(glow, "#fff0d6", 0.12),
    roofLight: lightMaterial(glow, "#ffffff", 3.2),
  };
}
type CityMaterials = ReturnType<typeof cityMaterials>;
type CityKit = { assets: Assets; mats: CityMaterials; uniforms: CityUniforms };

const CityContext = createContext<CityKit | null>(null);
const useCity = () => {
  const c = useContext(CityContext);
  if (!c) throw new Error("useCity outside the city");
  return c;
};

/** Fill an instanced mesh once from matrices (and colours). */
function fill(mesh: THREE.InstancedMesh | null, matrices: THREE.Matrix4[], colours?: THREE.Color[]) {
  if (!mesh) return;
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  mesh.instanceMatrix.needsUpdate = true;
  if (colours) {
    colours.forEach((c, i) => mesh.setColorAt(i, c));
    mesh.instanceColor!.needsUpdate = true;
  }
}
const at = (x: number, y: number, z: number, sx = 1, sy = 1, sz = 1, turn = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn), new THREE.Vector3(sx, sy, sz));
/** A flat quad lying on the ground (for pools of light), `w` by `d`. */
const flat = (x: number, y: number, z: number, w: number, d: number, turn = 0) => at(x, y, z, w, 1, d, turn);
const FLAT_QUAD = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

/** The streets (asphalt to the city's edge and beyond), the blocks' pavements, the festa's empty lot. */
function Ground() {
  const { mats } = useCity();
  const geo = useMemo(() => {
    const size = EXTENT.to - EXTENT.from + 1600;
    const asphalt = metresUV(new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2).translate(0, 0, 0));
    const kerbs = merge(
      BLOCKS.filter((b) => !(b.x0 === PARK.x0 && b.z0 === PARK.z0) && !touchesWater(b)).map((b) => [box(b.x1 - b.x0, 0.15, b.z1 - b.z0), new THREE.Matrix4().makeTranslation((b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2)] as [THREE.BufferGeometry, THREE.Matrix4]),
    );
    const lot = box(FESTA_LOT.x1 - FESTA_LOT.x0, 0.17, FESTA_LOT.z1 - FESTA_LOT.z0).translate((FESTA_LOT.x0 + FESTA_LOT.x1) / 2, 0, (FESTA_LOT.z0 + FESTA_LOT.z1) / 2);
    const parks = merge([...PARKS, ...BANKS].map((b) => [box(b.x1 - b.x0 - 3, 0.3, b.z1 - b.z0 - 3), new THREE.Matrix4().makeTranslation((b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2)] as [THREE.BufferGeometry, THREE.Matrix4]));
    return { asphalt, kerbs, lot, parks };
  }, []);
  return (
    <>
      <mesh geometry={geo.asphalt} material={mats.asphalt} receiveShadow />
      <mesh geometry={geo.parks} material={mats.grass} receiveShadow />
      <mesh geometry={geo.kerbs} material={mats.pavement} receiveShadow />
      <mesh geometry={geo.lot} material={mats.lot} receiveShadow />
    </>
  );
}

/** Halls are buildings too (lit roofs added in Venues). */
const HALLS = VENUES.filter((v) => v.kind === "hall");

/** Every building: one instanced box each, its seed and height for the windows, a tone for its concrete. */
function Buildings() {
  const { mats } = useCity();
  const all = useMemo(() => [...BUILDINGS, ...HALLS.map((v) => ({ x: v.x, z: v.z, w: v.w, d: v.d, h: v.y, seed: v.seed, tone: 0.3 }))], []);
  const geo = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    g.setAttribute("aSeed", new THREE.InstancedBufferAttribute(Float32Array.from(all.map((b) => (b.seed % 1000) / 1000)), 1));
    g.setAttribute("aHeight", new THREE.InstancedBufferAttribute(Float32Array.from(all.map((b) => b.h)), 1));
    return g;
  }, [all]);
  const tones = useMemo(() => {
    const palette = ["#6e6963", "#5e5a55", "#7a746b", "#53555b", "#655c51", "#494b50", "#837d74"].map((c) => new THREE.Color(c));
    return all.map((b) => palette[Math.floor(b.tone * palette.length)]);
  }, [all]);
  // Red beacons on the towers' roofs, blinking (aviation lights).
  const towers = useMemo(() => BUILDINGS.filter((b) => b.h > 90), []);
  const beacons = useRef<THREE.InstancedMesh>(null);
  useWorld((t) => {
    const mesh = beacons.current;
    if (!mesh) return;
    towers.forEach((b, i) => {
      const on = Math.sin(t * 3.4 + b.seed) > 0.2 ? 1 : 0.001;
      mesh.setMatrixAt(i, at(b.x, b.h + 1.2, b.z, on, on, on));
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh
        args={[geo, mats.buildings, all.length]}
        ref={(m) => fill(m, all.map((b) => at(b.x, 0, b.z, b.w, b.h, b.d)), tones)}
        castShadow
        receiveShadow
        frustumCulled={false}
      />
      <instancedMesh args={[undefined, mats.plant, ROOF_PLANT.length]} ref={(m) => fill(m, ROOF_PLANT.map((p) => at(p.x, p.y + p.h / 2, p.z, p.w, p.h, p.d)))} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh ref={beacons} args={[undefined, mats.beacon, towers.length]} frustumCulled={false}>
        <sphereGeometry args={[0.9, 8, 6]} />
      </instancedMesh>
    </>
  );
}

/** Street lamps: poles, heads (old sodium on the local streets, white LED on the avenues) and their pools. */
function Lamps() {
  const { mats } = useCity();
  const split = useMemo(() => {
    const avenue = (l: { x: number; z: number }) => {
      const near = (v: number) => {
        const i = lineIndex(v);
        return isAvenue(i) && Math.abs(v - line(i)) <= width(i) / 2;
      };
      return near(l.x) || near(l.z);
    };
    return { sodium: LAMPS.filter((l) => !avenue(l)), led: LAMPS.filter(avenue) };
  }, []);
  const heads = (list: { x: number; z: number }[]) => list.map((l) => at(l.x, 8.6, l.z, 0.7, 0.25, 0.7));
  // Each pool is longer along its street than across it, so a street's pools run together into a line of light.
  const pools = (list: { x: number; z: number }[], r: number) =>
    list.map((l) => {
      const northSouth = Math.abs(l.x - line(lineIndex(l.x))) < 14;
      return flat(l.x, 0.2, l.z, northSouth ? r * 0.75 : r * 1.6, northSouth ? r * 1.6 : r * 0.75);
    });
  return (
    <>
      <instancedMesh args={[undefined, mats.pole, LAMPS.length]} ref={(m) => fill(m, LAMPS.map((l) => at(l.x, 4.3, l.z)))} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.09, 0.12, 8.6, 6]} />
      </instancedMesh>
      <instancedMesh args={[undefined, mats.sodium, split.sodium.length]} ref={(m) => fill(m, heads(split.sodium))} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh args={[undefined, mats.led, split.led.length]} ref={(m) => fill(m, heads(split.led))} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh args={[FLAT_QUAD, mats.poolSodium, split.sodium.length]} ref={(m) => fill(m, pools(split.sodium, 26))} frustumCulled={false} />
      <instancedMesh args={[FLAT_QUAD, mats.poolLed, split.led.length]} ref={(m) => fill(m, pools(split.led, 30))} frustumCulled={false} />
    </>
  );
}

/** The traffic: every car's body, its headlamps' glow and the beam on the road ahead, its tail lamps' red trail. */
function Traffic() {
  const { mats } = useCity();
  const refs = { body: useRef<THREE.InstancedMesh>(null), head: useRef<THREE.InstancedMesh>(null), tail: useRef<THREE.InstancedMesh>(null), beam: useRef<THREE.InstancedMesh>(null) };
  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const p = useMemo(() => new THREE.Vector3(), []);
  const sc = useMemo(() => new THREE.Vector3(), []);
  useWorld((t) => {
    const [body, head, tail, beam] = [refs.body.current, refs.head.current, refs.tail.current, refs.beam.current];
    if (!body || !head || !tail || !beam) return;
    CARS.forEach((c, i) => {
      const k = carAt(c, t);
      if (!drives(c, k)) {
        // Where its street ends at the river, the car is off the picture (it has turned along the bank).
        m.makeScale(0, 0, 0);
        for (const mesh of [body, head, tail, beam]) mesh.setMatrixAt(i, m);
        return;
      }
      const turn = Math.atan2(k.hx, k.hz);
      q.setFromAxisAngle(up, turn);
      body.setMatrixAt(i, m.compose(p.set(k.x, 0.75, k.z), q, sc.set(1.8, 1.4, 4.4)));
      // The headlamps' glow just ahead of the car, short; the tail lamps' trail streaming behind it.
      head.setMatrixAt(i, m.compose(p.set(k.x + k.hx * 2.6, 0.7, k.z + k.hz * 2.6), q, sc.set(1.9, 1, 1.6)));
      tail.setMatrixAt(i, m.compose(p.set(k.x - k.hx * 4.6, 0.7, k.z - k.hz * 4.6), q, sc.set(1.7, 1, 5)));
      beam.setMatrixAt(i, m.compose(p.set(k.x + k.hx * 11, 0.18, k.z + k.hz * 11), q, sc.set(6, 1, 18)));
    });
    for (const mesh of [body, head, tail, beam]) mesh.instanceMatrix.needsUpdate = true;
  });
  // The streaks' bright end is v = 1 of the texture: the head glows forward, the tail's trail fades behind.
  const headGeo = useMemo(() => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), []);
  const tailGeo = useMemo(() => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).rotateY(Math.PI), []);
  return (
    <>
      <instancedMesh ref={refs.body} args={[undefined, mats.paint, CARS.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh ref={refs.beam} args={[FLAT_QUAD, mats.beam, CARS.length]} frustumCulled={false} />
      <instancedMesh ref={refs.head} args={[headGeo, mats.headlight, CARS.length]} frustumCulled={false} />
      <instancedMesh ref={refs.tail} args={[tailGeo, mats.taillight, CARS.length]} frustumCulled={false} />
    </>
  );
}

/** Lamps along both banks' promenades, every 24 m. */
const PROMENADE = (() => {
  const out: { x: number; z: number }[] = [];
  for (let x = EXTENT.from + 12; x < EXTENT.to; x += 24)
    for (const side of [-1, 1]) {
      const z = riverZ(x) + side * (RIVER_HALF + 3);
      if (BANKS.some((b) => x > b.x0 && x < b.x1 && z > b.z0 - 20 && z < b.z1 + 20)) out.push({ x, z });
    }
  return out;
})();
/** The bridges: the avenues carried over the water. */
const BRIDGES = (() => {
  const out: { x: number; z0: number; z1: number }[] = [];
  for (let i = STREET_LINES.from; i <= STREET_LINES.to; i++) {
    if (!bridge(i)) continue;
    const x = line(i);
    const z = riverZ(x);
    out.push({ x, z0: z - RIVER_HALF - 6, z1: z + RIVER_HALF + 6 });
  }
  return out;
})();

/**
 * The river: dark water with a sheen, its promenades' lamps, the bridges' decks and parapets, and the lights'
 * reflections, long streaks on the water that always run toward the camera (as reflections on moving water do).
 */
function River() {
  const { mats } = useCity();
  const { camera } = useThree();
  const geo = useMemo(() => {
    const steps = 400;
    const pos: number[] = [];
    for (let k = 0; k <= steps; k++) {
      const x = EXTENT.from - 200 + ((EXTENT.to - EXTENT.from + 400) * k) / steps;
      const z = riverZ(x);
      pos.push(x, 0.06, z - RIVER_HALF, x, 0.06, z + RIVER_HALF);
    }
    const index: number[] = [];
    for (let k = 0; k < steps; k++) index.push(2 * k, 2 * k + 1, 2 * k + 2, 2 * k + 1, 2 * k + 3, 2 * k + 2);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const decks = merge(BRIDGES.map((b) => [box(24, 1.2, b.z1 - b.z0), new THREE.Matrix4().makeTranslation(b.x, 0.2, (b.z0 + b.z1) / 2)] as [THREE.BufferGeometry, THREE.Matrix4]));
    return { water: g, decks };
  }, []);
  // The reflections: every promenade and bridge lamp near the water, and the bridges' traffic glow.
  const lights = useMemo(() => [...PROMENADE.map((p) => ({ x: p.x, z: p.z + (p.z < riverZ(p.x) ? 6 : -6) })), ...BRIDGES.flatMap((b) => [-1, 1].flatMap((side) => [0.25, 0.5, 0.75].map((u) => ({ x: b.x + side * 14, z: b.z0 + (b.z1 - b.z0) * u }))))], []);
  const streaks = useRef<THREE.InstancedMesh>(null);
  useWorld((t) => {
    const mesh = streaks.current;
    if (!mesh) return;
    const turn = Math.atan2(camera.position.x - 16, camera.position.z - 16);
    lights.forEach((l, i) => {
      const shimmer = 1 + 0.25 * Math.sin(t * 2.3 + i * 1.7);
      mesh.setMatrixAt(i, at(l.x + Math.sin(turn) * 14, 0.12, l.z + Math.cos(turn) * 14, 3.2, 1, 30 * shimmer, turn));
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <mesh geometry={geo.water} material={mats.water} receiveShadow />
      <mesh geometry={geo.decks} material={mats.pavement} castShadow receiveShadow />
      <instancedMesh args={[undefined, mats.pole, PROMENADE.length]} ref={(m) => fill(m, PROMENADE.map((l) => at(l.x, 2.3, l.z)))} frustumCulled={false}>
        <cylinderGeometry args={[0.07, 0.09, 4.6, 6]} />
      </instancedMesh>
      <instancedMesh args={[undefined, mats.led, PROMENADE.length]} ref={(m) => fill(m, PROMENADE.map((l) => at(l.x, 4.7, l.z, 0.45, 0.45, 0.45)))} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 6]} />
      </instancedMesh>
      <instancedMesh args={[FLAT_QUAD, mats.poolLed, PROMENADE.length]} ref={(m) => fill(m, PROMENADE.map((l) => flat(l.x, 0.35, l.z, 16, 16)))} frustumCulled={false} />
      <instancedMesh ref={streaks} args={[FLAT_QUAD, mats.reflection, lights.length]} frustumCulled={false} />
    </>
  );
}

/** Trees in the open lots and along the quieter streets near the middle, swaying a little. */
function Trees() {
  const { mats } = useCity();
  const spots = useMemo(() => {
    const out: { x: number; z: number; r: number }[] = [];
    let k = 0;
    for (const l of LAMPS) {
      k++;
      if (k % 5 || (k * 2654435761) % 7 < 3) continue;
      if (Math.hypot(l.x, l.z) > 1500 || Math.hypot(l.x - DOWNTOWN.x, l.z - DOWNTOWN.z) < 650) continue;
      // Between the lamps, just back from the kerb on the pavement.
      const lineX = line(lineIndex(l.x));
      const lineZ = line(lineIndex(l.z));
      const r = 2 + ((k * 37) % 10) / 7;
      if (Math.abs(l.x - lineX) < 14) out.push({ x: l.x + Math.sign(l.x - lineX) * 3.4, z: l.z + 16, r });
      else out.push({ x: l.x + 16, z: l.z + Math.sign(l.z - lineZ) * 3.4, r });
    }
    for (const t of PARK_TREES) out.push(t);
    // Two rows along the river's banks.
    for (let x = EXTENT.from; x < EXTENT.to; x += 13)
      for (const side of [-1, 1]) {
        const z = riverZ(x) + side * (RIVER_HALF + 9);
        if (!BANKS.some((b) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1)) continue;
        out.push({ x, z, r: 3 + ((x * 7) % 5) / 3 });
      }
    // The park's edge round the tennis club.
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      const x = (PARK.x0 + PARK.x1) / 2 + Math.cos(a) * ((PARK.x1 - PARK.x0) / 2 - 4);
      const z = (PARK.z0 + PARK.z1) / 2 + Math.sin(a) * ((PARK.z1 - PARK.z0) / 2 - 3);
      out.push({ x, z, r: 4 });
    }
    return out;
  }, []);
  const ref = useRef<THREE.InstancedMesh>(null);
  useWorld((t) => {
    const mesh = ref.current;
    if (!mesh) return;
    spots.forEach((s, i) => mesh.setMatrixAt(i, at(s.x + 0.15 * drift(t, i), 3 + s.r, s.z, s.r, s.r * 1.1, s.r)));
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, mats.leaves, spots.length]} castShadow receiveShadow frustumCulled={false}>
      <icosahedronGeometry args={[1, 1]} />
    </instancedMesh>
  );
}

/** A party's colours for a hall's lit roof and the light at its doors. */
const PARTY = ["#ff4fa0", "#8a5cff", "#36d1c4", "#ffb347", "#4f7bff", "#ff6a3d"].map((c) => new THREE.Color(c));

/**
 * The venues, lit: squares under strings of bulbs with a stage, marquees glowing from inside, rooftops with strings
 * of lights, halls whose roofs glow in a party's colours, two floodlit stadiums. Each throws a pool of its light.
 */
function Venues() {
  const { mats } = useCity();
  const by = (k: Venue["kind"]) => VENUES.filter((v) => v.kind === k);
  const parts = useMemo(() => {
    const squares = by("square");
    const marquees = by("marquee");
    const rooftops = by("rooftop");
    const stadiums = by("stadium");
    const paving = merge(squares.map((v) => [box(v.w, 0.2, v.d), new THREE.Matrix4().makeTranslation(v.x, 0, v.z)] as [THREE.BufferGeometry, THREE.Matrix4]));
    // A marquee: walls 3 m, a pitched roof 2 m higher at its ridge.
    const tent = (v: Venue) => {
      const w = Math.min(v.w, 24);
      const d = Math.min(v.d, 14);
      const roof = new THREE.CylinderGeometry(1, 1, 1, 3, 1).rotateZ(Math.PI / 2).rotateY(Math.PI / 2);
      roof.scale(d / 2 / 0.866, 2.2, w).translate(0, 3 + 1.1 * 0.5, 0);
      return [merge([box(w, 3, d), metresUV(roof)]), new THREE.Matrix4().makeTranslation(v.x, 0.15, v.z)] as [THREE.BufferGeometry, THREE.Matrix4];
    };
    const tents = merge(marquees.map(tent));
    // Stands round each stadium's pitch: four banks 16 m deep, 14 m high at the back.
    const stands = merge(
      stadiums.flatMap((v) => {
        const pw = v.w - 36;
        const pd = v.d - 36;
        const bank = (w: number, x: number, z: number, turn: number) => {
          const g = new THREE.BoxGeometry(w, 14, 16).translate(0, 7, 0);
          const pos = g.getAttribute("position");
          for (let i = 0; i < pos.count; i++) if (pos.getY(i) > 1 && pos.getZ(i) < 0) pos.setY(i, 1.5); // the front of the bank is low: a rake
          g.computeVertexNormals();
          return [metresUV(g), new THREE.Matrix4().makeRotationY(turn).setPosition(x, 0, z)] as [THREE.BufferGeometry, THREE.Matrix4];
        };
        return [bank(pw, v.x, v.z - pd / 2 - 8, Math.PI), bank(pw, v.x, v.z + pd / 2 + 8, 0), bank(pd, v.x - pw / 2 - 8, v.z, -Math.PI / 2), bank(pd, v.x + pw / 2 + 8, v.z, Math.PI / 2)];
      }),
    );
    const pitches = merge(stadiums.map((v) => [box(v.w - 36, 0.25, v.d - 36), new THREE.Matrix4().makeTranslation(v.x, 0, v.z)] as [THREE.BufferGeometry, THREE.Matrix4]));
    // Strings of bulbs: across each square and rooftop every 5 m, a bulb every 1.5 m, sagging between their ends.
    const bulbs: THREE.Matrix4[] = [];
    for (const v of [...squares, ...rooftops]) {
      const base = v.kind === "rooftop" ? v.y + 0.6 : 5.5;
      for (let z = -v.d / 2 + 2; z <= v.d / 2 - 2; z += 5)
        for (let x = -v.w / 2 + 1; x <= v.w / 2 - 1; x += 1.5) {
          const u = (x + v.w / 2) / v.w;
          bulbs.push(at(v.x + x, base - 1.2 * Math.sin(u * Math.PI), v.z + z, 0.32, 0.32, 0.32));
        }
    }
    // The floodlights' masts and heads at each stadium's four corners.
    const masts: THREE.Matrix4[] = [];
    const floods: { from: THREE.Vector3; to: THREE.Vector3 }[] = [];
    for (const v of stadiums)
      for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const x = v.x + (sx * v.w) / 2;
        const z = v.z + (sz * v.d) / 2;
        masts.push(at(x, 0, z));
        floods.push({ from: new THREE.Vector3(x, 42, z), to: new THREE.Vector3(v.x - sx * 8, 0, v.z - sz * 8) });
      }
    return { squares, marquees, rooftops, stadiums, paving, tents, stands, pitches, bulbs, masts, floods };
  }, []);

  const roofs = useRef<THREE.InstancedMesh>(null);
  const doors = useRef<THREE.InstancedMesh>(null);
  // The halls' party light, changing colour slowly; the squares' and rooftops' pools breathe a little.
  useWorld((t) => {
    const r = roofs.current;
    const d = doors.current;
    if (!r || !d) return;
    HALLS.forEach((v, i) => {
      const k = (Math.floor(t * 0.9 + v.seed) + i) % PARTY.length;
      const c = PARTY[k].clone().lerp(PARTY[(k + 1) % PARTY.length], (t * 0.9 + v.seed) % 1);
      r.setColorAt(i, c);
      d.setColorAt(i, c.clone().multiplyScalar(0.8));
    });
    r.instanceColor!.needsUpdate = true;
    d.instanceColor!.needsUpdate = true;
  });

  const pool = (list: Venue[], grow: number, y: (v: Venue) => number) => list.map((v) => flat(v.x, y(v), v.z, v.w * grow, v.d * grow));
  return (
    <>
      <mesh geometry={parts.paving} material={mats.paving} receiveShadow />
      <mesh geometry={parts.tents} material={mats.canvas} castShadow receiveShadow />
      <mesh geometry={parts.stands} material={mats.stands} castShadow receiveShadow />
      <mesh geometry={parts.pitches} material={mats.pitch} receiveShadow />
      <instancedMesh args={[undefined, mats.bulb, parts.bulbs.length]} ref={(m) => fill(m, parts.bulbs)} frustumCulled={false}>
        <sphereGeometry args={[1, 6, 4]} />
      </instancedMesh>
      <instancedMesh args={[FLAT_QUAD, mats.poolWarm, parts.squares.length + parts.rooftops.length + parts.marquees.length]} ref={(m) => fill(m, [...pool(parts.squares, 1.5, () => 0.3), ...pool(parts.rooftops, 1.3, (v) => v.y - 1.8), ...pool(parts.marquees, 1.8, () => 0.25)])} frustumCulled={false} />
      {/* The halls: a roof lit in a party's colours, and that colour spilling from their doors. */}
      <instancedMesh ref={roofs} args={[FLAT_QUAD, mats.roofLight, HALLS.length]} frustumCulled={false} />
      <instancedMesh ref={doors} args={[FLAT_QUAD, mats.poolColour, HALLS.length]} frustumCulled={false} />
      <HallPlacement roofs={roofs} doors={doors} />
      {/* The stadiums: masts and their lamps, the pitch floodlit, and the light over the stands. */}
      <instancedMesh args={[undefined, mats.pole, parts.masts.length]} ref={(m) => fill(m, parts.masts)} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.6, 0.9, 42, 8]} />
      </instancedMesh>
      <instancedMesh args={[undefined, mats.flood, parts.floods.length]} ref={(m) => fill(m, parts.floods.map((f) => at(f.from.x, f.from.y + 1.5, f.from.z, 6, 3, 6)))} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh args={[FLAT_QUAD, mats.poolWhite, parts.stadiums.length]} ref={(m) => fill(m, pool(parts.stadiums, 1.25, () => 0.4))} frustumCulled={false} />
      {parts.floods.map((f, i) => (
        <spotLight
          key={i}
          position={f.from.toArray()}
          color="#fff3e2"
          intensity={60000}
          angle={0.55}
          penumbra={0.7}
          decay={2}
          ref={(l) => {
            if (!l) return;
            l.target.position.copy(f.to);
            l.target.updateMatrixWorld();
          }}
        />
      ))}
    </>
  );
}

/** Lays the halls' roof lights and door pools (one each), once. */
function HallPlacement({ roofs, doors }: { roofs: React.RefObject<THREE.InstancedMesh | null>; doors: React.RefObject<THREE.InstancedMesh | null> }) {
  useLayoutEffect(() => {
    fill(roofs.current, HALLS.map((v) => flat(v.x, v.y + 0.15, v.z, v.w * 0.8, v.d * 0.8)));
    fill(doors.current, HALLS.map((v) => flat(v.x, 0.3, v.z + v.d / 2 + 4, v.w * 1.2, 22)));
  }, [roofs, doors]);
  return null;
}

/** The festa's reveal held at its drawing: every line drawn long ago, the wipe never started. */
const DRAWN: RevealTiming = { drawFrom: -100, perPart: 0.1, parts: 4, wipeFrom: 1e6, wipeFor: 1 };
/** Tennis world time from the city's (the open's clock runs on: shot 13's dusk, the crew on their way). */
export type CityClocks = { tennis: (t: number) => number };
const CITY_CLOCK = { tennis: (t: number) => t };

/** The city inside a <World>: give `crewFrom` for the tennis crew's walk (world seconds). */
export function City({ clocks = CITY_CLOCK, crewFrom = 0 }: { clocks?: CityClocks; crewFrom?: number }) {
  const { assets, uniforms } = useCity();
  const festa = useMemo(() => makeFesta(assets), [assets]);
  const open = useMemo(() => makeOpen(assets), [assets]);
  return (
    <>
      <Placed at={[TENNIS_AT.x, TENNIS_AT.z]} lot={PARK} clock={clocks.tennis}>
        <OpenContext.Provider value={open}>
          <Open variant="dusk" crewFrom={crewFrom} />
        </OpenContext.Provider>
      </Placed>
      <Placed at={[0, 0]} lot={FESTA_LOT} clock={(t) => t}>
        <FestaContext.Provider value={festa}>
          <Wireframe timing={DRAWN} />
        </FestaContext.Provider>
      </Placed>
      <Air uniforms={uniforms} />
      <Moon />
      <Ground />
      <Buildings />
      <Lamps />
      <River />
      <Traffic />
      <Trees />
      <Venues />
    </>
  );
}

/** The city on a canvas: time `t`, the camera as a function of it. */
export function CityCanvas({ t, frame, camera, clocks, crewFrom }: { t: number; frame: number; camera: (t: number) => CameraKey; clocks?: CityClocks; crewFrom?: number }) {
  const { width, height, fps } = useVideoConfig();
  const assets = useAssets();
  const kit = useMemo(() => {
    if (!assets) return null;
    const uniforms: CityUniforms = { uTime: { value: 0 }, uWindows: { value: 1.1 } };
    return { assets, uniforms, mats: cityMaterials(assets, uniforms) };
  }, [assets]);
  const focus = useMemo(() => new THREE.Vector3(), []);
  return (
    <AbsoluteFill style={{ background: HUE.night }}>
      {kit && (
        <ThreeCanvas width={width} height={height} shadows="soft" flat camera={{ fov: 40, near: 1, far: 9000 }}>
          <CityContext.Provider value={kit}>
            <World t={t} frame={frame} fps={fps} focus={focus} look={CITY_LOOK}>
              <ShotCamera camera={camera} focus={focus} />
              <City clocks={clocks} crewFrom={crewFrom} />
            </World>
          </CityContext.Provider>
        </ThreeCanvas>
      )}
    </AbsoluteFill>
  );
}
