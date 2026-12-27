// Et lille billede af den valgte ting i tegneværktøjet, med dens rigtige farve og model
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { parts } from "./furniture.js";
import { furnish, isGlass, reflections } from "./material.js";
import { LAMPS } from "./plan.js";
export class Preview {
  constructor() { this.gl = new THREE.WebGLRenderer({ antialias: true, alpha: true }); this.gl.toneMapping = THREE.ACESFilmicToneMapping; this.env = reflections(this.gl); }
  dispose() { this.env.dispose(); this.gl.dispose(); this.gl.forceContextLoss?.(); }
  async draw(cv, it, model) {
    const s = new THREE.Scene(), n = (this.n = (this.n || 0) + 1), mat = furnish(new THREE.MeshStandardMaterial({ vertexColors: true, envMap: this.env, envMapIntensity: 0.6 })), gla = furnish(new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.3, envMap: this.env }), true);
    let M = null; if (it.model) try { M = await model(it.model); } catch { M = null; } if (n !== this.n) return;
    if (M) s.add(M.make((m) => { m.envMap = this.env; m.envMapIntensity = 0.6; return m; })); else {
      const P = parts(it.kind, it.w, it.d, it.c), a = P.filter((g) => !isGlass(g)), b = P.filter(isGlass); if (a.length) s.add(new THREE.Mesh(mergeGeometries(a), mat)); if (b.length) s.add(new THREE.Mesh(mergeGeometries(b), gla));
      if (LAMPS.includes(it.kind)) { const k = it.kind, q = new THREE.Mesh(k === "lamp" ? new THREE.SphereGeometry(0.16, 28, 18) : k === "pendant" ? new THREE.SphereGeometry(0.2, 28, 14, 0, 6.2832, 0, 1.571) : k === "floorlamp" ? new THREE.CylinderGeometry(0.13, 0.2, 0.26, 28, 1, true) : new THREE.CylinderGeometry(0.08, 0.13, 0.16, 28, 1, true), new THREE.MeshStandardMaterial({ color: k === "tablelamp" ? "#f0e6d2" : it.c || (k === "pendant" ? "#1d1e22" : "#e9e2d4"), side: 2 })); q.position.y = { floorlamp: 1.36, tablelamp: 0.29 }[k] || 0.2; s.add(q); }
    }
    const bx = new THREE.Box3().setFromObject(s); if (bx.isEmpty()) return; const c = bx.getCenter(new THREE.Vector3()), R = bx.getSize(new THREE.Vector3()).length() / 2, sun = new THREE.DirectionalLight("#fff4e2", 2.6);
    sun.position.set(c.x - R, c.y + R * 2, c.z + R * 1.6); sun.target.position.copy(c); s.add(sun, sun.target, new THREE.HemisphereLight("#f4f1ff", "#8a7a68", 1.4));
    const cam = new THREE.PerspectiveCamera(24, 1, R / 50, R * 30); cam.position.copy(c).addScaledVector(new THREE.Vector3(0.62, 0.55, 1).normalize(), (R / Math.sin(0.209)) * 0.86); cam.lookAt(c);
    this.gl.setSize(cv.width, cv.height, false); this.gl.render(s, cam); const g = cv.getContext("2d"); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(this.gl.domElement, 0, 0);
    s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach((m) => m.dispose()); } });
  }
}
