import { HouseScene, heatColor } from "./scene.js";
import { Editor, areaPicker } from "./editor.js";
import { i18n } from "./i18n.js";
import { icon, esc, CSS } from "./ui.js";
import { seasonFor, emptyPlan, WALL_H } from "./plan.js";
import * as H from "./ha.js";
void heatColor;

const SKY = (e, night) => {
  if (e.elev < -5) return e.dull > 0.5 ? "linear-gradient(#0f1116,#242428 60%,#2c2927)" : "linear-gradient(#0a0d18,#191a2b 55%,#30262a)";
  if (e.elev < 7) return e.dull > 0.5 ? "linear-gradient(#4a4c59,#85797a 60%,#a78f80)" : "linear-gradient(#3b3f68,#b56a5c 55%,#f0a55f)";
  return e.dull > 0.5 ? "linear-gradient(#83909a,#b4b8b8 60%,#cdc7bd)" : "linear-gradient(#6fa6cf,#b4d2de 58%,#eadfca)";
};

class RoomMateView extends HTMLElement {
  constructor() {
    super(); const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${CSS}</style><div class="rm"><div class="sky"></div><div class="gl"></div><div class="labels"></div><div class="bar top"></div><div class="bar bot"></div><div class="scale" hidden></div></div>`;
    this.$ = (q) => r.querySelector(q); this.rm = this.$(".rm"); this.t = i18n("en"); this.room = null; this.floor = null; this.heat = false;
    this.$(".top").onclick = (e) => this.topTap(e); this.$(".bot").onclick = (e) => this.botTap(e);
  }
  connectedCallback() {
    this.io ||= new IntersectionObserver(([e]) => { this.vis = e.isIntersecting; this.run(); }); this.io.observe(this);
    this.onVis ||= () => this.run(); document.addEventListener("visibilitychange", this.onVis);
    this.tick = setInterval(() => this.env(), 60000); if (this._plan) this.mount();
  }
  disconnectedCallback() { this.io.disconnect(); document.removeEventListener("visibilitychange", this.onVis); clearInterval(this.tick); this.sc?.dispose(); this.sc = null; }
  run() { if (!this.sc) return; if (this.vis && !document.hidden && !this.ed) this.sc.start(); else this.sc.stop(); }

  set hass(h) {
    const old = this._h; this._h = h; if (!old || old.language !== h.language || old.locale?.language !== h.locale?.language) { this.t = i18n(h.locale?.language || h.language); this.sheetH = null; this.paint(); if (this.room || this.mode) this.sheet(true); }
    if (this.ed) this.ed.hass = h;
    if (!old || this.changed(old, h)) this.state();
    if (!old || old.states["sun.sun"] !== h.states["sun.sun"] || old.states[this.we] !== h.states[this.we]) this.env();
  }
  get hass() { return this._h; }
  set plan(p) { this._plan = p || emptyPlan(); if (this.isConnected) this.mount(); }
  get plan() { return this._plan; }
  set config(c) { this.cfg = c || {}; }

  watch() { // kun enheder, der kan ses i huset, må få det til at tegne igen
    const s = new Set(), idx = H.areaIndex(this._h), P = this._plan; this.we = P.weather || Object.keys(this._h.states).find((e) => e.startsWith("weather."));
    for (const f of P.floors) { for (const o of [...f.items, ...f.openings]) if (o.entity) s.add(o.entity); for (const r of f.rooms) if (r.area) { (idx[r.area] || []).forEach((e) => s.add(e)); const t = this._h.areas?.[r.area]?.temperature_entity_id; if (t) s.add(t); } }
    const d = H.dinner(this._h); if (d) s.add(d.e); this.ents = s; this.reg = this._h.entities;
  }
  changed(a, b) { if (!this.ents || this.reg !== b.entities) return true; for (const e of this.ents) if (a.states[e] !== b.states[e]) return true; return false; }

  mount() {
    if (!this._h) return;
    this.watch(); this.$(".hello")?.remove();
    const any = this._plan.floors.some((f) => f.rooms.length);
    if (!any) { this.sc?.dispose(); this.sc = null; this.paint(); return this.hello(); }
    if (!this.sc) {
      try {
        this.sc = new HouseScene(this.$(".gl"), { pads: () => this.pads(), room: () => this.room, drawn: () => this.labels(), tap: (p) => this.tap(p), hold: (p) => this.hold(p) });
      } catch (e) { console.error("RoomMate", e); this.$(".gl").innerHTML = `<div class="hello"><p>${this.t("webgl")}</p></div>`; return; }
    }
    if (this.floor && !this._plan.floors.some((f) => f.id === this.floor)) this.floor = null;
    if (this.floor === null && this.cfg?.floor) this.floor = this._plan.floors.find((f) => f.name === this.cfg.floor)?.id || null;
    this.sc.shown = this.floor; this.env(); this.sc.build(this._plan); this.state(); this.paint(); this.sc.frame(this.room, true); this.run();
  }
  hello() {
    const t = this.t, d = document.createElement("div"); d.className = "hello";
    d.innerHTML = this.canEdit ? `<div><h2>${t("welcome")}</h2><p>${t("welcome_txt")}</p><div class="acts"><button class="btn p" data-b>${t("build")}</button><button class="btn" data-s>${t("scratch")}</button></div></div>` : `<div><h2>RoomMate</h2><p>${t("not_built")}</p></div>`;
    this.rm.appendChild(d); if (!this.canEdit) return;
    d.querySelector("[data-b]").onclick = () => areaPicker(this.rm, this._h, t, async (p) => { if (await this.store(p)) this.plan = p; });
    d.querySelector("[data-s]").onclick = () => this.edit();
  }
  pads() { const w = this.rm.clientWidth, side = this.room && w >= 760, h = this.rm.clientHeight; return { t: 66, l: 14, r: side ? 378 : 14, b: this.room ? (side ? 16 : (this.$(".sheet")?.offsetHeight || h * 0.45) + 8) : 70 }; }

  env() {
    if (!this._h || !this._plan) return; const e = H.environment(this._h, this._plan), s = this._plan.season || "auto";
    e.season = s === "auto" ? seasonFor(new Date()) : s; this.$(".sky").style.background = SKY(e); this.sc?.setEnv(e);
  }
  state() {
    if (!this._h || !this._plan) return; if (this.reg !== this._h.entities) this.watch();
    const h = this._h, placed = new Set(this._plan.floors.flatMap((f) => f.items.map((i) => i.entity).filter(Boolean))), idx = H.areaIndex(h);
    this.sc?.setState({
      heat: this.heat, light: (i) => i.entity && H.lightState(h, i.entity), active: (i) => i.entity && H.isActive(h, i.entity), open: (o) => H.isOpen(h, o.entity), cleaning: (i) => ["cleaning", "returning"].includes(h.states[i.entity]?.state), temp: (r) => H.roomTemp(h, r)?.c,
      roomLight: (r) => { const L = (idx[r.area] || []).filter((e) => H.dom(e) === "light"); if (L.some((e) => placed.has(e))) return null; const on = L.find((e) => h.states[e].state === "on"); return on ? H.lightState(h, on) : null; },
    });
    this.paint(); if (this.room) this.sheet();
  }
  lightsIn(room) { // rigtige lamper i rummet, uden grupper oven i
    const h = this._h, set = new Set(); for (const f of this._plan.floors) for (const r of f.rooms) { if (room && r.id !== room.id) continue; H.areaInfo(h, r.area).lights.forEach((e) => set.add(e)); f.items.forEach((i) => { if (i.entity && ["lamp", "floorlamp"].includes(i.kind) && i.x >= r.x && i.x <= r.x + r.w && i.y >= r.y && i.y <= r.y + r.d) set.add(i.entity); }); } return [...set].filter((e) => h.states[e]);
  }
  paint() {
    if (!this._h || !this._plan) return; const t = this.t, h = this._h, any = this._plan.floors.some((f) => f.rooms.length), top = this.$(".top"), bot = this.$(".bot");
    top.hidden = bot.hidden = !any; if (!any) return;
    const on = this.lightsIn().filter((e) => h.states[e].state === "on").length, ops = this._plan.floors.flatMap((f) => f.openings).filter((o) => o.entity && H.isOpen(h, o.entity)), op = [...new Set(ops.map((o) => o.entity))], d = H.dinner(h);
    const html = `<div class="scroll"><button class="chip ${on ? "on" : ""}" data-x="lights">${icon("bulbs")}<span>${on} ${t(on === 1 ? "light_on" : "lights_on")}</span></button>${op.length ? `<button class="chip warn" data-x="open">${icon("door")}<span>${op.length === 1 ? esc(H.nameOf(h, op[0])) + " " + t("open") : op.length + " " + t("nopen")}</span></button>` : ""}${d ? `<button class="chip on" data-x="food" data-e="${esc(d.e)}">${icon("food")}<span>${esc(d.s)}</span></button>` : ""}</div>${this.canEdit ? `<button class="chip sq" data-x="edit" aria-label="${t("edit")}">${icon("edit")}</button>` : ""}`;
    if (html !== this.topH) top.innerHTML = this.topH = html;
    const fl = this._plan.floors, b = `${fl.length > 1 ? `<div class="seg">${[[null, t("all")], ...fl.map((f) => [f.id, f.name])].map(([id, n]) => `<button data-f="${id || ""}" aria-pressed="${this.floor === id}">${esc(n)}</button>`).join("")}</div>` : ""}<button class="chip sq ${this.heat ? "on" : ""}" data-x="heat" aria-pressed="${this.heat}" aria-label="${t("heat")}">${icon("heat")}</button>`;
    if (b !== this.botH) bot.innerHTML = this.botH = b; bot.hidden = !!this.room && this.rm.clientWidth < 760;
    const s = this.$(".scale"); s.hidden = !this.heat || (!!this.room && this.rm.clientWidth < 760); s.innerHTML = "15°<i></i>27°";
    this.makeLabels();
  }
  call(domain, service, data = {}, e) { return Promise.resolve(this._h.callService(domain, service, data, { entity_id: e })).catch((x) => { console.warn("RoomMate", x); this.toast(this.t("failed")); }); }
  info(e) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: e } })); }
  toast(s) { this.$(".toast")?.remove(); const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = s; this.rm.appendChild(d); setTimeout(() => d.remove(), 2400); }

  topTap(e) {
    const b = e.target.closest("[data-x]"); if (!b) return; const x = b.dataset.x, h = this._h;
    if (x === "edit") this.edit(); if (x === "food") this.info(b.dataset.e);
    if (x === "lights") this.list(this.t("lights_on").replace(/^./, (c) => c.toUpperCase()), () => this.lightsIn().filter((q) => this._h.states[q].state === "on"), true);
    if (x === "open") this.list(this.t("nopen").replace(/^./, (c) => c.toUpperCase()), () => [...new Set(this._plan.floors.flatMap((f) => f.openings).filter((o) => o.entity && H.isOpen(this._h, o.entity)).map((o) => o.entity))]); void h;
  }
  botTap(e) { const f = e.target.closest("[data-f]"), x = e.target.closest("[data-x]"); if (f) { this.floor = f.dataset.f || null; this.leave(true); this.sc.show(this.floor); this.paint(); } else if (x) { this.heat = !this.heat; this.state(); } }
  tap({ lamp, room }) { if (lamp) return this.toggle(lamp.entity); if (room) { if (this.room !== room.id) this.enter(room.id); } else if (this.room) this.leave(); }
  hold({ lamp, room }) { if (lamp) return this.info(lamp.entity); if (!room) return; const L = this.lightsIn(room); if (!L.length) return; navigator.vibrate?.(12); this.lights(L, !L.some((e) => this._h.states[e].state === "on")); }
  lights(L, on) { const by = {}; L.forEach((e) => (by[H.dom(e)] ||= []).push(e)); for (const [d, l] of Object.entries(by)) this.call(d, on ? "turn_on" : "turn_off", {}, l); }
  toggle(e) { const d = H.dom(e); if (["light", "switch", "fan", "humidifier"].includes(d)) this.call(d, "toggle", {}, e); else this.info(e); }
  enter(id) { this.room = id; this.mode = null; this.sheetH = null; this.sheet(true); this.paint(); this.sc.frame(id); }
  leave(quiet) { this.room = null; this.mode = null; this.$(".sheet")?.remove(); this.paint(); if (!quiet) this.sc.frame(); }
  list(title, get, off) { this.room = null; this.mode = { title, get, off }; this.sheetH = null; this.sheet(true); }

  sheet(fresh) {
    const h = this._h, t = this.t; let el = this.$(".sheet"), title, list, sub = "";
    if (this.sliding) return;
    if (this.mode) { title = this.mode.title; list = this.mode.get(); } else {
      const r = this._plan.floors.flatMap((f) => f.rooms.map((q) => [f, q])).find(([, q]) => q.id === this.room); if (!r) return this.leave(); const [f, q] = r; title = q.name; const T = H.roomTemp(h, q); if (T) sub = H.deg(h, T.v);
      const inRoom = [...f.items, ...f.openings].filter((o) => o.entity && o.x >= q.x - 0.1 && o.x <= q.x + q.w + 0.1 && o.y >= q.y - 0.1 && o.y <= q.y + q.d + 0.1).map((o) => o.entity);
      list = [...new Set([...inRoom, ...(H.areaIndex(h)[q.area] || [])])].filter((e) => h.states[e]); const ord = ["light", "switch", "cover", "climate", "media_player", "vacuum", "fan", "humidifier", "lock", "binary_sensor", "sensor"]; list.sort((a, b) => ord.indexOf(H.dom(a)) - ord.indexOf(H.dom(b)));
    }
    if (!el) { el = document.createElement("section"); el.className = "sheet"; this.rm.appendChild(el); this.bind(el); }
    const L = this.mode ? (this.mode.off ? list : []) : list.filter((e) => H.dom(e) === "light"), on = L.some((e) => h.states[e].state === "on");
    const html = `<header><button class="ib" data-a="back" aria-label="${t("back")}">${icon(this.mode ? "close" : "back")}</button><h2>${esc(title)}${sub ? `<small>${sub}</small>` : ""}</h2>${L.length ? `<button class="btn" data-a="${on ? "off" : "on"}">${icon("bulb")}${t(on ? "turn_off_room" : "turn_on_room")}</button>` : ""}</header><div class="rows">${list.map((e) => this.row(e)).join("") || `<p style="color:var(--dim);padding:0 8px">${t("room_empty")}</p>`}</div>`;
    this.list_ = L; if (html === this.sheetH) return; const y = el.querySelector(".rows")?.scrollTop; el.innerHTML = this.sheetH = html; if (!fresh && y) el.querySelector(".rows").scrollTop = y;
  }
  row(e) {
    const h = this._h, t = this.t, s = h.states[e], a = s.attributes, d = H.dom(e), off = H.OFFLINE.includes(s.state), on = H.isActive(h, e) || (d === "binary_sensor" && s.state === "on"), nm = esc(H.nameOf(h, e)), bt = (k, i, l) => `<button class="ib" data-a="${k}" aria-label="${l}">${icon(i)}</button>`;
    const txt = () => { const f = h.formatEntityState?.(s); return esc(f ?? `${s.state}${a.unit_of_measurement ? " " + a.unit_of_measurement : ""}`); };
    let mid = `<div>${nm}</div>`, end = `<span class="val">${txt()}</span>`;
    if (off) end = `<small>${t("unavailable")}</small>`; else if (["light", "switch", "fan", "humidifier"].includes(d)) {
      end = `<button class="sw" role="switch" aria-checked="${s.state === "on"}" data-a="toggle" aria-label="${nm}"></button>`;
      if (d === "light" && s.state === "on" && a.brightness != null) mid += `<input type="range" min="1" max="100" value="${Math.round(a.brightness / 2.55)}" data-r="bri" aria-label="${nm}">`;
    } else if (d === "media_player") { mid += `<small>${esc(a.media_title || txt())}</small>`; end = s.state === "off" ? bt("more", "more", nm) : bt("mp", s.state === "playing" ? "pause" : "play", nm); if (a.volume_level != null) mid += `<input type="range" min="0" max="100" value="${Math.round(a.volume_level * 100)}" data-r="vol" aria-label="${nm}">`; } else if (d === "vacuum") { mid += `<small>${txt()}</small>`; end = s.state === "cleaning" ? bt("vp", "pause", t("pause")) + bt("vh", "home", t("dock")) : bt("vs", "play", t("start")) + bt("vh", "home", t("dock")); } else if (d === "cover" && !["garage", "gate", "door"].includes(a.device_class)) { mid += `<small>${txt()}</small>`; end = bt("cu", "up", t("open_it")) + bt("cs", "stop", t("stop")) + bt("cd", "down", t("close_it")); } else if (d === "climate" && a.temperature != null) { mid += `<small>${a.current_temperature != null ? H.deg(h, a.current_temperature) : txt()}</small>`; end = bt("t-", "minus", "-") + `<span class="val">${H.deg(h, a.temperature)}</span>` + bt("t+", "plus", "+"); } else if (d === "binary_sensor" && H.OPENING.includes(a.device_class)) end = `<span class="val" style="color:${s.state === "on" ? "var(--amber)" : "inherit"}">${t(s.state === "on" ? "opens" : "closed")}</span>`;
    const ic = d === "binary_sensor" && H.OPENING.includes(a.device_class) ? (a.device_class === "window" ? "winc" : "doorc") : d === "sensor" && a.device_class === "temperature" ? "heat" : d;
    return `<div class="row ${on ? "on" : ""} ${off ? "off" : ""}" data-e="${esc(e)}">${icon(ic)}<div class="nm" data-a="more">${mid}</div>${end}</div>`;
  }
  bind(el) {
    el.addEventListener("click", (ev) => {
      if (ev.target.matches("input")) return; const a = ev.target.closest("[data-a]")?.dataset.a, e = ev.target.closest("[data-e]")?.dataset.e; if (!a) return; const s = this._h.states[e];
      if (a === "back") return this.mode ? this.leave(true) : this.leave(); if (a === "off" || a === "on") return this.lights(this.list_, a === "on");
      const step = s?.attributes.target_temp_step || 0.5;
      ({ toggle: () => this.toggle(e), more: () => this.info(e), mp: () => this.call("media_player", "media_play_pause", {}, e), vs: () => this.call("vacuum", "start", {}, e), vp: () => this.call("vacuum", "pause", {}, e), vh: () => this.call("vacuum", "return_to_base", {}, e), cu: () => this.call("cover", "open_cover", {}, e), cs: () => this.call("cover", "stop_cover", {}, e), cd: () => this.call("cover", "close_cover", {}, e), "t-": () => this.call("climate", "set_temperature", { temperature: s.attributes.temperature - step }, e), "t+": () => this.call("climate", "set_temperature", { temperature: s.attributes.temperature + step }, e) })[a]?.();
    });
    el.addEventListener("input", () => { this.sliding = true; });
    el.addEventListener("change", (ev) => { const e = ev.target.closest("[data-e]")?.dataset.e, v = +ev.target.value; this.sliding = false; if (ev.target.dataset.r === "bri") this.call("light", "turn_on", { brightness_pct: v }, e); else this.call("media_player", "volume_set", { volume_level: v / 100 }, e); });
  }

  makeLabels() {
    const h = this._h, box = this.$(".labels"); if (!this.sc) return (box.innerHTML = ""); this.tags = []; let html = "";
    for (const f of this.sc.floors) {
      for (const r of f.fl.rooms) { const T = H.roomTemp(h, r); html += `<div class="lb">${esc(r.name)}${T ? `<b>${H.deg(h, T.v)}</b>` : ""}</div>`; this.tags.push({ f, x: r.x + r.w / 2, y: r.y + r.d / 2, h: 0, room: r }); }
      for (const o of f.fl.openings) if (o.entity && H.isOpen(h, o.entity)) { html += `<div class="pin">${icon(o.type === "window" ? "window" : "door")}</div>`; this.tags.push({ f, x: o.x, y: o.y, h: WALL_H + 0.25 }); }
    }
    if (html !== this.lbH) { box.innerHTML = this.lbH = html; [...box.children].forEach((e) => { e._w = e.offsetWidth; e._h = e.offsetHeight; }); } this.labels();
  }
  labels() {
    if (!this.tags || !this.sc) return; const k = this.$(".labels").children, used = [];
    const small = this.tags.map((g, i) => [g, k[i]]).sort((a, b) => (b[0].room ? b[0].room.w * b[0].room.d : 999) - (a[0].room ? a[0].room.w * a[0].room.d : 999));
    for (const [g, e] of small) { // store rum først, og et skilt vises kun, hvis der er plads
      if (!e) continue; let show = g.f.g.visible && !(this.room && g.room); const p = show && this.sc.project(g.f, g.x, g.h, g.y);
      if (show && p.ok) { const b = [p.x - e._w / 2, p.y - e._h / 2, p.x + e._w / 2, p.y + e._h / 2]; if (g.room && used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) show = false; else { used.push(b); e.style.transform = `translate(${b[0].toFixed(1)}px,${b[1].toFixed(1)}px)`; } } else show = false;
      e.style.visibility = show ? "" : "hidden";
    }
  }
  async store(p) { try { await this.save(p); this.toast(this.t("saved")); return true; } catch (e) { console.warn("RoomMate", e); this.toast(this.t("save_fail")); return false; } }
  edit() {
    if (this.ed) return; this.leave(true);
    this.ed = new Editor(this.rm, { plan: this._plan, hass: this._h, t: this.t, floor: this.floor, toast: (s) => this.toast(s), save: async (p) => { if (!(await this.store(p))) return false; this._plan = p; return true; }, close: () => { this.ed.remove(); this.ed = null; this.mount(); } }); this.run();
  }
}
if (!customElements.get("roommate-view")) customElements.define("roommate-view", RoomMateView);
