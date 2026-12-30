// 3D-modeller, der er hentet fra et bibliotek eller fra en fil. De ligger i brugerens egen Home Assistant.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { SIZE } from "./plan.js";
import { ALL, CATALOG } from "./i18n.js";

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
// ældre modeller bruger en materialetype, som three.js ikke længere læser. Her bruges deres farve og billede
loader.register((parser) => {
  const N = "KHR_materials_pbrSpecularGlossiness", of = (i) => parser.json.materials[i].extensions?.[N];
  return { name: N, getMaterialType: (i) => (of(i) ? THREE.MeshStandardMaterial : null), extendMaterialParams: (i, p) => { const e = of(i); if (!e) return Promise.resolve(); p.metalness = 0; p.roughness = 1 - (e.glossinessFactor ?? 1) * 0.6; const c = e.diffuseFactor; if (c) { p.color = new THREE.Color().setRGB(c[0], c[1], c[2]); p.opacity = c[3]; } return e.diffuseTexture ? parser.assignTexture(p, "map", e.diffuseTexture, THREE.SRGBColorSpace) : Promise.resolve(); } };
});
const small = (t, done) => { // store billeder gøres mindre, så telefonen kan følge med
  const im = t?.image; if (!im || done.has(t)) return; done.add(t); const W = im.width, H = im.height, k = 1024 / Math.max(W, H); if (!(k < 1)) return;
  const c = document.createElement("canvas"); c.width = Math.round(W * k); c.height = Math.round(H * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); t.image = c; im.close?.(); t.needsUpdate = true;
};
export async function readModel(buffer) {
  const g = await loader.parseAsync(buffer, ""), root = g.scene, seen = new Set(), drop = [];
  root.traverse((o) => { if (o.isLight || o.isCamera || o.isLine || o.isPoints) drop.push(o); if (!o.isMesh) return; if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); for (const m of [].concat(o.material)) for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap", "emissiveMap", "alphaMap"]) small(m[k], seen); });
  drop.forEach((o) => o.removeFromParent()); root.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(root, true), size = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  if (b.isEmpty() || !(size.length() > 0)) throw new Error("empty model");
  size.x = Math.max(size.x, 1e-4); let tris = 0; root.traverse((o) => { if (o.isMesh) tris += (o.geometry.index?.count || o.geometry.attributes.position.count) / 3; });
  return { size, tris, make: (fix) => { // en kopi med egne materialer, midt over nulpunktet og med bunden på gulvet
    const o = clone(root), box = new THREE.Group(), done = new Map(), F = (m) => { if (!done.has(m)) { const q = m.clone(); done.set(m, q.isMeshStandardMaterial ? fix(q) : q); } return done.get(m); };
    o.traverse((q) => { if (!q.isMesh) return; q.material = Array.isArray(q.material) ? q.material.map(F) : F(q.material); q.castShadow = q.receiveShadow = ![].concat(q.material).some((m) => m.transparent); });
    o.position.sub(new THREE.Vector3(c.x, b.min.y, c.z)); box.add(o); return box;
  } };
}
const held = new Map();
export function loadModel(hass, id) {
  if (!held.has(id)) { const p = (async () => { const r = await hass.fetchWithAuth(`/api/roommate/model/${encodeURIComponent(id)}`); if (!r.ok) throw new Error(`model ${r.status}`); return readModel(await r.arrayBuffer()); })(); held.set(id, p); p.catch(() => held.delete(id)); if (held.size > 60) held.delete(held.keys().next().value); }
  return held.get(id);
}
export const forget = (id) => held.delete(id);

const MORE = { sort: "black", hvid: "white", læder: "leather", træ: "wood", hylde: "shelf", seng: "bed", bord: "table", lampe: "lamp", skab: "cabinet", gulv: "floor", loft: "ceiling", stol: "chair", bil: "car", cykel: "bicycle", hund: "dog", kat: "cat", gryde: "pot", blomst: "flower", kunst: "art", ur: "clock", gardin: "curtain", tæppe: "rug", pude: "pillow", krus: "mug", kop: "cup", bog: "book", guitar: "guitar", skærm: "monitor", telefon: "phone", støvsuger: "vacuum cleaner", termostat: "thermostat", dørklokke: "doorbell", grill: "barbecue", køkken: "kitchen", have: "garden", pære: "light bulb", vask: "sink", ovn: "oven", spil: "game", maskine: "machine", værktøj: "tools", juletræ: "christmas tree", legetøj: "toy", højttaler: "speaker", kaffemaskine: "coffee machine", tårn: "tower" };
const DA = new Map([...CATALOG.map((k) => [ALL[k][0].toLowerCase(), ALL[k][1].toLowerCase()]), ...Object.entries(MORE)]);
// bibliotekerne er på engelsk, så danske ord oversættes
export const english = (q) => { let s = ` ${q.toLowerCase().trim()} `; for (const [d, e] of [...DA].sort((a, b) => b[0].length - a[0].length)) s = s.replaceAll(` ${d} `, ` ${e} `); return s.trim().replace(/\s+/g, " "); };
// Gætter, hvad modellen er, så den får en rigtig størrelse og kan styres som en lampe eller et TV
const GUESS = [["floorlamp", /floor lamp/], ["tablelamp", /(table|desk|bed\w*) lamp/], ["pendant", /pendant|chandelier|ceiling (lamp|light)|hanging/], ["cornersofa", /corner sofa|sectional/], ["sofa", /sofa|couch|settee/], ["loungechair", /lounge chair|recliner/], ["armchair", /arm ?chair/], ["officechair", /(office|gaming|desk) chair/], ["barstool", /bar ?stool/], ["chair", /chair|stool/], ["coffee", /coffee table/], ["nightstand", /night ?stand|bedside/], ["desk", /desk(?!top)/], ["table", /table/], ["shelf", /shelf|shelves|bookcase|kallax|billy/], ["wardrobe", /wardrobe|closet/], ["dresser", /dresser|drawer|commode/], ["bed", /\bbed\b/], ["tv", /\btv\b|television|oled|qled/], ["soundbar", /sound ?bar/], ["console", /playstation|\bps[45]\b|xbox|nintendo|console/], ["speaker", /speaker|sonos|homepod|echo|beoplay|beosound/], ["camera", /security cam|cctv|surveillance|doorbell|\bcamera\b/], ["vacuum", /robot.*vacuum|roomba|roborock/], ["mower", /mower/], ["printer3d", /3d.?printer|bambu|prusa/], ["computer", /\bpc\b|computer|desktop/], ["coffeemachine", /coffee (machine|maker)|espresso/], ["pizzaoven", /pizza oven/], ["microwave", /microwave/], ["fridge", /fridge|refrigerator/], ["dishwasher", /dish ?washer/], ["washer", /washing machine|washer/], ["dryer", /dryer/], ["stove", /stove|cooker|\brange\b|oven/], ["gasgrill", /gas grill/], ["bbq", /grill|bbq|barbecue|weber/], ["fan", /\bfan\b/], ["motorbike", /motor(cycle|bike)|harley|ducati/], ["bike", /bicycle|\bbike\b/], ["car", /\bcar\b|tesla|volkswagen|\bvw\b|bmw|audi|porsche|toyota|hyundai|mercedes|ferrari/], ["rug", /\brug\b|carpet/], ["piano", /piano/], ["bathtub", /bath ?tub/], ["toilet", /toilet/], ["shower", /shower/], ["sink", /sink|basin/], ["palm", /palm/], ["tree", /tree/], ["plant", /plant|flower/], ["lamp", /lamp|light/]];
export const guess = (name) => GUESS.find(([, r]) => r.test(name.toLowerCase()))?.[0] || "model";
export function fitModel(kind, size) { // bredde og dybde i meter
  const big = Math.max(size.x, size.z), S = SIZE[kind], tall = { tree: 4, palm: 2.5, parasol: 2.8, shed: 3, greenhouse: 2.8, swing: 2.6, trampoline: 2.8 }[kind] || 2.4; let k = 1;
  if (kind !== "model" && S) { // filen siger ikke, om den er i meter, centimeter, millimeter eller tommer. Den enhed, der passer bedst, vælges
    const want = Math.max(...S), fit = [1, 0.01, 0.001, 0.0254].filter((u) => big * u > want * 0.35 && big * u < want * 2.2 && size.y * u <= tall * 1.1).sort((a, b) => Math.abs(Math.log((big * a) / want)) - Math.abs(Math.log((big * b) / want)))[0]; k = fit || Math.min(want / big, tall / size.y);
  } else { const all = Math.max(big, size.y); if (all < 0.04 || all > 8) k = 1 / all; }
  const r = (n) => Math.max(0.02, Math.round(n * 1000) / 1000); return { w: r(size.x * k), d: r(size.z * k) };
}
export const BRANDS = ["IKEA", "Bang & Olufsen", "Sonos", "Samsung", "LG", "Sony", "Philips Hue", "Apple", "PlayStation", "Xbox", "Nintendo", "Dyson", "Bosch", "Miele", "Smeg", "Weber", "KitchenAid", "Bambu Lab", "Roborock", "Tesla", "Volkswagen", "BMW", "Hyundai", "Toyota", "LEGO"];
