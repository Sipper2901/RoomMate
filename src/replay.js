// Dagen spillet af: henter det seneste døgn fra Home Assistants historik og kan svare på, hvordan alt stod på et tidspunkt
const RAD = Math.PI / 180;
export function sunAt(date, lat, lon) {
  const d = date / 864e5 - 10957.5, g = (357.529 + 0.98560028 * d) * RAD, L = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, e = 23.439 * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L)), H = ((18.697374558 + 24.06570982441908 * d) * 15 + lon) * RAD - ra, p = lat * RAD;
  return { elevation: Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H)) / RAD, azimuth: ((Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(p) - Math.sin(p) * Math.cos(H)) / RAD) + 360) % 360 };
}
export class Replay {
  constructor(hist, base, start, end, home) {
    Object.assign(this, { base, start, end, home, h: {} });
    for (const [e, l] of Object.entries(hist)) if (l.length) this.h[e] = l.map((x) => ({ t: (x.lc ?? x.lu) * 1000, u: x.lu * 1000, s: x.s, a: x.a })).sort((a, b) => a.u - b.u);
  }
  static async load(hass, ents, now = new Date()) {
    const start = new Date(now - 864e5), ask = (ids, extra) => (ids.length ? hass.callWS({ type: "history/history_during_period", start_time: start.toISOString(), end_time: now.toISOString(), entity_ids: ids, significant_changes_only: false, ...extra }) : {});
    const full = ents.filter((e) => /^(light|media_player|climate)\./.test(e)), rest = ents.filter((e) => !full.includes(e));
    const [a, b] = await Promise.all([ask(full, { minimal_response: false, no_attributes: false }), ask(rest, { minimal_response: true, no_attributes: true })]);
    return new Replay({ ...a, ...b }, hass.states, +start, +now, { lat: hass.config?.latitude ?? 55, lon: hass.config?.longitude ?? 10 });
  }
  one(e, ms) { // den seneste ændring før tidspunktet
    const l = this.h[e]; let lo = 0, hi = l.length - 1; if (l[0].u > ms) return null;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (l[m].u <= ms) lo = m; else hi = m - 1; } return l[lo];
  }
  at(ms) {
    const out = { ...this.base };
    for (const e of Object.keys(this.h)) {
      const x = this.one(e, ms), b = this.base[e]; if (!b) continue;
      out[e] = { ...b, state: x ? x.s : "unknown", attributes: x?.a && Object.keys(x.a).length ? { ...b.attributes, ...x.a } : b.attributes, last_changed: new Date(x ? x.t : ms).toISOString() };
    }
    out["sun.sun"] = { entity_id: "sun.sun", state: "", attributes: sunAt(new Date(ms), this.home.lat, this.home.lon) };
    return out;
  }
  // hvor meget lys der var tændt hen over døgnet, til farven bag tidslinjen
  activity(ids, n = 72) { const L = ids.filter((e) => this.h[e]); return Array.from({ length: n }, (_, i) => { const t = this.start + ((this.end - this.start) * (i + 0.5)) / n; return L.length ? L.filter((e) => this.one(e, t)?.s === "on").length / L.length : 0; }); }
}
