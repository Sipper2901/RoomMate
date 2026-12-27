// Prøveark: alle ting tegnet hver for sig. Bruges til billederne i kataloget og til at se, om noget er grimt.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { parts, KINDS_DRAWN } from "../src/furniture.js";
import { furnish, isGlass, reflections } from "../src/material.js";
const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
gl.shadowMap.enabled = true; gl.toneMapping = THREE.ACESFilmicToneMapping; const env = reflections(gl);
const mat = furnish(new THREE.MeshStandardMaterial({ vertexColors: true, envMap: env, envMapIntensity: 0.8 })), gla = furnish(new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.28, envMap: env, envMapIntensity: 1.2, depthWrite: false }), true);
export function shot(kind, px, color) {
  const s = new THREE.Scene(), P = parts(kind, 0, 0, color), so = P.filter((g) => !isGlass(g)), g2 = P.filter(isGlass);
  if (["lamp", "pendant", "floorlamp", "tablelamp"].includes(kind)) {
    const y = { lamp: 0.2, pendant: 0.2, floorlamp: 1.36, tablelamp: 0.3 }[kind], q = new THREE.Mesh(kind === "lamp" ? new THREE.SphereGeometry(0.16, 32, 20) : kind === "pendant" ? new THREE.SphereGeometry(0.2, 32, 16, 0, 6.2832, 0, 1.571) : new THREE.CylinderGeometry(kind === "tablelamp" ? 0.08 : 0.13, kind === "tablelamp" ? 0.13 : 0.2, kind === "tablelamp" ? 0.16 : 0.26, 32, 1, true), new THREE.MeshStandardMaterial({ color: kind === "pendant" ? "#1d1e22" : "#ffe2b0", emissive: kind === "pendant" ? "#000" : "#ffb35c", emissiveIntensity: 0.45, side: 2 })); q.position.y = y; s.add(q);
    if (kind === "lamp" || kind === "pendant") { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.35), new THREE.MeshStandardMaterial({ color: "#1d1e22" })); c.position.y = y + 0.32; s.add(c); }
  }
  if (so.length) { const m = new THREE.Mesh(mergeGeometries(so), mat); m.castShadow = m.receiveShadow = true; s.add(m); } if (g2.length) s.add(new THREE.Mesh(mergeGeometries(g2), gla));
  const bx = new THREE.Box3().setFromObject(s), c = bx.getCenter(new THREE.Vector3()), sz = bx.getSize(new THREE.Vector3()), R = sz.length() / 2;
  const sun = new THREE.DirectionalLight("#fff4e2", 2.6); sun.position.set(c.x - R * 1.4, c.y + R * 2.6, c.z + R * 1.9); sun.target.position.copy(c); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -R * 1.2, right: R * 1.2, top: R * 1.2, bottom: -R * 1.2, near: 0.01, far: R * 8 }); sun.shadow.normalBias = 0.01; sun.shadow.bias = -0.0005;
  s.add(sun, sun.target, new THREE.HemisphereLight("#f4f1ff", "#8a7a68", 1.25));
  const cam = new THREE.PerspectiveCamera(22, 1, 0.01, 200), dir = new THREE.Vector3(0.62, 0.55, 1).normalize(); let D = R / Math.sin(0.192) * 0.98;
  const fit = () => { cam.position.copy(c).addScaledVector(dir, D); cam.lookAt(c); cam.updateMatrixWorld(); cam.updateProjectionMatrix(); let m = 0; for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? bx.max.x : bx.min.x, i & 2 ? bx.max.y : bx.min.y, i & 4 ? bx.max.z : bx.min.z).project(cam); m = Math.max(m, Math.abs(v.x), Math.abs(v.y)); } return m; };
  for (let i = 0; i < 6; i++) D *= fit() / 0.93; fit();
  gl.setPixelRatio(1); gl.setSize(px, px, false); gl.render(s, cam);
  return { cv: gl.domElement, tris: [...so, ...g2].reduce((a, g) => a + g.attributes.position.count / 3, 0) };
}
window.sheet = (px, cols, kinds = KINDS_DRAWN, label = true, colors) => {
  const h = px + (label ? 14 : 0), c = document.createElement("canvas"); c.width = cols * px; c.height = Math.ceil(kinds.length / cols) * h; const g = c.getContext("2d"), tris = {};
  if (label) { g.fillStyle = "#e9e2d6"; g.fillRect(0, 0, c.width, c.height); }
  kinds.forEach((k, i) => { const r = shot(k, px, colors?.[i]); tris[k] = r.tris; g.drawImage(r.cv, (i % cols) * px, Math.floor(i / cols) * h); if (label) { g.fillStyle = "#222"; g.font = "11px sans-serif"; g.fillText(`${k} ${Math.round(r.tris / 100) / 10}k`, (i % cols) * px + 4, Math.floor(i / cols) * h + px + 10); } });
  return { url: c.toDataURL("image/png"), tris };
};
window.kinds = KINDS_DRAWN; window.ok = true;
