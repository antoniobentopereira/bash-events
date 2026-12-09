/*
 * The festa's light, all of it from somewhere (craft rule 13): the room's soft fill (an HDRI of a warm restaurant
 * at night), the house lights dimmed to a soft key with shadows, warm uplights washing the walls, the string lights
 * along the walls and from the truss (bulbs that glow and light the room), and the truss's three moving heads,
 * whose beams sweep the dance floor through the haze and swing onto the cake when the sparklers light.
 */
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { clamp, easeInOut, lerp } from "../motion";
import { rng } from "./crowd";
import { clipTo, HUE, useFesta } from "./kit";
import { CAKE, DANCE, FLOOR, LIGHTS, STRINGS, at } from "./layout";
import { useWorld } from "./World";
import type { Vec3 } from "./cameras";

/** The haze: how thick the air is (the beams show in it), and its colour. */
export const HAZE = { density: 0.005, color: "#120f1f" };

/** How long the moving heads take to swing onto the cake, ending when the sparklers light. */
const SWING = 0.8;
/** A beam's half-angle (radians). */
const BEAM = 0.085;

/** Where moving head `i` points at time `t`: sweeping the dance floor, then onto the cake from `cakeAt - SWING`. */
export function beamTarget(i: number, t: number, cakeAt: number): Vec3 {
  const s = LIGHTS.sweep;
  const [cx, cz] = [(s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2];
  const [hx, hz] = [(s.x1 - s.x0) / 2, (s.y1 - s.y0) / 2];
  const sweep: Vec3 = [cx + hx * Math.sin(1.05 * t + i * 2.1 + 0.4 * Math.sin(0.7 * t + i)), DANCE.top, cz + hz * Math.sin(0.8 * t + i * 1.3)];
  const f = LIGHTS.focus!;
  // Each beam lands a little apart around the cake, so the three pools ring it.
  const a = (i / 3) * Math.PI * 2;
  const focus: Vec3 = [CAKE.x + 0.25 * Math.cos(a) + (f.x - CAKE.x) * 0.3, 1.75, CAKE.y + 0.25 * Math.sin(a) + (f.y - CAKE.y) * 0.3];
  const u = easeInOut(clamp((t - (cakeAt - SWING)) / SWING));
  return [lerp(sweep[0], focus[0], u), lerp(sweep[1], focus[1], u), lerp(sweep[2], focus[2], u)];
}

const BEAM_COLOURS = { pink: HUE.pink, yellow: HUE.yellow, blue: HUE.worldBlue };
const heads = LIGHTS.heads.map((h) => ({ pos: at(h.x, h.y, h.z), colour: BEAM_COLOURS[h.colour] }));

/** A beam in haze: a cone, brightest along its core and near the lamp, added to what is behind it. */
export function beamMaterial(colour: string) {
  return new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(colour) }, strength: { value: 0.55 } },
    vertexShader: `
      #include <clipping_planes_pars_vertex>
      varying vec3 vN; varying vec3 vView; varying float vAlong;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vView = normalize(-mvPosition.xyz);
        vAlong = -position.y;
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }`,
    fragmentShader: `
      #include <clipping_planes_pars_fragment>
      uniform vec3 color; uniform float strength;
      varying vec3 vN; varying vec3 vView; varying float vAlong;
      void main() {
        #include <clipping_planes_fragment>
        float core = pow(abs(dot(normalize(vN), normalize(vView))), 2.2);
        float fall = (1.0 - 0.7 * vAlong) * smoothstep(0.0, 0.05, vAlong) * smoothstep(1.0, 0.92, vAlong);
        gl_FragColor = vec4(color * strength * core * fall, 1.0);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    clipping: true,
  });
}

function MovingHeads({ cakeAt }: { cakeAt: number }) {
  const { mats, real } = useFesta();
  const parts = useRef<{ yoke: THREE.Group; head: THREE.Group; beam: THREE.Mesh; spot: THREE.SpotLight }[]>([]);
  const g = useMemo(() => {
    return {
      // A unit cone, its apex (the lamp) at the origin and its base at y = -1; scaled to each beam.
      cone: new THREE.ConeGeometry(1, 1, 40, 1, true).translate(0, -0.5, 0),
      yoke: new THREE.BoxGeometry(0.34, 0.08, 0.3),
      arm: new THREE.BoxGeometry(0.04, 0.34, 0.2),
      body: new THREE.CylinderGeometry(0.15, 0.13, 0.36, 24).rotateX(Math.PI / 2),
      lens: new THREE.CircleGeometry(0.11, 24),
      beams: heads.map((h) => clipTo(beamMaterial(h.colour), real)),
      lenses: heads.map((h) => clipTo(new THREE.MeshBasicMaterial({ color: new THREE.Color(h.colour).multiplyScalar(6) }), real)),
    };
  }, [real]);
  useLayoutEffect(() => {
    for (const p of parts.current) p.spot.target = new THREE.Object3D();
  }, []);
  useWorld((t) => {
    parts.current.forEach((p, i) => {
      const from = new THREE.Vector3(...heads[i].pos);
      const to = new THREE.Vector3(...beamTarget(i, t, cakeAt));
      const dir = to.clone().sub(from);
      const len = dir.length();
      dir.normalize();
      p.yoke.rotation.y = Math.atan2(dir.x, dir.z);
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
        <group key={i} position={h.pos}>
          <group
            ref={(yoke) => {
              if (yoke) parts.current[i] = { ...parts.current[i], yoke };
            }}
          >
            <mesh geometry={g.yoke} material={mats.black} position={[0, 0.3, 0]} castShadow />
            <mesh geometry={g.arm} material={mats.black} position={[0.18, 0.12, 0]} castShadow />
            <mesh geometry={g.arm} material={mats.black} position={[-0.18, 0.12, 0]} castShadow />
          </group>
          <group
            ref={(head) => {
              if (head) parts.current[i] = { ...parts.current[i], head };
            }}
          >
            <mesh geometry={g.body} material={mats.black} castShadow />
            <mesh geometry={g.lens} material={g.lenses[i]} position={[0, 0, 0.181]} />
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
            intensity={900}
            angle={BEAM * 1.15}
            penumbra={0.35}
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

/** The string lights: catenaries of warm bulbs on a dark wire; every other string lights the room around it. */
function StringLights() {
  const { mats, real } = useFesta();
  const bulbs = useRef<THREE.InstancedMesh>(null);
  const g = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const wires: THREE.BufferGeometry[] = [];
    const lamps: THREE.Vector3[] = [];
    STRINGS.forEach((s, k) => {
      const a = new THREE.Vector3(...at(s.from[0], s.from[1], s.from[2]));
      const b = new THREE.Vector3(...at(s.to[0], s.to[1], s.to[2]));
      const p = (u: number) => a.clone().lerp(b, u).add(new THREE.Vector3(0, -s.sag * 4 * u * (1 - u), 0));
      const n = s.bulbs * 2;
      for (let i = 0; i < n; i++) points.push(p((i + 0.5) / n).add(new THREE.Vector3(0, -0.06, 0)));
      wires.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => p(i / 15))), 32, 0.006, 4));
      if (k % 2 === 0) lamps.push(p(0.5).add(new THREE.Vector3(0, -0.2, 0)));
    });
    return {
      points,
      wires,
      lamps,
      bulb: new THREE.SphereGeometry(0.035, 10, 8),
      glow: clipTo(new THREE.MeshBasicMaterial({ color: "#ffffff" }), real),
      seeds: points.map((_, i) => rng(i + 1)() * 10),
    };
  }, [real]);
  const warm = new THREE.Color(HUE.bulb);
  useLayoutEffect(() => {
    const mesh = bulbs.current!;
    g.points.forEach((p, i) => mesh.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)));
    mesh.instanceMatrix.needsUpdate = true;
  }, [g]);
  useWorld((t) => {
    const mesh = bulbs.current!;
    g.points.forEach((_, i) => mesh.setColorAt(i, warm.clone().multiplyScalar(5 * (1 + 0.07 * Math.sin(t * 6.3 + g.seeds[i]) * Math.sin(t * 2.1 + g.seeds[i] * 3)))));
    mesh.instanceColor!.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={bulbs} args={[g.bulb, g.glow, g.points.length]} frustumCulled={false} />
      {g.wires.map((w, i) => (
        <mesh key={i} geometry={w} material={mats.rubber} />
      ))}
      {g.lamps.map((p, i) => (
        <pointLight key={i} position={p} color={HUE.bulb} intensity={14} distance={10} decay={2} />
      ))}
    </>
  );
}

/** An uplight: where it stands, the point up the wall it aims at, its colour. */
type Uplight = { at: Vec3; aim: Vec3; colour: string };
const AMBER = "#ffb070";
const ROSE = "#ff7aa8";
const UPLIGHTS: Uplight[] = [
  ...[5.2, 9, 21.3, 24.9, 28.2].map((x, i): Uplight => ({ at: [x, FLOOR + 0.15, 3.45], aim: [x, 6, 3.05], colour: i % 2 ? ROSE : AMBER })),
  ...[6.3, 8.6, 20.2, 22.9].map((z, i): Uplight => ({ at: [3.45, FLOOR + 0.15, z], aim: [3.05, 6, z], colour: i % 2 ? AMBER : ROSE })),
];

/** Uplights at the foot of the walls, amber and rose, washing the plaster and the drapes. */
function Uplights() {
  const { mats } = useFesta();
  const g = useMemo(
    () => ({
      can: new THREE.CylinderGeometry(0.1, 0.12, 0.2, 16),
      targets: UPLIGHTS.map((u) => {
        const o = new THREE.Object3D();
        o.position.set(...u.aim);
        o.updateMatrixWorld();
        return o;
      }),
    }),
    [],
  );
  return (
    <>
      {UPLIGHTS.map((u, i) => (
        <group key={i}>
          <primitive object={g.targets[i]} />
          <mesh geometry={g.can} material={mats.black} position={[u.at[0], FLOOR + 0.1, u.at[2]]} />
          <spotLight position={u.at} target={g.targets[i]} color={u.colour} intensity={130} angle={0.42} penumbra={0.9} decay={2} distance={9} />
        </group>
      ))}
    </>
  );
}

/** The house lights, dimmed for the party: a soft warm key from high over the hall, casting soft shadows. */
function Key() {
  const target = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(15, 0, 13);
    o.updateMatrixWorld();
    return o;
  }, []);
  return (
    <>
      <primitive object={target} />
      <spotLight
        position={[18, 17, 19]}
        target={target}
        color="#ffd6ad"
        intensity={420}
        angle={0.7}
        penumbra={1}
        decay={2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.03}
        shadow-radius={4}
      />
    </>
  );
}

/** The cake's own light once the sparklers burn: warm, flickering with them. */
function CakeGlow({ cakeAt }: { cakeAt: number }) {
  const light = useRef<THREE.PointLight>(null);
  useWorld((t) => {
    const on = clamp((t - cakeAt) / 0.25);
    light.current!.intensity = on * 26 * (1 + 0.18 * Math.sin(t * 37) * Math.sin(t * 23.3));
  });
  return <pointLight ref={light} position={at(CAKE.x, CAKE.y, CAKE.z + 0.45)} color="#ffc28a" intensity={0} distance={9} decay={2} />;
}

/** The world around the hall: night blue, the haze, the room's light map. */
function Air() {
  const { scene } = useThree();
  const { assets } = useFesta();
  useLayoutEffect(() => {
    scene.background = new THREE.Color(HUE.night);
    scene.fog = new THREE.FogExp2(HAZE.color, HAZE.density);
    scene.environment = assets.room;
    scene.environmentIntensity = 0.1;
    scene.environmentRotation.set(0, 1.2, 0);
  }, [scene, assets]);
  return null;
}

export function Lights({ cakeAt }: { cakeAt: number }) {
  return (
    <>
      <Air />
      <Key />
      <Uplights />
      <StringLights />
      <MovingHeads cakeAt={cakeAt} />
      <CakeGlow cakeAt={cakeAt} />
    </>
  );
}

