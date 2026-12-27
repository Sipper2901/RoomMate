// Regner ud, hvor telefonen peger hen på gulvet. Ren regnekode uden skærm, så den kan testes
const R = Math.PI / 180;
// Kameraets retning ud fra telefonens tre vinkler: retning med uret og grader nedad
export function pointing({ alpha, beta, gamma }) {
  const a = alpha * R, b = beta * R, g = gamma * R, x = -(Math.cos(a) * Math.sin(g) + Math.cos(g) * Math.sin(a) * Math.sin(b)), y = -(Math.sin(a) * Math.sin(g) - Math.cos(a) * Math.cos(g) * Math.sin(b)), z = -(Math.cos(b) * Math.cos(g));
  return { turn: Math.atan2(x, y) / R, down: Math.asin(Math.max(-1, Math.min(1, -z))) / R };
}
// Gennemsnit af de seneste retninger, også hen over nord
export function steady(L) { const s = L.reduce((t, p) => [t[0] + Math.sin(p.turn * R), t[1] + Math.cos(p.turn * R), t[2] + p.down], [0, 0, 0]); return { turn: Math.atan2(s[0], s[1]) / R, down: s[2] / L.length }; }
export const STANDARD = { turn: 0, tall: 1.4 };
// Der sigtes på et sted, man kender. Så er både retningen og telefonens højde kendt
export function calibrate(me, spot, p) {
  const dx = spot.x - me.x, dy = spot.y - me.y, L = Math.hypot(dx, dy), t = L * Math.tan(Math.max(0, p.down) * R);
  return { turn: Math.atan2(dx, -dy) / R - p.turn, tall: L > 0.7 && p.down > 5 ? Math.min(1.9, Math.max(0.9, t)) : STANDARD.tall };
}
// Stedet på gulvet, holdt inde i rummet
export function aimed(me, cal, p, r) {
  const a = (p.turn + cal.turn) * R, dx = Math.sin(a), dy = -Math.cos(a), far = (d, v, lo, hi) => (d > 1e-6 ? (hi - v) / d : d < -1e-6 ? (lo - v) / d : Infinity), e = 0.08, wall = Math.max(0, Math.min(far(dx, me.x, r.x + e, r.x + r.w - e), far(dy, me.y, r.y + e, r.y + r.d - e)));
  const L = p.down > 1 ? Math.min(wall, cal.tall / Math.tan(p.down * R)) : wall; return { x: +(me.x + dx * L).toFixed(2), y: +(me.y + dy * L).toFixed(2) };
}
// Steder, der er nemme at sigte på: døre og vinduer på væggene, og hjørnerne
export function marks(f, r) {
  const on = (o) => (o.dir === "h" ? (Math.abs(o.y - r.y) < 0.15 || Math.abs(o.y - r.y - r.d) < 0.15) && o.x > r.x && o.x < r.x + r.w : (Math.abs(o.x - r.x) < 0.15 || Math.abs(o.x - r.x - r.w) < 0.15) && o.y > r.y && o.y < r.y + r.d);
  return [...f.openings.filter(on).map((o) => ({ id: o.id, type: o.type, x: o.x, y: o.y })), ...[[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b], i) => ({ id: `c${i}`, type: "corner", x: r.x + a * r.w, y: r.y + b * r.d }))];
}
