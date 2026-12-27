// En almindelig plantegning af huset som SVG, til at gemme, printe eller sende
import { bounds, wallPieces, footprint } from "./plan.js";
import { esc } from "./ui.js";
export function drawing(plan, name, lang) {
  const S = 80, M = 60, n1 = (v) => v.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }), out = []; let W = 0, y0 = M + 50; const up = 95; // plads til døre, der åbner ud
  for (const f of plan.floors) {
    if (!f.rooms.length) continue; const b = bounds(f), X = (v) => (M + (v - b.x0) * S).toFixed(1), Y = (v) => (y0 + up + (v - b.y0) * S).toFixed(1);
    W = Math.max(W, (b.x1 - b.x0) * S + 2 * M); out.push(`<text x="${M}" y="${y0 + 8}" font-size="24" font-weight="700">${esc(f.name)}</text>`);
    for (const r of f.rooms) out.push(`<rect x="${X(r.x)}" y="${Y(r.y)}" width="${r.w * S}" height="${r.d * S}" fill="${r.outdoor ? "#eef3e6" : "#fff"}" ${r.outdoor ? 'stroke="#8a9a78" stroke-dasharray="8 6" stroke-width="2"' : ""}/>`);
    for (const i of f.items) { const [w, d] = footprint(i); if (["lamp", "sensor", "plug", "vacuum"].includes(i.kind)) continue; out.push(`<rect x="${X(i.x - w / 2)}" y="${Y(i.y - d / 2)}" width="${w * S}" height="${d * S}" rx="5" fill="none" stroke="#b9b9b9" stroke-width="1.5"/>`); }
    for (const p of wallPieces(f)) { const h = p.o === "h", t = p.ext ? 14 : 9, L = (p.b - p.a) * S, thin = p.h < 1; const at = h ? `x="${X(p.a)}" y="${(+Y(p.c) - t / 2).toFixed(1)}" width="${L}" height="${t}"` : `x="${(+X(p.c) - t / 2).toFixed(1)}" y="${Y(p.a)}" width="${t}" height="${L}"`; out.push(`<rect ${at} fill="${thin ? "#fff" : "#222"}" ${thin ? 'stroke="#222" stroke-width="2"' : ""}/>`); }
    for (const o of f.openings) if (o.type === "door") { const h = o.dir === "h", w = o.w * S, a = o.w / 2; out.push(`<path d="${h ? `M${X(o.x - a)} ${Y(o.y)}V${Y(o.y - o.w)}A${w} ${w} 0 0 1 ${X(o.x + a)} ${Y(o.y)}` : `M${X(o.x)} ${Y(o.y + a)}H${X(o.x - o.w)}A${w} ${w} 0 0 1 ${X(o.x)} ${Y(o.y - a)}`}" fill="none" stroke="#222" stroke-width="2"/>`); }
    for (const r of f.rooms) { const x = X(r.x + r.w / 2), y = +Y(r.y + r.d / 2), fs = Math.max(11, Math.min(20, (r.w * S) / (r.name.length * 0.6 + 1))); const halo = 'text-anchor="middle" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round"'; out.push(`<text x="${x}" y="${y}" font-size="${fs}" font-weight="700" ${halo}>${esc(r.name)}</text><text x="${x}" y="${y + 19}" font-size="14" ${halo}>${n1(r.w * r.d)} m² (${n1(r.w)} × ${n1(r.d)})</text>`); }
    y0 += (b.y1 - b.y0) * S + up + 90;
  }
  W = Math.ceil(Math.max(W, 420)); const H = Math.ceil(y0 + 5);
  return { w: W, h: H, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Helvetica, Arial, sans-serif" fill="#222"><rect width="100%" height="100%" fill="#fff"/><text x="${M}" y="${M}" font-size="32" font-weight="700">${esc(name)}</text>${out.join("")}</svg>` };
}
