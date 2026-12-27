// Møbler bygget af simple former. Ingen filer at hente, og alt er vores eget.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { SIZE } from "./plan.js";

const C = {
  oak: "#c4925a", walnut: "#7a5136", white: "#eceae4", black: "#23242a", steel: "#a9aeb4", dark: "#3b3d45", linen: "#e8e0d2", sofa: "#5f7278", sofa2: "#6d8187",
  rust: "#c0673c", mustard: "#d9a441", leaf: "#4f7d4a", leaf2: "#67985a", pot: "#d8c7b0", glass: "#a9d3dd", cream: "#f4efe4", brick: "#9c5b45", rug: "#b9694a", blue: "#4b6b94",
};
const paint = (g, color) => {
  g = g.index ? g.toNonIndexed() : g;
  g.deleteAttribute("uv");
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g;
};
// kasse: midte x, bund y, midte z, bredde, højde, dybde
const box = (x, y, z, w, h, d, c, r = 0.02) => {
  const rr = Math.min(r, w / 2.1, h / 2.1, d / 2.1);
  const g = rr > 0.012 ? new RoundedBoxGeometry(w, h, d, 2, rr) : new THREE.BoxGeometry(w, h, d);
  return paint(g.translate(x, y + h / 2, z), c);
};
const cyl = (x, y, z, r1, r2, h, c, s = 18) => paint(new THREE.CylinderGeometry(r1, r2, h, s).translate(x, y + h / 2, z), c);
const ball = (x, y, z, r, c, sy = 1, d = 1) => paint(new THREE.IcosahedronGeometry(r, d).scale(1, sy, 1).translate(x, y, z), c);
const legs = (w, d, h, c, t = 0.05, i = 0.06) => [-1, 1].flatMap((a) => [-1, 1].map((b) => box(a * (w / 2 - i), 0, b * (d / 2 - i), t, h, t, c, 0)));

const bed = (w, d, n) => [
  box(0, 0.08, 0, w, 0.22, d, C.oak), box(0, 0.05, -d / 2 + 0.04, w + 0.06, 0.95, 0.08, C.oak, 0.03), box(0, 0.28, 0.03, w - 0.06, 0.22, d - 0.12, C.cream, 0.07),
  box(0, 0.36, 0.3, w - 0.02, 0.18, d - 0.66, n === 2 ? C.blue : C.mustard, 0.08), box(0, 0.5, -0.24, w - 0.02, 0.07, 0.3, C.linen, 0.03),
  ...(n === 2 ? [-1, 1] : [0]).map((s) => box((s * w) / 4, 0.48, -d / 2 + 0.36, 0.6, 0.13, 0.38, "#fffdf6", 0.06)),
];
const plantLeaves = (y, s) => [[0, 0, 0, 0.2], [0.12, 0.12, 0.05, 0.15], [-0.11, 0.1, -0.06, 0.15], [0.02, 0.24, -0.02, 0.15]].map(([a, b, c, r], i) => ball(a * s, y + b * s, c * s, r * s, i % 2 ? C.leaf : C.leaf2, 1.1));
const appliance = (w, d, front) => [box(0, 0, 0, w, 0.86, d, C.white), box(0, 0.86, 0, w, 0.04, d + 0.02, C.dark, 0), ...front];

const MAKE = {
  bed: (w, d) => bed(w, d, 2), single: (w, d) => bed(w, d, 1),
  sofa: (w, d) => [box(0, 0.08, 0, w, 0.3, d, C.sofa, 0.06), box(0, 0.3, -d / 2 + 0.12, w, 0.46, 0.24, C.sofa, 0.09), box(-w / 2 + 0.1, 0.2, 0, 0.2, 0.42, d, C.sofa, 0.08), box(w / 2 - 0.1, 0.2, 0, 0.2, 0.42, d, C.sofa, 0.08),
    box(-w / 4 + 0.05, 0.34, 0.09, w / 2 - 0.14, 0.15, d - 0.28, C.sofa2, 0.05), box(w / 4 - 0.05, 0.34, 0.09, w / 2 - 0.14, 0.15, d - 0.28, C.sofa2, 0.05), box(-w / 2 + 0.4, 0.48, -0.08, 0.4, 0.34, 0.14, C.mustard, 0.06), box(w / 2 - 0.42, 0.48, -0.08, 0.38, 0.32, 0.14, C.rust, 0.06)],
  armchair: (w, d) => [box(0, 0.12, 0.03, w, 0.28, d - 0.06, C.rust, 0.08), box(0, 0.3, -d / 2 + 0.12, w, 0.5, 0.22, C.rust, 0.1), box(-w / 2 + 0.09, 0.25, 0, 0.17, 0.32, d - 0.1, C.rust, 0.07), box(w / 2 - 0.09, 0.25, 0, 0.17, 0.32, d - 0.1, C.rust, 0.07), ...legs(w, d, 0.12, C.walnut)],
  table: (w, d) => [box(0, 0.7, 0, w, 0.05, d, C.oak, 0.02), ...legs(w, d, 0.7, C.oak, 0.06, 0.09), cyl(0, 0.75, 0, 0.13, 0.08, 0.07, C.cream), ball(0.03, 0.83, 0, 0.05, C.rust), ball(-0.05, 0.83, 0.03, 0.05, C.mustard)],
  roundtable: (w) => [cyl(0, 0.7, 0, w / 2, w / 2, 0.05, C.oak, 32), cyl(0, 0, 0, 0.05, 0.05, 0.7, C.oak), cyl(0, 0, 0, 0.3, 0.32, 0.03, C.oak, 24)],
  coffee: (w, d) => [box(0, 0.36, 0, w, 0.05, d, C.walnut, 0.02), ...legs(w, d, 0.36, C.walnut, 0.04), box(-0.2, 0.41, 0, 0.26, 0.03, 0.2, C.blue, 0), cyl(0.22, 0.41, 0.05, 0.04, 0.035, 0.09, C.cream)],
  chair: (w, d) => [box(0, 0.42, 0, w, 0.05, d, C.walnut, 0.02), box(0, 0.47, -d / 2 + 0.03, w, 0.38, 0.04, C.walnut, 0.02), ...legs(w, d, 0.42, C.walnut, 0.035, 0.04)],
  desk: (w, d) => [box(0, 0.7, 0, w, 0.04, d, C.oak, 0), ...legs(w, d, 0.7, C.black, 0.04), box(0, 0.86, -d / 2 + 0.16, 0.66, 0.38, 0.03, C.black, 0), box(0, 0.74, -d / 2 + 0.17, 0.05, 0.14, 0.05, C.black, 0), box(0, 0.74, 0.08, 0.42, 0.02, 0.14, C.dark, 0), box(w / 2 - 0.22, 0.12, -0.04, 0.34, 0.56, d - 0.16, C.white)],
  counter: (w, d) => { const n = Math.max(1, Math.round(w / 0.6)), s = w / n; return [box(0, 0, -0.02, w, 0.1, d - 0.06, C.dark, 0), box(0, 0.1, 0, w, 0.76, d, C.white, 0), box(0, 0.86, 0.01, w + 0.02, 0.04, d + 0.03, C.oak, 0), ...Array.from({ length: n }, (_, i) => box(-w / 2 + s * (i + 0.5), 0.76, d / 2 + 0.01, s * 0.5, 0.02, 0.02, C.steel, 0)), ...Array.from({ length: n - 1 }, (_, i) => box(-w / 2 + s * (i + 1), 0.12, d / 2, 0.012, 0.73, 0.006, "#c9c6be", 0)), box(-w / 4, 0.9, 0, 0.5, 0.012, 0.38, C.steel, 0), cyl(-w / 4, 0.9, -d / 2 + 0.09, 0.015, 0.015, 0.26, C.steel, 8), box(w / 4, 0.9, 0, 0.56, 0.012, 0.46, C.black, 0)]; },
  island: (w, d) => [box(0, 0, 0, w - 0.1, 0.86, d - 0.14, C.blue), box(0, 0.86, 0, w, 0.05, d, C.cream, 0.015), cyl(w / 4, 0.91, 0, 0.15, 0.09, 0.08, C.oak)],
  fridge: (w, d) => [box(0, 0, 0, w, 1.85, d, "#c8ccd0", 0.03), box(0, 0.7, d / 2 + 0.003, w - 0.02, 0.012, 0.01, C.dark, 0), box(-w / 2 + 0.07, 0.82, d / 2 + 0.025, 0.025, 0.6, 0.03, C.steel, 0)],
  stove: (w, d) => appliance(w, d, [box(0, 0.16, d / 2 + 0.005, w - 0.1, 0.46, 0.012, C.black, 0), box(0, 0.66, d / 2 + 0.03, w - 0.14, 0.02, 0.03, C.steel, 0), box(0, 0.9, 0, w - 0.06, 0.01, d - 0.08, C.black, 0)]),
  dishwasher: (w, d) => appliance(w, d, [box(0, 0.1, d / 2 + 0.005, w - 0.04, 0.62, 0.012, C.steel, 0), box(0, 0.74, d / 2 + 0.005, w - 0.04, 0.09, 0.012, C.black, 0)]),
  washer: (w, d) => appliance(w, d, [paint(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 28).rotateX(Math.PI / 2).translate(0, 0.42, d / 2 + 0.01), C.steel), paint(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 28).rotateX(Math.PI / 2).translate(0, 0.42, d / 2 + 0.02), C.black), box(0, 0.74, d / 2 + 0.004, w - 0.08, 0.07, 0.01, "#d6d4ce", 0)]),
  wardrobe: (w, d) => { const n = Math.max(2, Math.round(w / 0.55)), s = w / n; return [box(0, 0, 0, w, 1.75, d, C.cream), ...Array.from({ length: n - 1 }, (_, i) => box(-w / 2 + s * (i + 1), 0.05, d / 2 + 0.002, 0.012, 1.65, 0.006, "#c9c2b2", 0)), ...Array.from({ length: n }, (_, i) => box(-w / 2 + s * (i + 0.5) + (i % 2 ? -1 : 1) * s * 0.36, 0.8, d / 2 + 0.015, 0.018, 0.22, 0.02, C.oak, 0))]; },
  shelf: (w, d) => [box(-w / 2 + 0.02, 0, 0, 0.04, 1.5, d, C.oak, 0), box(w / 2 - 0.02, 0, 0, 0.04, 1.5, d, C.oak, 0), box(0, 0, -d / 2 + 0.01, w, 1.5, 0.02, C.oak, 0), ...[0.04, 0.4, 0.76, 1.12, 1.47].map((y) => box(0, y, 0, w, 0.03, d, C.oak, 0)),
    ...[0.07, 0.43, 0.79, 1.15].flatMap((y, r) => Array.from({ length: Math.floor((w - 0.2) / 0.09) }, (_, i) => ((i * 7 + r * 5) % 9 < 6 ? box(-w / 2 + 0.1 + i * 0.09, y, 0, 0.06, 0.2 + ((i * 3 + r) % 4) * 0.025, d - 0.12, [C.rust, C.blue, C.mustard, C.linen, C.leaf][(i + r * 2) % 5], 0) : null)).filter(Boolean))],
  dresser: (w, d) => [box(0, 0.12, 0, w, 0.66, d, C.oak), ...legs(w, d, 0.12, C.walnut), box(0, 0.44, d / 2, w - 0.04, 0.012, 0.006, C.walnut, 0), box(0, 0.6, d / 2 + 0.01, 0.2, 0.02, 0.02, C.black, 0), box(0, 0.28, d / 2 + 0.01, 0.2, 0.02, 0.02, C.black, 0), cyl(-w / 3, 0.78, 0, 0.05, 0.07, 0.18, C.rust)],
  toilet: (w, d) => [box(0, 0.36, -d / 2 + 0.1, w, 0.42, 0.18, "#fbfaf7", 0.03), cyl(0, 0, 0.06, 0.15, 0.12, 0.36, "#fbfaf7"), paint(new THREE.CylinderGeometry(0.19, 0.17, 0.08, 26).scale(1, 1, 1.25).translate(0, 0.4, 0.08), "#ffffff")],
  sink: (w, d) => [box(0, 0.35, 0, w, 0.45, d, C.oak), box(0, 0.8, 0, w + 0.02, 0.07, d + 0.02, "#fbfaf7", 0.02), cyl(0, 0.865, 0.02, 0.16, 0.13, 0.01, "#cfd6d9", 26), cyl(0, 0.87, -d / 2 + 0.08, 0.014, 0.014, 0.17, C.steel, 8)],
  shower: (w, d) => [box(0, 0, 0, w, 0.05, d, "#dfe3e4", 0), cyl(-w / 2 + 0.1, 0.05, -d / 2 + 0.1, 0.015, 0.015, 1.7, C.steel, 8), cyl(-w / 2 + 0.24, 1.7, -d / 2 + 0.24, 0.12, 0.12, 0.02, C.steel)],
  bathtub: (w, d) => [box(0, 0, 0, w, 0.55, d, "#fbfaf7", 0.1), box(0, 0.5, 0, w - 0.16, 0.055, d - 0.16, "#bcdbe2", 0.02)],
  tv: (w, d) => [box(0, 0.12, 0, w, 0.32, d, C.walnut), ...legs(w, d, 0.12, C.black), box(0, 0.44, 0, 0.3, 0.05, 0.16, C.black, 0), box(0, 0.5, -0.04, w * 0.86, w * 0.5, 0.05, C.black, 0.012)],
  plant: (w) => [cyl(0, 0, 0, w * 0.36, w * 0.27, 0.3, C.pot), cyl(0, 0.3, 0, 0.02, 0.02, 0.2, C.walnut, 6), ...plantLeaves(0.62, w * 2.2)],
  rug: (w, d) => [box(0, 0.006, 0, w, 0.016, d, C.rug, 0), box(0, 0.012, 0, w - 0.24, 0.014, d - 0.24, "#d6a07a", 0), box(0, 0.017, 0, w - 0.36, 0.012, d - 0.36, C.rug, 0)],
  lamp: () => [], floorlamp: () => [cyl(0, 0, 0, 0.13, 0.14, 0.03, C.black), cyl(0, 0.03, 0, 0.012, 0.012, 1.25, C.black, 8)],
  speaker: (w, d) => [box(0, 0, 0, w * 0.5, 0.5, d * 0.5, C.black), box(0, 0.5, 0, w, 0.28, d, "#34363d", 0.05)],
  vacuum: () => [], sensor: () => [box(0, 0, 0, 0.09, 0.09, 0.09, C.white, 0.02)], plug: () => [box(0, 0.02, 0, 0.1, 0.1, 0.06, C.white, 0.02)],
  printer3d: (w, d) => [box(0, 0, 0, w, 0.7, d, C.dark), box(0, 0.7, 0, w, 0.08, d, C.black), ...[-1, 1].flatMap((a) => [-1, 1].map((b) => box(a * (w / 2 - 0.03), 0.78, b * (d / 2 - 0.03), 0.05, 0.42, 0.05, C.black, 0))), box(0, 1.18, 0, w, 0.06, d, C.black, 0), box(0, 0.8, 0, w - 0.14, 0.02, d - 0.14, C.steel, 0), box(0.02, 0.82, 0, 0.14, 0.14, 0.14, "#e07a2f", 0.03)],
  radiator: (w, d) => [box(0, 0.12, 0, w, 0.5, d * 0.5, C.white, 0), ...Array.from({ length: Math.floor(w / 0.1) }, (_, i) => box(-w / 2 + 0.05 + i * 0.1, 0.1, 0, 0.06, 0.54, d, "#f7f5ef", 0.015))],
  fireplace: (w, d) => [box(0, 0, 0, w, 0.12, d, C.dark, 0), box(0, 0.12, 0, w * 0.6, 0.8, d * 0.85, C.black, 0.03), box(0, 0.35, (d * 0.85) / 2, w * 0.42, 0.36, 0.02, "#e8792b", 0), cyl(0, 0.92, 0, 0.07, 0.07, 0.9, C.black, 12)],
  stairs: (w, d) => Array.from({ length: 10 }, (_, i) => box(0, 0, -d / 2 + (d / 10) * (i + 0.5), w, 0.13 * (i + 1), d / 10, i % 2 ? "#cfa06c" : C.oak, 0)),
  lounger: (w, d) => [box(0, 0.25, 0.18, w, 0.08, d - 0.36, C.linen, 0.03), box(0, 0.3, -d / 2 + 0.22, w, 0.42, 0.1, C.linen, 0.04), ...legs(w, d, 0.25, C.walnut)],
  tree: (w) => [cyl(0, 0, 0, 0.09, 0.13, 0.9, C.walnut, 10), ball(0, 1.35, 0, w * 0.42, C.leaf, 1.05), ball(w * 0.24, 1.1, 0.1, w * 0.28, C.leaf2), ball(-w * 0.22, 1.15, -0.1, w * 0.3, C.leaf2)],
  hedge: (w, d) => [box(0, 0, 0, w, 0.8, d, C.leaf, 0.12)],
  bbq: () => [...legs(0.5, 0.5, 0.6, C.black, 0.03), ball(0, 0.68, 0, 0.27, C.black, 0.75, 3), box(0, 0.86, 0, 0.12, 0.03, 0.03, C.oak, 0)],
  car: (w, d) => [box(0, 0.3, 0, w, 0.5, d, C.rust, 0.18), box(0, 0.75, -0.1, w - 0.22, 0.45, d * 0.55, "#2f3640", 0.18), ...[-1, 1].flatMap((a) => [-1, 1].map((b) => paint(new THREE.CylinderGeometry(0.31, 0.31, 0.2, 20).rotateZ(Math.PI / 2).translate(a * (w / 2 - 0.08), 0.31, b * d * 0.31), C.black)))],
  bike: (w, d) => [...[-1, 1].map((b) => paint(new THREE.TorusGeometry(0.32, 0.02, 8, 28).rotateY(Math.PI / 2).translate(0, 0.34, b * 0.52), C.black)), box(0, 0.6, 0, 0.03, 0.04, 0.9, C.rust, 0), box(0, 0.86, -0.28, 0.12, 0.05, 0.24, C.black, 0.02), box(0, 0.92, 0.42, 0.5, 0.03, 0.03, C.black, 0), box(0, 0.34, -0.28, 0.03, 0.52, 0.03, C.rust, 0), box(0, 0.34, 0.45, 0.03, 0.58, 0.03, C.rust, 0)],
};

export function furniture(it) {
  const [w, d] = SIZE[it.kind] || [0.4, 0.4];
  const m = new THREE.Matrix4().makeRotationY(((it.rot || 0) * Math.PI) / 180).setPosition(it.x, 0, it.y);
  return (MAKE[it.kind] || MAKE.sensor)(it.w || w, it.d || d).map((g) => g.applyMatrix4(m));
}
export { box, cyl, ball, paint };
