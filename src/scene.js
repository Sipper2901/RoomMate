import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { furniture, parts as thing, box, cyl, ball } from "./furniture.js";
import { furnish, isGlass, reflections } from "./material.js";
import { sight } from "./cams.js";
import { bounds, shape, slants, middle, wallLines, wallPieces, roomAt, doorSpots, WALL_H, SILL, T, LAMPS, SOFT, restY, SIZE } from "./plan.js";

const FLOORS = { wood: "#b98a58", dark: "#6e4d36", tile: "#cfd2d1", concrete: "#a5a49f", carpet: "#b3a897", grass: "#6d8c4e", paving: "#a39d93", deck: "#96745a" };
export const defaultFlooring = (r) => (r.outdoor ? "deck" : { bath: "tile", kitchen: "tile", hall: "tile" }[r.kind] || "wood");

const texCache = {};
function floorTexture(kind) {
  if (texCache[kind]) return texCache[kind];
  const s = 512, c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d"), rnd = ((n) => () => ((n = (n * 16807) % 2147483647) / 2147483647))(kind.length * 991 + 7);
  const shade = (v) => `rgba(${v > 0 ? "255,255,255" : "0,0,0"},${Math.abs(v)})`;
  g.fillStyle = "#fff"; g.fillRect(0, 0, s, s);
  if (kind === "wood" || kind === "dark" || kind === "deck") {
    const n = kind === "deck" ? 14 : 12, h = s / n; // 2 x 2 meter pr. flise
    for (let i = 0; i < n; i++) {
      let x = -rnd() * 200;
      while (x < s) {
        const w = kind === "deck" ? 900 : 180 + rnd() * 190;
        g.fillStyle = shade(-0.03 - rnd() * 0.17); g.fillRect(x, i * h, w, h);
        g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(x, i * h, 1.5, h);
        for (let k = 0; k < 3; k++) { g.fillStyle = shade(-0.05); g.fillRect(x, i * h + rnd() * h, w, 1); }
        x += w;
      }
      g.fillStyle = `rgba(0,0,0,${kind === "deck" ? 0.5 : 0.22})`; g.fillRect(0, i * h, s, kind === "deck" ? 3 : 1.5);
    }
  } else if (kind === "tile" || kind === "paving") {
    const n = kind === "tile" ? 5 : 4, h = s / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = shade(-rnd() * (kind === "tile" ? 0.05 : 0.18)); g.fillRect(i * h, j * h, h, h); }
    g.fillStyle = kind === "tile" ? "rgba(60,60,60,.28)" : "rgba(30,30,20,.4)";
    for (let i = 0; i < n; i++) { g.fillRect(i * h, 0, 2.5, s); g.fillRect(0, i * h, s, 2.5); }
  } else {
    const n = kind === "grass" ? 9000 : 3500;
    for (let i = 0; i < n; i++) { g.fillStyle = shade((rnd() - 0.6) * (kind === "grass" ? 0.4 : 0.12)); g.fillRect(rnd() * s, rnd() * s, 2, kind === "grass" ? 6 : 2); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (texCache[kind] = t);
}

// Lyset fra lamperne tegnes på et kort set oppefra, klippet til hvert rum. Alle materialer slår op i det.
// Så bliver lyset i rummet, uanset hvor mange lamper der er, og det koster næsten ingenting på en telefon.
const PX = 40;
class LightMap {
  constructor(b) {
    this.b = { x0: b.x0 - 1.5, y0: b.y0 - 1.5, x1: b.x1 + 1.5, y1: b.y1 + 1.5 };
    this.w = this.b.x1 - this.b.x0; this.h = this.b.y1 - this.b.y0;
    this.k = Math.min(PX, 1400 / Math.max(this.w, this.h));
    this.cv = document.createElement("canvas");
    this.cv.width = Math.ceil(this.w * this.k); this.cv.height = Math.ceil(this.h * this.k);
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.flipY = false; this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter;
    this.uni = { uLM: { value: this.tex }, uO: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector4(this.b.x0, this.b.y0, this.w, this.h) }, uK: { value: 1 } };
  }
  draw(floor, lamps) {
    const g = this.cv.getContext("2d"), k = this.k;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over";
    g.fillStyle = "#000"; g.fillRect(0, 0, this.cv.width, this.cv.height);
    g.globalCompositeOperation = "lighter";
    for (const l of lamps) {
      const r = roomAt(floor, l.x, l.y), [cr, cg, cb] = l.rgb, X = (l.x - this.b.x0) * k, Y = (l.y - this.b.y0) * k;
      g.save();
      let R = l.r || 4;
      if (r) {
        const rx = (r.x - this.b.x0) * k, ry = (r.y - this.b.y0) * k;
        g.beginPath(); shape(r).forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"]((x - this.b.x0) * k, (y - this.b.y0) * k)); g.closePath(); g.clip();
        g.fillStyle = `rgba(${cr},${cg},${cb},${0.2 * l.i})`; g.fillRect(rx, ry, r.w * k, r.d * k);
        R = Math.max(R, Math.hypot(r.w, r.d) * 0.7);
      }
      const gr = g.createRadialGradient(X, Y, 0, X, Y, R * k);
      for (const [s, a] of [[0, 0.72], [0.12, 0.6], [0.3, 0.34], [0.6, 0.12], [1, 0]]) gr.addColorStop(s, `rgba(${cr},${cg},${cb},${a * l.i})`);
      g.fillStyle = gr; g.fillRect(X - R * k, Y - R * k, 2 * R * k, 2 * R * k);
      g.restore();
    }
    this.tex.needsUpdate = true;
  }
  apply(mat) {
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.uni);
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vRP; varying vec3 vRN;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvRP=(modelMatrix*vec4(position,1.)).xyz; vRN=mat3(modelMatrix)*normal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vRP; varying vec3 vRN; uniform sampler2D uLM; uniform vec3 uO; uniform vec4 uB; uniform float uK;")
        .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
          { vec3 rp=vRP-uO; vec3 rn=normalize(vRN); vec2 q=(rp.xz+rn.xz*.13-uB.xy)/uB.zw;
            vec3 L=texture2D(uLM,q).rgb; L*=L; float up=rn.y>.5?1.:.62+.25*clamp(rp.y,0.,1.); if(rn.y<-.5) up=.2;
            reflectedLight.indirectDiffuse+=diffuseColor.rgb*L*uK*up; }`);
    };
    mat.customProgramCacheKey = () => "rm" + mat.type;
    return mat;
  }
}

const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), Math.min(1, Math.max(0, t)));
export const heatColor = (t) => { // kold til varm omkring almindelig stuetemperatur
  const s = [[15, "#3f7fd0"], [19, "#5fb7b0"], [21.5, "#e8c55a"], [24, "#e8793a"], [27, "#c93b2f"]];
  if (t <= s[0][0]) return new THREE.Color(s[0][1]);
  for (let i = 1; i < s.length; i++) if (t <= s[i][0]) return mix(s[i - 1][1], s[i][1], (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0]));
  return new THREE.Color(s.at(-1)[1]);
};

export class HouseScene {
  constructor(host, cb) {
    this.host = host; this.cb = cb;
    this.gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: true, powerPreference: "low-power" });
    this.gl.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.gl.shadowMap.enabled = true; this.gl.shadowMap.type = THREE.PCFShadowMap; this.gl.shadowMap.autoUpdate = false;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(this.gl.domElement); this.refl = reflections(this.gl);
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(30, 1, 0.5, 300);
    this.cam.position.set(6, 14, 14);
    this.hemi = new THREE.HemisphereLight("#fff", "#998", 1); this.sun = new THREE.DirectionalLight("#fff", 2);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.hemi, this.sun, this.sun.target);
    this.ctl = new OrbitControls(this.cam, this.gl.domElement);
    Object.assign(this.ctl, { enableDamping: true, dampingFactor: 0.12, maxPolarAngle: 1.3, minDistance: 3, maxDistance: 90, zoomToCursor: true });
    this.ctl.addEventListener("change", () => this.touch());
    this.ctl.addEventListener("start", () => { this.anim = null; });
    this.floors = []; this.az = 0.5; this.el = 0.98; this.env = {}; this.clock = 0; this.dirty = 2;
    this.taps();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(host);
    this.loop = this.loop.bind(this);
    // telefoner smider 3D-billedet væk, når appen ligger i baggrunden. Så tegnes der igen, når det er tilbage
    this.gl.domElement.addEventListener("webglcontextrestored", () => { for (const f of this.floors) f.lm.tex.needsUpdate = true; this.gl.shadowMap.needsUpdate = true; this.touch(); });
  }
  start() { if (!this.raf) { this.last = 0; this.touch(); this.raf = requestAnimationFrame(this.loop); } }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
  dispose() { this.stop(); this.ro.disconnect(); this.ctl.dispose(); this.clear(); this.sun.dispose(); this.refl.dispose(); if (this.pts) { this.pts.geometry.dispose(); this.pts.material.dispose(); } this.gl.dispose(); this.gl.forceContextLoss?.(); this.gl.domElement.remove(); }
  touch() { this.dirty = 2; }
  clear() {
    for (const f of this.floors) {
      f.g.traverse((o) => { if (o.isInstancedMesh) o.dispose(); o.geometry?.dispose(); if (o.material) [].concat(o.material).forEach((m) => m.dispose()); });
      f.lm.tex.dispose(); this.scene.remove(f.g);
    }
    this.floors = [];
  }

  build(plan) {
    this.plan = plan; this.clear();
    for (const fl of plan.floors) this.floors.push(this.buildFloor(fl));
    this.layout(); this.decorate(); this.resize();
    this.gl.shadowMap.needsUpdate = true; this.touch();
  }

  buildFloor(fl) {
    const b = bounds(fl), lm = new LightMap(b), g = new THREE.Group(), f = { fl, b, lm, g, rooms: new Map(), doors: [], lamps: [], tvs: [], vacs: [], cams: [], fur: [], deco: null };
    const std = (o) => lm.apply(new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o }));
    const add = (geo, mat, cast = true, recv = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = recv; g.add(m); return m; };
    const w = b.x1 - b.x0, d = b.y1 - b.y0;
    // soklen huset står på, som en arkitektmodel
    f.plinth = add(box(b.x0 + w / 2, -0.42, b.y0 + d / 2, w + 0.9, 0.36, d + 0.9, "#ffffff", 0.08), std({ vertexColors: true, color: "#6f675d" }));
    for (const r of fl.rooms) {
      const kind = r.floor && FLOORS[r.floor] ? r.floor : defaultFlooring(r);
      const geo = r.cut ? new THREE.ExtrudeGeometry(new THREE.Shape(shape(r).map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.06, bevelEnabled: false }).rotateX(Math.PI / 2) : new THREE.BoxGeometry(r.w, 0.06, r.d).translate(r.x + r.w / 2, -0.03, r.y + r.d / 2);
      const p = geo.attributes.position, uv = geo.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2, p.getZ(i) / 2);
      const m = add(geo, std({ color: FLOORS[kind], map: floorTexture(kind), roughness: kind === "tile" ? 0.5 : 0.8 }), false);
      m.userData.room = r; m.userData.base = FLOORS[kind];
      f.rooms.set(r.id, m);
    }
    const walls = [], caps = [];
    for (const s of wallPieces(fl)) {
      const len = s.b - s.a, mid = (s.a + s.b) / 2, col = s.ext ? "#efe6d8" : "#f3ede2";
      const put = (y, h, t, c, arr) => arr.push(s.o === "h" ? box(mid, y, s.c, len, h, t, c, 0) : box(s.c, y, mid, t, h, len, c, 0));
      put(-0.06, s.h + 0.05, T, col, walls); put(s.h - 0.012, 0.022, T + 0.004, "#ffffff", caps);
    }
    for (const s of slants(fl)) {
      const dx = s.x2 - s.x1, dy = s.y2 - s.y1, len = Math.hypot(dx, dy), turn = (q) => q.rotateY(-Math.atan2(dy, dx)).translate((s.x1 + s.x2) / 2, 0, (s.y1 + s.y2) / 2);
      walls.push(turn(box(0, -0.06, 0, len, WALL_H + 0.05, T, "#efe6d8", 0))); caps.push(turn(box(0, WALL_H - 0.012, 0, len, 0.022, T + 0.004, "#ffffff", 0)));
    }
    if (walls.length) {
      add(mergeGeometries(walls), std({ vertexColors: true, roughness: 0.95 }));
      f.caps = add(mergeGeometries(caps), std({ vertexColors: true, color: "#57504a" }), false);
    }
    for (const op of fl.openings) this.opening(f, op, add, std);
    const fur = () => { const m = furnish(std({ vertexColors: true, envMap: this.refl })); f.fur.push(m); return m; }, parts = [], shine = () => { const m = furnish(std({ vertexColors: true, transparent: true, opacity: 0.3, envMap: this.refl, depthWrite: false }), true); f.fur.push(m); return m; };
    f.env = (m) => { m.envMap = this.refl; f.fur.push(m); return lm.apply(m); };
    for (const it of fl.items) {
      const y0 = restY(fl, it), a = ((it.rot || 0) * Math.PI) / 180, moves = it.kind === "vacuum" || it.kind === "mower", own = it.model && this.cb.model; let v = null;
      if (moves) { v = new THREE.Group(); v.position.set(it.x, 0, it.y); g.add(v); f.vacs.push({ it, v, on: false }); if (!own) { const m = new THREE.Mesh(mergeGeometries(thing(it.kind, it.w, it.d, it.c)), fur()); m.castShadow = m.receiveShadow = true; m.rotation.y = a; v.add(m); } } else if (!own) parts.push(...furniture(it, y0));
      if (it.kind === "camera") f.cams.push({ it, y: y0 + 0.1 });
      if (LAMPS.includes(it.kind)) {
        const k = it.kind, c = it.c || (k === "pendant" ? "#1d1e22" : "#e9e2d4"), m = new THREE.MeshStandardMaterial({ color: k === "tablelamp" ? "#f0e6d2" : c, emissive: "#000", roughness: 0.5, side: THREE.DoubleSide }), y = { lamp: 1.55, pendant: 1.5, floorlamp: 1.36, tablelamp: y0 + 0.29 }[k];
        const geo = k === "lamp" ? new THREE.SphereGeometry(0.16, 28, 18) : k === "pendant" ? new THREE.SphereGeometry(0.075, 18, 12) : k === "floorlamp" ? new THREE.CylinderGeometry(0.13, 0.2, 0.26, 28, 1, true) : new THREE.CylinderGeometry(0.08, 0.13, 0.16, 28, 1, true);
        const shade = add(geo, m, false, false); shade.position.set(it.x, y, it.y); shade.visible = !own;
        if (!own && (k === "lamp" || k === "pendant")) {
          const w = add(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 6), std({ color: "#1d1e22" }), false); w.position.set(it.x, y + (k === "lamp" ? 0.3 : 0.34), it.y);
          if (k === "pendant") { const d = add(new THREE.SphereGeometry(0.2, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), f.env(new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.25, side: THREE.DoubleSide }))); d.position.set(it.x, y, it.y); }
        }
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
        halo.scale.setScalar(k === "tablelamp" ? 0.9 : 1.5); halo.position.copy(shade.position); g.add(halo);
        f.lamps.push({ it, shade, halo });
      } else if (it.kind === "tv") {
        const W = it.w || SIZE.tv[0], m = new THREE.MeshBasicMaterial({ color: "#0c0d10" }), q = add(new THREE.PlaneGeometry(W * 0.86 - 0.012, W * 0.5 - 0.012), m, false, false);
        q.rotation.y = a; q.visible = !own; q.position.set(it.x - Math.sin(a) * 0.0145, y0 + 0.501 + W * 0.25, it.y - Math.cos(a) * 0.0145);
        f.tvs.push({ it, m });
      }
      if (own) this.model(f, it, v, y0, () => { const L = thing(it.kind, it.w, it.d, it.c); if (L.length) { const m = new THREE.Mesh(mergeGeometries(L), fur()); m.castShadow = true; return m; } return null; });
    }
    const solid = parts.filter((p) => !isGlass(p)), clear = parts.filter(isGlass);
    if (solid.length) add(mergeGeometries(solid), fur());
    if (clear.length) add(mergeGeometries(clear), shine(), false, false);
    parts.forEach((p) => p.dispose());
    f.std = std; this.scene.add(g);
    return f;
  }

  // En hentet 3D-model sættes ind, når den er klar. Mangler den, tegnes RoomMates egen ting i stedet
  async model(f, it, into, y0, spare) {
    const at = (o) => { o.rotation.y = ((it.rot || 0) * Math.PI) / 180; if (into) into.add(o); else { o.position.set(it.x, y0, it.y); f.g.add(o); } this.gl.shadowMap.needsUpdate = true; this.applyEnv(); this.touch(); };
    let M; try { M = await this.cb.model(it.model); } catch { M = null; }
    if (!this.floors.includes(f)) return;
    if (!M) { const o = spare(); if (o) at(o); const l = f.lamps.find((q) => q.it === it); if (l) l.shade.visible = true; return; }
    const k = (it.w || M.size.x) / M.size.x, o = new THREE.Group(), inner = M.make((m) => f.env(m)); inner.scale.multiplyScalar(k); inner.position.multiplyScalar(k); o.add(inner);
    const l = f.lamps.find((q) => q.it === it); if (l) { const y = it.kind === "lamp" || it.kind === "pendant" ? 1.5 : y0 + M.size.y * k * 0.85; if (y0 === 0 && (it.kind === "lamp" || it.kind === "pendant") && it.z == null) inner.position.y += 1.75 - M.size.y * k; l.halo.position.y = l.shade.position.y = y; l.mats = []; inner.traverse((q) => { if (q.material) l.mats.push(...[].concat(q.material).filter((m) => m.emissive && !m.emissiveMap)); }); f.sig = null; if (this.s) this.lightFloor(f); }
    at(o);
  }

  opening(f, op, add, std) {
    const h = op.dir === "h", w = op.w;
    if (op.type === "window") {
      // Med en sensor er den ene halvdel en ramme, der kan svinge ud. Den fjerneste lodrette hører til den
      const glassy = () => new THREE.MeshStandardMaterial({ color: "#9fd0de", transparent: true, opacity: 0.35, roughness: 0.1 }), half = op.entity ? w / 2 : w, mid = op.entity ? -w / 4 : 0;
      let glass = add(h ? box(op.x + mid, SILL, op.y, half, WALL_H - SILL, 0.03, "#ffffff", 0) : box(op.x, SILL, op.y + mid, 0.03, WALL_H - SILL, half, "#ffffff", 0), glassy(), false);
      const fr = [];
      if (op.entity) {
        const p = new THREE.Group(), tall = WALL_H - SILL - 0.05, bar = (x, y, bw, bh) => box(x, y, 0, bw, bh, 0.055, "#ffffff", 0), out = this.outward(f.fl, op);
        glass = new THREE.Mesh(box(-half / 2, SILL + 0.02, 0, half - 0.06, tall, 0.025, "#ffffff", 0), glassy());
        const sash = new THREE.Mesh(mergeGeometries([bar(-0.03, SILL + 0.02, 0.05, tall), bar(-half + 0.04, SILL + 0.02, 0.05, tall), bar(-half / 2, SILL + 0.02, half - 0.04, 0.05), bar(-half / 2, WALL_H - 0.08, half - 0.04, 0.05)]), std({ vertexColors: true })); sash.castShadow = true; p.add(glass, sash);
        // Hængslet sidder i siden, og vinduet åbner væk fra rummet
        p.position.set(h ? op.x + w / 2 : op.x, 0, h ? op.y : op.y - w / 2 + w); const base = h ? 0 : -Math.PI / 2; p.rotation.y = base; f.g.add(p);
        f.doors.push({ op, p, base, a: 0, to: 0, glass, wide: h ? out : -out });
      }
      for (const s of [-1, 0, 1]) fr.push(h ? box(op.x + (s * (w - 0.04)) / 2, SILL, op.y, 0.04, WALL_H - SILL, 0.07, "#ffffff", 0) : box(op.x, SILL, op.y + (s * (w - 0.04)) / 2, 0.07, WALL_H - SILL, 0.04, "#ffffff", 0));
      fr.push(h ? box(op.x, WALL_H - 0.03, op.y, w, 0.03, 0.08, "#ffffff", 0) : box(op.x, WALL_H - 0.03, op.y, 0.08, 0.03, w, "#ffffff", 0));
      add(mergeGeometries(fr), std({ vertexColors: true }));
      if (!op.entity) f.doors.push({ op, glass });
    } else if (op.type === "door") {
      const p = new THREE.Group(), leaf = new THREE.Mesh(mergeGeometries([box(w / 2, 0.01, 0, w - 0.03, WALL_H - 0.05, 0.045, "#ffffff", 0), box(w - 0.12, 0.95, 0, 0.1, 0.025, 0.12, "#6b6e74", 0)]), std({ vertexColors: true, color: op.entity ? "#c98a4b" : "#e9dfcf", roughness: 0.6 }));
      leaf.castShadow = leaf.receiveShadow = true; p.add(leaf);
      p.position.set(h ? op.x - w / 2 : op.x, 0, h ? op.y : op.y + w / 2);
      const base = h ? 0 : Math.PI / 2;
      // døre med sensor er lukkede, til de åbnes. Døre uden sensor står på klem, så rummene hænger sammen.
      const dr = { op, p, base, a: op.entity ? 0 : 1.25, to: op.entity ? 0 : 1.25 };
      p.rotation.y = base + dr.a; f.g.add(p); f.doors.push(dr);
    }
  }

  // Hvilken side af vinduet der er ude: 1 er mod større x eller y
  outward(fl, op) { const h = op.dir === "h", at = (d) => fl.rooms.some((r) => { const x = op.x + (h ? 0 : d), y = op.y + (h ? d : 0); return x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.d && !r.outdoor; }); return at(0.3) && !at(-0.3) ? -1 : 1; }

  // Hvilke etager der vises, og hvor de står
  show(id) { this.shown = id; this.layout(); this.frame(); }
  layout() {
    const vis = this.floors.filter((f) => !this.shown || f.fl.id === this.shown);
    this.floors.forEach((f) => { f.g.visible = vis.includes(f); });
    const tall = this.aspect() < 1;
    let at = 0;
    for (const f of vis) {
      const w = f.b.x1 - f.b.x0, d = f.b.y1 - f.b.y0;
      if (tall) f.g.position.set(-f.b.x0 - w / 2, 0, -at - d - f.b.y0); else f.g.position.set(at - f.b.x0, 0, -f.b.y0 - d / 2);
      at += (tall ? d : w) + 1.9;
      f.g.updateMatrixWorld(true); f.lm.uni.uO.value.copy(f.g.position);
    }
    this.gl.shadowMap.needsUpdate = true;
    this.placeSun(); this.touch();
  }
  aspect() { return (this.host.clientWidth || 1) / (this.host.clientHeight || 1); }
  box3(pad = 0.45) {
    const bx = new THREE.Box3();
    for (const f of this.floors) if (f.g.visible) {
      bx.expandByPoint(new THREE.Vector3(f.b.x0 - pad, -0.3, f.b.y0 - pad).add(f.g.position)); bx.expandByPoint(new THREE.Vector3(f.b.x1 + pad, WALL_H, f.b.y1 + pad).add(f.g.position));
      f.cv?.children.forEach((o) => { if (o.isMesh) { o.geometry.computeBoundingBox(); bx.union(o.geometry.boundingBox.clone().translate(f.g.position)); } });
    }
    return bx;
  }
  floorOf(roomId) { return this.floors.find((f) => f.rooms.has(roomId)); }

  // Finder et sted til kameraet, så kassen fylder det frie stykke af skærmen
  frame(roomId, now) {
    let bx;
    if (roomId) {
      const f = this.floorOf(roomId); if (!f) return;
      const r = f.rooms.get(roomId).userData.room;
      bx = new THREE.Box3(new THREE.Vector3(r.x, 0, r.y).add(f.g.position), new THREE.Vector3(r.x + r.w, WALL_H, r.y + r.d).add(f.g.position));
    } else bx = this.box3();
    if (bx.isEmpty()) return;
    const pad = this.cb.pads(), H = this.host.clientHeight || 1, W = this.host.clientWidth || 1;
    const win = { l: -1 + (2 * pad.l) / W, r: 1 - (2 * pad.r) / W, b: -1 + (2 * pad.b) / H, t: 1 - (2 * pad.t) / H };
    const cam = this.cam.clone(), tgt = bx.getCenter(new THREE.Vector3()), az = this.aspect() < 1 ? this.az * 0.42 : this.az, dir = new THREE.Vector3(Math.sin(az) * Math.cos(this.el), Math.sin(this.el), Math.cos(az) * Math.cos(this.el));
    cam.aspect = W / H; cam.updateProjectionMatrix();
    let dist = 20;
    const pts = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.Vector3(i & 1 ? bx.max.x : bx.min.x, i & 2 ? bx.max.y : bx.min.y, i & 4 ? bx.max.z : bx.min.z));
    for (let n = 0; n < 14; n++) {
      cam.position.copy(tgt).addScaledVector(dir, dist); cam.lookAt(tgt); cam.updateMatrixWorld();
      const q = pts.map((p) => p.clone().project(cam)), xs = q.map((p) => p.x), ys = q.map((p) => p.y);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const s = Math.max((x1 - x0) / (win.r - win.l), (y1 - y0) / (win.t - win.b));
      const hh = Math.tan((cam.fov * Math.PI) / 360) * dist, ex = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), ey = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      tgt.addScaledVector(ex, ((x0 + x1) / 2 - (win.l + win.r) / 2) * hh * cam.aspect * 0.9).addScaledVector(ey, ((y0 + y1) / 2 - (win.b + win.t) / 2) * hh * 0.9);
      dist = Math.min(85, Math.max(4, dist * (0.15 + 0.85 * s)));
    }
    const to = { p: tgt.clone().addScaledVector(dir, dist), t: tgt };
    if (now || matchMedia("(prefers-reduced-motion: reduce)").matches) { this.cam.position.copy(to.p); this.ctl.target.copy(to.t); this.anim = null; this.ctl.update(); } else this.anim = { p0: this.cam.position.clone(), t0: this.ctl.target.clone(), ...to, k: 0 };
    this.framed = true; this.touch();
  }
  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    const was = this.cam.aspect; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.gl.setSize(w, h);
    if (!this.floors.length) return;
    if (was < 1 !== w / h < 1) this.layout();
    if (!this.framed || Math.abs(was - w / h) > 0.02) this.frame(this.cb.room(), true);
    this.touch();
  }

  /* ----- tilstand ----- */
  setState(s) {
    // slukkes eller tændes mange lamper på én gang, går det som en bølge gennem huset
    const diff = [];
    for (const f of this.floors) for (const l of f.lamps) { l.want = s.light(l.it) || null; if (JSON.stringify(l.want) !== JSON.stringify(l.st || null)) diff.push([f, l]); }
    const wave = diff.length > 2 && !s.instant && this.ready && this.raf && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.wave = wave ? diff.sort((a, b) => a[1].it.y + a[1].it.x * 0.6 - b[1].it.y - b[1].it.x * 0.6).map(([f, l], i) => ({ f, l, at: this.clock + i * 0.16 })) : [];
    if (!wave) for (const [, l] of diff) l.st = l.want;
    this.ready = true; this.s = s;
    for (const f of this.floors) this.lightFloor(f);
    for (const f of this.floors) {
      for (const v of f.vacs) { v.on = s.cleaning(v.it); const q = s.robot?.(v.it) || null; v.at = q?.at || null; v.room = q?.room || null; this.trail(f, v, q?.path || []); }
      for (const d of f.doors) if (d.op.entity) { d.to = s.open(d.op) ? 1.35 * (d.wide || 1) : 0; if (d.glass) { d.glass.material.color.set(d.to ? "#ffb35c" : "#9fd0de"); d.glass.material.opacity = d.to ? 0.75 : 0.35; } }
      for (const m of f.rooms.values()) { m.userData.alarm = s.alarm(m.userData.room); if (!m.userData.alarm) m.material.emissive.set("#000"); const t = s.heat ? s.temp(m.userData.room) : null; m.material.color.copy(s.heat || s.power ? (t == null ? new THREE.Color("#77736d") : heatColor(t)) : s.cover ? mix(m.userData.base, "#6b665f", 0.85) : new THREE.Color(m.userData.base)); }
    }
    this.heat = !!(s.heat || s.power || s.cover); this.glow(s.power || []); this.cover(!!s.cover, s.cover?.planned, s.cover?.live || (() => false), s.open); this.folk(s.people || []); this.applyEnv(); this.touch();
  }
  // Det, kameraerne kan se. Tegnes kun om, når en dør går op eller i
  cover(on, planned, live, open) {
    for (const f of this.floors) {
      const L = on ? f.cams.filter((c) => planned || !c.it.planned) : [], P = L.map((c) => ({ c, p: sight(f.fl, c.it, open), live: live(c.it) })), sig = JSON.stringify(P.map((q) => [q.p, q.live])); if (sig === (f.cvSig || "[]")) continue; f.cvSig = sig;
      if (f.cv) { f.g.remove(f.cv); f.cv.children.forEach((o) => { o.geometry.dispose(); o.material.dispose(); }); f.cv = null; } if (!P.length) continue; f.cv = new THREE.Group(); f.g.add(f.cv);
      P.forEach(({ c, p, live: hot }, i) => {
        const col = c.it.planned ? "#3fa9ff" : hot ? "#ff9430" : "#ffc02e", sh = new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y))), y = 0.035 + i * 0.004, a = ((c.it.rot || 0) * Math.PI) / 180;
        const m = new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })); m.position.y = y; m.renderOrder = 3; f.cv.add(m);
        const tube = new THREE.CurvePath(); p.forEach((q, j) => { const n = p[(j + 1) % p.length]; if (Math.hypot(n[0] - q[0], n[1] - q[1]) > 1e-4) tube.add(new THREE.LineCurve3(new THREE.Vector3(q[0], y + 0.01, q[1]), new THREE.Vector3(n[0], y + 0.01, n[1]))); });
        const line = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tube.curves.flatMap((q) => [q.v1, q.v2])), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.95 })); line.renderOrder = 4; f.cv.add(line);
        const far = Math.max(...p.map(([x, z]) => Math.hypot(x - c.it.x, z - c.it.y))), mid = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(c.it.x, y + 0.012, c.it.y), new THREE.Vector3(c.it.x + Math.sin(a) * far * 0.8, y + 0.012, c.it.y + Math.cos(a) * far * 0.8)]), new THREE.LineDashedMaterial({ color: col, dashSize: 0.14, gapSize: 0.1, transparent: true, opacity: 0.7 })); if ((c.it.fov || 110) < 300) { mid.computeLineDistances(); f.cv.add(mid); }
      });
    }
  }
  trail(f, v, L) { // det stykke gulv, robotten har kørt over
    const sig = L.length ? `${L.length}:${L.at(-1)}` : ""; if (sig === (v.sig || "")) return; v.sig = sig; if (v.line) { f.g.remove(v.line); v.line.geometry.dispose(); v.line.material.dispose(); v.line = null; } if (L.length < 2) return;
    const P = [], I = [], w = 0.13; L.slice(1).forEach(([x, y], i) => { const [a, b] = L[i], d = Math.hypot(x - a, y - b); if (d < 0.01 || d > 4) return; const nx = (-(y - b) / d) * w, ny = ((x - a) / d) * w, n = P.length / 3; P.push(a + nx, 0.03, b + ny, a - nx, 0.03, b - ny, x + nx, 0.03, y + ny, x - nx, 0.03, y - ny); I.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); }); if (!P.length) return;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); v.line = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: "#58c7e8", transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false, stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp })); v.line.renderOrder = 2; f.g.add(v.line);
  }
  glow(list) { // det, der bruger strøm, gløder. Jo mere, jo større og rødere
    for (const f of this.floors) {
      if (f.pw) { f.g.remove(f.pw); f.pw.children.forEach((o) => o.material.dispose()); f.pw = null; }
      const L = list.filter((p) => p.f === f.fl && p.w >= 1); if (!L.length) continue; f.pw = new THREE.Group(); f.g.add(f.pw);
      for (const p of L) { const k = Math.min(1, Math.log10(p.w + 1) / 3.4), o = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: mix("#ffd45c", "#ff3b1f", k * k * 1.3), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0.55 + 0.45 * k })); o.scale.setScalar(0.5 + 2.4 * k); o.position.set(p.x, 0.6, p.y); f.pw.add(o); }
    }
  }
  folk(list) { // dem, der er hjemme, står ved døren
    const f = this.floors[0]; if (!f) return; const sig = list.map((p) => p.id).join(); if (sig === f.folkSig && f.ppl) return;
    const old = new Set((f.ppl?.children || []).map((o) => o.userData.id)); if (f.ppl) { f.g.remove(f.ppl); f.ppl.children.forEach((o) => { o.geometry.dispose(); o.material.dispose(); }); }
    f.folkSig = sig; f.ppl = new THREE.Group(); f.g.add(f.ppl); f.spots = doorSpots(f.fl, list.length);
    list.forEach((p, i) => { const q = f.spots[i]; if (!q) return; const c = ["#e0672f", "#3f7fd0", "#4f9d69", "#c04f86", "#d9a441", "#7a63c7"][p.i % 6], m = new THREE.Mesh(mergeGeometries([cyl(0, 0, 0, 0.09, 0.17, 0.62, c, 24), ball(0, 0.76, 0, 0.145, "#f0cfae", 1, 3)]), f.std({ vertexColors: true, roughness: 0.55 })); m.castShadow = true; m.position.set(q.x, 0, q.y); m.userData.id = p.id; m.scale.setScalar(old.has(p.id) || !old.size ? 1 : 0.02); f.ppl.add(m); });
    this.gl.shadowMap.needsUpdate = true;
  }

  lightFloor(f) {
      const s = this.s;
      const lights = [];
      for (const l of f.lamps) {
        const st = l.st;
        l.shade.material.emissive.set(st ? `rgb(${st.rgb.join()})` : "#000"); l.shade.material.emissiveIntensity = st ? 0.7 + st.i : 0; l.mats?.forEach((m) => { m.emissive.set(st ? `rgb(${st.rgb.join()})` : "#000"); m.emissiveIntensity = st ? 0.3 : 0; });
        l.halo.material.color.set(st ? `rgb(${st.rgb.join()})` : "#fff"); 
        if (st) lights.push({ x: l.it.x, y: l.it.y, ...st });
      }
      // lamper i området, der ikke er sat ind på planen, lyser midt i rummet
      for (const m of f.rooms.values()) { const st = s.roomLight(m.userData.room); const r = m.userData.room; if (st) { const [x, y] = middle(r); lights.push({ x, y, ...st }); } }
      for (const t of f.tvs) {
        const on = s.active(t.it); t.m.color.set(on ? "#7fb4ff" : "#0c0d10");
        if (on) { const a = ((t.it.rot || 0) * Math.PI) / 180; lights.push({ x: t.it.x + Math.sin(a) * 0.7, y: t.it.y + Math.cos(a) * 0.7, rgb: [90, 140, 255], i: 0.4, r: 2.2 }); }
      }
        const sig = JSON.stringify(lights); if (sig !== f.sig) { f.sig = sig; f.lm.draw(f.fl, lights); } // kun når lyset har ændret sig
  }

  setEnv(e) {
    const snow = this.env.snow !== e.snow || this.env.season !== e.season;
    this.env = e;
    if (snow) this.decorate();
    this.applyEnv(); this.particles(); this.touch();
  }
  applyEnv() {
    const e = this.env; if (e.elev === undefined) return;
    const day = Math.min(1, Math.max(0, (e.elev + 4) / 16)), low = Math.exp(-(((e.elev - 3) / 7) ** 2)), dull = e.dull || 0;
    this.day = day;
    this.hemi.color.copy(mix("#8d9cc9", "#eef4ff", day)); this.hemi.groundColor.copy(mix("#4a4754", "#c9b79f", day));
    this.hemi.intensity = (1.0 + 0.87 * day) * (this.heat ? 1.25 : 1);
    this.sun.color.copy(mix("#8fa6dc", mix("#fff3df", "#ff9a52", low), day > 0.05 ? 1 : 0)); this.sun.intensity = (0.85 + 1.95 * day) * (1 - 0.6 * dull);
    for (const f of this.floors) {
      for (const m of f.fur) m.envMapIntensity = 0.1 + 0.4 * day;
      f.lm.uni.uK.value = (2.9 - 1.9 * day) * (this.heat ? 0.35 : 1);
      f.plinth.material.color.set(e.snow ? "#dfe7f0" : "#6f675d");
      if (f.caps) f.caps.material.color.set(e.snow ? "#eef4fb" : "#57504a");
      for (const l of f.lamps) l.halo.material.opacity = l.st ? (0.75 - 0.5 * day) * (0.4 + 0.6 * l.st.i) : 0;
    }
    this.placeSun();
  }
  placeSun() {
    const e = this.env, bx = this.box3(); if (bx.isEmpty()) return;
    const c = bx.getCenter(new THREE.Vector3()), R = bx.getSize(new THREE.Vector3()).length() / 2 + 0.5;
    const az = (((e.elev > -4 ? e.az ?? 200 : 215) - (this.plan?.north || 0)) * Math.PI) / 180, el = Math.max(0.5, ((e.elev > -4 ? e.elev || 0 : 50) * Math.PI) / 180);
    this.sun.target.position.copy(c); this.sun.position.copy(c).add(new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).multiplyScalar(R + 12));
    const s = this.sun.shadow.camera; Object.assign(s, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 2 + 26 }); s.updateProjectionMatrix();
    this.gl.shadowMap.needsUpdate = true;
  }

  /* ----- pynt ----- */
  decorate() {
    const { season, snow } = this.env;
    for (const f of this.floors) {
      if (f.deco) { f.g.remove(f.deco); f.deco.traverse((o) => { if (o.isInstancedMesh) o.dispose(); o.geometry?.dispose(); o.material?.dispose(); }); }
      const D = (f.deco = new THREE.Group()); f.bulbs = null; f.g.add(D);
      const mesh = (parts) => { if (!parts.length) return; const m = new THREE.Mesh(mergeGeometries(parts), f.std({ vertexColors: true })); m.castShadow = true; D.add(m); };
      const ext = wallLines(f.fl).filter((w) => w.ext), parts = [];
      if (season === "christmas" || season === "newyear") {
        const pts = [];
        for (const w of ext) for (let a = w.a + 0.1; a < w.b; a += 0.34) pts.push(w.o === "h" ? [a, w.c - w.ext * -0.09] : [w.c + w.ext * 0.09, a]);
        const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial(), pts.length), M = new THREE.Matrix4();
        pts.forEach(([x, y], i) => m.setMatrixAt(i, M.setPosition(x, WALL_H - 0.05 - 0.07 * Math.abs(Math.sin(i * 0.8)), y)));
        if (pts.length) { D.add(m); f.bulbs = { m, cols: season === "christmas" ? ["#ffcf6b", "#ff5a43", "#6fe08a", "#6fb3ff"] : ["#ffd98a"] }; this.twinkle(f, 0); }
      }
      const spot = this.spot(f);
      if (season === "christmas" && spot) {
        const [x, y] = spot; parts.push(cyl(x, 0, y, 0.05, 0.06, 0.2, "#6b4a32", 8));
        [[0.48, 0.55, 0.15], [0.38, 0.5, 0.5], [0.27, 0.45, 0.85]].forEach(([r, h, b]) => parts.push(cyl(x, b, y, 0.02, r, h, "#2f6b41", 14)));
        for (let i = 0; i < 16; i++) { const a = i * 2.4, k = i / 16; parts.push(ball(x + Math.cos(a) * (0.44 - k * 0.34), 0.24 + k * 0.92, y + Math.sin(a) * (0.44 - k * 0.34), 0.04, ["#e24b3b", "#f2c14e", "#e9e4da"][i % 3])); }
        parts.push(ball(x, 1.34, y, 0.075, "#ffd45c", 1, 0));
        [["#b53a32", 0.5, 0.1], ["#e8b54a", 0.42, 0.42], ["#4b6b94", -0.5, 0.22]].forEach(([c, dx, dy]) => { if (roomAt(f.fl, x + dx, y + dy) === roomAt(f.fl, x, y)) parts.push(box(x + dx, 0, y + dy, 0.24, 0.17, 0.2, c, 0.015), box(x + dx, 0, y + dy, 0.04, 0.178, 0.205, "#f3e9d5", 0)); });
      }
      const doors = f.fl.openings.filter((o) => o.type === "door" && ext.some((w) => w.o === o.dir && Math.abs(w.c - (o.dir === "h" ? o.y : o.x)) < 0.1 && (o.dir === "h" ? o.x : o.y) > w.a && (o.dir === "h" ? o.x : o.y) < w.b));
      for (const o of doors) {
        const w = ext.find((v) => v.o === o.dir && Math.abs(v.c - (o.dir === "h" ? o.y : o.x)) < 0.1), at = (s, out) => (o.dir === "h" ? [o.x + s, o.y + w.ext * out] : [o.x + w.ext * out, o.y + s]);
        if (season === "halloween") for (const s of [-0.75, 0.75]) { const [x, y] = at(s, 0.32); parts.push(ball(x, 0.15, y, 0.17, "#e07a22", 0.82, 2), cyl(x, 0.27, y, 0.02, 0.03, 0.08, "#4b6b3a", 6)); }
        if (season === "easter") [-0.8, -0.62, 0.7, 0.88].forEach((s, i) => { const [x, y] = at(s, 0.3); parts.push(ball(x, 0.1, y, 0.08, ["#f2d25c", "#8fc1e3", "#e79ab5", "#a7cf8b"][i], 1.35, 2)); });
      }
      if (snow) for (const r of f.fl.rooms) if (r.outdoor && !r.cut) parts.push(box(r.x + r.w / 2, 0.001, r.y + r.d / 2, r.w, 0.03, r.d, "#eef4fb", 0));
      mesh(parts);
    }
    this.gl.shadowMap.needsUpdate = true;
  }
  spot(f) { // et frit hjørne til juletræet i husets største opholdsrum
    const rs = f.fl.rooms.filter((r) => !r.outdoor && r.w > 2.4 && r.d > 2.4).sort((a, b) => (b.kind === "living") - (a.kind === "living") || b.w * b.d - a.w * a.d);
    if (this.floors[0] !== f || !rs[0]) return null;
    const r = rs[0];
    let best = null;
    for (let x = r.x + 0.65; x <= r.x + r.w - 0.6; x += 0.3) for (let y = r.y + 0.65; y <= r.y + r.d - 0.6; y += 0.3) {
      const free = Math.min(...f.fl.items.filter((i) => !SOFT.has(i.kind)).map((i) => Math.hypot(i.x - x, i.y - y) - Math.max(i.w || 0.5, 0.5) / 2), ...f.fl.openings.map((o) => Math.hypot(o.x - x, o.y - y)), 1.4);
      const wall = Math.min(x - r.x, r.x + r.w - x) + Math.min(y - r.y, r.y + r.d - y);
      const score = Math.min(free, 1.1) * 3 - wall * 0.6;
      if (!best || score > best.s) best = { s: score, p: [x, y] };
    }
    return best?.p;
  }
  twinkle(f, t) {
    const { m, cols } = f.bulbs, c = new THREE.Color();
    for (let i = 0; i < m.count; i++) m.setColorAt(i, c.set(cols[i % cols.length]).multiplyScalar(0.55 + 0.6 * Math.abs(Math.sin(t * 0.9 + i * 1.7))));
    m.instanceColor.needsUpdate = true;
  }
  particles() {
    const kind = this.env.season === "newyear" && this.day < 0.3 ? "fire" : this.env.fall || null;
    if (kind === this.pkind) return;
    if (this.pts) { this.scene.remove(this.pts); this.pts.geometry.dispose(); this.pts.material.dispose(); this.pts = null; }
    this.pkind = kind; if (!kind) return;
    const n = kind === "fire" ? 560 : 700, p = new Float32Array(n * 3), c = new Float32Array(n * 3).fill(1);
    for (let i = 0; i < n * 3; i++) p[i] = Math.random();
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    this.pts = new THREE.Points(g, new THREE.PointsMaterial({ size: kind === "snow" ? 0.16 : kind === "rain" ? 0.05 : 0.13, map: haloTex(), transparent: true, depthWrite: false, vertexColors: true, opacity: kind === "rain" ? 0.6 : 0.95, color: kind === "rain" ? "#a9c8ee" : "#fff", blending: kind === "fire" ? THREE.AdditiveBlending : THREE.NormalBlending }));
    this.pts.frustumCulled = false; this.seed = p; this.scene.add(this.pts);
  }
  moveParticles(t) {
    const a = this.pts.geometry.attributes.position, s = this.seed, bx = this.box3(1.5), z = bx.getSize(new THREE.Vector3()), n = a.count;
    if (this.pkind === "fire") {
      const c = this.pts.geometry.attributes.color, col = new THREE.Color();
      for (let i = 0; i < n; i++) {
        const b = Math.floor(i / 80), T0 = t * 0.45 + b * 0.37, cyc = Math.floor(T0), k = T0 - cyc, r = (q) => { const v = Math.sin((cyc * 13.7 + b * 7.3 + q) * 91.7) * 4758.5; return v - Math.floor(v); };
        const th = s[i * 3] * 6.283, ph = Math.acos(2 * s[i * 3 + 1] - 1), R = 1.7 * (1 - (1 - k) ** 3) * (0.8 + 0.2 * s[i * 3 + 2]);
        a.setXYZ(i, bx.min.x + z.x * r(1) + R * Math.sin(ph) * Math.cos(th), 3.4 + 2 * r(2) + R * Math.cos(ph) - k * k * 0.9, bx.min.z + z.z * r(3) + R * Math.sin(ph) * Math.sin(th));
        col.setHSL(r(4), 0.9, 0.6).multiplyScalar(Math.max(0, 1 - k * k)); c.setXYZ(i, col.r, col.g, col.b);
      }
      c.needsUpdate = true;
    } else {
      const v = this.pkind === "snow" ? 0.11 : 1.3, H = 6;
      for (let i = 0; i < n; i++) { const y = 1 - ((s[i * 3 + 1] + t * v * (0.7 + 0.6 * s[i * 3])) % 1); a.setXYZ(i, bx.min.x + z.x * s[i * 3] + (this.pkind === "snow" ? 0.25 * Math.sin(t * 0.8 + i) : 0), y * H - 0.1, bx.min.z + z.z * s[i * 3 + 2]); }
    }
    a.needsUpdate = true;
  }

  /* ----- løkken: tegner kun, når noget har ændret sig ----- */
  loop(ms) {
    this.raf = requestAnimationFrame(this.loop);
    const calm = !this.pts && !this.wave?.length && !this.anim && this.dirty <= 0 && !this.floors.some((f) => f.g.visible && ([...f.rooms.values()].some((m) => m.userData.alarm) || f.vacs.some((v) => v.on)));
    if (calm && ms - this.last < 110) return; // kun lyskæden blinker: få billeder i sekundet sparer strøm
    const busy = this.pts || this.wave?.length || this.floors.some((f) => f.g.visible && ([...f.rooms.values()].some((m) => m.userData.alarm) || f.vacs.some((v) => v.on) || f.bulbs));
    if (busy && !this.anim && this.dirty <= 0 && ms - this.last < 32) return;
    const dt = Math.min(0.1, (ms - (this.last || ms)) / 1000); this.last = ms; this.clock += dt;
    this.step(dt);
    if (this.dirty > 0 || busy) { this.render(); this.dirty--; }
  }
  step(dt) {
    if (this.anim) {
      const a = this.anim; a.k = Math.min(1, a.k + dt / 0.75); const e = 1 - (1 - a.k) ** 3;
      this.cam.position.lerpVectors(a.p0, a.p, e); this.ctl.target.lerpVectors(a.t0, a.t, e); if (a.k >= 1) this.anim = null; this.touch();
    }
    this.ctl.update();
    if (this.wave?.length) { const hit = new Set(); while (this.wave.length && this.wave[0].at <= this.clock) { const { f, l } = this.wave.shift(); l.st = l.want; hit.add(f); } for (const f of hit) this.lightFloor(f); if (hit.size) { this.applyEnv(); this.touch(); } }
    for (const f of this.floors) {
      for (const m of f.rooms.values()) if (m.userData.alarm) m.material.emissive.setRGB(0.75 * (0.5 + 0.5 * Math.sin(this.clock * 5)), 0.03, 0.02);
      for (const o of f.ppl?.children || []) if (o.scale.x < 0.99) { o.scale.setScalar(Math.min(1, o.scale.x + dt * 2.5)); this.gl.shadowMap.needsUpdate = true; this.touch(); }
      for (const d of f.doors) if (d.p && Math.abs(d.a - d.to) > 0.004) { d.a += (d.to - d.a) * Math.min(1, dt * 5); d.p.rotation.y = d.base + d.a; this.gl.shadowMap.needsUpdate = true; this.touch(); }
      if (f.bulbs && f.g.visible) this.twinkle(f, this.clock);
      for (const v of f.vacs) if (v.on && !v.at) this.drive(f, v, dt); else { const q = v.v.position, goal = v.on && v.at ? v.at : [v.it.x, v.it.y], dx = goal[0] - q.x, dz = goal[1] - q.z, L = Math.hypot(dx, dz); if (L > 0.01) { const m = Math.min(1, (dt * 0.9) / L); q.x += dx * m; q.z += dz * m; this.gl.shadowMap.needsUpdate = true; this.touch(); } }
    }
    if (this.pts) this.moveParticles(this.clock);
  }
  drive(f, v, dt) { // illustration: kører rundt i rummet, mens den gør rent. Det er ikke den rigtige rute.
    const r = v.room || roomAt(f.fl, v.it.x, v.it.y), p = v.v.position; if (!r) return;
    if (p.x < r.x || p.x > r.x + r.w || p.z < r.y || p.z > r.y + r.d) { const dx = r.x + r.w / 2 - p.x, dz = r.y + r.d / 2 - p.z, L = Math.hypot(dx, dz), m = Math.min(1, (dt * 0.9) / L); p.x += dx * m; p.z += dz * m; this.gl.shadowMap.needsUpdate = true; return; } // på vej til det rum, den siger, den er i
    v.a ??= 0.7; const nx = p.x + Math.cos(v.a) * dt * 0.45, ny = p.z + Math.sin(v.a) * dt * 0.45;
    // står den ved væggen eller et møbel, må den gerne køre væk derfra
    const hit = (nx < r.x + 0.3 && nx < p.x) || (nx > r.x + r.w - 0.3 && nx > p.x) || (ny < r.y + 0.3 && ny < p.z) || (ny > r.y + r.d - 0.3 && ny > p.z) || f.fl.items.some((i) => { if (SOFT.has(i.kind) || i === v.it) return false; const L = Math.hypot(i.x - nx, i.y - ny); return L < 0.55 && L < Math.hypot(i.x - p.x, i.y - p.z); });
    if (hit) v.a += 1.9 + Math.random(); else p.set(nx, 0, ny);
    this.gl.shadowMap.needsUpdate = true;
  }
  render() { this.gl.render(this.scene, this.cam); this.cb.drawn(); }

  /* ----- tryk ----- */
  project(f, x, h, y) {
    const v = new THREE.Vector3(x, h, y).add(f.g.position).project(this.cam);
    return { x: ((v.x + 1) / 2) * this.host.clientWidth, y: ((1 - v.y) / 2) * this.host.clientHeight, ok: v.z < 1 };
  }
  pick(e) {
    const b = this.gl.domElement.getBoundingClientRect(), ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), this.cam);
    // lamper er små: rammer man tæt på en, gælder den
    let near = null;
    for (const f of this.floors) if (f.g.visible) for (const l of f.lamps) if (l.it.entity) { const q = this.project(f, l.it.x, l.shade.position.y, l.it.y), d = Math.hypot(q.x - (e.clientX - b.left), q.y - (e.clientY - b.top)); if (d < 22 && (!near || d < near.d)) near = { d, l }; }
    for (const f of this.floors) if (f.g.visible) for (const c of f.cams) if (c.it.entity) { const q = this.project(f, c.it.x, c.y, c.it.y), d = Math.hypot(q.x - (e.clientX - b.left), q.y - (e.clientY - b.top)); if (d < 24 && (!near || d < near.d)) near = { d, l: c }; }
    // Maskiner, WattMate kan starte, åbnes med det samme
    let tool = null; if (!near && this.cb.tool) for (const f of this.floors) if (f.g.visible) for (const it of f.fl.items) if (it.entity && this.cb.tool(it)) { const q = this.project(f, it.x, 0.7, it.y), d = Math.hypot(q.x - (e.clientX - b.left), q.y - (e.clientY - b.top)); if (d < 30 && (!tool || d < tool.d)) tool = { d, it }; }
    const hit = ray.intersectObjects(this.floors.filter((f) => f.g.visible).flatMap((f) => [...f.rooms.values()]))[0];
    return { lamp: near?.l.it, tool: tool?.it, room: hit?.object.userData.room };
  }
  taps() {
    const el = this.gl.domElement; let s = null;
    el.addEventListener("pointerdown", (e) => { if (s && !e.isPrimary) { s.multi = true; return; } if (s) clearTimeout(s.hold); s = { x: e.clientX, y: e.clientY, id: e.pointerId, hold: setTimeout(() => { if (s && !s.moved && !s.multi) { s.held = true; this.cb.hold(this.pick(e)); } }, 550) }; });
    el.addEventListener("pointermove", (e) => { if (s && Math.hypot(e.clientX - s.x, e.clientY - s.y) > 8) { s.moved = true; clearTimeout(s.hold); } });
    const end = (e) => { if (!s || e.pointerId !== s.id) return; clearTimeout(s.hold); if (e.type === "pointerup" && !s.moved && !s.held && !s.multi) this.cb.tap(this.pick(e)); s = null; };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  }
}

let halo;
function haloTex() {
  if (halo) return halo;
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return (halo = new THREE.CanvasTexture(c));
}
