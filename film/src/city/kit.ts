/*
 * What the city is made of: Poly Haven's CC0 textures on the ground, kerbs and buildings (asphalt_02 for the
 * streets, concrete_floor_02 for the pavements, roofs and façades), and our own shaders for what a night city is
 * made of at a distance: windows, lamps and light.
 *
 * The buildings are thousands of instanced boxes, so their textures are laid by world position (a façade by its
 * width and height, a roof from above), and their windows are drawn in the shader from each building's seed: a
 * bay and floor rhythm, some lit warm, some cool, a few switching on or off as the shot runs, the ground floor's
 * shopfronts brighter. Far off, where a window is smaller than a pixel, a façade takes its windows' average glow
 * instead (no shimmer).
 */
import * as THREE from "three";
import type { Assets } from "../festa/materials";

/** The shaders' shared clock (seconds), set by the scene at every sample. */
export type CityUniforms = { uTime: THREE.IUniform<number>; uWindows: THREE.IUniform<number> };

const HASH = `
  float cityHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`;

/**
 * The buildings' material: concrete tinted by each instance's colour, windows by its seed (`aSeed`, 0 to 1) and
 * height (`aHeight`, metres; no windows in the parapet).
 */
export function buildingMaterial(assets: Assets, uniforms: CityUniforms): THREE.MeshStandardMaterial {
  const t = assets.textures.concrete;
  const m = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.85, metalness: 0, map: t.diff });
  m.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, { uMetres: { value: 4.0 }, uLum: { value: t.lum } });
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute float aSeed;
        attribute float aHeight;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
        varying float vSeed;
        varying float vHeight;`,
      )
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
        vec4 cityWorld = vec4(transformed, 1.0);
        vec3 cityN = objectNormal;
        #ifdef USE_INSTANCING
          cityWorld = instanceMatrix * cityWorld;
          cityN = mat3(instanceMatrix) * cityN;
        #endif
        cityWorld = modelMatrix * cityWorld;
        vCityPos = cityWorld.xyz;
        vCityNormal = normalize(mat3(modelMatrix) * cityN);
        vSeed = aSeed;
        vHeight = aHeight;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uTime;
        uniform float uWindows;
        uniform float uMetres;
        uniform float uLum;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
        varying float vSeed;
        varying float vHeight;
        ${HASH}`,
      )
      .replace(
        "#include <map_fragment>",
        `
        bool roof = abs(vCityNormal.y) > 0.5;
        float along = dot(vCityPos.xz, vec2(-vCityNormal.z, vCityNormal.x));
        vec2 wuv = roof ? vCityPos.xz : vec2(along, vCityPos.y);
        vec4 texel = texture2D(map, wuv / uMetres);
        diffuseColor.rgb *= dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722)) / uLum;
        if (roof) diffuseColor.rgb *= 0.55;

        // Windows: a bay and floor rhythm from the seed; glass towers (tall, some seeds) are nearly all glass.
        float s = vSeed;
        bool glassy = vHeight > 60.0 && fract(s * 7.31) > 0.35;
        float bay = glassy ? 1.6 : mix(2.4, 3.8, fract(s * 3.17));
        float storey = glassy ? 3.9 : mix(2.9, 3.5, fract(s * 5.71));
        vec2 cellCoord = vec2(along / bay, vCityPos.y / storey);
        vec2 cell = floor(cellCoord);
        vec2 f = fract(cellCoord);
        vec2 frame = glassy ? vec2(0.06, 0.12) : vec2(mix(0.18, 0.3, fract(s * 11.3)), 0.28);
        float face = floor(vCityNormal.x * 1.5 + 2.0) + floor(vCityNormal.z * 1.5 + 2.0) * 4.0;
        float shop = step(cell.y, 0.5);
        if (shop > 0.5) frame = vec2(0.06, 0.2);
        float inWin = step(frame.x, f.x) * step(f.x, 1.0 - frame.x) * step(frame.y * 0.6, f.y) * step(f.y, 1.0 - frame.y * 0.4);
        inWin *= step(vCityPos.y, vHeight - 1.2) * (roof ? 0.0 : 1.0);
        float r = cityHash(cell + vec2(face * 17.3, s * 991.0));
        float share = glassy ? mix(0.3, 0.55, fract(s * 13.7)) : mix(0.18, 0.5, fract(s * 2.39));
        if (shop > 0.5) share = 0.45;
        float lit = step(r, share);
        // A few windows switch on or off while we watch.
        if (cityHash(cell + vec2(3.7, face + s * 31.0)) < 0.05) lit = step(cityHash(cell + floor(uTime * 0.35 + r * 9.0)), 0.5);
        float warmth = cityHash(cell + vec2(9.1, s * 17.0));
        vec3 warm = vec3(1.0, 0.68, 0.38);
        vec3 cool = vec3(0.72, 0.84, 1.0);
        vec3 office = vec3(0.86, 0.92, 1.0);
        vec3 tint = glassy ? mix(office, warm, step(0.8, warmth)) : mix(warm, cool, step(0.72, warmth));
        if (shop > 0.5) tint = mix(vec3(1.0, 0.7, 0.42), vec3(1.0, 0.88, 0.72), warmth);
        float bright = mix(0.3, 1.25, cityHash(cell + vec2(1.3, s * 7.0))) * (shop > 0.5 ? 1.3 : 1.0);
        vec3 glow = tint * bright * lit * inWin;

        // Far off a window is under a pixel: first each floor takes its windows' average (a floor's lights still
        // read as a band, some floors lit and some dark), then, further still, the whole façade's.
        float area = (1.0 - 2.0 * frame.x) * (1.0 - frame.y);
        float aaX = clamp(fwidth(cellCoord.x) * 1.4 - 0.4, 0.0, 1.0);
        float aaY = clamp(fwidth(cellCoord.y) * 1.2 - 0.5, 0.0, 1.0);
        float floorShare = clamp(share * 2.0 * cityHash(vec2(cell.y, face + s * 53.0)), 0.0, 1.0);
        float band = step(frame.y * 0.6, f.y) * step(f.y, 1.0 - frame.y * 0.4) * step(vCityPos.y, vHeight - 1.2);
        vec3 tone = glassy ? office * 0.7 : warm * 0.85 + cool * 0.15;
        vec3 perFloor = tone * floorShare * (1.0 - 2.0 * frame.x) * band * 0.8;
        vec3 average = tone * share * area * 0.55;
        float glass = mix(mix(inWin, band * (1.0 - 2.0 * frame.x), aaX), area, aaY) * (roof ? 0.0 : 1.0);
        vec3 cityGlow = roof ? vec3(0.0) : mix(mix(glow, perFloor, aaX), average, aaY) * uWindows;
        `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        diffuseColor.rgb *= mix(1.0, glassy ? 0.12 : 0.2, glass);
        roughnessFactor = mix(roughnessFactor, 0.12, glass);`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += cityGlow;`,
      );
  };
  m.customProgramCacheKey = () => "city-buildings";
  return m;
}

/** A soft round spot of light (white in the middle, fading to nothing at the edge), drawn once. */
export function glowTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.6, "rgba(255,255,255,0.15)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A streak: bright at one end (v = 1), fading along its length (a light trail). */
export function streakTexture(): THREE.Texture {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 128;
  const g = c.getContext("2d")!;
  const along = g.createLinearGradient(0, 0, 0, 128);
  along.addColorStop(0, "rgba(255,255,255,1)");
  along.addColorStop(0.15, "rgba(255,255,255,0.6)");
  along.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = along;
  g.fillRect(0, 0, 16, 128);
  // Soft sides.
  g.globalCompositeOperation = "destination-in";
  const across = g.createLinearGradient(0, 0, 16, 0);
  across.addColorStop(0, "rgba(0,0,0,0)");
  across.addColorStop(0.5, "rgba(0,0,0,1)");
  across.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = across;
  g.fillRect(0, 0, 16, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/**
 * Light added to what is behind it (a pool of lamplight, a trail): additive, and in haze it fades toward nothing
 * rather than toward the haze's colour, though never quite (lights carry through haze further than surfaces do).
 */
export function lightMaterial(map: THREE.Texture, colour: THREE.ColorRepresentation, strength: number): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ map, color: new THREE.Color(colour).multiplyScalar(strength), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <fog_fragment>",
      `#ifdef USE_FOG
        #ifdef FOG_EXP2
          float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
        #else
          float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
        #endif
        gl_FragColor.rgb *= 1.0 - fogFactor * 0.8;
      #endif`,
    );
  };
  m.customProgramCacheKey = () => "city-light";
  return m;
}

/** A light source itself (a lamp's head, a bulb): unlit, brighter than white so the bloom catches it. */
export const glowing = (colour: THREE.ColorRepresentation, strength: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(strength) });
