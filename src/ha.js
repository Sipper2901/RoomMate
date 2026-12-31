// Alt, der læser fra Home Assistant: hvilke enheder hører til hvilket område, og hvad er tændt.
import { inRoom as within, middle } from "./plan.js";
export const dom = (e) => (e || "").split(".")[0];
export const OFFLINE = ["unavailable", "unknown"];
const SHOW = ["light", "switch", "fan", "cover", "climate", "media_player", "vacuum", "lock", "humidifier", "camera", "lawn_mower", "binary_sensor", "sensor"];
const BIN = ["door", "window", "garage_door", "opening", "motion", "occupancy", "presence", "smoke", "moisture", "gas", "carbon_monoxide", "heat", "safety"];
const SEN = ["temperature", "humidity", "carbon_dioxide", "power", "pm25", "illuminance"];
const DANGER = ["smoke", "moisture", "gas", "carbon_monoxide", "heat", "safety"];
export const OPENING = ["door", "window", "garage_door", "opening"];

let cache = {};
export function areaIndex(hass) {
  if (cache.e === hass.entities && cache.d === hass.devices && cache.n === Object.keys(hass.states).length) return cache.idx;
  const idx = {};
  for (const [id, reg] of Object.entries(hass.entities || {})) {
    const area = reg.area_id || hass.devices?.[reg.device_id]?.area_id, st = hass.states[id], d = dom(id);
    if (!area || !st || reg.hidden || reg.entity_category || !SHOW.includes(d)) continue;
    const dc = st.attributes.device_class;
    if (d === "binary_sensor" && !BIN.includes(dc)) continue;
    if (d === "sensor" && !SEN.includes(dc)) continue;
    (idx[area] ||= []).push(id);
  }
  const order = (e) => SHOW.indexOf(dom(e));
  for (const l of Object.values(idx)) l.sort((a, b) => order(a) - order(b));
  cache = { e: hass.entities, d: hass.devices, n: Object.keys(hass.states).length, idx };
  return idx;
}
export const nameOf = (hass, e) => String(hass.states[e]?.attributes.friendly_name || hass.entities?.[e]?.name || e).trim();

export function areaInfo(hass, id) {
  const list = areaIndex(hass)[id] || [], S = hass.states, seen = new Set(), info = { lights: [], windows: [], doors: [], things: [] };
  for (const e of list) {
    const d = dom(e), a = S[e].attributes, nm = `${nameOf(hass, e)} ${e}`.toLowerCase(), dev = hass.entities[e]?.device_id || e;
    if (d === "light") { if (!a.is_hue_group && !Array.isArray(a.entity_id)) info.lights.push(e); continue; }
    if (d === "binary_sensor") { if (a.device_class === "window") info.windows.push(e); else if (OPENING.includes(a.device_class)) info.doors.push(e); continue; }
    if (seen.has(dev)) continue;
    let kind = null;
    if (d === "media_player") kind = a.device_class === "tv" || /\btv\b|fjernsyn|projektor|projector/.test(nm) ? "tv" : /soundbar/.test(nm) ? "soundbar" : /playstation|xbox|\bps[45]\b/.test(nm) ? "console" : "speaker";
    else if (d === "vacuum") kind = "vacuum"; else if (d === "camera") kind = "camera"; else if (d === "lawn_mower") kind = "mower"; else if (d === "fan") kind = /luftrens|purifier/.test(nm) ? "airpurifier" : "fan";
    else if (d === "climate") kind = /varmepumpe|heat.?pump/.test(nm) ? "heatpump" : /klima|air.?con|\bac\b/.test(nm) ? "aircon" : "radiator";
    else if (d === "switch" || d === "sensor") kind = /opvaske|dishwasher/.test(nm) ? "dishwasher" : /tørretumbler|dryer/.test(nm) ? "dryer" : /vaskemaskine|washer/.test(nm) ? "washer" : /3d.?print|prusa|bambu|creality|(^|[^a-zæøå])ender([^a-zæøå]|$)/.test(nm) ? "printer3d" : /printer/.test(nm) ? "printer" : null;
    if (!kind || info.things.some((t) => t.kind === kind && ["tv", "vacuum", "mower", "dishwasher", "washer", "dryer", "printer", "printer3d"].includes(kind))) continue;
    seen.add(dev); info.things.push({ kind, entity: e });
  }
  if (!info.lights.length) { const g = list.find((e) => dom(e) === "light"); if (g) info.lights.push(g); }
  return info;
}

export function lightState(hass, e) {
  const s = hass.states[e];
  if (!s || s.state !== "on") return null;
  const b = s.attributes.brightness;
  return { rgb: s.attributes.rgb_color || [255, 190, 112], i: b == null ? 0.9 : 0.3 + (0.7 * b) / 255 };
}
export const isOpen = (hass, e) => { const s = hass.states[e]?.state; return s === "on" || s === "open" || s === "opening" || s === "closing" || s === "unlocked"; };
export const isActive = (hass, e) => { const s = hass.states[e]?.state; return !!s && !["off", "idle", "standby", "paused", "docked", "closed", ...OFFLINE].includes(s); };
export function roomTemp(hass, room) {
  if (!room.area) return null;
  const own = hass.areas?.[room.area]?.temperature_entity_id;
  const e = own || (areaIndex(hass)[room.area] || []).find((x) => dom(x) === "sensor" && hass.states[x].attributes.device_class === "temperature");
  const v = parseFloat(hass.states[e]?.state);
  if (!Number.isFinite(v)) return null;
  return { v, c: /F/.test(hass.states[e].attributes.unit_of_measurement || "") ? ((v - 32) * 5) / 9 : v };
}
// Aftensmaden fra MenuMate, hvis den er installeret
export function dinner(hass) {
  const e = Object.keys(hass.states).find((x) => x.startsWith("sensor.") && /menumate_(dagens_ret|today|tonight)/.test(x));
  const s = e && hass.states[e].state;
  return s && ![...OFFLINE, "", "none", "None"].includes(s) ? { e, s } : null;
}
export function environment(hass, plan, now = new Date()) {
  const sun = hass.states["sun.sun"], we = plan.weather || Object.keys(hass.states).find((e) => e.startsWith("weather.")), w = hass.states[we], c = w?.state || "";
  const h = now.getHours() + now.getMinutes() / 60;
  const cold = parseFloat(w?.attributes.temperature) <= (/F/.test(w?.attributes.temperature_unit || "") ? 32 : 0);
  return {
    elev: sun?.attributes.elevation ?? 45 * Math.sin(((h - 6) / 12) * Math.PI), az: sun?.attributes.azimuth ?? h * 15,
    fall: /snowy/.test(c) ? "snow" : /rain|pouring/.test(c) ? "rain" : null, snow: /snowy/.test(c) && (cold || !w?.attributes.temperature),
    dull: /cloudy|rain|pouring|fog|snowy|lightning/.test(c) && !/partly/.test(c) ? 1 : /partly/.test(c) ? 0.4 : 0,
  };
}
// 21,3° på dansk og 21.3° på engelsk
export const deg = (hass, v) => `${v.toLocaleString(hass.locale?.language || hass.language || "en", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°`;
const isF = (hass) => /F/.test(hass.config?.unit_system?.temperature || "");
export const heatScale = (hass) => (isF(hass) ? ["59°", "81°"] : ["15°", "27°"]);

// Enheder i rummenes områder, som endnu ikke er sat ind i huset
export function unplaced(hass, plan) {
  const used = new Set(plan.floors.flatMap((f) => [...f.items, ...f.openings]).map((o) => o.entity).filter(Boolean)), out = [], seen = new Set();
  plan.floors.forEach((f, fi) => f.rooms.forEach((r) => {
    if (!r.area || seen.has(r.area)) return; seen.add(r.area);
    const i = areaInfo(hass, r.area);
    for (const [kind, e] of [...i.lights.map((x) => ["lamp", x]), ...i.windows.map((x) => ["window", x]), ...i.doors.map((x) => ["door", x]), ...i.things.map((x) => [x.kind, x.entity])]) if (!used.has(e) && !(r.hide || []).includes(e)) out.push({ kind, entity: e, room: r, fi });
  }));
  return out;
}

const each = (plan) => plan.floors.flatMap((f) => f.rooms.map((r) => [f, r]));
const inRoom = (r, o) => within(r, o.x, o.y);
// Røg, vand og gas, og døre og vinduer, der har stået åbne længe
export function alarms(hass, plan, now) {
  const idx = areaIndex(hass), out = [], seen = new Set();
  for (const [f, r] of each(plan)) for (const e of [...(idx[r.area] || []), ...f.items.filter((i) => i.entity && inRoom(r, i)).map((i) => i.entity)]) {
    const s = hass.states[e]; if (dom(e) !== "binary_sensor" || s?.state !== "on" || !DANGER.includes(s.attributes.device_class) || seen.has(e + r.id)) continue;
    seen.add(e + r.id); out.push({ kind: "danger", dc: s.attributes.device_class, entity: e, room: r });
  }
  const min = plan.openMin ?? 15; if (min > 0) for (const f of plan.floors) for (const o of f.openings) if (o.entity && isOpen(hass, o.entity) && !seen.has(o.entity)) {
    const m = (now - new Date(hass.states[o.entity].last_changed)) / 60000; if (m >= min) { seen.add(o.entity); out.push({ kind: "open", entity: o.entity, opening: o.id, min: Math.round(m) }); }
  }
  return out;
}
export const people = (hass, plan) => (plan.people === false ? [] : Object.keys(hass.states).filter((e) => e.startsWith("person.")).sort().map((e, i) => ({ id: e, i, home: hass.states[e].state === "home", name: nameOf(hass, e).split(" ")[0] })).filter((p) => p.home));
export const powerSensors = (hass, plan) => { const idx = areaIndex(hass), L = new Set(); for (const [, r] of each(plan)) for (const e of idx[r.area] || []) if (dom(e) === "sensor" && hass.states[e].attributes.device_class === "power" && !r.hide?.includes(e)) L.add(e); return [...L]; };
// Forbrug lige nu, sat på den ting i rummet, som måleren hører til. Ellers midt i rummet
export function power(hass, plan) {
  const idx = areaIndex(hass), out = [], seen = new Set(), dev = (e) => hass.entities?.[e]?.device_id;
  for (const [f, r] of each(plan)) for (const e of idx[r.area] || []) {
    const s = hass.states[e]; if (dom(e) !== "sensor" || s.attributes.device_class !== "power" || seen.has(e) || r.hide?.includes(e)) continue;
    const v = parseFloat(s.state) * (/^k/i.test(s.attributes.unit_of_measurement || "") ? 1000 : /^M/.test(s.attributes.unit_of_measurement || "") ? 1e6 : /^m/.test(s.attributes.unit_of_measurement || "") ? 0.001 : 1); if (!Number.isFinite(v)) continue; seen.add(e);
    const it = f.items.find((i) => i.entity && (i.entity === e || (dev(e) && dev(i.entity) === dev(e)))), k = out.filter((p) => p.room === r && !p.item).length;
    out.push({ f, room: r, item: it, entity: e, w: v, x: it ? it.x : r.x + r.w * (0.3 + 0.2 * (k % 3)), y: it ? it.y : r.y + r.d * (0.35 + 0.2 * Math.floor(k / 3)), name: nameOf(hass, e) });
  }
  return out;
}
// Det, de andre Mate-apps har til i dag, sat på den ting i huset, det handler om. Uden en ting: på rummet, eller kun i listen
const LEVELS = ["now", "today", "running", "info"];
export function mates(hass, plan, rows) {
  const dev = (e) => hass.entities?.[e]?.device_id, area = (d, e) => hass.entities?.[e]?.area_id || hass.devices?.[d || dev(e)]?.area_id, all = plan.floors.flatMap((f) => f.items.map((i) => [f, i])), level = (r) => (LEVELS.includes(r.level) ? LEVELS.indexOf(r.level) : 9);
  return (rows || []).map((r) => {
    const E = r.entities || [], D = new Set([...(r.devices || []), ...E.map(dev)].filter(Boolean)), bin = r.app === "postmate" && r.id === "postmate:waste";
    const hit = all.find(([, i]) => i.entity && E.includes(i.entity)) || all.find(([, i]) => i.entity && D.has(dev(i.entity))) || all.find(([, i]) => bin && i.kind === "bin");
    if (hit) { const [f, i] = hit; return { ...r, f, item: i, room: f.rooms.find((q) => inRoom(q, i)), x: i.x, y: i.y }; }
    const A = new Set([r.area, ...[...D].map((d) => area(d)), ...E.map((e) => area(null, e))].filter(Boolean)), at = A.size && each(plan).find(([, q]) => A.has(q.area));
    return at ? { ...r, f: at[0], room: at[1], x: middle(at[1])[0], y: at[1].y + at[1].d * 0.3 } : { ...r };
  }).sort((a, b) => level(a) - level(b) || (Date.parse(a.when) || 9e15) - (Date.parse(b.when) || 9e15));
}
export const watts = (hass, w) => { const l = hass.locale?.language || hass.language || "en"; return Math.abs(w) >= 1000 ? `${(w / 1000).toLocaleString(l, { maximumFractionDigits: 1 })} kW` : `${Math.round(w).toLocaleString(l)} W`; };
// Ting, der skal ses til: lavt batteri og enheder, Home Assistant har mistet forbindelsen til
export const LOW = 20;
export function health(hass, plan) {
  const E = hass.entities || {}, D = hass.devices || {}, quiet = new Set(plan.quiet || []), by = new Map(), at = new Map(), rooms = new Map();
  for (const f of plan.floors) { for (const r of f.rooms) if (r.area && !rooms.has(r.area)) rooms.set(r.area, [f, r]); for (const o of [...f.items, ...f.openings]) if (o.entity) { const k = E[o.entity]?.device_id || o.entity; if (!at.has(k)) at.set(k, { f, o }); } }
  for (const [e, reg] of Object.entries(E)) { const s = hass.states[e], k = reg.device_id || e; if (!s || reg.hidden) continue; if (!at.has(k) && !(reg.device_id && rooms.has(reg.area_id || D[k]?.area_id))) continue; if (!by.has(k)) by.set(k, []); by.get(k).push(e); }
  const out = [];
  for (const [k, L] of by) {
    if (D[k]?.entry_type === "service" || L.some((e) => quiet.has(e))) continue;
    const p = at.get(k), [f, r] = p ? [p.f, p.f.rooms.find((q) => inRoom(q, p.o))] : rooms.get(E[L[0]].area_id || D[k]?.area_id) || [...L].map((e) => rooms.get(E[e].area_id)).find(Boolean) || [], main = p?.o.entity && hass.states[p.o.entity] ? p.o.entity : L.find((e) => !E[e].entity_category) || L[0]; if (!f) continue;
    const spot = { f, room: r, x: p ? p.o.x : middle(r)[0], y: p ? p.o.y : r.y + r.d * 0.25, name: D[k]?.name_by_user || D[k]?.name || nameOf(hass, main) };
    if (L.every((e) => hass.states[e].state === "unavailable")) { out.push({ kind: "offline", entity: main, ...spot }); continue; }
    const bat = L.filter((e) => hass.states[e].attributes.device_class === "battery"), v = bat.filter((e) => dom(e) === "sensor").map((e) => [parseFloat(hass.states[e].state), e]).filter(([n]) => Number.isFinite(n)).sort((a, b) => a[0] - b[0])[0], flag = bat.find((e) => dom(e) === "binary_sensor" && hass.states[e].state === "on");
    if ((v && v[0] <= LOW) || (flag && !v)) out.push({ kind: "battery", v: v ? Math.round(v[0]) : null, entity: v ? v[1] : flag, ...spot });
  }
  return out.sort((a, b) => (a.kind === "offline") - (b.kind === "offline") || (a.v ?? 0) - (b.v ?? 0) || a.name.localeCompare(b.name));
}
// Det rum, hvor der lige er sket noget: bevægelse, en dør eller en lampe
export function stirred(a, b, plan) {
  const idx = areaIndex(b); let light = null;
  for (const f of plan.floors) for (const r of f.rooms) {
    const L = new Set([...(idx[r.area] || []), ...f.items.filter((i) => i.entity && inRoom(r, i)).map((i) => i.entity), ...f.openings.filter((o) => o.entity && inRoom({ x: r.x - 0.1, y: r.y - 0.1, w: r.w + 0.2, d: r.d + 0.2 }, o)).map((o) => o.entity)]);
    for (const e of L) { const p = a.states[e], q = b.states[e]; if (!p || !q || p.state === q.state || OFFLINE.includes(p.state) || OFFLINE.includes(q.state)) continue; const d = dom(e), dc = q.attributes.device_class; if (d === "binary_sensor" && q.state === "on" && ["motion", "occupancy", "presence", ...OPENING].includes(dc)) return { room: r, entity: e }; if (["light", "lock", "cover"].includes(d)) light ||= { room: r, entity: e }; }
  } return light;
}

// Godnat-tjekket: lys og TV, der er tændt, døre, der ikke er låst, og alt, der står åbent. house.py svarer det samme
export function night(hass, plan, lamps) {
  const S = hass.states, idx = areaIndex(hass), all = new Set(lamps), out = { lights: [], tv: [], locks: [], open: [] };
  for (const [, r] of each(plan)) for (const e of idx[r.area] || []) if (!r.hide?.includes(e)) all.add(e);
  for (const f of plan.floors) for (const o of [...f.items, ...f.openings]) if (o.entity && S[o.entity]) all.add(o.entity);
  for (const e of [...all].sort()) {
    const s = S[e], d = dom(e), dc = s.attributes.device_class;
    if (lamps.includes(e)) { if (s.state === "on") out.lights.push(e); } else if (d === "lock") { if (["unlocked", "open"].includes(s.state)) out.locks.push(e); } else if (d === "media_player") { if (dc === "tv" && ["on", "playing", "paused", "idle"].includes(s.state)) out.tv.push(e); } else if ((d === "binary_sensor" && OPENING.includes(dc) && s.state === "on") || (d === "cover" && ["garage", "gate", "door"].includes(dc) && ["open", "opening"].includes(s.state))) out.open.push(e);
  }
  return out;
}
