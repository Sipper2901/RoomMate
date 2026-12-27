// Gør AI'ens svar til en rigtig etage. AI'en rammer sjældent helt præcist, så alt rettes ind her og kan flyttes bagefter
import { uid, roomKind, connect, stretch, nearestWall, placeOnWall, footprint, roomAt, SIZE, SOFT } from "./plan.js";
import { snapEdges } from "./detect.js";
export const readers = (hass) => Object.keys(hass.states).filter((e) => e.startsWith("ai_task.") && ((hass.states[e].attributes.supported_features || 0) & 3) === 3);
const num = (v) => { const n = typeof v === "string" ? parseFloat(v.replace(",", ".")) : v; return Number.isFinite(n) ? n : null; }, mid = (l) => l.sort((a, b) => a - b)[l.length >> 1];
export function fromAI(data, photo, t = (k) => k) {
  const box = (o) => { const [a, b, c, d] = ["x0", "x1", "y0", "y1"].map((k) => num(o[k])); return [a, b, c, d].some((v) => v === null) ? null : { x0: Math.max(0, Math.min(a, b)), x1: Math.min(1000, Math.max(a, b)), y0: Math.max(0, Math.min(c, d)), y1: Math.min(1000, Math.max(c, d)) }; };
  const raw = data.rooms.map((r) => ({ r, b: box(r) })).filter(({ b }) => b && b.x1 - b.x0 > 15 && b.y1 - b.y0 > 15).slice(0, 60); if (!raw.length) return null;
  // står der mål på tegningen, bruges de til at finde den rigtige størrelse
  const f = [], ok = (v) => v !== null && v > 0.5 && v < 40;
  for (const { r, b } of raw) { const w = num(r.width_m), d = num(r.depth_m), a = num(r.area_m2), W = ((b.x1 - b.x0) / 1000) * photo.w, D = ((b.y1 - b.y0) / 1000) * photo.w * photo.ratio; if (ok(w)) f.push(w / W); if (ok(d)) f.push(d / D); if (!ok(w) && !ok(d) && a !== null && a > 1 && a < 400) f.push(Math.sqrt(a / (W * D))); }
  const k = f.length ? mid(f) : 1, w = photo.w * (k > 0.05 && k < 20 ? k : 1), sx = w / 1000, sy = (w * photo.ratio) / 1000, X = (v) => photo.x + v * sx, Y = (v) => photo.y + v * sy;
  const rs = snapEdges(raw.map(({ r, b }) => ({ r, x0: b.x0 * sx, x1: b.x1 * sx, y0: b.y0 * sy, y1: b.y1 * sy })), 0.35).filter((q) => q.x1 - q.x0 > 0.4 && q.y1 - q.y0 > 0.4);
  const floor = { rooms: rs.map((q, i) => { const name = String(q.r.name || "").replace(/\s+/g, " ").trim().slice(0, 60) || `${t("room")} ${i + 1}`, out = q.r.outdoor === true, kind = out ? "outdoor" : roomKind(name).kind; return { id: uid("r"), name, kind, x: +(photo.x + q.x0).toFixed(2), y: +(photo.y + q.y0).toFixed(2), w: +(q.x1 - q.x0).toFixed(2), d: +(q.y1 - q.y0).toFixed(2), ...((out || kind === "outdoor") && { outdoor: true }) }; }), openings: [], items: [] };
  if (!floor.rooms.length) return null;
  for (const [key, type, wide] of [["doors", "door", 0.85], ["openings", "opening", 1.3], ["windows", "window", 1.2]]) for (const o of data[key]) {
    const x = num(o.x), y = num(o.y); if (x === null || y === null) continue; const n = nearestWall(floor, X(x), Y(y), 0.7); if (!n || (type === "window" && !n.w.ext)) continue;
    const p = placeOnWall(n, wide); if (floor.openings.some((q) => q.dir === p.dir && Math.hypot(q.x - p.x, q.y - p.y) < (q.w + p.w) / 2)) continue; floor.openings.push({ id: uid("o"), type, ...p });
  }
  if (!floor.openings.some((o) => o.type !== "window")) connect(floor);
  for (const o of data.furniture) {
    const b = box(o), S = SIZE[o.kind]; if (!b || !S || o.kind === "model") continue; const cx = X((b.x0 + b.x1) / 2), cy = Y((b.y0 + b.y1) / 2), r = roomAt(floor, cx, cy); if (!r) continue;
    const rot = { up: 0, left: 90, down: 180, right: 270 }[o.back] ?? 0, turn = rot % 180 !== 0, bw = (b.x1 - b.x0) * sx, bd = (b.y1 - b.y0) * sy, fit = (v, s) => +Math.min(s * 1.6, Math.max(s * 0.6, v || s)).toFixed(2), it = { id: uid("t"), kind: o.kind, x: cx, y: cy, rot, w: fit(turn ? bd : bw, S[0]), d: fit(turn ? bw : bd, S[1]) };
    const [fw, fd] = footprint(it), c = (v, a, l, s) => +(s + 0.12 > l ? a + l / 2 : Math.min(a + l - s / 2 - 0.06, Math.max(a + s / 2 + 0.06, v))).toFixed(2); it.x = c(cx, r.x, r.w, fw); it.y = c(cy, r.y, r.d, fd);
    if (!SOFT.has(it.kind) && floor.items.some((q) => q.kind === it.kind && Math.hypot(q.x - it.x, q.y - it.y) < 0.25)) continue; floor.items.push(it); if (floor.items.length >= 200) break;
  }
  return { ...floor, w: +w.toFixed(2), scaled: f.length > 0 };
}

// Uden en tegning ligger rummene på et tænkt ark, der er 20 x 20 meter
export const PAPER = { x: 0, y: 0, w: 20, ratio: 1 };
// Mål, man selv har skrevet, gælder over AI'ens skøn. Resten af huset følger med
export function sized(f, shots) {
  const num = (v) => { const n = parseFloat(String(v).replace(",", ".")); return n >= 0.5 && n <= 40 ? n : null; };
  for (const s of shots) { const n = s.name.trim().toLowerCase(), r = n && f.rooms.find((q) => q.name.toLowerCase() === n); if (!r) continue; const w = num(s.w), d = num(s.d); if (w) stretch(f, "x", r.x, r.x + r.w, w); if (d) stretch(f, "y", r.y, r.y + r.d, d); }
}
