// Robottens rigtige sted, når den fortæller det. Ellers køres der bare rundt i det rum, den siger, den er i
import { roomAt } from "./plan.js";
const n2 = (p) => { const a = Array.isArray(p) ? p : p && [p.x, p.y]; return a && a.length >= 2 && a.every((v, i) => i > 1 || Number.isFinite(+v)) ? [+a[0], +a[1]] : null; };
// Kort fra Xiaomi, Dreame, Valetudo og andre ligger som oplysninger på robotten, et kamera eller et billede
export function fromAttributes(a) {
  const at = n2(a.vacuum_position || a.robot_position || a.vacuum || a.robot); if (!at) return null; const raw = a.path?.path || a.path?.points || a.path, L = Array.isArray(raw) ? (Array.isArray(raw[0]) && typeof raw[0][0] === "object" ? raw.flat() : raw) : [];
  return { at, dock: n2(a.charger || a.charger_position || a.dock), path: L.map(n2).filter(Boolean) };
}
const mate = (hass, e, ok) => { const d = hass.entities?.[e]?.device_id; return d ? Object.keys(hass.entities).filter((x) => x !== e && hass.entities[x].device_id === d && hass.states[x] && ok(x)) : []; };
export function mapOf(hass, e) {
  const own = fromAttributes(hass.states[e]?.attributes || {}); if (own) return own;
  const name = e.split(".")[1], L = [...mate(hass, e, (x) => /^(camera|image|sensor)\./.test(x)), ...Object.keys(hass.states).filter((x) => /^(camera|image)\./.test(x) && x.includes(name))];
  for (const x of L) { const q = fromAttributes(hass.states[x].attributes); if (q) return q; } return null;
}
export const asks = (hass, e) => (hass.entities?.[e]?.platform === "roborock" && hass.services?.roborock?.get_vacuum_current_position ? "roborock" : null);
export async function askPosition(hass, e) { const r = await hass.callWS({ type: "call_service", domain: "roborock", service: "get_vacuum_current_position", target: { entity_id: e }, return_response: true }); return n2(r?.response?.[e]); }
export const HOME = { roborock: [25500, 25500] }; // Roborocks kort begynder altid ved ladestationen
// Det rum, robotten selv siger, den er i
export function roomSaid(hass, e, floor) {
  const s = mate(hass, e, (x) => x.startsWith("sensor.") && (hass.entities[x].translation_key === "current_room" || /current_room|nuvaerende_rum|aktuelt_rum/.test(x)))[0], v = s && hass.states[s].state.trim().toLowerCase(); if (!v || ["unknown", "unavailable", "none"].includes(v)) return null;
  const same = (n) => n && (n.toLowerCase() === v), near = (n) => n && (n.toLowerCase().includes(v) || v.includes(n.toLowerCase())), names = (r) => [r.name, hass.areas?.[r.area]?.name];
  return floor.rooms.find((r) => names(r).some(same)) || floor.rooms.find((r) => names(r).some(near)) || null;
}
// Fra robottens kort til huset: ladestationen er tingens plads, og kortet drejes, så ruten ligger inde i rummene
export function place(floor, it, dock, pts) {
  const k = pts.concat([dock]).some((p) => Math.abs(p[0]) > 200 || Math.abs(p[1]) > 200) ? 0.001 : 1;
  const at = (deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return ([x, y]) => { const u = (x - dock[0]) * k, v = -(y - dock[1]) * k; return [it.x + u * c - v * s, it.y + u * s + v * c]; }; };
  if (Number.isFinite(it.turn)) return at(it.turn);
  let best = null; for (const d of [0, 90, 180, 270]) { const f = at(d); let hit = 0; for (const p of pts) { const [x, y] = f(p); if (roomAt(floor, x, y)) hit++; } if (!best || hit > best.hit + pts.length * 0.02) best = { hit, f }; } return best.f;
}
