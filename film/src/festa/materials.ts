/*
 * The worlds' materials: Poly Haven's CC0 textures (src/festa/assets.json, fetched by `npm run assets`) on
 * physically based materials, tiled at their real size in metres, and the light map (an HDRI) that lights every
 * surface softly. A texture can be tinted to the Hero world's palette: the surface takes the tint's colour and
 * keeps the texture's own light and dark (its weave, grain or pile).
 */
import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import * as THREE from "three";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
import raw from "./assets.json";

/** assets.json: each texture's Poly Haven id, resolution and real size in metres; the HDRIs. */
type AssetList = { textures: Record<"carpet" | "parquet" | "walnut" | "plaster" | "linen" | "velvet" | "metal", { id: string; res: string; metres: number }>; hdris: Record<string, { id: string; res: string }> };
const list = raw as unknown as AssetList;

export type TextureName = keyof typeof list.textures;
export type TextureSet = { diff: THREE.Texture; nor: THREE.Texture; rough: THREE.Texture; metres: number; lum: number };
export type Assets = { textures: Record<TextureName, TextureSet>; room: THREE.DataTexture };

/** The average linear luminance of an image (drawn small), so a tint keeps the texture's mean brightness. */
function meanLuminance(image: HTMLImageElement): number {
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d")!;
  g.drawImage(image, 0, 0, 32, 32);
  const px = g.getImageData(0, 0, 32, 32).data;
  const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
  let sum = 0;
  for (let i = 0; i < px.length; i += 4) sum += 0.2126 * lin(px[i]) + 0.7152 * lin(px[i + 1]) + 0.0722 * lin(px[i + 2]);
  return sum / (px.length / 4);
}

let loading: Promise<Assets> | null = null;

function load(): Promise<Assets> {
  const loader = new THREE.TextureLoader();
  const tex = (file: string, srgb: boolean) =>
    loader.loadAsync(staticFile(`polyhaven/${file}`)).then((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = 8;
      return t;
    });
  const sets = Object.entries(list.textures).map(async ([name, t]) => {
    const [diff, nor, rough] = await Promise.all([tex(`${name}_diff.jpg`, true), tex(`${name}_nor.jpg`, false), tex(`${name}_rough.jpg`, false)]);
    return [name, { diff, nor, rough, metres: t.metres, lum: meanLuminance(diff.image as HTMLImageElement) }] as const;
  });
  const room = new HDRLoader().loadAsync(staticFile("polyhaven/room.hdr")).then((t) => {
    t.mapping = THREE.EquirectangularReflectionMapping;
    return t;
  });
  return Promise.all([Promise.all(sets), room]).then(([s, r]) => ({ textures: Object.fromEntries(s) as Assets["textures"], room: r }));
}

/** The assets, loaded once; the render waits for them (null until then). */
export function useAssets(): Assets | null {
  const [assets, setAssets] = useState<Assets | null>(null);
  const [handle] = useState(() => delayRender("The festa's textures and light"));
  useEffect(() => {
    loading ??= load();
    loading.then(
      (a) => {
        setAssets(a);
        continueRender(handle);
      },
      (err) => cancelRender(new Error(`Assets missing: run \`npm run assets\` in film/ (${err})`)),
    );
  }, [handle]);
  return assets;
}

export type Surface = {
  /** A texture set, tinted to `tint` (a CSS colour) or left as it is. */
  texture?: TextureName;
  tint?: string;
  color?: string;
  roughness?: number;
  metalness?: number;
  /** How strongly the normal map shows (1: as scanned). */
  bump?: number;
  /** A polished coat over the surface (lacquered wood, a glossy floor). */
  clearcoat?: number;
  emissive?: string;
  emissiveIntensity?: number;
};

/** Tint a textured material: its colour times the texture's luminance (relative to its mean). */
function tintBy(material: THREE.MeshStandardMaterial, lum: number) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `#ifdef USE_MAP
        vec4 texel = texture2D(map, vMapUv);
        diffuseColor.rgb *= dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722)) / ${lum.toFixed(5)};
      #endif`,
    );
  };
  material.customProgramCacheKey = () => `tint${lum.toFixed(5)}`;
}

/** A physically based material for a surface. Geometry carries UVs in metres (see geometry.ts), so textures tile at real size. */
export function surface(assets: Assets, s: Surface): THREE.MeshStandardMaterial {
  const params: THREE.MeshPhysicalMaterialParameters = {
    color: new THREE.Color(s.tint ?? s.color ?? "#ffffff"),
    roughness: s.roughness ?? 1,
    metalness: s.metalness ?? 0,
    emissive: s.emissive ? new THREE.Color(s.emissive) : undefined,
    emissiveIntensity: s.emissiveIntensity ?? 1,
  };
  const m = s.clearcoat ? new THREE.MeshPhysicalMaterial({ ...params, clearcoat: s.clearcoat, clearcoatRoughness: 0.12 }) : new THREE.MeshStandardMaterial(params);
  if (s.texture) {
    const t = assets.textures[s.texture];
    const k = 1 / t.metres;
    for (const map of [t.diff, t.nor, t.rough]) map.repeat.set(k, k);
    m.map = t.diff;
    m.normalMap = t.nor;
    m.normalScale = new THREE.Vector2(s.bump ?? 1, s.bump ?? 1);
    m.roughnessMap = t.rough;
    if (s.tint) tintBy(m, t.lum);
  }
  return m;
}
