// Naborum deler væg: kanter tæt på hinanden samles på én linje
export function snapEdges(out, near) {
  for (const [a, b] of [["x0", "x1"], ["y0", "y1"]]) {
    const e = out.flatMap((r) => [[r, a], [r, b]]).sort((p, s) => p[0][p[1]] - s[0][s[1]]); let i = 0;
    while (i < e.length) { let j = i + 1; const s = e[i][0][e[i][1]]; while (j < e.length && e[j][0][e[j][1]] - s < near) j++; const m = e.slice(i, j).reduce((t, [r, k]) => t + r[k], 0) / (j - i); for (const [r, k] of e.slice(i, j)) r[k] = Math.round(m * 20) / 20; i = j; }
  }
  return out;
}
// Finder rum på et billede af en plantegning. Ren regnekode, der kører i browseren: billedet sendes ingen steder hen.
// gray: lysstyrke 0-255 pr. pixel, ppm: pixels pr. meter
export function findRooms(gray, w, h, ppm) {
  const n = w * h, hist = new Float64Array(256);
  for (let i = 0; i < n; i++) hist[gray[i]]++;
  let sum = 0, sb = 0, nb = 0, best = -1, th = 128; // Otsu: den bedste grænse mellem streg og papir
  for (let i = 0; i < 256; i++) sum += i * hist[i];
  for (let i = 0; i < 256; i++) { nb += hist[i]; if (!nb || nb === n) continue; sb += i * hist[i]; const d = sb / nb - (sum - sb) / (n - nb), v = nb * (n - nb) * d * d; if (v > best) { best = v; th = i; } }
  let ink = 0; for (let i = 0; i <= 80; i++) ink += hist[i];
  if (th > 80 && ink > n * 0.025 && ink < n * 0.35) th = 80; // sorte vægge: så er farvede møbler ikke vægge
  let dark = 0; for (let i = 0; i <= th; i++) dark += hist[i];
  const inv = dark > n / 2, wall = new Uint8Array(n); // hvide streger på mørkt papir vendes om
  for (let i = 0; i < n; i++) wall[i] = gray[i] <= th !== inv ? 1 : 0;
  // små klatter er tekst og møbler, ikke vægge
  const stack = new Int32Array(n), seen = new Uint8Array(n);
  for (let s = 0; s < n; s++) {
    if (!wall[s] || seen[s]) continue;
    let top = 0, k = 0, x0 = w, x1 = 0, y0 = h, y1 = 0; const part = []; stack[top++] = s; seen[s] = 1;
    while (top) { const p = stack[--top], x = p % w, y = (p / w) | 0; part.push(p); k++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const q = Y * w + X; if (wall[q] && !seen[q]) { seen[q] = 1; stack[top++] = q; } } }
    if (Math.max(x1 - x0, y1 - y0) < ppm * 0.9) for (const p of part) wall[p] = 0;
  }
  // afstand til nærmeste væg
  const d = new Float32Array(n), D = Math.SQRT2, INF = 1e6;
  for (let i = 0; i < n; i++) d[i] = wall[i] ? 0 : INF;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; let v = d[i]; if (x) v = Math.min(v, d[i - 1] + 1); if (y) { v = Math.min(v, d[i - w] + 1); if (x) v = Math.min(v, d[i - w - 1] + D); if (x < w - 1) v = Math.min(v, d[i - w + 1] + D); } d[i] = v; }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; let v = d[i]; if (x < w - 1) v = Math.min(v, d[i + 1] + 1); if (y < h - 1) { v = Math.min(v, d[i + w] + 1); if (x < w - 1) v = Math.min(v, d[i + w + 1] + D); if (x) v = Math.min(v, d[i + w - 1] + D); } d[i] = v; }
  // midten af hvert rum er længere fra en væg, end en døråbning er bred, så døre skiller rummene ad
  const lab = new Int32Array(n), q = new Int32Array(n), min = ppm * 0.53; let head = 0, tail = 0, c = 0; const outside = new Set();
  for (let s = 0; s < n; s++) {
    if (lab[s] || d[s] < min) continue;
    c++; let top = 0; stack[top++] = s; lab[s] = c;
    while (top) { const p = stack[--top], x = p % w, y = (p / w) | 0; q[tail++] = p; if (!x || !y || x === w - 1 || y === h - 1) outside.add(c);
      for (const [o, ok] of [[-1, x > 0], [1, x < w - 1], [-w, y > 0], [w, y < h - 1]]) if (ok && !lab[p + o] && d[p + o] >= min) { lab[p + o] = c; stack[top++] = p + o; } }
  }
  while (head < tail) { const p = q[head++], x = p % w, y = (p / w) | 0; for (const [o, ok] of [[-1, x > 0], [1, x < w - 1], [-w, y > 0], [w, y < h - 1]]) if (ok && !lab[p + o] && !wall[p + o]) { lab[p + o] = lab[p]; q[tail++] = p + o; } }
  const X = Array.from({ length: c + 1 }, () => new Uint32Array(w)), Y = Array.from({ length: c + 1 }, () => new Uint32Array(h)), A = new Float64Array(c + 1);
  for (let i = 0; i < n; i++) { const l = lab[i]; if (l) { X[l][i % w]++; Y[l][(i / w) | 0]++; A[l]++; } }
  const edge = (H, a, f) => { let s = 0; for (let i = 0; i < H.length; i++) { s += H[i]; if (s >= a * f) return i; } return H.length - 1; };
  const out = [];
  for (let l = 1; l <= c; l++) {
    if (outside.has(l) || A[l] < ppm * ppm * 1.2) continue;
    const r = { x0: edge(X[l], A[l], 0.012) / ppm, x1: (edge(X[l], A[l], 0.988) + 1) / ppm, y0: edge(Y[l], A[l], 0.012) / ppm, y1: (edge(Y[l], A[l], 0.988) + 1) / ppm };
    if (r.x1 - r.x0 > 0.8 && r.y1 - r.y0 > 0.8) out.push(r);
  }
  snapEdges(out, 0.4);
  // et "rum", der mest består af andre rum, er bare husets omrids
  const over = (r, q) => Math.max(0, Math.min(r.x1, q.x1) - Math.max(r.x0, q.x0)) * Math.max(0, Math.min(r.y1, q.y1) - Math.max(r.y0, q.y0)), size = (r) => (r.x1 - r.x0) * (r.y1 - r.y0);
  return out.filter((r) => r.x1 - r.x0 > 0.7 && r.y1 - r.y0 > 0.7 && out.reduce((a, q) => a + (q !== r && size(q) < size(r) ? over(r, q) : 0), 0) < size(r) * 0.6).map((r) => ({ x: r.x0, y: r.y0, w: +(r.x1 - r.x0).toFixed(2), d: +(r.y1 - r.y0).toFixed(2) })).sort((p, s) => p.y - s.y || p.x - s.x);
}
