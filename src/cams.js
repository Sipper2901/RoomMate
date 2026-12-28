// Hvad et kamera kan se: vinkel og rækkevidde, og synet stopper ved den første væg.
import { wallPieces, nearestWall, slants, inRoom } from "./plan.js";
export const FOV = 110, RANGE = 6;

export function sight(floor, it, open = () => false) {
  const fov = Math.min(360, Math.max(10, it.fov || FOV)), R = it.range || RANGE, aim = ((it.rot || 0) * Math.PI) / 180;
  let ox = it.x, oy = it.y; // på en væg står kameraet på den side, det kigger mod
  const n = nearestWall(floor, ox, oy, 0.17); if (n) { const s = n.w.o === "h" ? Math.sign(Math.cos(aim) || 1) : Math.sign(Math.sin(aim) || 1), side = Math.abs(n.w.o === "h" ? Math.cos(aim) : Math.sin(aim)) < 0.05 ? Math.sign((n.w.o === "h" ? oy : ox) - n.w.c) || 1 : s; if (n.w.o === "h") oy = n.w.c + side * 0.09; else ox = n.w.c + side * 0.09; }
  const S = wallPieces(floor).map((p) => (p.o === "h" ? [p.a, p.c, p.b, p.c] : [p.c, p.a, p.c, p.b]));
  for (const w of slants(floor)) S.push([w.x1, w.y1, w.x2, w.y2]);
  for (const o of floor.openings) if (o.type === "door" && o.entity && !open(o)) S.push(o.dir === "h" ? [o.x - o.w / 2, o.y, o.x + o.w / 2, o.y] : [o.x, o.y - o.w / 2, o.x, o.y + o.w / 2]); // en dør med sensor lukker for synet, til den åbnes
  const half = (fov * Math.PI) / 360, rel = (a) => Math.atan2(Math.sin(a - aim), Math.cos(a - aim)), A = [];
  for (let i = 0, k = Math.ceil(fov / 3); i <= k; i++) A.push(-half + (2 * half * i) / k);
  for (const [x1, y1, x2, y2] of S) for (const [x, y] of [[x1, y1], [x2, y2]]) { const a = rel(Math.atan2(x - ox, y - oy)); for (const e of [-0.0008, 0.0008]) if (Math.abs(a + e) < half) A.push(a + e); }
  A.sort((a, b) => a - b);
  const P = A.map((a) => {
    const dx = Math.sin(aim + a), dy = Math.cos(aim + a); let t = R;
    for (const [x1, y1, x2, y2] of S) { const ex = x2 - x1, ey = y2 - y1, q = dx * ey - dy * ex; if (Math.abs(q) < 1e-9) continue; const u = ((x1 - ox) * ey - (y1 - oy) * ex) / q, v = ((x1 - ox) * dy - (y1 - oy) * dx) / q; if (u > 0.001 && u < t && v >= 0 && v <= 1) t = u; }
    return [+(ox + dx * t).toFixed(3), +(oy + dy * t).toFixed(3)];
  });
  return fov >= 360 ? P.slice(0, -1) : [[+ox.toFixed(3), +oy.toFixed(3)], ...P];
}
export const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
// Hvor stor en del af et rum mindst ét kamera kan se, fra 0 til 1
export function covered(room, polys) {
  if (!polys.length) return 0; const nx = Math.max(6, Math.round(room.w * 5)), ny = Math.max(6, Math.round(room.d * 5)); let n = 0, all = 0;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = room.x + (room.w * (i + 0.5)) / nx, y = room.y + (room.d * (j + 0.5)) / ny; if (!inRoom(room, x, y)) continue; all++; if (polys.some((p) => inside(p, x, y))) n++; }
  return all ? n / all : 0;
}
