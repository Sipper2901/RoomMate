import test from "node:test"; import assert from "node:assert/strict";
import { sight, covered, inside } from "../src/cams.js";
import { english, fitModel, guess } from "../src/models.js";
import { parts, KINDS_DRAWN } from "../src/furniture.js";
import { SIZE, restY, placeDevice } from "../src/plan.js";
import { CATALOG, GROUPS, ALL } from "../src/i18n.js";
const room = (id, x, y, w, d) => ({ id, name: id, kind: "living", x, y, w, d });
const fl = () => ({ rooms: [room("a", 0, 0, 4, 4), room("b", 4, 0, 4, 4)], openings: [], items: [] });
test("kameraet ser hele sit rum fra hjørnet, men ikke gennem væggen", () => {
  const f = fl(), p = sight(f, { x: 0.1, y: 0.1, rot: 45, fov: 100, range: 10 });
  assert.ok(covered(f.rooms[0], [p]) > 0.95); assert.equal(covered(f.rooms[1], [p]), 0);
});
test("en åbning lader synet slippe igennem, og en dør med sensor kun når den er åben", () => {
  const f = fl(), cam = { x: 0.1, y: 2, rot: 90, fov: 60, range: 10 }; f.openings.push({ id: "o", type: "door", dir: "v", x: 4, y: 2, w: 1, entity: "binary_sensor.d" });
  assert.equal(covered(f.rooms[1], [sight(f, cam)]), 0); assert.ok(covered(f.rooms[1], [sight(f, cam, () => true)]) > 0.15);
});
test("et kamera på ydervæggen ser ud, ikke ind", () => {
  const f = fl(), p = sight(f, { x: 2, y: 4, rot: 0, fov: 110, range: 5 }); assert.ok(inside(p, 2, 6)); assert.ok(!inside(p, 2, 3)); assert.equal(covered(f.rooms[0], [p]), 0);
});
test("360 grader dækker hele rummet", () => assert.ok(covered(fl().rooms[0], [sight(fl(), { x: 2, y: 2, fov: 360, range: 9 })]) > 0.97));
test("alle ting har mål, navn, gruppe og en form uden fejl i tallene", () => {
  const G = Object.values(GROUPS).flat(); assert.equal(new Set(G).size, G.length); assert.deepEqual([...G].sort(), [...KINDS_DRAWN].sort());
  for (const k of KINDS_DRAWN) { assert.ok(SIZE[k] && ALL[k], k); for (const g of parts(k)) for (const a of ["position", "normal", "color", "lp"]) assert.ok(g.attributes[a].array.every(Number.isFinite), `${k} ${a}`); }
  assert.ok(CATALOG.includes("model"));
});
test("tingene holder sig nogenlunde inden for deres mål", () => {
  for (const k of KINDS_DRAWN) { let x = 0, z = 0; for (const g of parts(k)) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { x = Math.max(x, Math.abs(p[i])); z = Math.max(z, Math.abs(p[i + 2])); } } const [w, d] = SIZE[k]; if (!["hottub", "piano", "printer", "tree", "bush", "parasol", "palm", "plant"].includes(k)) assert.ok(x < w / 2 + 0.16 && z < d / 2 + 0.16, `${k} ${x.toFixed(2)} ${z.toFixed(2)}`); }
});
test("en bordlampe står oven på bordet, og højden kan sættes selv", () => {
  const f = fl(); f.items.push({ id: "s", kind: "sideboard", x: 2, y: 0.4, rot: 0 }); const l = { id: "l", kind: "tablelamp", x: 2.2, y: 0.4 };
  assert.equal(restY(f, l), 0.69); assert.equal(restY(f, { ...l, x: 3.8 }), 0); assert.equal(restY(f, { ...l, z: 1.2 }), 1.2);
  assert.equal(restY(f, placeDevice(f, f.rooms[0], "speaker", "media_player.x")), 0.69);
});
test("danske søgeord bliver til engelske, og mærket bliver stående", () => { assert.equal(english("IKEA reol"), "ikea bookshelf"); assert.equal(english("sort lædersofa"), "black leather sofa"); assert.equal(english("Sonos"), "sonos"); });
test("modeller i centimeter og millimeter får rigtig størrelse", () => {
  assert.equal(fitModel("sofa", { x: 210, y: 80, z: 90 }).w, 2.1); assert.equal(fitModel("shelf", { x: 0.8, y: 2.02, z: 0.28 }).w, 0.8); assert.equal(fitModel("sofa", { x: 2280, y: 800, z: 950 }).w, 2.28);
  assert.ok(fitModel("sofa", { x: 0.002, y: 0.001, z: 0.001 }).w > 1); assert.equal(guess("PlayStation 5 console"), "console"); assert.equal(guess("noget andet"), "model"); for (const [n, k] of [["Bosch dishwasher", "dishwasher"], ["Washing machine", "washer"], ["Desktop computer", "computer"], ["Orange lamp", "lamp"], ["Office desk", "desk"]]) assert.equal(guess(n), k, n);
});
test("en blender er ikke en 3D-printer", async () => {
  const { areaInfo } = await import("../src/ha.js"), kind = (name, id) => areaInfo({ entities: { [id]: { area_id: "k" } }, devices: {}, states: { [id]: { state: "on", attributes: { friendly_name: name } } } }, "k").things[0]?.kind;
  assert.equal(kind("Blender", "switch.blender"), undefined); assert.equal(kind("Kalender", "switch.kalender"), undefined);
  assert.equal(kind("Ender 3", "switch.a"), "printer3d"); assert.equal(kind("Stik", "switch.ender_3"), "printer3d"); assert.equal(kind("Opvaskemaskine", "switch.b"), "dishwasher");
});
