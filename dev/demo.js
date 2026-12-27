// Demohus med opfundne enheder. Bruges til prøvesiden og til skærmbilleder.
import "../src/view.js";
const L = (n, on, b = 200, rgb = [255, 188, 110]) => [on ? "on" : "off", { friendly_name: n, ...(on && { brightness: b, rgb_color: rgb }), supported_color_modes: ["brightness"] }];
const S = (n, v, dc, u) => [String(v), { friendly_name: n, device_class: dc, unit_of_measurement: u }];
const B = (n, on, dc) => [on ? "on" : "off", { friendly_name: n, device_class: dc }];
const A = {
  entre: ["Entré", "stue", { "light.entre": L("Entrélampe", false), "binary_sensor.hoveddoer": B("Hoveddør", false, "door"), "camera.entre": ["idle", { friendly_name: "Kamera i entréen" }], "sensor.entre_t": S("Temperatur", 19.4, "temperature", "°C") }],
  bad: ["Badeværelse", "stue", { "light.bad": L("Spejllys", false), "sensor.bad_t": S("Temperatur", 22.8, "temperature", "°C"), "sensor.bad_f": S("Fugt", 58, "humidity", "%") }],
  koekken: ["Køkken", "stue", { "light.koekken": L("Køkkenlampe", true, 220), "switch.opvask": ["on", { friendly_name: "Opvaskemaskine" }], "sensor.opvask_w": S("Opvaskemaskine, strøm", 1.86, "power", "kW"), "binary_sensor.vand": B("Vandføler ved vasken", false, "moisture"), "sensor.koekken_t": S("Temperatur", 21.6, "temperature", "°C") }],
  stue: ["Stue", "stue", { "light.spisebord": L("Lampe over spisebordet", true, 235), "light.gulvlampe": L("Gulvlampe", true, 130, [255, 158, 84]), "media_player.tv": ["playing", { friendly_name: "TV", device_class: "tv", media_title: "Filmaften", volume_level: 0.32 }], "sensor.tv_w": S("TV, strøm", 96, "power", "W"), "vacuum.robot": ["docked", { friendly_name: "Robotstøvsuger" }], "climate.stue": ["heat", { friendly_name: "Radiator", temperature: 21, current_temperature: 21.3 }], "binary_sensor.terrasse": B("Terrassedør", false, "door"), "binary_sensor.stuevindue": B("Stuevindue", false, "window"), "sensor.stue_t": S("Temperatur", 21.3, "temperature", "°C") }],
  terrasse: ["Terrasse", "stue", { "light.terrasse": L("Terrasselys", false), "camera.terrasse": ["recording", { friendly_name: "Kamera på terrassen" }] }],
  kontor: ["Kontor", "sal", { "light.kontor": L("Kontorlampe", false), "switch.printer": ["on", { friendly_name: "3D-printer" }], "sensor.printer_w": S("3D-printer, strøm", 142, "power", "W"), "sensor.kontor_t": S("Temperatur", 23.7, "temperature", "°C") }],
  repos: ["Repos", "sal", { "light.repos": L("Reposlampe", false) }],
  barn: ["Børneværelse", "sal", { "light.barn": L("Natlampe", true, 70, [255, 120, 150]), "sensor.barn_t": S("Temperatur", 20.4, "temperature", "°C") }],
  sove: ["Soveværelse", "sal", { "light.sove": L("Loftslampe", false), "cover.gardin": ["open", { friendly_name: "Rullegardin", device_class: "shade", current_position: 100 }], "binary_sensor.sovevindue": B("Soveværelsesvindue", true, "window"), "sensor.sove_t": S("Temperatur", 17.6, "temperature", "°C") }],
  bad2: ["Bad ovenpå", "sal", { "light.bad2": L("Badlampe", false), "sensor.bad2_t": S("Temperatur", 21.9, "temperature", "°C") }],
};
const R = (id, kind, x, y, w, d, o = {}) => ({ id, name: A[id][0], area: id, kind, x, y, w, d, ...o });
const O = (id, type, dir, x, y, w, entity) => ({ id, type, dir, x, y, w, ...(entity && { entity }) });
let n = 0; const I = (kind, x, y, rot = 0, o = {}) => ({ id: "i" + n++, kind, x, y, rot, ...o });
export const demoPlan = {
  v: 1, name: "Demohuset", season: "auto", north: 20, buttons: ["script.godnat", "scene.film"], floors: [
    { id: "f0", name: "Stueplan", rooms: [R("entre", "hall", 0, 0, 2.3, 3), R("bad", "bath", 2.3, 0, 2.2, 3), R("koekken", "kitchen", 4.5, 0, 3.7, 3.4, { floor: "tile" }), R("stue", "living", 0, 3, 8.2, 4.4), R("terrasse", "outdoor", 0, 7.4, 8.2, 2.5, { outdoor: true })].map((r) => (r.id === "koekken" ? { ...r, d: 3 } : r)),
      openings: [O("o1", "door", "h", 0.8, 0, 0.95, "binary_sensor.hoveddoer"), O("o2", "door", "v", 2.3, 2.2, 0.8), O("o3", "opening", "h", 1.2, 3, 1.3), O("o4", "opening", "h", 5.7, 3, 1.9), O("o5", "window", "h", 3.4, 0, 0.8), O("o6", "window", "h", 6.2, 0, 1.6), O("o7", "door", "h", 5.2, 7.4, 1.1, "binary_sensor.terrasse"), O("o8", "window", "h", 2.2, 7.4, 1.9, "binary_sensor.stuevindue"), O("o9", "window", "v", 0, 5.2, 1.5), O("o10", "window", "v", 8.2, 4.4, 1.3)],
      items: [I("lamp", 1.15, 1.5, 0, { entity: "light.entre" }), I("dresser", 1.99, 0.9, 270, { w: 1, d: 0.36, c: "#74492c" }), I("rug", 0.8, 0.9, 0, { w: 1, d: 0.7, c: "#4d6076" }), I("camera", 0.12, 0.12, 45, { entity: "camera.entre", fov: 100, range: 5 }), I("clothesrack", 0.3, 2.3, 90, { w: 0.9 }), I("lamp", 3.4, 1.5, 0, { entity: "light.bad" }), I("toilet", 4.2, 2.45, 270), I("sink", 3.4, 0.35, 0), I("shower", 2.85, 0.55), I("counter", 6.75, 0.41, 0, { w: 2.7, c: "#4c6350" }), I("fridge", 4.95, 0.42), I("coffeemachine", 7.75, 0.36), I("barstool", 5.95, 2.45, 180), I("barstool", 6.65, 2.45, 180), I("dishwasher", 7.79, 1.15, 270, { entity: "switch.opvask" }), I("island", 6.3, 1.75, 0, { w: 1.6, d: 0.7, c: "#4c6350" }), I("pendant", 6.3, 1.75, 0, { entity: "light.koekken" }),
        I("tv", 0.31, 6.1, 90, { entity: "media_player.tv" }), I("rug", 1.9, 6.05, 90, { w: 2.3, d: 1.6 }), I("sofa", 3.15, 6.05, 270, { c: "#5d6f7c" }), I("coffee", 1.85, 6.05, 90), I("loungechair", 1.75, 4.45, 0), I("sideboard", 4.35, 7.05, 180, { w: 1.1, c: "#74492c" }), I("tablelamp", 4.6, 7.05), I("speaker", 4.05, 7.05), I("camera", 8.05, 3.12, 315, { fov: 100, range: 8, planned: true }), I("floorlamp", 3.2, 4.7, 0, { entity: "light.gulvlampe" }), I("plant", 0.4, 7.0), I("shelf", 0.28, 3.95, 90, { w: 1.3 }),
        I("table", 6.3, 5.2, 0, { w: 1.9 }), I("chair", 5.8, 4.5), I("chair", 6.8, 4.5), I("chair", 5.8, 5.9, 180), I("chair", 6.8, 5.9, 180), I("pendant", 6.3, 5.2, 0, { entity: "light.spisebord", c: "#c79a4b" }), I("vacuum", 4.4, 3.35, 0, { entity: "vacuum.robot" }), I("radiator", 8.05, 5.6, 270, { entity: "climate.stue" }), I("palm", 7.8, 7.0, 0),
        I("gardensofa", 1.6, 7.95, 0), I("roundcoffee", 1.6, 8.9), I("camera", 0.15, 7.52, 40, { entity: "camera.terrasse", fov: 110, range: 8 }), I("flowerbed", 3.6, 9.65, 0, { w: 2 }), I("lounger", 6.1, 8.75, 180), I("lounger", 7.1, 8.75, 180), I("bbq", 0.45, 9.4), I("lamp", 4.2, 8.6, 0, { entity: "light.terrasse" }), I("plant", 7.85, 7.9)] },
    { id: "f1", name: "1. sal", rooms: [R("kontor", "office", 0, 0, 3, 3), R("repos", "hall", 3, 0, 2.2, 3), R("barn", "kid", 5.2, 0, 3, 3), R("sove", "bed", 0, 3, 5.2, 4.4), R("bad2", "bath", 5.2, 3, 3, 4.4)],
      openings: [O("p1", "door", "v", 3, 2.2, 0.85), O("p2", "door", "v", 5.2, 2.2, 0.85), O("p3", "door", "h", 4.4, 3, 0.85), O("p4", "door", "v", 5.2, 6.4, 0.8), O("p5", "window", "h", 1.5, 0, 1.4), O("p6", "window", "h", 6.7, 0, 1.4), O("p7", "window", "h", 2.4, 7.4, 2, "binary_sensor.sovevindue"), O("p8", "window", "v", 8.2, 5.2, 1)],
      items: [I("desk", 1.2, 0.46), I("officechair", 1.2, 1.15, 180), I("computer", 0.25, 1.2, 90), I("printer3d", 2.6, 0.42, 0, { entity: "switch.printer" }), I("shelf", 0.28, 2.1, 90, { w: 1.4 }), I("lamp", 1.5, 1.5, 0, { entity: "light.kontor" }), I("plant", 0.4, 0.4), I("stairs", 3.6, 1.35), I("lamp", 4.5, 1.4, 0, { entity: "light.repos" }), I("single", 7.6, 1.15), I("tipi", 6.0, 2.3, 180), I("toybox", 7.6, 2.72, 180), I("rug", 6.4, 1.3, 0, { w: 1.3, d: 1.1 }), I("lamp", 6.6, 1.5, 0, { entity: "light.barn" }), I("shelf", 5.75, 0.27, 0, { w: 0.8 }),
        I("bed", 1.2, 5.2, 90, { c: "#3f5a46" }), I("nightstand", 0.32, 4.1, 90), I("nightstand", 0.32, 6.3, 90), I("tablelamp", 0.32, 6.3), I("wardrobe", 2.0, 3.4, 0, { w: 2 }), I("rug", 2.7, 5.3, 90, { w: 1.9, d: 1.1 }), I("lamp", 2.6, 5.2, 0, { entity: "light.sove" }), I("armchair", 4.5, 6.7, 180), I("plant", 4.7, 5.0, 0, { w: 0.55 }), I("bathtub", 7.7, 5.6, 270, { w: 1.7 }), I("toilet", 6.0, 3.45), I("sink", 7.2, 3.35, 0, { w: 1.2 }), I("washer", 5.6, 4.6, 90), I("dryer", 5.6, 5.25, 90), I("lamp", 6.7, 5.0, 0, { entity: "light.bad2" })] }],
};
const EN = { Entré: "Hall", Badeværelse: "Bathroom", Køkken: "Kitchen", Stue: "Living room", Terrasse: "Terrace", Kontor: "Office", Repos: "Landing", Børneværelse: "Kids' room", Soveværelse: "Bedroom", "Bad ovenpå": "Upstairs bath", Stueplan: "Ground floor", "1. sal": "First floor", Demohuset: "Demo home",
  Entrélampe: "Hall light", Hoveddør: "Front door", Temperatur: "Temperature", Fugt: "Humidity", Spejllys: "Mirror light", Køkkenlampe: "Kitchen light", Opvaskemaskine: "Dishwasher", "Lampe over spisebordet": "Dining table light", Gulvlampe: "Floor lamp", Filmaften: "Movie night", Robotstøvsuger: "Robot vacuum", Radiator: "Radiator", Terrassedør: "Terrace door", Stuevindue: "Living room window", Terrasselys: "Terrace light", Kontorlampe: "Office light", "3D-printer": "3D printer", Reposlampe: "Landing light", Natlampe: "Night light", Loftslampe: "Ceiling light", Rullegardin: "Roller blind", Soveværelsesvindue: "Bedroom window", Badlampe: "Bathroom light", "Kylling i karry": "Chicken curry", Vejret: "Weather", "Kamera i entréen": "Hall camera", "Kamera på terrassen": "Terrace camera", Godnat: "Good night", "Vi går": "We're off", "3D-printer, strøm": "3D printer power", "Opvaskemaskine, strøm": "Dishwasher power", "TV, strøm": "TV power", "Vandføler ved vasken": "Leak sensor by the sink" };
const tr = (o) => JSON.parse(JSON.stringify(o), (k, v) => (["name", "friendly_name", "media_title", "state"].includes(k) && EN[v]) || v);
export const demoPlanFor = (lang) => (lang === "en" ? tr(demoPlan) : structuredClone(demoPlan));
const NAMES = { da: { docked: "I ladestationen", cleaning: "Gør rent", paused: "På pause", returning: "Kører hjem", open: "Åben", closed: "Lukket", recording: "Optager", idle: "Klar", playing: "Afspiller", heat: "Varme" }, en: { docked: "Docked", cleaning: "Cleaning", paused: "Paused", returning: "Returning", open: "Open", closed: "Closed", recording: "Recording", idle: "Idle", playing: "Playing", heat: "Heat" } };
// Et opfundet døgn: folk står op, tager på arbejde, laver mad og går i seng
function demoHistory(states) {
  return async ({ start_time, end_time, entity_ids }) => {
    const out = {}, a = +new Date(start_time), z = +new Date(end_time), on = { "light.koekken": [[6.5, 7.6], [17, 19.3]], "light.spisebord": [[6.8, 7.4], [18, 22]], "light.gulvlampe": [[19, 23.2]], "light.entre": [[6.4, 7.7], [16.4, 17]], "light.bad": [[6.6, 7.1], [22.4, 22.9]], "light.bad2": [[6.9, 7.3], [22.6, 23]], "light.barn": [[6.7, 7.2], [18.8, 20.5]], "light.sove": [[6.2, 6.7], [22.7, 23.4]], "light.kontor": [[8, 9.5], [20, 21.5]], "light.repos": [[6.4, 7.5], [22, 23.3]], "media_player.tv": [[19.5, 22.6]], "vacuum.robot": [[10, 11.2]], "binary_sensor.hoveddoer": [[7.6, 7.65], [16.4, 16.45]], "binary_sensor.terrasse": [[12, 12.6]], "binary_sensor.sovevindue": [[7, 8]], "person.ida": [[0, 7.65], [16.4, 24]], "person.karl": [[0, 7.65], [17.2, 24]] };
    for (const e of entity_ids) {
      const w = on[e], b = states[e]; if (!w) { out[e] = [{ s: b.state, a: b.attributes, lu: a / 1000 }]; continue; }
      const yes = /^media/.test(e) ? "playing" : /^vac/.test(e) ? "cleaning" : /^person/.test(e) ? "home" : "on", no = /^person/.test(e) ? "not_home" : /^vac/.test(e) ? "docked" : "off", at = (t) => { const d = new Date(t), h = d.getHours() + d.getMinutes() / 60; return w.some(([x, y]) => h >= x && h < y) ? yes : no; };
      const L = []; let last = null; for (let t = a; t < z; t += 12e4) { const s = at(t); if (s !== last) { last = s; L.push({ s, a: e.startsWith("light") && s === "on" ? { friendly_name: b.attributes.friendly_name, brightness: 210, rgb_color: [255, 188, 110] } : {}, lu: t / 1000 }); } } out[e] = L;
    }
    return out;
  };
}
export function demoHass(lang = "da") { const h = lang === "en" ? tr(base("en")) : base(lang); h.callWS = demoHistory(h.states); h.formatEntityState = (s) => NAMES[lang][s.state] ?? (s.attributes.unit_of_measurement ? `${Number(s.state).toLocaleString(lang)} ${s.attributes.unit_of_measurement}` : s.state); return h; }
function base(lang = "da") {
  const states = {}, entities = {}, areas = {}, floors = { stue: { floor_id: "stue", name: "Stueplan", level: 0 }, sal: { floor_id: "sal", name: "1. sal", level: 1 } };
  for (const [id, [name, floor_id, ents]] of Object.entries(A)) { areas[id] = { area_id: id, name, floor_id }; for (const [e, [state, attributes]] of Object.entries(ents)) { states[e] = { entity_id: e, state, attributes }; entities[e] = { entity_id: e, area_id: id }; } }
  states["sensor.koekken_menumate_dagens_ret"] = { state: "Kylling i karry", attributes: { friendly_name: "MenuMate Dagens ret" } };
  const link = { "switch.printer": "sensor.printer_w", "switch.opvask": "sensor.opvask_w", "media_player.tv": "sensor.tv_w" }; for (const [a, b] of Object.entries(link)) entities[a].device_id = entities[b].device_id = "d_" + a;
  states["sensor.terrasse_bat"] = { entity_id: "sensor.terrasse_bat", state: "9", attributes: { device_class: "battery", unit_of_measurement: "%", friendly_name: "Terrassedør" } }; entities["binary_sensor.terrasse"].device_id = "d_doer"; entities["sensor.terrasse_bat"] = { entity_id: "sensor.terrasse_bat", device_id: "d_doer", entity_category: "diagnostic" };
  states["person.ida"] = { state: "home", attributes: { friendly_name: "Ida" } }; states["person.karl"] = { state: "home", attributes: { friendly_name: "Karl" } };
  states["script.godnat"] = { state: "off", attributes: { friendly_name: "Godnat" } }; states["scene.film"] = { state: "unknown", attributes: { friendly_name: "Filmaften" } }; states["script.ud"] = { state: "off", attributes: { friendly_name: "Vi går" } };
  for (const s of Object.values(states)) s.last_changed ||= new Date(Date.now() - 3 * 36e5).toISOString();
  states["sun.sun"] = { state: "below_horizon", attributes: { elevation: -20, azimuth: 300 } }; states["weather.hjem"] = { state: "snowy", attributes: { temperature: -1, temperature_unit: "°C", friendly_name: "Vejret" } };
  return { demo: true, states, entities, areas, floors, devices: { d_doer: { name: "Terrassedør", area_id: "stue" } }, language: lang, locale: { language: lang }, user: { is_admin: true }, config: { latitude: 55.7, longitude: 11, country: "DK", unit_system: {}, components: ["history"] }, callWS: demoHistory(states) };
}
const cp = (o) => JSON.parse(JSON.stringify(o));
export function demoHomes(view, plan, lang) {
  const drawn = (p) => p.floors.some((f) => f.rooms.length || f.items.length), blank = () => ({ id: "main", name: "RoomMate", sidebar: false, plan: { v: 1, name: "", season: "auto", floors: [] }, previous: null });
  let n = 0, trash = [], L = [{ ...blank(), name: lang === "en" ? "Demo home" : "Demohuset", plan }]; view.homeId = "main";
  const push = () => { const h = L.find((q) => q.id === view.homeId) || L[0]; view.homeId = h.id; view.trash = trash.map((q) => q.name); view.homes = L.map((q) => ({ ...q, previous: !!q.previous })); if (!view.ed) view.plan = cp(h.plan); };
  view.go = (id) => { view.homeId = id; view.floor = null; view.room = null; push(); };
  view.api = async (what, d) => {
    const h = L.find((q) => q.id === view.homeId); let r;
    if (what === "get") return { plan: cp(h.plan) };
    if (what === "models") return view.mockModels ? view.mockModels(d) : { models: [], results: [], errors: {}, keys: {} };
    if (what === "address") return { addresses: /\d/.test(d.text) ? [{ id: "0a3f5000-0000-32b8-e044-000000000001", name: "Prøvevej 12, 0000 Demoby" }] : [{ id: null, name: "Prøvevej, 0000 Demoby" }] };
    if (what === "site") return { bbr: d.address ? { year: 1978, living: 142, levels: 2 } : null, bbr_error: null, buildings: [{ w: 8.4, d: 9.9, up: 20, area: 81, levels: 2, year: "1978", name: null, dist: 0, poly: [[-4.2, -4.95], [4.2, -4.95], [4.2, 4.95], [-4.2, 4.95]] }] };
    if (what === "save") { if (d.backup && drawn(h.plan)) h.previous = h.plan; h.plan = cp(d.plan); }
    if (what === "create") { r = "h" + ++n; L.push({ ...blank(), id: r, name: d.name }); }
    if (what === "update") Object.assign(h, d);
    if (what === "restore") [h.plan, h.previous] = [h.previous, drawn(h.plan) ? h.plan : null];
    if (what === "delete") { if (drawn(h.plan)) trash = [h]; L = L.filter((q) => q !== h); }
    if (what === "reset") { trash = L.filter((q) => drawn(q.plan)); L = []; }
    if (what === "undelete") { if (L.length === 1 && !drawn(L[0].plan)) L = []; L.push(...trash); view.homeId = trash[0].id; trash = []; }
    if (!L.length) L = [blank()]; push(); return { home: r };
  };
  push();
}
// Lader som om, enhederne svarer
export function wire(view, h) {
  const set = (e, state, at = {}) => { h = { ...h, states: { ...h.states, [e]: { ...h.states[e], state: state ?? h.states[e].state, last_changed: at.last_changed || new Date().toISOString(), attributes: { ...h.states[e].attributes, ...at } } } }; push(); };
  const push = () => { h.callService = svc; view.hass = h; };
  const svc = async (d, s, data, t) => { if (d === "script") { for (const e of Object.keys(h.states)) if (/^light/.test(e) && h.states[e].state === "on") h = { ...h, states: { ...h.states, [e]: { ...h.states[e], state: "off" } } }; return push(); } if (d === "scene") { set("light.gulvlampe", "on", { brightness: 90, rgb_color: [255, 120, 60] }); for (const e of ["light.spisebord", "light.koekken"]) set(e, "off"); return; } for (const e of [].concat(t.entity_id)) { const c = h.states[e], lit = (on) => set(e, on ? "on" : "off", d === "light" && on ? { brightness: data.brightness_pct ? data.brightness_pct * 2.55 : c.attributes.brightness || 200, rgb_color: c.attributes.rgb_color || [255, 188, 110] } : {});
    if (s === "toggle") lit(c.state !== "on"); else if (s === "turn_on") lit(true); else if (s === "turn_off") lit(false); else if (s === "media_play_pause") set(e, c.state === "playing" ? "paused" : "playing"); else if (s === "volume_set") set(e, null, data); else if (d === "vacuum") set(e, { start: "cleaning", pause: "paused", return_to_base: "docked" }[s]); else if (s === "set_temperature") set(e, null, data); else if (d === "cover") set(e, s === "open_cover" ? "open" : s === "close_cover" ? "closed" : null); } };
  push(); return { set, get h() { return h; } };
}
