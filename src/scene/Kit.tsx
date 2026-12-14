import { wear } from "./Wear";
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  CylinderGeometry,
  TorusGeometry,
  SphereGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  Vector3,
  BoxGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
export type XYZ = [number, number, number];
export const steel = "#8393a1",
  iron = "#394450",
  black = "#161c26",
  brass = "#d77329",
  bone = "#ebebdb",
  orange = "#ff570b",
  tau = 2 * Math.PI;
const metal = new MeshStandardMaterial({
  vertexColors: true,
  metalness: 0.61,
  map: wear,
  bumpMap: wear,
  bumpScale: 0.025,
  roughnessMap: wear,
  roughness: 0.49,
  envMapIntensity: 0.85,
});
const light = new MeshBasicMaterial({ vertexColors: true, toneMapped: false });
// Bake static machine parts once. Each articulated assembly uses at most two draws.
export class Kit {
  parts: BufferGeometry[][] = [[], []];
  angle = 0;
  radial(n: number, fn: (i: number) => void) {
    for (let i = 0; i < n; i++) {
      this.angle = (i * tau) / n;
      fn(i);
    }
    this.angle = 0;
  }
  add(g: BufferGeometry, p: XYZ, c: string, l = 0, r: XYZ = [0, 0, 0]) {
    const geo = g.index ? g.toNonIndexed() : g;

    geo.rotateX(r[0]);
    geo.rotateY(r[1]);
    geo.rotateZ(r[2]);
    geo.translate(...p);
    geo.rotateY(this.angle);
    const tint = new Color(c).multiplyScalar(l || 1),
      data = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < data.length; i += 3) tint.toArray(data, i);
    geo.setAttribute("color", new Float32BufferAttribute(data, 3));
    this.parts[l ? 1 : 0].push(geo);
  }
  plate(p: XYZ, s: XYZ, c = iron, r?: XYZ, l = 0, bevel = 0.045) {
    this.add(
      bevel ? new RoundedBoxGeometry(...s, 1, bevel) : new BoxGeometry(...s),
      p,
      c,
      l,
      r,
    );
  }
  drum(p: XYZ, a: number, h: number, c = iron, b = a, l = 0, n = 24, r?: XYZ) {
    this.add(new CylinderGeometry(a, b, h, n), p, c, l, r);
  }
  ring(y: number, a: number, w: number, c = steel, l = 0, arc = tau) {
    this.add(new TorusGeometry(a, w, 6, 56, arc), [0, y, 0], c, l, [
      Math.PI / 2,
      0,
      0,
    ]);
  }
  shell(p: XYZ, s: XYZ, c: string, r?: XYZ, l = 0) {
    this.add(new SphereGeometry(1, 16, 10).scale(...s), p, c, l, r);
  }
  pipe(points: XYZ[], w: number, c = black, l = 0) {
    this.add(
      new TubeGeometry(
        new CatmullRomCurve3(points.map((p) => new Vector3(...p))),
        points.length * 4,
        w,
        8,
      ),
      [0, 0, 0],
      c,
      l,
    );
  }
  finish() {
    const baked = this.parts.map((arr) =>
      arr.length ? mergeGeometries(arr) : null,
    );
    return function Model() {
      return (
        <group dispose={null}>
          {baked.map(
            (g, i) =>
              g && (
                <mesh
                  key={i}
                  geometry={g}
                  material={i ? light : metal}
                  castShadow={!i}
                  receiveShadow={!i}
                />
              ),
          )}
        </group>
      );
    };
  }
}
