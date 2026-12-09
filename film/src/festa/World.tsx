/*
 * The realistic worlds' render core.
 *
 * Every moving thing in a world registers an `update(t)` (seconds) with useWorld, and the Director renders each
 * frame itself: it sets the world to a few moments across the shutter (a film camera's 180° shutter is open for
 * half a frame), renders each, and averages them, which is real motion blur. Then the post effects run once:
 * depth of field, bloom on real light sources only, exposure and tone mapping, a vignette and grain. All of it is
 * a pure function of the frame, as Remotion needs (no clock, no state carried between frames).
 */
import { useThree, useFrame } from "@react-three/fiber";
import { BlendFunction, BloomEffect, DepthOfFieldEffect, Effect, EffectAttribute, EffectComposer, EffectPass, Pass, ToneMappingEffect, ToneMappingMode, VignetteEffect } from "postprocessing";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import type { CameraKey } from "./cameras";

type Update = (t: number) => void;
const Registry = createContext<Set<{ current: Update }> | null>(null);

/** Run `update(t)` for every sample the Director renders (several per frame, across the shutter). */
export function useWorld(update: Update) {
  const set = useContext(Registry);
  if (!set) throw new Error("useWorld outside a <World>");
  const ref = useRef(update);
  ref.current = update;
  useLayoutEffect(() => {
    set.add(ref);
    return () => void set.delete(ref);
  }, [set]);
}

/**
 * Give the worlds inside it their own clock: `clock(t)` turns the canvas's time into theirs (each world keeps its
 * own 0, so a world placed beside others, as on the night stage, runs as it does on its own canvas).
 */
export function WorldClock({ clock, children }: { clock: (t: number) => number; children: ReactNode }) {
  const set = useMemo(() => new Set<{ current: Update }>(), []);
  useWorld((t) => {
    const own = clock(t);
    set.forEach((u) => u.current(own));
  });
  return <Registry.Provider value={set}>{children}</Registry.Provider>;
}

/** The look: every setting the film's look recipe names (docs/film-2.md, "Look recipe"). */
export type Look = {
  /** Motion blur: samples averaged per frame, and how much of the frame the shutter is open (0.5: 180°). */
  samples: number;
  shutter: number;
  /** Exposure before tone mapping (AgX). */
  exposure: number;
  /** Bloom on what is brighter than `bloomThreshold` (linear): light sources, not lit surfaces. */
  bloom: number;
  bloomThreshold: number;
  /**
   * Depth of field: how big the out-of-focus blur gets, and the depth kept sharp around the focus, as a share of
   * the distance to it (a wide view is sharp nearly throughout, a guest's eye view only around what it looks at).
   */
  bokeh: number;
  focusRange: number;
  vignette: number;
  grain: number;
  /**
   * Lift the picture by the scene's background colour (the festa's night blue): how the look test Antonio approved
   * rendered (its motion blur's sum started from the background, not black), kept so the festa and the clip cut
   * from it (C4) stay as approved. A daylight world turns it off, or its sky would fog every frame.
   */
  lift: boolean;
  /**
   * Optional: a tilt-shift lens (the night stage's miniatures): the picture sharp in a band across its middle and
   * blurring toward the top and bottom, up to this many pixels at the frame's edges (at 1280 wide).
   */
  tiltShift?: number;
};

export const LOOK: Look = {
  samples: 5,
  shutter: 0.5,
  exposure: 1,
  bloom: 0.9,
  bloomThreshold: 1.1,
  bokeh: 2,
  focusRange: 0.6,
  vignette: 0.45,
  grain: 0.022,
  lift: true,
};

/** Exposure, as an effect so it sits before tone mapping. */
class ExposureEffect extends Effect {
  constructor(exposure: number) {
    super("Exposure", "uniform float exposure; void mainImage(const in vec4 c, const in vec2 uv, out vec4 o) { o = vec4(c.rgb * exposure, c.a); }", {
      uniforms: new Map([["exposure", new THREE.Uniform(exposure)]]),
    });
  }
}

/** Film grain, seeded by the frame so a frame always renders the same; stronger in the shadows, as film is. */
class GrainEffect extends Effect {
  constructor(amount: number) {
    super(
      "Grain",
      `uniform float amount; uniform float seed;
      float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423) + seed); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
      void mainImage(const in vec4 c, const in vec2 uv, out vec4 o) {
        float n = hash(uv * resolution) + hash(uv * resolution + 0.37) - 1.0;
        float shade = 1.0 - 0.6 * dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
        o = vec4(c.rgb + n * amount * shade, c.a);
      }`,
      { uniforms: new Map([["amount", new THREE.Uniform(amount)], ["seed", new THREE.Uniform(0)]]) },
    );
  }
}

/**
 * A tilt-shift lens: a band across the frame's middle stays sharp, and the picture blurs more the further a pixel
 * is above or below it (a real tilted lens's plane of focus, which makes a city read as a model on a table).
 */
class TiltShiftEffect extends Effect {
  constructor(radius: number) {
    super(
      "TiltShift",
      `uniform float radius;
      void mainImage(const in vec4 c, const in vec2 uv, out vec4 o) {
        float d = abs(uv.y - 0.52);
        float r = radius * smoothstep(0.1, 0.5, d) * (resolution.x / 1280.0);
        if (r < 0.5) { o = c; return; }
        vec3 sum = vec3(0.0);
        float total = 0.0;
        // A disc of taps (golden-angle spiral), the bokeh of a real lens.
        for (int i = 0; i < 32; i++) {
          float k = float(i) + 0.5;
          float a = k * 2.39996;
          vec2 off = vec2(cos(a), sin(a)) * sqrt(k / 32.0) * r * texelSize;
          vec3 s = texture2D(inputBuffer, uv + off).rgb;
          float w = 1.0 + dot(s, vec3(0.2126, 0.7152, 0.0722)) * 0.6; // bright lights bloom into discs
          sum += s * w;
          total += w;
        }
        o = vec4(sum / total, c.a);
      }`,
      { attributes: EffectAttribute.CONVOLUTION, uniforms: new Map([["radius", new THREE.Uniform(radius)]]) },
    );
  }
}

/** A full-screen quad that adds (or copies) a texture into the current target, scaled by `weight`. */
function quad(blending: THREE.Blending) {
  const material = new THREE.ShaderMaterial({
    uniforms: { map: { value: null }, weight: { value: 1 } },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: "uniform sampler2D map; uniform float weight; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv) * weight; }",
    depthTest: false,
    depthWrite: false,
    blending,
  });
  if (blending === THREE.CustomBlending) {
    material.blendSrc = THREE.OneFactor;
    material.blendDst = THREE.OneFactor;
    material.blendSrcAlpha = THREE.OneFactor;
    material.blendDstAlpha = THREE.OneFactor;
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  return { mesh, material, scene: new THREE.Scene().add(mesh), camera: new THREE.OrthographicCamera() };
}

/**
 * Renders the scene at `samples` moments across the shutter, ending at the frame's own time, and leaves their
 * average (with the last sample's depth, for the depth of field) in the composer's input buffer.
 */
class MotionBlurPass extends Pass {
  private sample: THREE.WebGLRenderTarget;
  private sum: THREE.WebGLRenderTarget;
  private add = quad(THREE.CustomBlending);
  private copy = quad(THREE.NoBlending);
  time = 0;
  frameLength = 1 / 30;

  constructor(
    private world: THREE.Scene,
    private eye: THREE.Camera,
    private run: (t: number) => void,
    private look: Look,
  ) {
    super("MotionBlurPass");
    this.needsSwap = false;
    const opts = { type: THREE.HalfFloatType, samples: 4 };
    this.sample = new THREE.WebGLRenderTarget(1, 1, opts);
    this.sum = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
  }

  setSize(width: number, height: number) {
    this.sample.setSize(width, height);
    this.sum.setSize(width, height);
  }

  private accumulate(renderer: THREE.WebGLRenderer, from: THREE.Texture, weight: number, clear: boolean) {
    renderer.setRenderTarget(this.sum);
    if (clear && this.look.lift) renderer.clear();
    else if (clear) {
      // Start the sum from black: the renderer's clear colour is the scene's background, which would add a veil.
      const colour = renderer.getClearColor(new THREE.Color());
      const alpha = renderer.getClearAlpha();
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.setClearColor(colour, alpha);
    }
    this.add.material.uniforms.map.value = from;
    this.add.material.uniforms.weight.value = weight;
    renderer.render(this.add.scene, this.add.camera);
  }

  render(renderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget) {
    const n = Math.max(1, Math.round(this.look.samples));
    const open = this.look.shutter * this.frameLength;
    for (let k = 0; k < n - 1; k++) {
      this.run(this.time - open * (1 - k / (n - 1)));
      renderer.setRenderTarget(this.sample);
      renderer.clear();
      renderer.render(this.world, this.eye);
      this.accumulate(renderer, this.sample.texture, 1 / n, k === 0);
    }
    // The frame's own moment last, into the input buffer (its depth feeds the depth of field).
    this.run(this.time);
    renderer.setRenderTarget(inputBuffer);
    renderer.clear();
    renderer.render(this.world, this.eye);
    if (n === 1) return;
    this.accumulate(renderer, inputBuffer.texture, 1 / n, false);
    renderer.setRenderTarget(inputBuffer);
    this.copy.material.uniforms.map.value = this.sum.texture;
    renderer.render(this.copy.scene, this.copy.camera);
  }
}

/**
 * The world's root: give it the time now (seconds) and the frame number (for the grain), and the focus point;
 * `tilt` (0 to 1) scales a tilt-shift look's blur (the night stage's miniatures give way to a real lens as the
 * camera goes in).
 * Children register their updates with useWorld; the camera is the canvas's default camera, which a child
 * (the shot's camera move) positions in its own update.
 */
export function World({ t, frame, fps, look = LOOK, focus, tilt = 1, children }: { t: number; frame: number; fps: number; look?: Look; focus: THREE.Vector3; tilt?: number; children: ReactNode }) {
  const set = useMemo(() => new Set<{ current: Update }>(), []);
  return (
    <Registry.Provider value={set}>
      {children}
      <Director set={set} t={t} frame={frame} fps={fps} look={look} focus={focus} tilt={tilt} />
    </Registry.Provider>
  );
}

function Director({ set, t, frame, fps, look, focus, tilt }: { set: Set<{ current: Update }>; t: number; frame: number; fps: number; look: Look; focus: THREE.Vector3; tilt: number }) {
  const { gl, scene, camera, size } = useThree();
  const now = useRef({ t, frame, tilt });
  now.current = { t, frame, tilt };

  const chain = useMemo(() => {
    const composer = new EffectComposer(gl, { frameBufferType: THREE.HalfFloatType, multisampling: 4 });
    const run = (time: number) => set.forEach((u) => u.current(time));
    const blur = new MotionBlurPass(scene, camera, run, look);
    const dof = new DepthOfFieldEffect(camera, { focusRange: 4, bokehScale: look.bokeh });
    dof.target = focus;
    const bloom = new BloomEffect({ intensity: look.bloom, luminanceThreshold: look.bloomThreshold, luminanceSmoothing: 0.3, mipmapBlur: true, radius: 0.75 });
    const exposure = new ExposureEffect(look.exposure);
    const tone = new ToneMappingEffect({ mode: ToneMappingMode.AGX });
    const vignette = new VignetteEffect({ offset: 0.3, darkness: look.vignette });
    const grain = new GrainEffect(look.grain);
    grain.blendMode.blendFunction = BlendFunction.NORMAL;
    composer.addPass(blur);
    composer.addPass(new EffectPass(camera, dof));
    const tiltShift = look.tiltShift ? new TiltShiftEffect(look.tiltShift) : null;
    if (tiltShift) composer.addPass(new EffectPass(camera, tiltShift));
    composer.addPass(new EffectPass(camera, bloom, exposure, tone, vignette, grain));
    return { composer, blur, grain, dof, tiltShift };
  }, [gl, scene, camera, set, look, focus]);

  useEffect(() => () => chain.composer.dispose(), [chain]);
  useLayoutEffect(() => chain.composer.setSize(size.width, size.height), [chain, size]);

  // Priority 1: this callback renders the frame (R3F then skips its own render).
  useFrame(() => {
    gl.localClippingEnabled = true; // the reveal clips the room and the wireframe
    chain.blur.time = now.current.t;
    chain.blur.frameLength = 1 / fps;
    chain.grain.uniforms.get("seed")!.value = (now.current.frame * 0.618) % 1;
    if (chain.tiltShift) chain.tiltShift.uniforms.get("radius")!.value = (look.tiltShift ?? 0) * now.current.tilt;
    // Deep focus in wide views, shallow at a guest's eye height (a real lens at a party's distances).
    const distance = camera.position.distanceTo(focus);
    chain.dof.cocMaterial.focusRange = look.focusRange * distance;
    chain.dof.bokehScale = look.bokeh * Math.min(1, 9 / distance);
    chain.composer.render();
  }, 1);
  return null;
}

/**
 * Drives the canvas's camera from `camera` (a camera key as a function of the world's time) at every sample the
 * Director renders (motion blur included), and keeps the depth of field focused on its target.
 */
export function ShotCamera({ camera: key, focus }: { camera: (t: number) => CameraKey; focus: THREE.Vector3 }) {
  const { camera } = useThree();
  useWorld((t) => {
    const k = key(t);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(...k.position);
    cam.lookAt(...k.target);
    cam.fov = k.fov;
    cam.updateProjectionMatrix();
    focus.set(...k.target);
  });
  return null;
}
