// Gør robotstøvsugerens kort til rum. Ren regnekode, der kører i browseren
import { snapEdges } from "./detect.js";
const CELL = 0.1, near = (a, b, d = 10) => Math.abs(a[0] - b[0]) < d && Math.abs(a[1] - b[1]) < d && Math.abs(a[2] - b[2]) < d;
const WALLS = [[93, 109, 126], [100, 196, 254]], PATH = [147, 194, 238];
// De farver, Roborocks kort bruger til rum 1-16. De bruges kun til navne
export const COLORS = [[240, 178, 122], [133, 193, 233], [217, 136, 128], [52, 152, 219], [205, 97, 85], [243, 156, 18], [88, 214, 141], [245, 176, 65], [252, 212, 81], [72, 201, 176], [84, 153, 199], [133, 193, 233], [245, 176, 65], [82, 190, 128], [72, 201, 176], [165, 105, 189]];
// Kort fra andre programmer fortæller selv, hvor mange punkter der går på en meter
export function pixelsPerMeter(attributes, roborock) {
  const c = attributes?.calibration_points, m = (p) => [+p.map?.x, +p.map?.y, +p.vacuum?.x, +p.vacuum?.y];
  if (Array.isArray(c)) for (let i = 1; i < c.length; i++) { const a = m(c[0]), b = m(c[i]), px = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.hypot(b[2] - a[2], b[3] - a[3]); if (px > 1 && v > 0) { const k = v > 50 ? v / 1000 : v, r = px / k; if (r > 4 && r < 800) return r; } }
  return roborock ? 80 : null;
}
export function readMap(rgba, w, h, ppm) {
  const s = ppm * CELL, W = Math.floor(w / s), H = Math.floor(h / s), n = W * H; if (W < 10 || H < 10 || n > 4e6) return null;
  const at = (i) => { const x = Math.min(w - 1, Math.floor(((i % W) + 0.5) * s)), y = Math.min(h - 1, Math.floor((((i / W) | 0) + 0.5) * s)), p = (y * w + x) * 4; return rgba[p + 3] < 100 ? null : [rgba[p], rgba[p + 1], rgba[p + 2]]; };
  const px = Array.from({ length: n }, (_, i) => at(i)), key = (c) => (c ? `${c[0] >> 2},${c[1] >> 2},${c[2] >> 2}` : ""), rim = new Map(), count = new Map();
  for (let i = 0; i < n; i++) { const k = key(px[i]), x = i % W; count.set(k, (count.get(k) || 0) + 1); if (x === 0 || x === W - 1 || i < W || i >= n - W) rim.set(k, (rim.get(k) || 0) + 1); }
  const out = [...rim].sort((a, b) => b[1] - a[1])[0][0], cells = new Map(); for (let i = 0; i < n; i++) { const k = key(px[i]); if (k && k !== out) (cells.get(k) || cells.set(k, []).get(k)).push(i); }
  // gulv fylder i bredden. Vægge, rute og skrift er tynde streger
  const kinds = [], label = new Int16Array(n).fill(0); // 0 uden for, -1 væg, -2 ukendt oven på gulvet, ellers rum
  for (const [, L] of cells) for (const i of L) label[i] = -2;
  for (const [k, L] of [...cells].sort((a, b) => b[1].length - a[1].length)) {
    const c = px[L[0]]; if (WALLS.some((q) => near(q, c))) { for (const i of L) label[i] = -1; continue; } if (near(PATH, c, 6) || L.length * CELL * CELL < 0.8) continue;
    const thick = L.filter((i) => [1, -1, W, -W].every((d) => key(px[i + d]) === k || (px[i + d] && near(PATH, px[i + d], 6)))).length; if (thick < L.length * 0.3) continue; kinds.push({ c }); for (const i of L) label[i] = kinds.length;
  }
  if (!kinds.length) return null;
  const step = [1, -1, W, -W], ok = (i, d) => i + d >= 0 && i + d < n && !((d === 1 && i % W === W - 1) || (d === -1 && i % W === 0));
  let front = []; for (let i = 0; i < n; i++) if (label[i] > 0) front.push(i); // rute og robot er tegnet oven på gulvet
  for (let r = 0; r < 5; r++) { const next = []; for (const i of front) for (const d of step) if (ok(i, d) && label[i + d] === -2) { label[i + d] = label[i]; next.push(i + d); } front = next; }
  // robotten kigger ud gennem ruder og døre. Kun det gulv, den har kørt på, er med
  const road = [], drove = (i) => { const X = (i % W) * s, Y = ((i / W) | 0) * s; for (let y = 0; y < s; y += 2) for (let x = 0; x < s; x += 2) { const p = (Math.min(h - 1, Math.floor(Y + y)) * w + Math.min(w - 1, Math.floor(X + x))) * 4; if (near(PATH, [rgba[p], rgba[p + 1], rgba[p + 2]], 6)) return true; } return false; }; for (let i = 0; i < n; i++) if (label[i] !== 0 && drove(i)) road.push(i); // ruten er en tynd streg, så alle punkter ses efter
  if (road.length * CELL * CELL > 0.6) { const seen = new Uint8Array(n); let f = road; for (const i of f) seen[i] = 1; for (let r = 0; r < 5; r++) { const next = []; for (const i of f) for (const d of step) if (ok(i, d) && !seen[i + d] && label[i + d] !== 0 && label[i + d] !== -1) { seen[i + d] = 1; next.push(i + d); } f = next; } for (let i = 0; i < n; i++) if (label[i] > 0 && !seen[i]) label[i] = 0; }
  const turn = skew(label, W, H), M = turn ? rotate(label, W, H, turn) : { label, W, H, back: (x, y) => [x, y], to: (x, y) => [x, y] }, used = new Uint8Array(M.W * M.H), rooms = [];
  for (let k = 1; k <= kinds.length; k++) {
    const mask = fill(M.label, M.W, M.H, k); let part = 0;
    while (part < 8 && rooms.length < 40) { const b = biggest(mask, used, M.W, M.H); if (!b || b.gain * CELL * CELL < (part ? 1.4 : 1) || b.x1 - b.x0 < 8 || b.y1 - b.y0 < 8) break; for (let y = b.y0; y < b.y1; y++) for (let x = b.x0; x < b.x1; x++) used[y * M.W + x] = 1; rooms.push({ x0: b.x0 * CELL, x1: b.x1 * CELL, y0: b.y0 * CELL, y1: b.y1 * CELL, k, part: part++ }); }
  }
  if (!rooms.length) return null; snapEdges(rooms, 0.35);
  // robotten er hvid. Står den i ladestationen, er det dens plads
  let sx = 0, sy = 0, m = 0; for (let i = 0; i < n; i++) if (px[i] && px[i].every((v) => v > 248)) { sx += (i % W) + 0.5; sy += ((i / W) | 0) + 0.5; m++; } const q = m * CELL * CELL > 0.03 && m * CELL * CELL < 0.6 ? M.to(sx / m, sy / m) : null;
  return { rooms: rooms.filter((r) => r.x1 - r.x0 > 0.6 && r.y1 - r.y0 > 0.6), robot: q && { x: q[0] * CELL, y: q[1] * CELL }, colors: kinds.map((q2) => q2.c), turn, w: w / ppm, h: h / ppm };
}
// Huller i gulvet er møbler, som robotten kører udenom
function fill(label, W, H, k) {
  const n = W * H, seen = new Uint8Array(n), st = []; const go = (i) => { if (!seen[i] && label[i] !== k) { seen[i] = 1; st.push(i); } };
  for (let x = 0; x < W; x++) { go(x); go(n - 1 - x); } for (let y = 0; y < H; y++) { go(y * W); go(y * W + W - 1); }
  while (st.length) { const i = st.pop(), x = i % W; if (x) go(i - 1); if (x < W - 1) go(i + 1); if (i >= W) go(i - W); if (i < n - W) go(i + W); } const m = new Uint8Array(n); for (let i = 0; i < n; i++) m[i] = !seen[i] ? 1 : label[i] === -1 ? 2 : 0; return m; // 2: væg eller møbel. Det tæller hverken for eller imod
}
// Det rektangel, der rammer mest gulv og mindst af alt andet
function biggest(mask, used, W, H) {
  let x0 = W, x1 = 0, y0 = H, y1 = 0; for (let i = 0; i < mask.length; i++) if (mask[i] === 1 && !used[i]) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < x0) return null;
  const w = x1 - x0 + 1, sum = new Float32Array(w); let best = null;
  for (let a = y0; a <= y1; a++) { sum.fill(0); for (let b = a; b <= y1; b++) { let run = 0, from = 0; for (let x = 0; x < w; x++) { const i = b * W + x + x0; sum[x] += used[i] ? -2.5 : mask[i] === 1 ? 1 : mask[i] ? -0.25 : -2.4; if (run <= 0) { run = 0; from = x; } run += sum[x]; if (!best || run > best.gain) best = { gain: run, x0: from + x0, x1: x + x0 + 1, y0: a, y1: b + 1 }; } } } return best;
}
// Hvor skævt huset ligger på kortet, i grader
function skew(label, W, H) {
  const edge = []; for (let i = W; i < W * H - W; i++) if (label[i] > 0 && (label[i + 1] <= 0 || label[i - 1] <= 0 || label[i + W] <= 0 || label[i - W] <= 0)) edge.push([i % W, (i / W) | 0]); const D = Math.ceil(Math.hypot(W, H)); let best = 0, top = 0;
  const score = (deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), X = new Uint32Array(2 * D + 2), Y = new Uint32Array(2 * D + 2); for (const [x, y] of edge) { X[Math.round(x * c + y * s) + D]++; Y[Math.round(y * c - x * s) + D]++; } let t = 0; for (let i = 0; i < X.length; i++) t += X[i] ** 2 + Y[i] ** 2; return t; };
  const flat = score(0); for (let d = -44; d <= 44; d += 2) { const v = score(d); if (v > top) { top = v; best = d; } } return Math.abs(best) > 3 && top > flat * 1.35 ? best : 0;
}
function rotate(label, W, H, deg) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), w = Math.ceil(Math.abs(W * c) + Math.abs(H * s)), h = Math.ceil(Math.abs(W * s) + Math.abs(H * c)), L = new Int16Array(w * h), back = (x, y) => [(x - w / 2) * c - (y - h / 2) * s + W / 2, (x - w / 2) * s + (y - h / 2) * c + H / 2], to = (x, y) => [(x - W / 2) * c + (y - H / 2) * s + w / 2, -(x - W / 2) * s + (y - H / 2) * c + h / 2];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [p, q] = back(x + 0.5, y + 0.5); if (p >= 0 && q >= 0 && p < W && q < H) L[y * w + x] = label[(q | 0) * W + (p | 0)]; } return { label: L, W: w, H: h, back, to };
}
// Navne fra robottens egen app, når farverne passer entydigt
export function namesFor(colors, rooms) {
  const ids = Object.keys(rooms || {}).map(Number).filter((i) => i >= 1 && i <= 16 && rooms[i]), hit = colors.map((c) => ids.filter((i) => near(COLORS[i - 1], c, 8))); return hit.length === ids.length && hit.every((L) => L.length === 1) ? hit.map((L) => String(rooms[L[0]])) : colors.map(() => null);
}
export function mapsOf(hass, vacuum) { // billeder og kameraer, der ligner robottens kort
  const E = hass.entities || {}, d = E[vacuum]?.device_id, name = vacuum.split(".")[1], good = (e) => /map|kort|karte|floor/.test(e.toLowerCase());
  return Object.keys(hass.states).filter((e) => /^(image|camera)\./.test(e) && hass.states[e].attributes.entity_picture && ((d && E[e]?.device_id === d) || hass.states[e].attributes.calibration_points || (e.includes(name) && good(e)))).sort((a, b) => good(b) - good(a) || a.localeCompare(b));
}
// Etagen: rum med navne, åbninger i samme rum og robotten i sin ladestation
export function floorFrom(m, { names = [], areas = [], t = (k) => k, vacuum = null, docked = false }, P) {
  const x0 = Math.min(...m.rooms.map((r) => r.x0)), y0 = Math.min(...m.rooms.map((r) => r.y0)), g = (v) => +v.toFixed(2); let no = 0;
  const f = { rooms: m.rooms.map((r) => { const own = r.part === 0 && names[r.k - 1], area = own && areas.find((a) => a.name.toLowerCase() === own.toLowerCase()), name = own || `${t("room")} ${++no}`; return { id: P.uid("r"), name, kind: P.roomKind(name).kind, x: g(r.x0 - x0), y: g(r.y0 - y0), w: g(r.x1 - r.x0), d: g(r.y1 - r.y0), ...(area && { area: area.area_id }) }; }), openings: [], items: [] };
  f.rooms.forEach((a, i) => f.rooms.forEach((b, j) => { // samme gulv, delt i to: der er ingen væg imellem
    if (j <= i || m.rooms[i].k !== m.rooms[j].k) return; const V = Math.abs(a.x + a.w - b.x) < 0.06 ? b.x : Math.abs(b.x + b.w - a.x) < 0.06 ? a.x : null, H = Math.abs(a.y + a.d - b.y) < 0.06 ? b.y : Math.abs(b.y + b.d - a.y) < 0.06 ? a.y : null;
    const on = (p, s) => { const lo = Math.max(a[p], b[p]), hi = Math.min(a[p] + a[s], b[p] + b[s]); return hi - lo > 0.7 ? [g((lo + hi) / 2), g(hi - lo - 0.16)] : null; }, q = V != null && on("y", "d"), z = H != null && on("x", "w");
    if (q) f.openings.push({ id: P.uid("o"), type: "opening", dir: "v", x: V, y: q[0], w: q[1] }); else if (z) f.openings.push({ id: P.uid("o"), type: "opening", dir: "h", x: z[0], y: H, w: z[1] });
  }));
  const own = f.openings.slice(); P.connect(f);
  f.openings = f.openings.filter((o) => own.includes(o) || !own.some((q) => q.dir === o.dir && Math.abs(q.dir === "h" ? q.y - o.y : q.x - o.x) < 0.1 && Math.abs(q.dir === "h" ? q.x - o.x : q.y - o.y) < (q.w + o.w) / 2));
  if (vacuum && m.robot && docked) { const x = m.robot.x - x0, y = m.robot.y - y0, far = (r) => Math.hypot(Math.max(r.x - x, 0, x - r.x - r.w), Math.max(r.y - y, 0, y - r.y - r.d)), r = [...f.rooms].sort((a, b) => far(a) - far(b))[0], c = (v, a, l) => g(Math.max(a + 0.2, Math.min(a + l - 0.2, v))); if (far(r) < 1.5) f.items.push({ id: P.uid("t"), kind: "vacuum", x: c(x, r.x, r.w), y: c(y, r.y, r.d), rot: 0, entity: vacuum, turn: (360 - m.turn) % 360 }); }
  return { ...f, x0, y0 };
}
