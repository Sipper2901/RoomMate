// Møblerne set lige oppefra, til plantegningen
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { furniture } from "./furniture.js";
import { furnish, isGlass, reflections } from "./material.js";
import { bounds, LAMPS, restY } from "./plan.js";
const SKIP = new Set([...LAMPS, "camera", "sensor", "plug", "hood", "watervalve", "gasvalve", "fusebox"]);
export async function topViews(plan, model) {
  const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), env = reflections(gl), out = []; gl.toneMapping = THREE.NoToneMapping;
  try {
    for (const f of plan.floors) {
      const b = bounds(f), pad = 0.4, W = b.x1 - b.x0 + 2 * pad, H = b.y1 - b.y0 + 2 * pad, k = Math.min(150, 2600 / Math.max(W, H)), s = new THREE.Scene(), so = [], cl = [], std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, envMap: env, envMapIntensity: 0.5, ...o });
      for (const i of f.items) {
        if (SKIP.has(i.kind)) continue; let M = null; const y = restY(f, i); if (i.model && model) try { M = await model(i.model); } catch { M = null; }
        if (M) { const q = (i.w || M.size.x) / M.size.x, o = new THREE.Group(), n = M.make((m) => { m.envMap = env; m.envMapIntensity = 0.5; return m; }); n.scale.multiplyScalar(q); n.position.multiplyScalar(q); o.add(n); o.rotation.y = ((i.rot || 0) * Math.PI) / 180; o.position.set(i.x, y, i.y); s.add(o); } else for (const g of furniture(i, y)) (isGlass(g) ? cl : so).push(g);
      }
      if (so.length) s.add(new THREE.Mesh(mergeGeometries(so), furnish(std()))); if (cl.length) s.add(new THREE.Mesh(mergeGeometries(cl), furnish(std({ transparent: true, opacity: 0.25 }), true)));
      const sun = new THREE.DirectionalLight("#fffaf2", 1.9); sun.position.set(-3, 9, -4); s.add(sun, new THREE.HemisphereLight("#ffffff", "#b9b2a8", 1.7));
      const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 40); cam.up.set(0, 0, -1); cam.position.set((b.x0 + b.x1) / 2, 20, (b.y0 + b.y1) / 2); cam.lookAt(cam.position.x, 0, cam.position.z);
      gl.setSize(Math.round(W * k), Math.round(H * k), false); gl.render(s, cam); out.push({ url: gl.domElement.toDataURL("image/png"), x: b.x0 - pad, y: b.y0 - pad, w: W, h: H });
      s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach((m) => m.dispose()); } });
    }
  } finally { env.dispose(); gl.dispose(); gl.forceContextLoss?.(); }
  return out;
}
