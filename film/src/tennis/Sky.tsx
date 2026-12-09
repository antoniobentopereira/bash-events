/*
 * The tennis open's light, all from the sky (craft rule 13). Day: a partly cloudy afternoon (Poly Haven's
 * kloofendal_48d_partly_cloudy_puresky, CC0) lights everything softly and shows behind the club, and the sun
 * comes in low from the west across the courts, casting long soft shadows. Dusk (shot 13): rain clouds (Poly
 * Haven's aarfontein_dusk, CC0, darkened), the sun gone behind them (only a dim, cool skylight casts soft shadows), the clubhouse's windows lit warm.
 */
import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import * as THREE from "three";
import { LOOK, type Look } from "../festa/World";
import { useOpen } from "./kit";
import { CLAY_TOP, FLOODLIGHTS } from "./layout";

export type Variant = "day" | "dusk";

export const SKY: Record<Variant, { hdri: "sky" | "dusk"; lamps: number; windows: number; env: number; background: number; rotation: number; sun: number; sunColor: string; sunFrom: THREE.Vector3Tuple; fog: string; fogNear: number; fogFar: number }> = {
  day: { hdri: "sky", lamps: 0, windows: 0, env: 0.32, background: 0.6, rotation: 2.3, sun: 4.6, sunColor: "#ffe6c4", sunFrom: [0.7, 0.46, -0.42], fog: "#c7d3df", fogNear: 120, fogFar: 520 },
  dusk: { hdri: "dusk", lamps: 30, windows: 2.2, env: 0.22, background: 0.28, rotation: 0.4, sun: 0.35, sunColor: "#b8c4d8", sunFrom: [-0.3, 0.8, -0.5], fog: "#5b6474", fogNear: 60, fogFar: 330 },
};

/**
 * The look recipe in daylight: the same camera, tone and grain, but the sun makes every lit surface brighter than
 * the night's bulbs, so bloom starts far higher (still only on what glows: the sun's glints, the ball) and the
 * exposure comes down a little.
 */
export const DAY_LOOK: Look = { ...LOOK, exposure: 0.8, bloom: 0.35, bloomThreshold: 6, lift: false };
export const DUSK_LOOK: Look = { ...LOOK, exposure: 1.1, bloom: 0.6, bloomThreshold: 2.5, lift: false };

/** Where the light's shadows are centred (the middle of the club), and how far they reach. */
const CLUB_MIDDLE = new THREE.Vector3(34, 0, 44);
const REACH = 62;

/** The floodlights' beams at dusk: from each pole's lamps down onto the middle of its half of the court. */
const FLOODS = FLOODLIGHTS.map((f) => ({ from: [f.x, f.h, f.y] as THREE.Vector3Tuple, to: [f.aimX, CLAY_TOP, f.aimY] as THREE.Vector3Tuple }));

export function Sky({ variant }: { variant: Variant }) {
  const { scene } = useThree();
  const { assets, mats } = useOpen();
  const s = SKY[variant];
  useLayoutEffect(() => {
    const map = assets.hdris[s.hdri];
    scene.background = map;
    scene.environment = map;
    scene.backgroundIntensity = s.background;
    scene.environmentIntensity = s.env;
    scene.backgroundRotation.set(0, s.rotation, 0);
    scene.environmentRotation.set(0, s.rotation, 0);
    scene.fog = new THREE.Fog(s.fog, s.fogNear, s.fogFar);
    // At dusk the floodlights are on and the clubhouse is lit inside (its windows glow warm).
    mats.lamp.emissiveIntensity = s.lamps;
    mats.glass.emissive.set("#ffc983");
    mats.glass.emissiveIntensity = s.windows;
  }, [scene, assets, mats, s]);
  const floods = variant === "dusk" ? FLOODS : [];
  const from = new THREE.Vector3(...s.sunFrom).normalize().multiplyScalar(120).add(CLUB_MIDDLE);
  return (
    <>
      {floods.map((f, i) => (
        <spotLight
          key={i}
          position={f.from}
          intensity={900}
          angle={0.62}
          penumbra={0.8}
          decay={2}
          color="#fff1dc"
          ref={(l) => {
            if (!l) return;
            l.target.position.set(...f.to);
            l.target.updateMatrixWorld();
          }}
        />
      ))}
    <directionalLight
      position={from.toArray()}
      intensity={s.sun}
      color={s.sunColor}
      castShadow
      shadow-mapSize={[4096, 4096]}
      shadow-bias={-0.0003}
      shadow-normalBias={0.04}
      shadow-radius={3}
      shadow-camera-left={-REACH}
      shadow-camera-right={REACH}
      shadow-camera-top={REACH}
      shadow-camera-bottom={-REACH}
      shadow-camera-near={10}
      shadow-camera-far={260}
      ref={(l) => {
        if (!l) return;
        l.target.position.copy(CLUB_MIDDLE);
        l.target.updateMatrixWorld();
      }}
    />
    </>
  );
}
