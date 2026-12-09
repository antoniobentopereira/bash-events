/*
 * Geometry whose UVs are in metres, so a texture set to repeat every `metres` (materials.ts) tiles at its real
 * size on any shape: a 26 m carpet and a 0.4 m stool share one carpet texture without stretching.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Re-map a geometry's UVs from its local positions, by the face's main axis (a box projection). */
export function metresUV<T extends THREE.BufferGeometry>(g: T): T {
  const pos = g.getAttribute("position");
  const nor = g.getAttribute("normal");
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    const [ax, ay, az] = [Math.abs(nor.getX(i)), Math.abs(nor.getY(i)), Math.abs(nor.getZ(i))];
    const [u, v] = ay >= ax && ay >= az ? [x, z] : ax >= az ? [z, y] : [x, y];
    uv[i * 2] = u;
    uv[i * 2 + 1] = v;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

/** A box `w` by `h` by `d` metres, its base on y = 0. */
export function box(w: number, h: number, d: number): THREE.BufferGeometry {
  return metresUV(new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0));
}

/**
 * A drum (cylinder) of radius `r` (`rBottom` at its foot, if it flares) and height `h`, its base on y = 0:
 * the side's UVs run around its circumference, the caps' across them, all in metres. `folds` ripples the side
 * (a tablecloth's skirt): that many folds, `depth` metres deep at the foot, none at the top.
 */
export function drum(r: number, h: number, segments = 48, rBottom = r, folds = 0, depth = 0): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r, rBottom, h, segments, folds ? 6 : 1).translate(0, h / 2, 0);
  const pos = g.getAttribute("position");
  const nor = g.getAttribute("normal");
  const uv = g.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)];
    if (Math.abs(nor.getY(i)) > 0.99) {
      uv.setXY(i, x, z);
    } else {
      const a = Math.atan2(z, x);
      const radius = Math.hypot(x, z);
      uv.setXY(i, uv.getX(i) * Math.PI * 2 * r, y);
      if (folds) {
        const k = 1 + (depth * (1 - y / h) * Math.sin(a * folds)) / radius;
        pos.setXYZ(i, x * k, y, z * k);
      }
    }
  }
  if (folds) g.computeVertexNormals();
  return g;
}

/** A rod (a thin cylinder) from `a` to `b`, `r` metres thick. */
export function rod(a: THREE.Vector3Tuple, b: THREE.Vector3Tuple, r: number, segments = 6): THREE.BufferGeometry {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const dir = to.clone().sub(from);
  const g = new THREE.CylinderGeometry(r, r, dir.length(), segments, 1, true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
  g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  return metresUV(g);
}

/** Several geometries as one (one draw call); each is moved by its own matrix first, if it has one. */
export function merge(parts: (THREE.BufferGeometry | [THREE.BufferGeometry, THREE.Matrix4])[]): THREE.BufferGeometry {
  return mergeGeometries(
    parts.map((p) => {
      const [g, m] = Array.isArray(p) ? p : [p, null];
      const ng = g.index ? g.toNonIndexed() : g.clone();
      if (m) ng.applyMatrix4(m);
      for (const name of Object.keys(ng.attributes)) if (!["position", "normal", "uv"].includes(name)) ng.deleteAttribute(name);
      return ng;
    }),
  );
}

/**
 * A square box truss from `a` to `b` (the kind that carries stage lights): four chords `w` metres apart, braced
 * by diagonals on every face.
 */
export function truss(a: THREE.Vector3Tuple, b: THREE.Vector3Tuple, w = 0.3): THREE.BufferGeometry {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const axis = to.clone().sub(from);
  const length = axis.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize());
  const corner = (i: number): [number, number] => [((i & 1) * 2 - 1) * (w / 2), (((i >> 1) & 1) * 2 - 1) * (w / 2)];
  const parts: THREE.BufferGeometry[] = [];
  const order = [0, 1, 3, 2];
  for (let c = 0; c < 4; c++) {
    const [x, z] = corner(order[c]);
    parts.push(rod([x, 0, z], [x, length, z], 0.024));
    const [nx, nz] = corner(order[(c + 1) % 4]);
    const n = Math.max(1, Math.round(length / w));
    for (let k = 0; k < n; k++) {
      const y0 = (k / n) * length;
      const y1 = ((k + 1) / n) * length;
      parts.push(k % 2 ? rod([x, y0, z], [nx, y1, nz], 0.011) : rod([nx, y0, nz], [x, y1, z], 0.011));
    }
  }
  const g = merge(parts);
  g.applyQuaternion(q);
  g.translate(...a);
  return g;
}
