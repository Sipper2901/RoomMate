import test from "node:test";
import assert from "node:assert/strict";
import { wallLines, wallPieces, buildFromAreas, seasonFor, easter, footprint, SIZE, nearestWall, placeOnWall, onWall, bounds, furnish, placeDevice } from "../src/plan.js";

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
  const L = wallLines(f), out = (o) => L.some((w) => w.ext && onWall(w, o)), doors = f.openings.filter((o) => o.type === "door");
  assert.equal(doors.filter((o) => !out(o)).length, R.length - 1); assert.equal(doors.filter(out).length, 1, "én hoveddør, selv uden dørsensor"); for (const o of f.openings) assert.ok(L.some((w) => onWall(w, o)));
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
test("finder rum på en plantegning med døre, tekst og møbler", async () => {
  const { findRooms } = await import("../src/detect.js"); const k = 40, w = 11 * k, h = 9 * k, g = new Uint8Array(w * h).fill(250);
  const bar = (x, y, bw, bh, v = 20) => { for (let j = Math.round(y * k); j < (y + bh) * k; j++) for (let i = Math.round(x * k); i < (x + bw) * k; i++) g[j * w + i] = v; };
  // hus 9 x 7 m fra (1,1): væg ved y=4 og ved x=5 i toppen, med dørhuller på 0,9 m
  bar(1, 1, 9, 0.2); bar(1, 7.8, 9, 0.2); bar(1, 1, 0.2, 7); bar(9.8, 1, 0.2, 7); bar(1, 4, 9, 0.12); bar(5, 1, 0.12, 3);
  bar(2, 4, 0.9, 0.12, 250); bar(7, 4, 0.9, 0.12, 250); bar(5, 2, 0.12, 0.9, 250); bar(4, 7.8, 0.9, 0.2, 250); // dørhuller
  bar(2.5, 2.4, 0.5, 0.05); bar(6.5, 6, 0.6, 0.4); // tekst og et møbel
  const r = findRooms(g, w, h, k); assert.equal(r.length, 3, JSON.stringify(r));
  const near = (a, b) => Math.abs(a - b) < 0.3; const big = r.find((q) => q.w > 7); assert.ok(near(big.y, 4) && near(big.d, 4), JSON.stringify(big));
  const [a, b] = r.filter((q) => q !== big).sort((p, q) => p.x - q.x); assert.ok(near(a.x + a.w, 5) && a.x + a.w === b.x && a.y + a.d === big.y);
  assert.equal(findRooms(new Uint8Array(200 * 200).fill(255), 200, 200, 40).length, 0);
});
test("kendte ydre mål bruges", () => {
  const f = buildFromAreas([{ name: "x", areas: [area("Stue"), area("Køkken"), area("Bad")] }], "", { w: 8.4, d: 5.2 }).floors[0], b = bounds(f);
  assert.ok(Math.abs(b.x1 - b.x0 - 8.4) < 0.02 && Math.abs(b.y1 - b.y0 - 5.2) < 0.02);
});
test("enheder sættes ind med ét tryk", () => {
  const f = { rooms: [{ ...room("s", 0, 0, 5, 4), kind: "living" }], openings: [], items: [] }, r = f.rooms[0];
  furnish(f, r); const n = f.items.length; assert.ok(n > 4);
  placeDevice(f, r, "tv", "media_player.tv"); assert.equal(f.items.length, n, "det TV, der står der, får enheden"); assert.ok(f.items.some((i) => i.kind === "tv" && i.entity));
  for (const i of [1, 2, 3]) placeDevice(f, r, "lamp", "light.l" + i);
  const L = f.items.filter((i) => i.kind === "lamp"); for (const a of L) for (const b of L) if (a !== b) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 0.3);
  const w = placeDevice(f, r, "window", "binary_sensor.v"), d = placeDevice(f, r, "door", "binary_sensor.d"); assert.ok(w.entity && d.entity && wallLines(f).some((q) => onWall(q, d)));
  f.openings.push({ id: "z", type: "window", ...placeOnWall(nearestWall(f, 0, 2), 0.6) }); const k = f.openings.length;
  placeDevice(f, r, "window", "binary_sensor.v2"); assert.equal(f.openings.length, k, "et vindue uden sensor får den");
});
