// Alt, der læser fra Home Assistant: hvilke enheder hører til hvilket område, og hvad er tændt.
export const dom = (e) => (e || "").split(".")[0];
export const OFFLINE = ["unavailable", "unknown"];
const SHOW = ["light", "switch", "fan", "cover", "climate", "media_player", "vacuum", "lock", "humidifier", "binary_sensor", "sensor"];
const BIN = ["door", "window", "garage_door", "opening", "motion", "occupancy", "presence", "smoke", "moisture", "gas", "carbon_monoxide"];
const SEN = ["temperature", "humidity", "carbon_dioxide", "power", "pm25", "illuminance"];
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
export const nameOf = (hass, e) => (hass.states[e]?.attributes.friendly_name || hass.entities?.[e]?.name || e).trim();

export function areaInfo(hass, id) {
  const list = areaIndex(hass)[id] || [], S = hass.states, seen = new Set(), info = { lights: [], windows: [], doors: [], things: [] };
  for (const e of list) {
    const d = dom(e), a = S[e].attributes, nm = `${nameOf(hass, e)} ${e}`.toLowerCase(), dev = hass.entities[e]?.device_id || e;
    if (d === "light") { if (!a.is_hue_group && !Array.isArray(a.entity_id)) info.lights.push(e); continue; }
    if (d === "binary_sensor") { if (a.device_class === "window") info.windows.push(e); else if (OPENING.includes(a.device_class)) info.doors.push(e); continue; }
    if (seen.has(dev)) continue;
    let kind = null;
    if (d === "media_player") kind = a.device_class === "tv" || /\btv\b|fjernsyn|projektor|projector/.test(nm) ? "tv" : "speaker";
    else if (d === "vacuum") kind = "vacuum";
    else if (d === "climate") kind = "radiator";
    else if (d === "switch" || d === "sensor") kind = /opvaske|dishwasher/.test(nm) ? "dishwasher" : /vaskemaskine|tørretumbler|washer|dryer/.test(nm) ? "washer" : /3d.?print|prusa|bambu|printer/.test(nm) ? "printer3d" : null;
    if (!kind || info.things.some((t) => t.kind === kind && ["tv", "vacuum", "dishwasher", "washer", "printer3d"].includes(kind))) continue;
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
export const isOpen = (hass, e) => { const s = hass.states[e]?.state; return s === "on" || s === "open" || s === "opening" || s === "unlocked"; };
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
