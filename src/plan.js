// Planen: rum, vægge, døre og vinduer. Ren regnekode uden DOM eller 3D, så den kan testes for sig.
export const WALL_H = 1.3; // væggene er skåret over, så man altid kan se ind
export const SILL = 0.82;
export const T = 0.12;
const r2 = (n) => Math.round(n * 100) / 100;
let seq = 0;
export const uid = (p = "i") => p + Date.now().toString(36).slice(-5) + (seq++).toString(36);

export const emptyPlan = () => ({ v: 1, name: "", season: "auto", floors: [] });

export function bounds(floor) {
  const rs = floor.rooms;
  if (!rs.length) return { x0: 0, y0: 0, x1: 6, y1: 6 };
  return {
    x0: Math.min(...rs.map((r) => r.x)), y0: Math.min(...rs.map((r) => r.y)),
    x1: Math.max(...rs.map((r) => r.x + r.w)), y1: Math.max(...rs.map((r) => r.y + r.d)),
  };
}

/* ---------- Rummets form: et rektangel, hvor et hjørne kan være skåret af som et L eller med en skrå væg ---------- */
export const CORNERS = ["nw", "ne", "se", "sw"];
export function cutBox(r) { // det stykke, der mangler. Der er altid mindst 40 cm rum tilbage på hver led
  const c = r.cut; if (!c) return null; const w = Math.min(c.w, r.w - 0.4), d = Math.min(c.d, r.d - 0.4); if (!(w > 0.05 && d > 0.05)) return null;
  const e = c.at[1] === "e", s = c.at[0] === "s"; return { x: e ? r.x + r.w - w : r.x, y: s ? r.y + r.d - d : r.y, w, d, e, s, slant: !!c.slant };
}
export function inRoom(r, x, y, pad = 0) {
  if (x < r.x - pad || x > r.x + r.w + pad || y < r.y - pad || y > r.y + r.d + pad) return false; const c = cutBox(r); if (!c) return true;
  const u = (c.e ? r.x + r.w - x : x - r.x) + pad, v = (c.s ? r.y + r.d - y : y - r.y) + pad; return c.slant ? u / c.w + v / c.d >= 1 - 1e-9 : u >= c.w - 1e-9 || v >= c.d - 1e-9;
}
export const areaOf = (r) => { const c = cutBox(r); return r.w * r.d - (c ? c.w * c.d * (c.slant ? 0.5 : 1) : 0); };
export function shape(r) { // hjørnerne med uret fra øverst til venstre
  const c = cutBox(r), x1 = r.x + r.w, y1 = r.y + r.d, P = { nw: [r.x, r.y], ne: [x1, r.y], se: [x1, y1], sw: [r.x, y1] }; if (!c) return CORNERS.map((k) => P[k]);
  const cx = c.e ? c.x : c.x + c.w, cy = c.s ? c.y : c.y + c.d, a = [cx, c.s ? y1 : r.y], b = [c.e ? x1 : r.x, cy], at = r.cut.at, L = at === "nw" || at === "se" ? [b, a] : [a, b];
  return CORNERS.flatMap((k) => (k !== at ? [P[k]] : c.slant ? L : [L[0], [cx, cy], L[1]]));
}
export const middle = (r) => { const x = r.x + r.w / 2, y = r.y + r.d / 2, c = cutBox(r); return !c || inRoom(r, x, y, -0.15) ? [x, y] : [c.e ? r.x + (r.w - c.w) / 2 : c.x + c.w + (r.w - c.w) / 2, y]; };
// Skrå vægge ligger for sig. Alle andre følger linjerne på tegningen
export const slants = (floor) => floor.rooms.filter((r) => !r.outdoor && r.cut?.slant).map((r) => [r, cutBox(r)]).filter(([, c]) => c).map(([r, c]) => ({ room: r, x1: c.e ? c.x : c.x + c.w, y1: c.s ? r.y + r.d : r.y, x2: c.e ? r.x + r.w : r.x, y2: c.s ? c.y : c.y + c.d }));

export const roomAt = (floor, x, y) => floor.rooms.filter((r) => inRoom(r, x, y)).sort((a, b) => areaOf(a) - areaOf(b))[0];

// Vægge på samme linje samles, så to naborum deler én væg.
export function wallLines(floor) {
  const lines = new Map();
  const add = (o, c, a, b, side) => {
    const key = o + Math.round(c * 20);
    if (!lines.has(key)) lines.set(key, { o, c: r2(c), segs: [] });
    lines.get(key).segs.push({ a: r2(a), b: r2(b), side });
  };
  for (const r of floor.rooms) {
    if (r.outdoor) continue;
    const c = cutBox(r), x1 = r.x + r.w, y1 = r.y + r.d, H = (s) => (c && c.s === s ? (c.e ? [r.x, c.x] : [c.x + c.w, x1]) : [r.x, x1]), V = (e) => (c && c.e === e ? (c.s ? [r.y, c.y] : [c.y + c.d, y1]) : [r.y, y1]);
    add("h", r.y, ...H(false), 1); add("h", y1, ...H(true), -1); add("v", r.x, ...V(false), 1); add("v", x1, ...V(true), -1);
    if (c && !c.slant) { add("h", c.s ? c.y : c.y + c.d, c.x, c.x + c.w, c.s ? -1 : 1); add("v", c.e ? c.x : c.x + c.w, c.y, c.y + c.d, c.e ? -1 : 1); }
  }
  const out = [];
  for (const { o, c, segs } of lines.values()) {
    const pts = [...new Set(segs.flatMap((s) => [s.a, s.b]))].sort((x, y) => x - y);
    let cur = null;
    for (let i = 0; i < pts.length - 1; i++) {
      const m = (pts[i] + pts[i + 1]) / 2;
      const on = segs.filter((s) => s.a < m && s.b > m);
      const sides = new Set(on.map((s) => s.side));
      // ext: 0 = væg mellem to rum, ellers den retning, der vender ud mod det fri
      const ext = on.length ? (sides.size === 2 ? 0 : -[...sides][0]) : null;
      if (cur && ext === cur.ext) cur.b = pts[i + 1];
      else {
        if (cur) out.push(cur);
        cur = ext === null ? null : { o, c, a: pts[i], b: pts[i + 1], ext };
      }
    }
    if (cur) out.push(cur);
  }
  return out;
}

export const onWall = (w, op) => {
  const c = op.dir === "h" ? op.y : op.x;
  const m = op.dir === "h" ? op.x : op.y;
  return w.o === op.dir && Math.abs(w.c - c) < 0.15 && m > w.a && m < w.b;
};

// Stykker af væg med huller til døre og vinduer.
export function wallPieces(floor) {
  const out = [];
  for (const w of wallLines(floor)) {
    const ops = floor.openings.filter((op) => onWall(w, op)).map((op) => {
      const m = op.dir === "h" ? op.x : op.y;
      return { op, a: Math.max(w.a, m - op.w / 2), b: Math.min(w.b, m + op.w / 2) };
    }).sort((p, q) => p.a - q.a);
    let at = w.a - T / 2;
    for (const { op, a: a0, b } of ops) {
      const a = Math.max(a0, at); if (b <= a) continue; // to, der overlapper
      if (a > at) out.push({ ...w, a: at, b: a, h: WALL_H });
      if (op.type === "window") out.push({ ...w, a, b, h: SILL });
      at = Math.max(at, b);
    }
    if (w.b + T / 2 > at) out.push({ ...w, a: at, b: w.b + T / 2, h: WALL_H });
  }
  return out;
}

export function nearestWall(floor, x, y, max = 0.8) {
  let best = null;
  for (const w of wallLines(floor)) {
    const along = w.o === "h" ? x : y;
    const off = Math.abs((w.o === "h" ? y : x) - w.c);
    if (along < w.a - 0.2 || along > w.b + 0.2 || off > max) continue;
    if (!best || off < best.off) best = { w, off, along };
  }
  return best;
}

export function placeOnWall({ w, along }, width) {
  const len = w.b - w.a;
  const wd = Math.min(width, Math.max(0.4, len - 0.2));
  const m = r2(Math.min(w.b - wd / 2 - 0.08, Math.max(w.a + wd / 2 + 0.08, along)));
  return w.o === "h" ? { dir: "h", x: m, y: w.c, w: wd } : { dir: "v", x: w.c, y: m, w: wd };
}

/* ---------- Byg et hus ud fra Home Assistants områder ---------- */
const KINDS = [
  ["outdoor", /terrasse|have\b|haven|altan|balkon|gård|forhave|baghave|garden|patio|balcony|terrace|yard|deck|outdoor|udenfor|ude\b/i, 14],
  ["bath", /bad|toilet|\bwc\b|bath|shower|gæstetoilet/i, 5],
  ["kitchen", /køkken|kokken|kitchen|alrum/i, 13],
  ["bed", /sove|bedroom|gæste|guest/i, 13],
  ["kid", /børne|barn|kid|nursery|child|teen/i, 10],
  ["office", /kontor|office|study|arbejds|værksted|workshop|hobby|3d/i, 9],
  ["hall", /entr|gang|hall|repos|corridor|landing|trappe|stair|bryggers|utility|laundry/i, 7],
  ["living", /stue|living|lounge|spise|dining|tv/i, 22],
];
export function roomKind(name) {
  for (const [k, re, m2] of KINDS) if (re.test(name)) return { kind: k, m2 };
  return { kind: "room", m2: 10 };
}

function split(list, x, y, w, d, out) {
  if (list.length === 1) {
    out.push({ ...list[0], x: r2(x), y: r2(y), w: r2(w), d: r2(d) });
    return;
  }
  const total = list.reduce((s, r) => s + r.m2, 0);
  let sum = 0, cut = 1, best = Infinity;
  for (let i = 1; i < list.length; i++) {
    sum += list[i - 1].m2;
    const diff = Math.abs(sum - total / 2);
    if (diff < best) { best = diff; cut = i; }
  }
  const part = list.slice(0, cut).reduce((s, r) => s + r.m2, 0) / total;
  const snap = (n) => Math.round(n * 10) / 10;
  if (w >= d) {
    const a = snap(w * part);
    split(list.slice(0, cut), x, y, a, d, out);
    split(list.slice(cut), x + a, y, w - a, d, out);
  } else {
    const a = snap(d * part);
    split(list.slice(0, cut), x, y, w, a, out);
    split(list.slice(cut), x, y + a, w, d - a, out);
  }
}

// groups: [{name, areas:[{id,name,lights,windows,doors,things:[{kind,entity,name}]}]}]
export function buildFromAreas(groups, name = "", size = null) {
  const plan = { ...emptyPlan(), name };
  for (const g of groups) {
    if (!g.areas.length) continue;
    const all = g.areas.map((a) => ({ a, ...roomKind(a.name) }));
    const inside = all.filter((r) => r.kind !== "outdoor").sort((p, q) => p.m2 - q.m2);
    const total = inside.reduce((s, r) => s + r.m2, 0);
    // kendes husets ydre mål, bruges de. Ellers gættes der ud fra rummene
    const W = size?.w || Math.round(Math.sqrt((total || 16) * 1.2) * 10) / 10;
    const D = size?.d || Math.round(((total || 16) / W) * 10) / 10;
    const placed = [];
    if (inside.length) split(inside, 0, 0, W, D, placed);
    const yard = all.filter((r) => r.kind === "outdoor");
    yard.forEach((r, i) => placed.push({
      ...r, x: r2((W / yard.length) * i), y: inside.length ? D : 0, w: r2(W / yard.length), d: 2.6,
    }));
    const floor = { id: uid("f"), name: g.name, rooms: [], openings: [], items: [] };
    for (const p of placed) {
      floor.rooms.push({
        id: uid("r"), name: p.a.name, area: p.a.id, kind: p.kind,
        x: p.x, y: p.y, w: p.w, d: p.d, ...(p.kind === "outdoor" && { outdoor: true }),
      });
    }
    connect(floor);
    floor.rooms.forEach((r) => {
      const src = g.areas.find((a) => a.id === r.area);
      openingsFor(floor, r, src);
    });
    if (!plan.floors.length) frontDoor(floor);
    floor.rooms.forEach((r) => furnish(floor, r, g.areas.find((a) => a.id === r.area)));
    plan.floors.push(floor);
  }
  return plan;
}

// Døre mellem naborum, så alle rum hænger sammen.
export function connect(floor) {
  const rooms = floor.rooms.filter((r) => !r.outdoor);
  if (!rooms.length) return;
  const links = [];
  for (let i = 0; i < rooms.length; i++) for (let j = i + 1; j < rooms.length; j++) {
    const p = rooms[i], q = rooms[j];
    const ox = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x);
    const oy = Math.min(p.y + p.d, q.y + q.d) - Math.max(p.y, q.y);
    const near = (a, b) => Math.abs(a - b) < 0.06;
    if (ox > 1 && (near(p.y + p.d, q.y) || near(q.y + q.d, p.y)))
      links.push({ i, j, len: ox, dir: "h", x: Math.max(p.x, q.x) + ox / 2, y: near(p.y + p.d, q.y) ? q.y : p.y });
    if (oy > 1 && (near(p.x + p.w, q.x) || near(q.x + q.w, p.x)))
      links.push({ i, j, len: oy, dir: "v", y: Math.max(p.y, q.y) + oy / 2, x: near(p.x + p.w, q.x) ? q.x : p.x });
  }
  const hub = (r) => (r.kind === "hall" ? 3 : r.kind === "living" ? 2 : r.kind === "bath" ? -2 : 0);
  links.sort((a, b) => hub(rooms[b.i]) + hub(rooms[b.j]) - hub(rooms[a.i]) - hub(rooms[a.j]) || b.len - a.len);
  const group = rooms.map((_, i) => i);
  const find = (i) => (group[i] === i ? i : find(group[i]));
  for (const l of links) {
    if (find(l.i) === find(l.j)) continue;
    group[find(l.i)] = find(l.j);
    floor.openings.push({ id: uid("o"), type: "door", dir: l.dir, x: r2(l.x), y: r2(l.y), w: 0.85 });
  }
}

// Et hus uden dørsensor skal også have en hoveddør
function frontDoor(floor) {
  const ext = wallLines(floor).filter((w) => w.ext);
  if (floor.openings.some((o) => o.type === "door" && ext.some((w) => onWall(w, o)))) return;
  const r = floor.rooms.find((q) => q.kind === "hall") || floor.rooms.find((q) => !q.outdoor);
  if (r) openingsFor(floor, r, { doors: [null], windows: [] }, false);
}

export function openingsFor(floor, r, src, guess = true) {
  if (r.outdoor) return;
  const edge = (w) => (w.o === "h" ? (Math.abs(w.c - r.y) < 0.06 || Math.abs(w.c - r.y - r.d) < 0.06) && w.a < r.x + r.w && w.b > r.x
    : (Math.abs(w.c - r.x) < 0.06 || Math.abs(w.c - r.x - r.w) < 0.06) && w.a < r.y + r.d && w.b > r.y);
  const ext = wallLines(floor).filter((w) => w.ext && edge(w)).map((w) => {
    const [lo, hi] = w.o === "h" ? [r.x, r.x + r.w] : [r.y, r.y + r.d];
    return { ...w, a: Math.max(w.a, lo), b: Math.min(w.b, hi) };
  }).sort((p, q) => q.b - q.a - (p.b - p.a));
  if (!ext.length) return;
  const doors = src.doors.map((e) => ["door", e]);
  const wins = src.windows.map((e) => ["window", e]);
  if (guess && !wins.length && r.kind !== "hall") wins.push(["window", null]);
  const todo = [...doors, ...wins].slice(0, 6);
  todo.forEach(([type, entity], i) => {
    const w = ext[i % ext.length];
    const same = todo.filter((_, k) => k % ext.length === i % ext.length).length;
    const nth = Math.floor(i / ext.length);
    const along = w.a + ((w.b - w.a) * (nth + 1)) / (same + 1);
    const width = type === "door" ? 0.95 : Math.min(1.6, (w.b - w.a) * 0.45);
    if (w.b - w.a < 0.9) return;
    floor.openings.push({ id: uid("o"), type, ...placeOnWall({ w, along }, width), ...(entity && { entity }) });
  });
}

/* ---------- Møbler ---------- */
export const SIZE = {
  bed: [1.7, 2.1], single: [0.95, 2.05], bunkbed: [0.95, 2.05], crib: [0.7, 1.3], nightstand: [0.45, 0.4], sofa: [2.1, 0.92], cornersofa: [2.7, 2], leathersofa: [2.1, 0.95], armchair: [0.85, 0.85], loungechair: [0.75, 1.35], pouf: [0.6, 0.6],
  table: [1.6, 0.9], roundtable: [1.1, 1.1], coffee: [1, 0.6], roundcoffee: [0.8, 0.8], chair: [0.46, 0.48], shellchair: [0.56, 0.56], barstool: [0.4, 0.4], bench: [1.3, 0.36], desk: [1.4, 0.7], officechair: [0.62, 0.62],
  shelf: [1, 0.34], cubeshelf: [1.2, 0.38], sideboard: [1.6, 0.42], dresser: [1.2, 0.45], vitrine: [0.9, 0.4], wardrobe: [1.6, 0.6], slidingwardrobe: [2, 0.62], clothesrack: [1.1, 0.42], mirror: [0.6, 0.12], picture: [0.8, 0.06], rug: [2.2, 1.6], roundrug: [1.8, 1.8],
  plant: [0.45, 0.45], palm: [0.5, 0.5], cactus: [0.3, 0.3], fireplace: [1, 0.45], piano: [1.45, 0.62], aquarium: [1, 0.4], stairs: [0.95, 2.4],
  counter: [2.4, 0.62], sinkunit: [0.9, 0.62], island: [1.7, 0.8], tallcabinet: [0.6, 0.62], fridge: [0.62, 0.64], stove: [0.6, 0.62], hood: [0.6, 0.45], dishwasher: [0.6, 0.62], coffeemachine: [0.24, 0.36], microwave: [0.48, 0.36], pizzaoven: [0.55, 0.6], winerack: [0.6, 0.3],
  washer: [0.6, 0.62], dryer: [0.6, 0.62], toilet: [0.4, 0.66], sink: [0.8, 0.46], shower: [0.9, 0.9], bathtub: [1.7, 0.75], towelradiator: [0.5, 0.1], laundry: [0.45, 0.45],
  toybox: [0.8, 0.42], tipi: [1.3, 1.3], treadmill: [0.8, 1.75], petbed: [0.7, 0.6], cattree: [0.55, 0.45], workbench: [1.5, 0.6],
  tv: [1.5, 0.4], lamp: [0.4, 0.4], pendant: [0.4, 0.4], floorlamp: [0.35, 0.35], tablelamp: [0.26, 0.26], speaker: [0.16, 0.16], towerspeaker: [0.24, 0.3], soundbar: [0.95, 0.12], console: [0.3, 0.26], projector: [0.34, 0.26], computer: [0.21, 0.45], printer: [0.45, 0.36], printer3d: [0.55, 0.55], serverrack: [0.6, 0.6], router: [0.26, 0.18], camera: [0.12, 0.12],
  vacuum: [0.35, 0.35], airpurifier: [0.34, 0.34], fan: [0.42, 0.3], aircon: [0.85, 0.22], radiator: [1, 0.12], heatpump: [0.95, 0.36], waterheater: [0.6, 0.6], sensor: [0.12, 0.12], plug: [0.12, 0.12], watervalve: [0.24, 0.14], gasvalve: [0.24, 0.14], fusebox: [0.42, 0.12],
  lounger: [0.7, 1.8], gardensofa: [1.7, 0.8], gardentable: [1.6, 0.9], parasol: [2.4, 2.4], tree: [1.4, 1.4], bush: [0.8, 0.8], hedge: [2, 0.45], flowerbed: [1.6, 0.6], bbq: [0.6, 0.6], gasgrill: [1.3, 0.55], firepit: [0.75, 0.75], hottub: [2, 2], pool: [5, 3], trampoline: [3, 3], swing: [2.6, 1.6], sandbox: [1.4, 1.4],
  shed: [2.2, 1.8], greenhouse: [2, 2.4], mower: [0.45, 0.62], bin: [0.55, 0.65], mailbox: [0.36, 0.24], evcharger: [0.26, 0.2], car: [1.8, 4.2], suv: [1.92, 4.6], smallcar: [1.65, 3.6], motorbike: [0.8, 2.1], bike: [0.5, 1.7], cargobike: [0.85, 2.5],
  model: [1, 1],
};
export const LAMPS = ["lamp", "pendant", "floorlamp", "tablelamp"];
export const SOFT = new Set(["rug", "roundrug", "lamp", "pendant", "tablelamp", "hood", "picture", "speaker", "soundbar", "console", "projector", "router", "camera", "coffeemachine", "microwave", "pizzaoven", "vacuum", "sensor", "plug", "aircon", "parasol", "watervalve", "gasvalve", "fusebox"]); // må stå oven på eller over andet
// Små ting stiller sig oven på det, der står under dem
const TOP = { table: 0.745, roundtable: 0.74, coffee: 0.395, roundcoffee: 0.42, desk: 0.73, counter: 0.895, sinkunit: 0.895, island: 0.91, sideboard: 0.69, dresser: 0.84, nightstand: 0.5, tv: 0.43, cubeshelf: 0.81, washer: 0.875, dryer: 0.875, dishwasher: 0.875, sink: 0.835, workbench: 0.88, bench: 0.46, gardentable: 0.73, winerack: 1, stove: 0.885 };
const SMALL = new Set(["tablelamp", "speaker", "soundbar", "console", "projector", "router", "camera", "coffeemachine", "microwave", "pizzaoven", "cactus", "printer", "computer"]), HANG = { sensor: 1.05, plug: 0.22, camera: 1.1, watervalve: 0.4, gasvalve: 0.4, fusebox: 1.3 };
// Hvor man lukker for vand, gas og strøm, og den fare, de hører til
export const SHUTOFFS = { watervalve: "moisture", gasvalve: "gas", fusebox: "" };
const over = (o, it) => { const [w, d] = footprint(o); return Math.abs(o.x - it.x) <= w / 2 && Math.abs(o.y - it.y) <= d / 2; };
export const restY = (floor, it) => it.z ?? ((HANG[it.kind] === undefined || it.kind === "camera") && SMALL.has(it.kind) ? Math.max(0, ...floor.items.filter((o) => o !== it && !o.model && TOP[o.kind] && over(o, it)).map((o) => TOP[o.kind])) || HANG[it.kind] || 0 : HANG[it.kind] || 0);
// En ledig bordplade i rummet til en lille ting
export const surface = (floor, r, kind) => SMALL.has(kind) && floor.items.filter((o) => TOP[o.kind] && !o.model && o.kind !== "stove" && roomAt(floor, o.x, o.y) === r).flatMap((o) => { const [w, d] = footprint(o), h = w >= d; return [0.32, -0.32, 0].map((f) => ({ x: r2(o.x + (h ? f * w : 0)), y: r2(o.y + (h ? 0 : f * d)), rot: o.rot || 0 })); }).find((p) => !floor.items.some((q) => SMALL.has(q.kind) && Math.hypot(q.x - p.x, q.y - p.y) < 0.35));
export const footprint = (it) => {
  const [w, d] = SIZE[it.kind] || [0.4, 0.4];
  const W = it.w || w, D = it.d || d;
  return (it.rot || 0) % 180 ? [D, W] : [W, D];
};

// Finder plads i et rum uden at stå oven i andre ting eller foran en dør
export function placer(floor, r) {
  const soft0 = floor.items.filter((i) => SOFT.has(i.kind) && !["rug", "roundrug"].includes(i.kind) && roomAt(floor, i.x, i.y) === r); // to ens små ting må ikke hænge samme sted
  const placed = floor.items.filter((i) => !SOFT.has(i.kind) && roomAt(floor, i.x, i.y) === r).map((i) => { const [w, d] = footprint(i); return { x: i.x, y: i.y, w, d }; });
  const clear = (x, y, w, d, soft) => {
    if (x - w / 2 < r.x || x + w / 2 > r.x + r.w || y - d / 2 < r.y || y + d / 2 > r.y + r.d) return false;
    if (r.cut && ![[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([a, b]) => inRoom(r, x + (a * w) / 2, y + (b * d) / 2))) return false;
    for (const o of floor.openings) {
      if (o.type === "window") continue;
      const hw = o.dir === "h" ? o.w / 2 : 0.75, hd = o.dir === "h" ? 0.75 : o.w / 2;
      if (Math.abs(o.x - x) < hw + w / 2 && Math.abs(o.y - y) < hd + d / 2) return false;
    }
    return soft || !placed.some((p) => Math.abs(p.x - x) < (p.w + w) / 2 && Math.abs(p.y - y) < (p.d + d) / 2);
  };
  const put = (kind, x, y, rot = 0, extra = {}, soft = false) => {
    const [w, d] = footprint({ kind, rot, ...extra });
    if (!clear(x, y, w, d, soft)) return null;
    if (!soft && SOFT.has(kind) && soft0.some((i) => Math.hypot(i.x - x, i.y - y) < 0.4)) return null;
    const it = { id: uid("t"), kind, x: r2(x), y: r2(y), rot, ...extra };
    floor.items.push(it);
    if (SOFT.has(kind) && !["rug", "roundrug"].includes(kind)) soft0.push(it); else if (!soft) placed.push({ x, y, w, d });
    return it;
  };
  const M = 0.1;
  // langs væggene: prøv alle fire sider og nogle forskydninger, tag den første, der er plads til
  const wall = (kind, prefer = [0, 180, 90, 270], extra = {}, at = [0.5, 0.2, 0.8, 0, 1]) => {
    for (const rot of prefer) for (const f of at) {
      const [w, d] = footprint({ kind, rot, ...extra });
      const fx = r.x + M + w / 2 + (r.w - 2 * M - w) * f, fy = r.y + M + d / 2 + (r.d - 2 * M - d) * f;
      const pos = { 0: [fx, r.y + M + d / 2], 180: [fx, r.y + r.d - M - d / 2], 90: [r.x + M + w / 2, fy], 270: [r.x + r.w - M - w / 2, fy] }[rot];
      const it = put(kind, ...pos, rot, extra);
      if (it) return it;
    }
    return null;
  };
  return { put, wall };
}
const BARE = { lights: [], windows: [], doors: [], things: [] };
export function furnish(floor, r, src = BARE) {
  const { put, wall } = placer(floor, r);
  const cx = r.x + r.w / 2, cy = r.y + r.d / 2;
  const media = src.things.filter((t) => t.kind === "tv" || t.kind === "speaker");
  const tv = src.things.find((t) => t.kind === "tv");
  switch (r.kind) {
    case "kitchen":
      wall("counter", [0, 90, 270, 180], { w: Math.min(3, Math.max(1.4, Math.max(r.w, r.d) * 0.6)) }, [0, 1, 0.5]);
      wall("fridge", [0, 90, 270, 180], {}, [1, 0, 0.8]);
      if (r.w * r.d > 11) dining(put, cx, cy + 0.4);
      break;
    case "living": {
      const wide = r.w >= r.d;
      const t = wall("tv", wide ? [270, 90] : [0, 180], tv ? { entity: tv.entity } : {});
      if (t) {
        const [dx, dy] = { 0: [0, 1], 180: [0, -1], 90: [1, 0], 270: [-1, 0] }[t.rot];
        const far = Math.min(3, (dx ? r.w : r.d) - 1.1);
        put("rug", t.x + dx * far * 0.6, t.y + dy * far * 0.6, dx ? 90 : 0, {}, true);
        put("sofa", t.x + dx * far, t.y + dy * far, (t.rot + 180) % 360);
        put("coffee", t.x + dx * far * 0.62, t.y + dy * far * 0.62, dx ? 90 : 0);
      }
      if (r.w * r.d > 20) dining(put, wide ? r.x + 1.4 : cx, wide ? cy : r.y + r.d - 1.4);
      wall("shelf"); corner(put, r, "palm");
      break;
    }
    case "bed": { const b = wall("bed"); if (b) for (const q of [-1, 1]) { const a = (b.rot * Math.PI) / 180, X = q * 1.14, Z = -0.82; put("nightstand", b.x + X * Math.cos(a) + Z * Math.sin(a), b.y - X * Math.sin(a) + Z * Math.cos(a), b.rot); } } wall("wardrobe", [180, 90, 270, 0]); corner(put, r, "plant"); break;
    case "kid": wall("single", [0, 90, 270, 180], {}, [0, 1, 0.5]); wall("desk", [180, 270, 90, 0]); put("rug", cx, cy, 0, { w: 1.5, d: 1.2 }, true); wall("shelf"); break;
    case "office": { const d = wall("desk"); if (d) { const v = { 0: [0, 0.65], 180: [0, -0.65], 90: [0.65, 0], 270: [-0.65, 0] }[d.rot]; put("officechair", d.x + v[0], d.y + v[1], (d.rot + 180) % 360); } wall("cubeshelf", [180, 90, 270, 0]); corner(put, r, "plant"); break; }
    case "bath": wall("toilet", undefined, {}, [0.15, 0.85, 0.5]); wall("sink"); wall("shower", undefined, {}, [0, 1]); break;
    case "hall": wall("dresser", undefined, { w: 0.9, d: 0.35 }); break;
    case "outdoor": put("gardentable", cx, cy); put("lounger", r.x + r.w - 0.9, cy); corner(put, r, "plant"); break;
    default: wall("dresser"); corner(put, r, "plant");
  }
  const n = src.lights.length;
  src.lights.slice(0, 6).forEach((e, i) => {
    const f = (i + 1) / (n + 1);
    put("lamp", r.w >= r.d ? r.x + r.w * f : cx, r.w >= r.d ? cy : r.y + r.d * f, 0, { entity: e }, true);
  });
  for (const t of src.things) {
    if (t.kind === "tv" && r.kind === "living" && t === tv) continue;
    if (media.includes(t) && t.kind === "tv") wall("tv", undefined, { w: 1, entity: t.entity });
    else { const top = surface(floor, r, t.kind); if (top) floor.items.push({ id: uid("t"), kind: t.kind, ...top, entity: t.entity }); else wall(t.kind, undefined, { entity: t.entity }, [1, 0, 0.7, 0.35]); }
  }
}
function dining(put, x, y) {
  if (!put("table", x, y)) return;
  for (const [dx, dy, rot] of [[-0.4, -0.68, 0], [0.4, -0.68, 0], [-0.4, 0.68, 180], [0.4, 0.68, 180]]) put("chair", x + dx, y + dy, rot, {}, true);
}
function corner(put, r, kind) {
  for (const [x, y] of [[r.x + r.w - 0.4, r.y + r.d - 0.4], [r.x + 0.4, r.y + r.d - 0.4], [r.x + r.w - 0.4, r.y + 0.4], [r.x + 0.4, r.y + 0.4]]) if (put(kind, x, y)) return;
}

/* ---------- Årstid og højtid ---------- */
export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
}
export function seasonFor(date) {
  const m = date.getMonth() + 1, d = date.getDate();
  if ((m === 12 && d === 31) || (m === 1 && d === 1)) return "newyear";
  if (m === 12) return "christmas";
  if (m === 10 && d >= 24) return "halloween";
  const days = Math.round((new Date(date.getFullYear(), m - 1, d) - easter(date.getFullYear())) / 864e5); // hele dage, så klokken er ligegyldig
  if (days >= -7 && days <= 1) return "easter";
  return "none";
}

// Sætter én enhed ind i et rum. Står der allerede et TV eller et vindue uden enhed, får det den.
export function placeDevice(floor, r, kind, entity) {
  if (kind === "door" || kind === "window") {
    const mine = (o) => (o.dir === "h" ? (Math.abs(o.y - r.y) < 0.1 || Math.abs(o.y - r.y - r.d) < 0.1) && o.x > r.x && o.x < r.x + r.w : (Math.abs(o.x - r.x) < 0.1 || Math.abs(o.x - r.x - r.w) < 0.1) && o.y > r.y && o.y < r.y + r.d);
    const ext = wallLines(floor).filter((w) => w.ext), free = floor.openings.find((o) => o.type === kind && !o.entity && mine(o) && ext.some((w) => onWall(w, o)));
    if (free) { free.entity = entity; return free; }
    const n = floor.openings.length;
    openingsFor(floor, r, { doors: kind === "door" ? [entity] : [], windows: kind === "window" ? [entity] : [] }, false);
    return floor.openings[n] || null;
  }
  const free = floor.items.find((i) => (i.kind === kind || (kind === "lamp" && LAMPS.includes(i.kind))) && !i.entity && roomAt(floor, i.x, i.y) === r);
  if (free) { free.entity = entity; return free; }
  const { wall } = placer(floor, r);
  const top = surface(floor, r, kind); if (top) { const it = { id: uid("t"), kind, ...top, entity }; floor.items.push(it); return it; }
  if (kind !== "lamp") { const it = wall(kind, undefined, { entity }, [1, 0, 0.7, 0.35, 0.5]); if (it) return it; }
  // lamper fordeles, så de ikke hænger oven i hinanden
  const same = floor.items.filter((i) => roomAt(floor, i.x, i.y) === r && i.kind === "lamp"), wide = r.w >= r.d; let best = null;
  for (const f of [0.5, 0.25, 0.75, 0.38, 0.62, 0.15, 0.85]) { const x = wide ? r.x + r.w * f : r.x + r.w / 2, y = wide ? r.y + r.d / 2 : r.y + r.d * f, d = Math.min(9, ...same.map((i) => Math.hypot(i.x - x, i.y - y))); if (!best || d > best.d + 0.05) best = { d, x, y }; }
  const it = { id: uid("t"), kind, x: r2(best.x), y: r2(best.y), rot: 0, entity };
  floor.items.push(it);
  return it;
}

// Pladser lige inden for hoveddøren, hvor dem, der er hjemme, kan stå
export function doorSpots(floor, n) {
  const ext = wallLines(floor).filter((w) => w.ext), doors = floor.openings.filter((o) => o.type === "door").map((o) => ({ o, w: ext.find((w) => onWall(w, o)) })).filter((d) => d.w);
  const inner = ({ o, w }) => (o.dir === "h" ? [o.x, o.y - w.ext * 0.75] : [o.x - w.ext * 0.75, o.y]), rank = (d) => { const r = roomAt(floor, ...inner(d)); return r?.kind === "hall" ? 0 : r && !r.outdoor ? 1 : 2; };
  const d = doors.sort((a, b) => rank(a) - rank(b))[0], r = d ? roomAt(floor, ...inner(d)) : floor.rooms.find((q) => q.kind === "hall") || floor.rooms.find((q) => !q.outdoor); if (!r) return [];
  const [cx, cy] = d ? inner(d) : [r.x + r.w / 2, r.y + r.d / 2], h = !d || d.o.dir === "h", lim = (v, a, b) => Math.min(Math.max(v, a + 0.3), b - 0.3);
  return Array.from({ length: n }, (_, i) => { const s = (i % 4) * 0.46 - (Math.min(n, 4) - 1) * 0.23, b = Math.floor(i / 4) * 0.5; return { x: r2(lim(cx + (h ? s : -(d?.w.ext || 1) * b), r.x, r.x + r.w)), y: r2(lim(cy + (h ? -(d?.w.ext || 1) * b : s), r.y, r.y + r.d)) }; });
}

/* ---------- Ret mål ---------- */
// Alt mellem a og b får længden len, og alt efter b flytter med. Så passer naborummene stadig sammen
export function stretch(floor, axis, a, b, len) {
  const L = b - a, by = len - L; if (!(L > 0.01) || !(len > 0.1) || Math.abs(by) < 0.001) return; const p = axis === "x" ? "x" : "y", s = axis === "x" ? "w" : "d", map = (v) => (v <= a ? v : v >= b ? v + by : a + ((v - a) * len) / L), n = (v) => +v.toFixed(3);
  for (const r of floor.rooms) { const c = cutBox(r), lo = map(r[p]), hi = map(r[p] + r[s]); if (c) r.cut[s] = n(map(c[p] + c[s]) - map(c[p])); r[p] = n(lo); r[s] = n(hi - lo); }
  for (const o of [...floor.openings, ...floor.items]) o[p] = n(map(o[p]));
}
// Hele huset får nye ydre mål. Møbler og døre beholder deres størrelse, men flytter med
export function resize(plan, w, d) {
  const B = plan.floors.filter((f) => f.rooms.length).map(bounds); if (!B.length) return; const x0 = Math.min(...B.map((b) => b.x0)), y0 = Math.min(...B.map((b) => b.y0)), kx = w / (Math.max(...B.map((b) => b.x1)) - x0), ky = d / (Math.max(...B.map((b) => b.y1)) - y0); if (!(kx > 0) || !(ky > 0) || !Number.isFinite(kx * ky)) return; const n = (v) => +v.toFixed(3);
  for (const f of plan.floors) {
    for (const r of f.rooms) { r.x = n(x0 + (r.x - x0) * kx); r.y = n(y0 + (r.y - y0) * ky); r.w = n(r.w * kx); r.d = n(r.d * ky); if (r.cut) { r.cut.w = n(r.cut.w * kx); r.cut.d = n(r.cut.d * ky); } }
    for (const o of [...f.openings, ...f.items]) { o.x = n(x0 + (o.x - x0) * kx); o.y = n(y0 + (o.y - y0) * ky); }
    if (f.photo) { const P = f.photo; P.x = n(x0 + (P.x - x0) * kx); P.y = n(y0 + (P.y - y0) * ky); P.ratio = (P.ratio * ky) / kx; P.w = n(P.w * kx); }
  }
}
export const outer = (plan) => { const B = plan.floors.filter((f) => f.rooms.length).map(bounds); return B.length ? { w: Math.max(...B.map((b) => b.x1)) - Math.min(...B.map((b) => b.x0)), d: Math.max(...B.map((b) => b.y1)) - Math.min(...B.map((b) => b.y0)) } : null; };
