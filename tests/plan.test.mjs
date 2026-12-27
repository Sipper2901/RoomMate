import test from "node:test";
import assert from "node:assert/strict";
import { wallLines, wallPieces, buildFromAreas, seasonFor, easter, footprint, SIZE, nearestWall, placeOnWall, onWall } from "../src/plan.js";

const room = (id, x, y, w, d, o) => ({ id, name: id, x, y, w, d, ...o });
const floor = (rooms, openings = []) => ({ rooms, openings, items: [] });
const area = (name, o = {}) => ({ id: name, name, lights: [], windows: [], doors: [], things: [], ...o });

test("naborum deler én væg", () => {
  const w = wallLines(floor([room("a", 0, 0, 3, 3), room("b", 3, 0, 3, 3)])).filter((l) => l.o === "v" && l.c === 3);
  assert.equal(w.length, 1); assert.equal(w[0].ext, 0);
});
test("ydervægge kender retningen ud", () => {
  const L = wallLines(floor([room("a", 0, 0, 3, 3)]));
  assert.equal(L.find((l) => l.o === "h" && l.c === 0).ext, -1); assert.equal(L.find((l) => l.o === "h" && l.c === 3).ext, 1);
});
test("en dør laver et hul i væggen", () => {
  const p = wallPieces(floor([room("a", 0, 0, 4, 3)], [{ type: "door", dir: "h", x: 2, y: 0, w: 1 }])).filter((q) => q.o === "h" && q.c === 0);
  assert.ok(!p.some((q) => q.a < 2 && q.b > 2)); assert.equal(p.length, 2);
});
test("udendørs rum får ingen vægge", () => assert.equal(wallLines(floor([room("t", 0, 0, 3, 3, { outdoor: true })])).length, 0));
test("et hus fra områder: ingen huller, ingen overlap, og alle rum kan nås", () => {
  const names = ["Stue", "Køkken", "Entré", "Badeværelse", "Soveværelse", "Kontor", "Terrasse"];
  const p = buildFromAreas([{ name: "Stue", areas: names.map((n, i) => area(n, { lights: ["light.l" + i], windows: i === 0 ? ["binary_sensor.w1", "binary_sensor.w2"] : [], things: i === 0 ? [{ kind: "tv", entity: "media_player.tv" }, { kind: "vacuum", entity: "vacuum.v" }] : [] })) }]);
  const f = p.floors[0], R = f.rooms.filter((r) => !r.outdoor);
  assert.equal(f.rooms.length, 7);
  for (const a of f.rooms) for (const b of f.rooms) if (a !== b) assert.ok(Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) < 0.02 || Math.min(a.y + a.d, b.y + b.d) - Math.max(a.y, b.y) < 0.02, `${a.name}/${b.name}`);
  const inner = f.openings.filter((o) => o.type === "door" && !o.entity); assert.equal(inner.length, R.length - 1);
  const L = wallLines(f); for (const o of f.openings) assert.ok(L.some((w) => onWall(w, o)));
  for (const i of f.items) { const [w, d] = footprint(i); assert.ok(f.rooms.some((r) => i.x - w / 2 >= r.x - 0.01 && i.x + w / 2 <= r.x + r.w + 0.01 && i.y - d / 2 >= r.y - 0.01 && i.y + d / 2 <= r.y + r.d + 0.01), i.kind); }
  assert.equal(f.items.filter((i) => i.kind === "lamp").length, 7);
  assert.ok(f.items.some((i) => i.entity === "media_player.tv")); assert.ok(f.items.some((i) => i.entity === "vacuum.v"));
});
test("et enkelt område og tomme etager går godt", () => {
  assert.equal(buildFromAreas([{ name: "a", areas: [] }, { name: "b", areas: [area("Have")] }]).floors.length, 1);
  assert.equal(buildFromAreas([{ name: "a", areas: [area("Rum")] }]).floors[0].rooms.length, 1);
});
test("døre klemmes ind på væggen", () => {
  const n = nearestWall(floor([room("a", 0, 0, 3, 3)]), 0.1, 0.1); const o = placeOnWall(n, 0.9);
  assert.ok((o.dir === "h" ? o.x : o.y) >= 0.5);
});
test("højtider", () => {
  assert.equal(seasonFor(new Date(2026, 11, 27)), "christmas"); assert.equal(seasonFor(new Date(2026, 11, 31)), "newyear"); assert.equal(seasonFor(new Date(2027, 0, 1)), "newyear");
  assert.equal(seasonFor(new Date(2026, 9, 31)), "halloween"); assert.equal(seasonFor(new Date(2027, 6, 1)), "none");
  assert.equal(easter(2027).toDateString(), new Date(2027, 2, 28).toDateString()); assert.equal(seasonFor(new Date(2027, 2, 27)), "easter");
});
test("alle ting har en størrelse", async () => { const { CATALOG } = await import("../src/i18n.js"); for (const k of CATALOG) assert.ok(SIZE[k], k); });
test("alle tekster findes på dansk og engelsk, og alle brugte nøgler findes", async () => {
  const { ALL, i18n } = await import("../src/i18n.js"); const fs = await import("node:fs");
  for (const [k, v] of Object.entries(ALL)) assert.ok(v.length === 2 && v[0] && v[1], k);
  const used = ["view.js", "editor.js"].flatMap((f) => [...fs.readFileSync(new URL("../src/" + f, import.meta.url), "utf8").matchAll(/\bt\("([a-z0-9_]+)"\)/g)].map((m) => m[1]));
  assert.ok(used.length > 40); for (const k of used) assert.ok(ALL[k], k);
  assert.equal(i18n("da")("save"), "Gem"); assert.equal(i18n("en-GB")("save"), "Save"); assert.equal(i18n("de")("save"), "Save");
});
test("engelske områder genkendes", async () => {
  const { roomKind } = await import("../src/plan.js");
  for (const [n, k] of [["Living room", "living"], ["Kitchen", "kitchen"], ["Bathroom", "bath"], ["Bedroom", "bed"], ["Office", "office"], ["Hallway", "hall"], ["Garden", "outdoor"], ["Kids room", "kid"]]) assert.equal(roomKind(n).kind, k, n);
});
