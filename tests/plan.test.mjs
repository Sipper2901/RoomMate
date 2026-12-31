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
  assert.equal(seasonFor(new Date(2027, 2, 29, 20)), "easter"); assert.equal(seasonFor(new Date(2027, 2, 30)), "none"); assert.equal(seasonFor(new Date(2027, 2, 20, 20)), "none");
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

const S = (state, a = {}, min = 0) => ({ state, attributes: a, last_changed: new Date(Date.UTC(2026, 11, 27, 12) - min * 6e4).toISOString() });
const world = () => ({
  plan: { floors: [{ id: "f", rooms: [{ ...room("k", 0, 0, 4, 4), area: "k", kind: "kitchen" }, { ...room("h", 4, 0, 2, 4), area: "h", kind: "hall" }], openings: [{ id: "o", type: "door", dir: "h", x: 5, y: 0, w: 0.9, entity: "binary_sensor.d" }], items: [{ id: "i", kind: "dishwasher", x: 1, y: 1, entity: "switch.o" }] }] },
  hass: { language: "da", areas: {}, devices: { d1: { area_id: "k" } }, entities: { "switch.o": { device_id: "d1" }, "sensor.o": { device_id: "d1" }, "sensor.x": { area_id: "k" }, "binary_sensor.v": { area_id: "k" }, "binary_sensor.d": { area_id: "h" } },
    states: { "switch.o": S("on"), "sensor.o": S("1.5", { device_class: "power", unit_of_measurement: "kW" }), "sensor.x": S("unavailable", { device_class: "power", unit_of_measurement: "W" }), "binary_sensor.v": S("on", { device_class: "moisture" }), "binary_sensor.d": S("on", { device_class: "door" }, 20), "person.a": S("home", { friendly_name: "Ida Jensen" }), "person.b": S("not_home", { friendly_name: "Karl" }) } },
});
test("vand og en dør, der står åben længe, giver advarsel", async () => {
  const H = await import("../src/ha.js"), { plan, hass } = world(), now = new Date(Date.UTC(2026, 11, 27, 12));
  const a = H.alarms(hass, plan, now); assert.deepEqual(a.map((x) => [x.kind, x.entity]), [["danger", "binary_sensor.v"], ["open", "binary_sensor.d"]]); assert.equal(a[1].min, 20);
  assert.equal(H.alarms(hass, { ...plan, openMin: 30 }, now).length, 1); assert.equal(H.alarms(hass, { ...plan, openMin: 0 }, now).length, 1);
});
test("strøm sættes på den ting, måleren hører til, og kW regnes om", async () => {
  const H = await import("../src/ha.js"), { plan, hass } = world(), p = H.power(hass, plan);
  assert.equal(p.length, 1); assert.equal(p[0].w, 1500); assert.equal(p[0].item.id, "i"); assert.equal(H.watts(hass, 1500), "1,5 kW"); assert.equal(H.watts(hass, 96.4), "96 W");
});
test("kun dem, der er hjemme, vises, og de står inden for døren", async () => {
  const H = await import("../src/ha.js"), { doorSpots } = await import("../src/plan.js"), { plan, hass } = world(), f = plan.floors[0];
  assert.deepEqual(H.people(hass, plan).map((p) => p.name), ["Ida"]); assert.equal(H.people(hass, { ...plan, people: false }).length, 0);
  for (const n of [1, 2, 6]) { const L = doorSpots(f, n); assert.equal(L.length, n); for (const q of L) assert.ok(q.x > 4 && q.x < 6 && q.y > 0 && q.y < 4); }
  assert.equal(doorSpots({ rooms: [], openings: [], items: [] }, 2).length, 0);
});
test("afspilning finder den rigtige tilstand på et tidspunkt", async () => {
  const { Replay, sunAt } = await import("../src/replay.js"), b = { "light.a": S("off", { friendly_name: "A" }) }, r = new Replay({ "light.a": [{ s: "off", a: {}, lu: 100 }, { s: "on", a: { brightness: 9 }, lu: 200 }, { s: "off", lu: 300 }], "light.gone": [{ s: "on", lu: 100 }] }, b, 50e3, 400e3, { lat: 55.7, lon: 12.5 });
  assert.equal(r.at(60e3)["light.a"].state, "unknown"); assert.equal(r.at(199e3)["light.a"].state, "off"); const on = r.at(250e3)["light.a"]; assert.equal(on.state, "on"); assert.equal(on.attributes.brightness, 9); assert.equal(on.attributes.friendly_name, "A"); assert.equal(+new Date(on.last_changed), 200e3); assert.equal(r.at(399e3)["light.a"].state, "off"); assert.equal(r.at(250e3)["light.gone"], undefined);
  const A = r.activity(["light.a"], 7); assert.ok(A[3] === 1 && A[6] === 0);
  const noon = sunAt(new Date(Date.UTC(2026, 5, 21, 11, 12)), 55.7, 12.5), night = sunAt(new Date(Date.UTC(2026, 11, 21, 23)), 55.7, 12.5); assert.ok(Math.abs(noon.elevation - 57.7) < 0.5 && Math.abs(noon.azimuth - 180) < 3, JSON.stringify(noon)); assert.ok(night.elevation < -50);
  const eve = sunAt(new Date(Date.UTC(2026, 5, 21, 18)), 55.7, 12.5); assert.ok(eve.azimuth > 270 && eve.azimuth < 320);
});
test("nye mål på et rum flytter naboerne med, så væggene stadig passer", async () => {
  const { stretch, resize, outer } = await import("../src/plan.js"), f = { ...floor([room("a", 0, 0, 3, 3), room("b", 3, 0, 2, 3), room("c", 0, 3, 5, 2)], [{ id: "o", type: "door", dir: "v", x: 3, y: 1.5, w: 0.9 }]), items: [{ id: "i", kind: "sofa", x: 4, y: 1, w: 2, d: 0.9 }] };
  stretch(f, "x", 0, 3, 4); assert.deepEqual(f.rooms.map((r) => [r.x, r.w]), [[0, 4], [4, 2], [0, 6]]); assert.equal(f.openings[0].x, 4); assert.equal(f.items[0].x, 5); assert.equal(f.items[0].w, 2);
  const p = { floors: [f, { ...floor([room("d", 0, 0, 3, 5)]), photo: { x: 0, y: 0, w: 10, ratio: 1 } }] }; resize(p, 12, 10); assert.deepEqual(outer(p), { w: 12, d: 10 });
  assert.equal(p.floors[1].rooms[0].w, 6); assert.equal(p.floors[1].photo.w, 20); assert.equal(p.floors[1].photo.w * p.floors[1].photo.ratio, 20); assert.equal(f.openings[0].w, 0.9);
  stretch(f, "x", 0, 0, 4); stretch(f, "x", 0, 3, NaN); assert.equal(outer(p).w, 12);
});
test("overlappende døre giver ikke vægstykker baglæns", () => {
  const o = (id, x) => ({ id, type: "door", dir: "h", x, y: 0, w: 1.2 }), f = floor([room("a", 0, 0, 5, 3)], [o("1", 2), o("2", 2.5)]);
  for (const l of wallLines(f)) for (const p of wallPieces(f, l)) assert.ok(p.b > p.a, JSON.stringify(p));
});
test("AI'ens svar bliver til en etage i rigtige mål", async () => {
  const { fromAI, readers } = await import("../src/ai.js"), photo = { x: 0, y: 0, w: 5, ratio: 0.5 };
  const d = { rooms: [{ name: "Stue", x0: 100, y0: 100, x1: 503, y1: 900, width_m: "4,0" }, { name: "Køkken", x0: 497, y0: 100, x1: 900, y1: 905, width_m: 4 }, { name: "Terrasse", x0: 100, y0: 890, x1: 900, y1: 1000, outdoor: true }, { name: "fejl", x0: 1, x1: null }],
    doors: [{ x: 500, y: 500 }, { x: 502, y: 505 }, { x: 20, y: 20 }], windows: [{ x: 300, y: 100 }, { x: 500, y: 300 }], openings: [], furniture: [{ kind: "sofa", x0: 110, y0: 110, x1: 320, y1: 220, back: "up" }, { kind: "bed", x0: 505, y0: 400, x1: 700, y1: 800, back: "left" }, { kind: "raket", x0: 1, y0: 1, x1: 99, y1: 99 }] };
  const f = fromAI(d, photo), [a, b] = f.rooms; assert.equal(f.rooms.length, 3); assert.ok(f.scaled && Math.abs(f.w - 10) < 0.2, f.w); assert.equal(+(a.x + a.w).toFixed(2), b.x); assert.ok(Math.abs(a.w - 4) < 0.1); assert.equal(f.rooms[2].outdoor, true);
  assert.deepEqual(f.openings.map((o) => o.type).sort(), ["door", "window"]); assert.deepEqual(f.items.map((i) => [i.kind, i.rot]), [["sofa", 0], ["bed", 90]]);
  for (const i of f.items) { const [w, h] = footprint(i), r = f.rooms.find((q) => i.x > q.x && i.x < q.x + q.w && i.y > q.y && i.y < q.y + q.d); assert.ok(i.x - w / 2 >= r.x && i.x + w / 2 <= r.x + r.w && i.y - h / 2 >= r.y); }
  assert.equal(fromAI({ rooms: [], doors: [], windows: [], openings: [], furniture: [] }, photo), null);
  assert.deepEqual(readers({ states: { "ai_task.a": { attributes: { supported_features: 3 } }, "ai_task.b": { attributes: { supported_features: 1 } }, "light.a": { attributes: { supported_features: 3 } } } }), ["ai_task.a"]);
});
test("lavt batteri og tabte forbindelser vises, hvor tingen sidder", async () => {
  const H = await import("../src/ha.js"), r = { ...room("k", 0, 0, 4, 4), area: "k" }, plan = { floors: [{ id: "f", rooms: [r], openings: [], items: [{ id: "i", kind: "lamp", x: 1, y: 3, entity: "light.a" }] }] };
  const B = (v) => S(v, { device_class: "battery" }), dev = (d, o) => ({ device_id: d, ...o });
  const hass = { language: "da", areas: {}, devices: { a: { name: "Lampe", area_id: "k" }, b: { name: "Dørføler", area_id: "k" }, c: { name: "Fjernet", area_id: "x" }, d: { name: "Knap", area_id: "k" }, s: { name: "Tjeneste", area_id: "k", entry_type: "service" }, g: { name: "God", area_id: "k" } },
    entities: { "light.a": dev("a"), "sensor.a": dev("a"), "sensor.b": dev("b", { entity_category: "diagnostic" }), "binary_sensor.b": dev("b"), "sensor.c": dev("c"), "binary_sensor.d": dev("d"), "sensor.s": dev("s"), "sensor.g": dev("g"), "light.g": dev("g") },
    states: { "light.a": S("unavailable"), "sensor.a": S("unavailable"), "sensor.b": B("7"), "binary_sensor.b": S("off"), "sensor.c": B("1"), "binary_sensor.d": B("on"), "sensor.s": S("unavailable"), "sensor.g": B("80"), "light.g": S("unavailable") } };
  const L = H.health(hass, plan); assert.deepEqual(L.map((q) => [q.name, q.kind, q.v ?? null]), [["Knap", "battery", null], ["Dørføler", "battery", 7], ["Lampe", "offline", null]]); assert.equal(L[2].x, 1); assert.equal(L[2].room, r);
  assert.equal(H.health(hass, { ...plan, quiet: ["binary_sensor.d", "light.a"] }).length, 1);
  const b = { ...hass, states: { ...hass.states, "light.a": S("on") } }; assert.equal(H.stirred(hass, b, plan), null); const c = { ...b, states: { ...b.states, "light.a": S("off") } }; assert.equal(H.stirred(b, c, plan).entity, "light.a");
});
test("telefonens retning bliver til et sted på gulvet", async () => {
  const { pointing, steady, calibrate, aimed, marks } = await import("../src/aim.js"), r = { x: 0, y: 0, w: 5, d: 4 }, me = { x: 2.5, y: 2 };
  const up = pointing({ alpha: 0, beta: 90, gamma: 0 }); assert.ok(Math.abs(up.turn) < 1e-6 && Math.abs(up.down) < 1e-6); const down = pointing({ alpha: 0, beta: 0, gamma: 0 }); assert.ok(Math.abs(down.down - 90) < 1e-6); assert.ok(Math.abs(pointing({ alpha: 270, beta: 60, gamma: 0 }).turn - 90) < 1e-6);
  assert.ok(Math.abs(steady([{ turn: 179, down: 10 }, { turn: -179, down: 20 }]).turn) > 179);
  // telefonen er 1,5 m oppe, og kompasset er 40 grader forkert
  const look = (p) => { const dx = p.x - me.x, dy = p.y - me.y; return { turn: (Math.atan2(dx, -dy) * 180) / Math.PI - 40, down: (Math.atan2(1.5, Math.hypot(dx, dy)) * 180) / Math.PI }; };
  const cal = calibrate(me, { x: 5, y: 4 }, look({ x: 5, y: 4 })); assert.ok(Math.abs(cal.turn - 40) < 0.01 && Math.abs(cal.tall - 1.5) < 0.01);
  for (const p of [{ x: 1, y: 1 }, { x: 4, y: 0.5 }, { x: 2.5, y: 3.5 }]) { const q = aimed(me, cal, look(p), r); assert.ok(Math.hypot(q.x - p.x, q.y - p.y) < 0.02, JSON.stringify([p, q])); }
  const far = aimed(me, cal, { ...look({ x: 9, y: 2 }), down: -5 }, r); assert.ok(far.x <= 5 && far.x > 4.8);
  assert.deepEqual(marks({ openings: [{ id: "d", type: "door", dir: "h", x: 2, y: 0 }, { id: "e", type: "door", dir: "h", x: 2, y: 9 }] }, r).map((m) => m.type), ["door", "corner", "corner", "corner", "corner"]);
});
test("robottens rute drejes og lægges ind i huset", async () => {
  const B = await import("../src/robot.js"), f = floor([room("Stue", 0, 0, 5, 4), room("Køkken", 5, 0, 3, 4)]), it = { x: 0.3, y: 2 }, dock = [25500, 25500], real = [[2, 1], [4, 3], [7, 2], [6, 3.5]];
  for (const deg of [0, 90, 180, 270]) { const a = (-deg * Math.PI) / 180, raw = real.map(([x, y]) => { const u = x - it.x, v = y - it.y; return [dock[0] + (u * Math.cos(a) - v * Math.sin(a)) * 1000, dock[1] - (u * Math.sin(a) + v * Math.cos(a)) * 1000]; }), put = B.place(f, it, dock, raw); raw.map(put).forEach(([x, y], i) => assert.ok(Math.hypot(x - real[i][0], y - real[i][1]) < 0.01, `${deg}: ${x},${y}`)); }
  assert.deepEqual(B.fromAttributes({ vacuum_position: { x: 1, y: 2, a: 9 }, charger: [0, 0], path: { path: [[{ x: 0, y: 0 }, { x: 1, y: 2 }]] } }), { at: [1, 2], dock: [0, 0], path: [[0, 0], [1, 2]] }); assert.equal(B.fromAttributes({ friendly_name: "x" }), null);
  const h = { entities: { "vacuum.r": { device_id: "d", platform: "roborock" }, "sensor.r_nuvaerende_rum": { device_id: "d" } }, states: { "vacuum.r": S("cleaning"), "sensor.r_nuvaerende_rum": S("Køkken") }, services: { roborock: { get_vacuum_current_position: {} } }, callWS: async () => ({ response: { "vacuum.r": { x: 5, y: 6 } } }) };
  assert.equal(B.roomSaid(h, "vacuum.r", f).id, "Køkken"); assert.equal(B.asks(h, "vacuum.r"), "roborock"); assert.deepEqual(await B.askPosition(h, "vacuum.r"), [5, 6]); assert.equal(B.mapOf(h, "vacuum.r"), null);
});
// Et opdigtet kort, tegnet som robotten gør det: 4 punkter pr. 5 cm
function robotMap(deg = 0) {
  const s = 80, w = 1400, h = 1000, d = new Uint8Array(w * h * 4), a = (deg * Math.PI) / 180, C = { out: [19, 87, 148], wall: [93, 109, 126], path: [147, 194, 238], a: [240, 178, 122], b: [217, 136, 128] };
  const at = (x, y) => { // meter
    if (Math.hypot(x - 2.3, y - 2.35) < 0.2) return [255, 255, 255]; const A = x > 2 && x < 7 && y > 2 && y < 6, L = x > 7 && x < 9 && y > 4 && y < 6, B = x > 2 && x < 7 && y > 6.2 && y < 9.2, door = x > 4 && x < 4.8 && y >= 6 && y <= 6.2, fan = x > 9.1 && x < 14 && Math.abs(y - 5) < (x - 9.1) * 0.6, sofa = x > 4 && x < 5 && y > 3 && y < 4.5;
    if (sofa) return C.wall; if (A || L || door) return (y * 10) % 3 < 0.5 ? C.path : C.a; if (B) return (y * 10) % 3 < 0.5 ? C.path : C.b; if (fan) return C.a; return x > 1.9 && x < 9.1 && y > 1.9 && y < 9.3 && (y < 6.2 || x < 7.1) && !(x > 7.1 && y < 3.9) ? C.wall : C.out; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = i / s - w / s / 2, Y = j / s - h / s / 2, c = at(X * Math.cos(a) + Y * Math.sin(a) + w / s / 2, Y * Math.cos(a) - X * Math.sin(a) + h / s / 2), p = (j * w + i) * 4; d.set(c, p); d[p + 3] = 255; } return [d, w, h, s];
}
test("robottens kort bliver til rum i rigtige mål", async () => {
  const { readMap, floorFrom, namesFor, pixelsPerMeter, mapsOf } = await import("../src/robotmap.js"), P = await import("../src/plan.js");
  for (const deg of [0, 14]) {
    const m = readMap(...robotMap(deg)); assert.equal(m.rooms.length, 3, JSON.stringify(m.rooms)); assert.ok(Math.abs(m.turn - deg) <= 2, m.turn); const names = namesFor(m.colors, { 1: "Stue", 3: "Køkken" }); assert.deepEqual([...names].sort(), ["Køkken", "Stue"]);
    const f = floorFrom(m, { names, areas: [{ area_id: "k", name: "køkken" }], vacuum: "vacuum.r", docked: true }, P), s = f.rooms.find((r) => r.name === "Stue"), k = f.rooms.find((r) => r.name === "Køkken"); assert.ok(Math.abs(s.w - 5) < 0.35 && Math.abs(s.d - 4) < 0.35, JSON.stringify(s)); assert.ok(Math.abs(k.d - 3) < 0.35, JSON.stringify(k)); assert.equal(k.area, "k");
    assert.ok(f.openings.some((o) => o.type === "opening" && o.w > 1.4), JSON.stringify(f.openings)); assert.ok(f.openings.some((o) => o.type === "door")); assert.ok(Math.hypot(f.items[0].x - s.x - 0.3, f.items[0].y - s.y - 0.35) < 0.35, JSON.stringify(f.items)); assert.equal(f.items[0].turn, (360 - m.turn) % 360);
    for (const r of f.rooms) assert.ok(r.x + r.w < 7.6, "strålen ud ad døren er sorteret fra");
  }
  assert.equal(readMap(new Uint8Array(400 * 400 * 4).fill(255), 400, 400, 40), null); assert.deepEqual(namesFor([[240, 178, 122]], { 1: "A", 2: "B" }), [null]);
  assert.equal(pixelsPerMeter({ calibration_points: [{ vacuum: { x: 0, y: 0 }, map: { x: 10, y: 10 } }, { vacuum: { x: 1000, y: 0 }, map: { x: 60, y: 10 } }] }), 50); assert.equal(pixelsPerMeter({}, true), 80); assert.equal(pixelsPerMeter({}, false), null);
  const pic = (o) => S("1", { entity_picture: "/x", ...o }); assert.deepEqual(mapsOf({ entities: { "vacuum.r": { device_id: "d" }, "image.r_map_0": { device_id: "d" }, "image.andet": { device_id: "e" } }, states: { "vacuum.r": S("docked"), "image.r_map_0": pic(), "image.andet": pic(), "camera.x": pic({ calibration_points: [] }) } }, "vacuum.r"), ["image.r_map_0", "camera.x"]);
});

/* ---------- L-formede og skrå rum ---------- */
import { shape, inRoom, areaOf, middle, slants, roomAt, stretch, resize } from "../src/plan.js";
import { sight, covered } from "../src/cams.js";
import { night } from "../src/ha.js";
const poly = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [a, b] = P[(i + 1) % P.length]; return s + x * b - a * y; }, 0)) / 2;
test("formen passer med arealet i alle fire hjørner", () => {
  for (const at of ["nw", "ne", "se", "sw"]) for (const slant of [false, true]) {
    const r = room("a", 1, 2, 5, 4, { cut: { at, w: 2, d: 1.5, slant } }), P = shape(r);
    assert.ok(Math.abs(poly(P) - areaOf(r)) < 1e-9, at); assert.equal(P.length, slant ? 5 : 6); assert.ok(inRoom(r, ...middle(r)));
    const c = { x: at[1] === "e" ? 5.9 : 1.1, y: at[0] === "s" ? 5.9 : 2.1 }; assert.equal(inRoom(r, c.x, c.y), false); assert.equal(roomAt(floor([r]), c.x, c.y), undefined);
    let n = 0, k = 0; for (let x = 1.05; x < 6; x += 0.1) for (let y = 2.05; y < 6; y += 0.1) { k++; if (inRoom(r, x, y)) n++; } assert.ok(Math.abs((n / k) * 20 - areaOf(r)) < 0.35);
  }
});
test("et L har vægge hele vejen rundt, og en skrå væg ligger for sig", () => {
  const len = (f) => wallLines(f).reduce((s, w) => s + w.b - w.a, 0), L = floor([room("a", 0, 0, 5, 4, { cut: { at: "ne", w: 2, d: 1.5 } })]);
  assert.ok(Math.abs(len(L) - 18) < 1e-9); assert.ok(wallLines(L).every((w) => w.ext)); assert.equal(slants(L).length, 0);
  const n = wallLines(L).find((w) => w.o === "h" && w.c === 1.5); assert.deepEqual([n.a, n.b, n.ext], [3, 5, -1]); assert.equal(wallLines(L).find((w) => w.o === "v" && w.c === 3).ext, 1);
  const S = floor([room("a", 0, 0, 5, 4, { cut: { at: "sw", w: 2, d: 1.5, slant: true } })]); assert.ok(Math.abs(len(S) - 14.5) < 1e-9); const [s] = slants(S); assert.deepEqual([s.x1, s.y1, s.x2, s.y2], [2, 4, 0, 2.5]);
});
test("et bad i hjørnet af et L deler vægge med det", () => {
  const f = floor([room("stue", 0, 0, 5, 4, { cut: { at: "ne", w: 2, d: 1.5 } }), room("bad", 3, 0, 2, 1.5)]);
  assert.equal(roomAt(f, 4, 1).id, "bad"); assert.equal(roomAt(f, 4, 3).id, "stue"); assert.equal(wallLines(f).filter((w) => !w.ext).length, 2);
});
test("hjørnet følger med, når målene rettes, og kan aldrig æde rummet", () => {
  const f = floor([room("a", 0, 0, 4, 4, { cut: { at: "se", w: 2, d: 1 } })]); stretch(f, "x", 0, 4, 8); assert.equal(f.rooms[0].cut.w, 4);
  resize({ floors: [f] }, 4, 8); assert.deepEqual([f.rooms[0].cut.w, f.rooms[0].cut.d], [2, 2]);
  assert.ok(areaOf(room("b", 0, 0, 1, 1, { cut: { at: "ne", w: 9, d: 9 } })) > 0.6);
});
test("møbler står aldrig i hjørnet, der mangler, og kameraet ser ikke gennem en skrå væg", () => {
  const f = floor([room("a", 0, 0, 5, 4, { kind: "living", cut: { at: "ne", w: 2, d: 2 } })]); furnish(f, f.rooms[0]); assert.ok(f.items.length); for (const i of f.items) assert.ok(inRoom(f.rooms[0], i.x, i.y, 0.01), i.kind);
  const s = floor([room("a", 0, 0, 4, 4, { cut: { at: "se", w: 3, d: 3, slant: true } })]), P = sight(s, { x: 0.3, y: 0.3, rot: 45, fov: 90, range: 9 }); assert.ok(P.every(([x, y]) => inRoom(s.rooms[0], x, y, 0.12))); assert.ok(covered(s.rooms[0], [P]) > 0.75);
});
test("godnat-tjekket finder det, der mangler", () => {
  const st = (state, device_class) => ({ state, attributes: { device_class } }), hass = { areas: {}, devices: {}, entities: {}, states: { "light.a": st("on"), "light.b": st("off"), "lock.d": st("unlocked"), "binary_sensor.v": st("on", "window"), "binary_sensor.m": st("on", "motion"), "media_player.tv": st("playing", "tv"), "media_player.h": st("playing"), "cover.port": st("open", "garage"), "cover.gardin": st("open", "shade") } };
  for (const e of Object.keys(hass.states)) hass.entities[e] = { entity_id: e, area_id: "x" };
  const N = night(hass, { floors: [{ rooms: [{ ...room("a", 0, 0, 4, 4), area: "x" }], items: [], openings: [] }] }, ["light.a", "light.b"]);
  assert.deepEqual(N, { lights: ["light.a"], tv: ["media_player.tv"], locks: ["lock.d"], open: ["binary_sensor.v", "cover.port"] });
});
test("de andre Mate-apps sættes på den rigtige ting, og det vigtigste kommer først", async () => {
  const { mates } = await import("../src/ha.js");
  const hass = { states: {}, devices: { d1: { area_id: "bad" }, d2: { area_id: "gang" } }, entities: { "sensor.vask_w": { device_id: "d1" }, "switch.vask": { device_id: "d1" }, "sensor.gang_w": { device_id: "d2" } } };
  const bath = { id: "b", name: "Bad", area: "bad", x: 0, y: 0, w: 3, d: 3 }, hall = { id: "g", name: "Gang", area: "gang", x: 3, y: 0, w: 3, d: 3 };
  const plan = { floors: [{ id: "f", rooms: [bath, hall], openings: [], items: [{ kind: "washer", entity: "switch.vask", x: 1, y: 1 }, { kind: "bin", x: 5, y: 1 }] }] };
  const got = mates(hass, plan, [
    { id: "wattmate:a", app: "wattmate", level: "running", text: "Vask", entities: ["sensor.vask_w"] },
    { id: "postmate:waste", app: "postmate", level: "today", text: "Affald" },
    { id: "fixmate:1", app: "fixmate", level: "now", text: "Filter", devices: ["d2"] },
    { id: "menumate:dinner", app: "menumate", level: "today", when: "2026-01-01T17:00:00Z", text: "Mad" },
    { id: "x:1", app: "x", level: "ukendt", text: "Andet" },
  ]);
  assert.deepEqual(got.map((r) => [r.text, r.item?.kind, r.room?.name]), [["Filter", undefined, "Gang"], ["Mad", undefined, undefined], ["Affald", "bin", "Gang"], ["Vask", "washer", "Bad"], ["Andet", undefined, undefined]]);
  assert.equal(mates(hass, plan, [{ app: "fixmate", area: "bad", text: "Demo" }])[0].room.name, "Bad");
  assert.deepEqual(mates(hass, plan, undefined), []);
});
