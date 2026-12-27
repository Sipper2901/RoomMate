import { HouseScene, heatColor } from "./scene.js";
import { Editor, areaPicker, ask, readPlan } from "./editor.js";
import { i18n } from "./i18n.js";
import { drawing } from "./drawing.js";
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
    this.ro ||= new ResizeObserver(() => { const w = this.rm.clientWidth >= 760; if (w !== this.wide) { this.wide = w; this.paint(); } }); this.ro.observe(this);
    this.io ||= new IntersectionObserver(([e]) => { this.vis = e.isIntersecting; this.run(); }); this.io.observe(this);
    this.onVis ||= () => this.run(); document.addEventListener("visibilitychange", this.onVis);
    this.tick = setInterval(() => this.env(), 60000); if (this._plan) this.mount();
  }
  disconnectedCallback() { this.io.disconnect(); this.ro.disconnect(); document.removeEventListener("visibilitychange", this.onVis); clearInterval(this.tick); this.sc?.dispose(); this.sc = null; }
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
  get homes() { return this._homes || []; }
  set homes(l) { this._homes = l; this.topH = null; this.paint(); if (this.$(".menu")) this.menu(true); }
  get home() { return this.homes.find((h) => h.id === this.homeId); }
  hello() {
    const t = this.t, d = document.createElement("div"); d.className = "hello";
    if (this.missing) { d.innerHTML = `<div><h2>RoomMate</h2><p>${t("no_home")} ${esc(this.missing)}</p></div>`; return this.rm.appendChild(d); }
    d.innerHTML = this.canEdit ? `<div><h2>${t("welcome")}</h2><p>${t("welcome_txt")}</p><div class="acts"><button class="btn p" data-b>${t("build")}</button><button class="btn" data-s>${t("scratch")}</button><button class="btn" data-i>${t("import")}</button>${this.home?.previous ? `<button class="btn" data-r>${t("restore")}</button>` : ""}${this.trash?.length ? `<button class="btn" data-u>${t("undelete")}</button>` : ""}</div></div><button class="ib" data-m aria-label="${t("menu")}">${icon("more")}</button>` : `<div><h2>RoomMate</h2><p>${t("not_built")}</p></div>`;
    this.rm.appendChild(d); if (!this.canEdit) return;
    d.querySelector("[data-b]").onclick = () => areaPicker(this.rm, this._h, t, (p) => this.replace(p), this._plan.site);
    d.querySelector("[data-s]").onclick = () => this.edit(); d.querySelector("[data-i]").onclick = () => this.pickFile(); d.querySelector("[data-m]").onclick = () => this.menu();
    d.querySelector("[data-r]")?.addEventListener("click", () => this.act("restore")); d.querySelector("[data-u]")?.addEventListener("click", () => this.act("undelete"));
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
    const html = `<div class="scroll"><button class="chip ${on ? "on" : ""}" data-x="lights">${icon("bulbs")}<span>${on} ${t(on === 1 ? "light_on" : "lights_on")}</span></button>${op.length ? `<button class="chip warn" data-x="open">${icon("door")}<span>${op.length === 1 ? esc(H.nameOf(h, op[0])) + " " + t("open") : op.length + " " + t("nopen")}</span></button>` : ""}${d ? `<button class="chip on" data-x="food" data-e="${esc(d.e)}">${icon("food")}<span>${esc(d.s)}</span></button>` : ""}</div>${this.canEdit ? `<button class="chip sq" data-x="edit" aria-label="${t("edit")}">${icon("edit")}</button>` : ""}${this.canEdit || (this.homes.length > 1 && !this.fixed) ? `<button class="chip sq" data-x="menu" aria-label="${t("menu")}">${icon("more")}</button>` : ""}`;
    if (html !== this.topH) top.innerHTML = this.topH = html;
    const fl = this._plan.floors, b = `${fl.length > 1 ? `<div class="seg">${[[null, t("all")], ...fl.map((f) => [f.id, f.name])].map(([id, n]) => `<button data-f="${id || ""}" aria-pressed="${this.floor === id}">${esc(n)}</button>`).join("")}</div>` : ""}<button class="chip sq ${this.heat ? "on" : ""}" data-x="heat" aria-pressed="${this.heat}" aria-label="${t("heat")}">${icon("heat")}</button>`;
    if (b !== this.botH) bot.innerHTML = this.botH = b; bot.hidden = !!this.room && this.rm.clientWidth < 760;
    const s = this.$(".scale"); s.hidden = !this.heat || (!!this.room && this.rm.clientWidth < 760); const [c0, c1] = H.heatScale(h); s.innerHTML = `${c0}<i></i>${c1}`;
    this.makeLabels();
  }
  call(domain, service, data = {}, e) { return Promise.resolve(this._h.callService(domain, service, data, { entity_id: e })).catch((x) => { console.warn("RoomMate", x); this.toast(this.t("failed")); }); }
  info(e) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: e } })); }
  toast(s) { this.$(".toast")?.remove(); const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = s; this.rm.appendChild(d); setTimeout(() => d.remove(), 2400); }

  topTap(e) {
    const b = e.target.closest("[data-x]"); if (!b) return; const x = b.dataset.x, h = this._h;
    if (x === "edit") this.edit(); if (x === "menu") this.menu(); if (x === "food") this.info(b.dataset.e);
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
      list = [...new Set([...inRoom, ...(H.areaIndex(h)[q.area] || [])])].filter((e) => h.states[e] && !q.hide?.includes(e)); const ord = ["light", "switch", "cover", "climate", "media_player", "vacuum", "fan", "humidifier", "lock", "binary_sensor", "sensor"]; list.sort((a, b) => ord.indexOf(H.dom(a)) - ord.indexOf(H.dom(b)));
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
      ({ toggle: async () => { const lamp = this._plan.floors.some((f) => f.items.some((i) => i.entity === e && ["lamp", "floorlamp"].includes(i.kind))); if (H.dom(e) === "switch" && s.state === "on" && !lamp && !(await ask(this.rm, `${H.nameOf(this._h, e)}: ${this.t("ask_off")}`, this.t, this.t("turn_off_room")))) return; this.toggle(e); }, more: () => this.info(e), mp: () => this.call("media_player", "media_play_pause", {}, e), vs: () => this.call("vacuum", "start", {}, e), vp: () => this.call("vacuum", "pause", {}, e), vh: () => this.call("vacuum", "return_to_base", {}, e), cu: () => this.call("cover", "open_cover", {}, e), cs: () => this.call("cover", "stop_cover", {}, e), cd: () => this.call("cover", "close_cover", {}, e), "t-": () => this.call("climate", "set_temperature", { temperature: s.attributes.temperature - step }, e), "t+": () => this.call("climate", "set_temperature", { temperature: s.attributes.temperature + step }, e) })[a]?.();
    });
    el.addEventListener("input", (ev) => { if (ev.target.matches("input[type=range]")) this.sliding = true; });
    for (const n of ["pointerup", "pointercancel", "touchend"]) el.addEventListener(n, () => setTimeout(() => { if (this.sliding) { this.sliding = false; this.sheet(); } }, 400));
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
  /* ----- menuen: huse, start forfra, fil og slet ----- */
  shut() { this.$(".menu")?.remove(); this.$(".shade")?.remove(); }
  menu(again) {
    const t = this.t, old = this.$(".menu"), typed = old?.querySelector("[data-new]")?.value || ""; if (again && old?.contains(this.shadowRoot.activeElement) && this.shadowRoot.activeElement.matches("input[type=text]")) return;
    const y = old?.querySelector(".rows").scrollTop || 0; this.shut(); if (!again) this.leave(true);
    const el = document.createElement("section"), sh = document.createElement("div"), H0 = this.home, drawn = this._plan.floors.some((f) => f.rooms.length), it = (a, i, l, c = "") => `<button class="mi ${c}" data-a="${a}">${icon(i)}<span>${l}</span></button>`;
    el.className = "sheet menu"; sh.className = "shade"; sh.onclick = () => this.shut();
    const list = this.fixed ? "" : `<h3>${t("homes")}</h3>${this.homes.map((h) => `<button class="mi" data-go="${esc(h.id)}" aria-current="${h.id === this.homeId}">${icon("home")}<span>${esc(h.name)}</span>${h.id === this.homeId ? icon("check") : ""}</button>`).join("")}`;
    const make = this.canEdit && !this.fixed ? `<form class="nw"><input type="text" data-new maxlength="60" placeholder="${t("new_home")}" aria-label="${t("new_home")}" value="${esc(typed)}"><button class="btn">${icon("plus")}${t("create")}</button></form>` : "";
    const mine = !this.canEdit || !H0 ? "" : `<h3>${t("this_home")}</h3><div style="padding:4px 8px"><input type="text" data-name maxlength="60" aria-label="${t("home_name")}" value="${esc(H0.name)}"></div><div class="mi"><span>${t("in_sidebar")}</span><button class="sw" role="switch" data-a="side" aria-checked="${H0.sidebar}" aria-label="${t("in_sidebar")}"></button></div>
      <h3>${t("start_over")}</h3>${it("build", "build", t("build"))}${it("import", "file", t("import"))}${it("site", "compass", t("site"))}${drawn ? it("clear", "edit", t("clear")) : ""}${H0.previous ? it("restore", "restore", t("restore")) : ""}${this.trash?.length ? it("undelete", "restore", `${t("undelete")}: ${esc(this.trash.join(", "))}`) : ""}
      ${drawn && !this._h.demo ? `<h3>${t("file")}</h3>${it("export", "save", t("export"))}${it("image", "image", t("export_img"))}` : ""}<h3>${t("danger")}</h3>${it("delete", "del", t("del_home"), "r")}${this.homes.length > 1 && !this.fixed ? it("reset", "del", t("del_all"), "r") : ""}`;
    el.innerHTML = `<header><h2 style="padding-left:12px">RoomMate</h2><button class="ib" data-a="close" aria-label="${t("back")}">${icon("close")}</button></header><div class="rows">${list}${make}${mine}</div>`;
    this.rm.append(sh, el); if (again) { el.style.animation = "none"; el.querySelector(".rows").scrollTop = y; }
    el.querySelector("form")?.addEventListener("submit", async (e) => { e.preventDefault(); const i = el.querySelector("[data-new]"), n = i.value.trim(); if (!n) return i.focus(); i.blur(); i.value = ""; const r = await this.act("create", { name: n }); if (r?.home) { this.shut(); this.go(r.home); } });
    el.querySelector("[data-name]")?.addEventListener("change", (e) => { const n = e.target.value.trim(); if (n) this.act("update", { name: n }); else e.target.value = H0.name; });
    el.addEventListener("click", async (e) => {
      const go = e.target.closest("[data-go]")?.dataset.go, a = e.target.closest("[data-a]")?.dataset.a;
      if (go) { this.shut(); return this.go(go); } if (a === "close") return this.shut(); if (a === "side") return this.act("update", { sidebar: !this.home.sidebar }); if (!a) return;
      this.shut();
      if (a === "build") areaPicker(this.rm, this._h, t, (p) => this.replace(p), this._plan.site); if (a === "site") this.siteDialog(); if (a === "import") this.pickFile(); if (a === "export") this.download(); if (a === "image") this.picture();
      if (a === "restore" || a === "undelete") if (await this.act(a)) this.toast(t("restored"));
      if (a === "clear" && (await ask(this.rm, t("ask_clear"), t, t("clear_yes"), t("can_restore")))) { if (await this.store({ ...emptyPlan(), weather: this._plan.weather, north: this._plan.north }, true)) this.edit(); }
      if (a === "delete" && (await ask(this.rm, t("ask_del"), t, t("del_yes"), drawn ? t("can_restore") : ""))) { const own = location.pathname.startsWith(`/roommate-${this.homeId}`); if (await this.act("delete")) { this.toast(t("deleted")); if (own) { history.replaceState(null, "", "/roommate"); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: true } })); } } }
      if (a === "reset" && (await ask(this.rm, t("ask_all"), t, t("del_yes"), t("can_restore")))) if (await this.act("reset")) this.toast(t("deleted"));
    });
  }
  async act(what, data = {}) { try { return (await this.api(what, data)) || {}; } catch (e) { console.warn("RoomMate", e); this.toast(this.t("failed")); return null; } }
  async replace(p) { // et nyt hus i stedet for det gamle. Det gamle kan gendannes
    if (this._plan.floors.some((f) => f.rooms.length) && !(await ask(this.rm, this.t("replace"), this.t, this.t("replace_yes"), this.t("can_restore")))) return;
    const old = this._plan; if (await this.store({ weather: old.weather, north: old.north, season: old.season, site: old.site, ...Object.fromEntries(Object.entries(p).filter(([, v]) => v !== "" && v != null)) }, true)) this.floor = null;
  }
  pickFile() {
    const i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json,image/*,.pdf"; i.hidden = true; this.rm.appendChild(i);
    i.onchange = async () => { if (!/json/i.test(i.files[0].type + i.files[0].name)) { this.edit(i.files[0]); return i.remove(); } try { const p = await readPlan(i.files[0]); await this.replace(p); } catch { this.toast(this.t("bad_file")); } i.remove(); }; i.oncancel = () => i.remove(); i.click();
  }
  fileName(ext) { return `roommate-${(this.home?.name || "plan").toLowerCase().replace(/[^a-z0-9æøå]+/g, "-")}.${ext}`; }
  async give(blob, name) { // på telefonen åbnes del-menuen, ellers hentes filen
    const file = new File([blob], name, { type: blob.type });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) { try { return await navigator.share({ files: [file] }); } catch (e) { if (e.name === "AbortError") return; } }
    const l = document.createElement("a"); l.href = URL.createObjectURL(blob); l.download = name; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000);
  }
  async download() { const p = await this.full(); if (p) return this.give(new Blob([JSON.stringify(p)], { type: "application/json" }), this.fileName("json")); }
  async picture() {
    const d = drawing(this._plan, this.home?.name || "RoomMate", this.t.lang), im = new Image(), c = document.createElement("canvas"), k = Math.min(2, 4000 / Math.max(d.w, d.h));
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(d.svg); await im.decode(); c.width = d.w * k; c.height = d.h * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    c.toBlob((b) => (b ? this.give(b, this.fileName("png")) : this.toast(this.t("failed"))), "image/png");
  }
  async store(p, backup, force) {
    const q = JSON.parse(JSON.stringify(p)), t = this.t;
    try { await this.api("save", { plan: q, backup: !!backup, ...(!force && this.rev != null && { rev: this.rev }) }); } catch (e) {
      console.warn("RoomMate", e);
      if (e?.code === "conflict") return (await ask(this.rm, t("conflict"), t, t("overwrite"))) ? this.store(p, backup, true) : false;
      this.toast(t(/too large/.test(e?.message) ? "too_big" : "save_fail")); return false;
    }
    if (this.floor && !q.floors.some((f) => f.id === this.floor)) this.floor = null;
    if (!this.ed && JSON.stringify(this._plan) !== JSON.stringify(q)) this.plan = q;
    this.toast(t("saved")); return true;
  }
  // hele planen med foto. Fotoet sendes kun til dem, der må redigere, og kun når det skal bruges
  async full() { try { return (await this.api("get")).plan; } catch (e) { console.warn("RoomMate", e); this.toast(this.t("failed")); return null; } }
  async edit(picture) {
    if (this.ed || this.opening) return; this.opening = true; const plan = await this.full(); this.opening = false; if (!plan || this.ed) return;
    this.leave(true); this.rev = this.home?.rev;
    this.ed = new Editor(this.rm, { plan, hass: this._h, t: this.t, floor: this.floor, picture, toast: (s) => this.toast(s), save: async (p) => { if (!(await this.store(p))) return false; this._plan = p; return true; }, close: () => { this.ed.remove(); this.ed = null; this.rev = null; this.go(this.homeId); this.mount(); } }); this.run();
  }

  /* ----- husets mål og retning ----- */
  siteDialog() {
    const t = this.t, S = this._h.states, zones = Object.keys(S).filter((e) => e.startsWith("zone.")).sort((a, b) => (b === "zone.home") - (a === "zone.home")), d = document.createElement("div"); d.className = "hello"; d.style.zIndex = 8;
    const base = `<div><h2>${t("site")}</h2><p>${t("site_txt")}</p><label>${t("place")}<select>${(zones.length ? zones : ["zone.home"]).map((z) => `<option value="${esc(z)}">${esc(S[z] ? H.nameOf(this._h, z) : t("this_home"))}</option>`).join("")}</select></label><div class="out"></div><div class="acts"><button class="btn p" data-q>${t("search")}</button><button class="btn" data-n>${t("cancel")}</button></div></div>`;
    d.innerHTML = base; this.rm.appendChild(d); let L = [];
    d.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; if ("n" in b.dataset) return d.remove();
      const out = d.querySelector(".out");
      if ("q" in b.dataset) {
        b.disabled = true;
        try { L = (await this.api("site", { zone: d.querySelector("select").value })).buildings; } catch (x) { console.warn("RoomMate", x); L = null; }
        b.disabled = false; const n1 = (v) => v.toLocaleString(t.lang, { maximumFractionDigits: 1 });
        out.innerHTML = !L ? `<p>${t("site_net")}</p>` : !L.length ? `<p>${t("site_none")}</p>` : `<h3>${t("site_pick")}</h3>${L.map((q, i) => `<button class="mi" data-i="${i}">${icon("home")}<span>${n1(q.w)} × ${n1(q.d)} m<small>${[q.name, `${n1(q.area)} m²`, q.levels && `${n1(q.levels)} ${t("levels")}`, q.year && `${t("built")} ${esc(q.year)}`, q.dist > 0 && `${q.dist} ${t("away")}`].filter(Boolean).map((x) => (x === q.name ? esc(x) : x)).join(" · ")}</small></span></button>`).join("")}<p style="margin:8px 0 0;font-size:13px">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a></p>`;
      }
      if (b.dataset.i) {
        const q = L[+b.dataset.i], site = { w: q.w, d: q.d, poly: q.poly }, any = this._plan.floors.some((f) => f.rooms.length); d.remove();
        const p = await this.full(); if (!p) return;
        if (await this.store({ ...p, site, north: q.up })) { this.toast(t("site_done")); if (!any) areaPicker(this.rm, this._h, t, (x) => this.replace(x), site); }
      }
    };
  }
}
if (!customElements.get("roommate-view")) customElements.define("roommate-view", RoomMateView);
