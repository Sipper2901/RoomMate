import { openPlanner } from "./planner.js";
import { HouseScene } from "./scene.js";
import { Editor, PLANTS, areaPicker, ask, readPlan } from "./editor.js";
import { i18n } from "./i18n.js";
import { drawing } from "./drawing.js";
import { topViews } from "./topview.js";
import { EXPORTS, PICTURES, pdf } from "./files.js";
import { Replay } from "./replay.js";
import { icon, esc, CSS, dressRoom } from "./ui.js";
import { hubTitle, offerUndo, openHub } from "./hub.js";
import { lookOf, lookTitle, openLook, wear } from "./look.js";
import { seasonFor, emptyPlan, WALL_H, LAMPS, SHUTOFFS, SOFT, inRoom as within, areaOf, middle, roomAt, restY, uid } from "./plan.js";
import * as Bot from "./robot.js";
import * as H from "./ha.js";
import { sight, covered } from "./cams.js";
import { loadModel, forget } from "./models.js";

const SKY = (e, night) => {
  if (e.elev < -5) return e.dull > 0.5 ? "linear-gradient(#0f1116,#242428 60%,#2c2927)" : "linear-gradient(#0a0d18,#191a2b 55%,#30262a)";
  if (e.elev < 7) return e.dull > 0.5 ? "linear-gradient(#4a4c59,#85797a 60%,#a78f80)" : "linear-gradient(#3b3f68,#b56a5c 55%,#f0a55f)";
  return e.dull > 0.5 ? "linear-gradient(#83909a,#b4b8b8 60%,#cdc7bd)" : "linear-gradient(#6fa6cf,#b4d2de 58%,#eadfca)";
};

// Billederne til kataloget ligger ved siden af filen her
const things = () => window.ROOMMATE_THINGS || new URL(`things.webp${new URL(import.meta.url).search}`, import.meta.url).href;

class RoomMateView extends HTMLElement {
  constructor() {
    super(); const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${CSS}</style><div class="rm"><div class="sky"></div><div class="gl"></div><div class="labels"></div><div class="bar top"></div><div class="bar top top2" hidden></div><div class="side"></div><div class="bar bot"></div><div class="scale" hidden></div><div class="night"></div></div>`;
    r.querySelector(".rm").addEventListener("pointerdown", () => { this.touched = Date.now(); if (this.rm.classList.contains("dim")) setTimeout(() => this.rm.classList.remove("dim"), 350); if (this.spotted) this.unspot(); }, true); this.touched = Date.now(); this.trails = {};
    this.$ = (q) => r.querySelector(q); this.rm = this.$(".rm"); this.t = i18n("en"); this.room = null; this.floor = null; this.look = null;
    this.$(".top").onclick = (e) => this.topTap(e); this.$(".bot").onclick = this.$(".side").onclick = (e) => this.botTap(e); this.$(".top2").onclick = (e) => { const b = e.target.closest("[data-run]")?.dataset.run; if (b) this.runButton(b); };
  }
  now() { return this.rp ? new Date(this.rp.t) : new Date(); }
  connectedCallback() {
    this.dressUp();
    this.ro ||= new ResizeObserver(() => this.fitScreen()); this.ro.observe(this); this.fitScreen();
    this.io ||= new IntersectionObserver(([e]) => { this.vis = e.isIntersecting; this.run(); }); this.io.observe(this);
    this.onVis ||= () => { this.run(); this.keepAwake(); }; document.addEventListener("visibilitychange", this.onVis);
    this.tick = setInterval(() => { if (this.rp) return; this.env(); if (this.sc) this.state(); }, 60000); if (this._plan) this.mount();
    this.beat = setInterval(() => { this.panelTick(); this.askRobots(); }, 6000); this.keepAwake();
  }
  // Mobil, iPad, computer eller et lille kort: alt retter sig efter den plads, der er
  fitScreen(again) {
    const w = this.rm.clientWidth, h = this.rm.clientHeight; if (!w || !h) return; let own = "auto"; try { own = localStorage.getItem("roommate-size") || own; } catch { /* ingen lagerplads */ } this.size = own;
    const z = +(Math.min(1.35, Math.max(1, 1 + (Math.min(w, h * 1.3) - 560) / 1900)) * ({ s: 0.85, l: 1.22 }[own] || 1)).toFixed(2), wide = w >= 620 * z && w > h * 1.1, short = h < 480;
    if (!again && z === this.z && wide === this.wide && short === this.short) return; Object.assign(this, { z, wide, short });
    this.rm.style.setProperty("--z", z); this.rm.classList.toggle("wide", wide); this.rm.classList.toggle("short", short); this.lbH = null; this.paint(); if (this.framed || again) this.sc?.frame(this.room); this.framed = true;
  }
  disconnectedCallback() { this.stopReplay(true); this.io.disconnect(); this.ro.disconnect(); document.removeEventListener("visibilitychange", this.onVis); clearInterval(this.tick); clearInterval(this.beat); clearTimeout(this.unspotT); this.lock?.release().catch(() => {}); this.lock = null; this.sc?.dispose(); this.sc = null; }
  run() { if (!this.sc) return; if (this.vis && !document.hidden && !this.ed) this.sc.start(); else this.sc.stop(); }

  set hass(h) {
    if (this.rp) { this.live = h; return; } // under afspilning vises fortiden
    const old = this._h; this._h = h; if (!old || old.language !== h.language || old.locale?.language !== h.locale?.language) { this.t = i18n(h.locale?.language || h.language); this.sheetH = null; this.paint(); if (this.room || this.mode) this.sheet(true); }
    this.wattBar(); if (!old) this.dressUp();
    if (this.ed) this.ed.hass = h; if (old && old !== h && this.wall) this.notice(old, h);
    if (!old || this.changed(old, h)) this.state();
    if (!old || old.states["sun.sun"] !== h.states["sun.sun"] || old.states[this.we] !== h.states[this.we]) this.env();
  }
  get hass() { return this._h; }
  set plan(p) { this._plan = p || emptyPlan(); if (this.isConnected) this.mount(); }
  get plan() { return this._plan; }
  set config(c) { this.cfg = c || {}; }

  set dry(ids) { if (`${ids}` === `${this._dry || ""}`) return; this._dry = ids; this.paint(); }
  get thirsty() { return this.rp ? [] : this._plan.floors.flatMap((f) => f.items).filter((i) => this._dry?.includes(i.id)); }

  set mates(rows) { this.mateRows = rows || []; if (this._h && this._plan && !this.rp) this.state(); }

  watch() { // kun enheder, der kan ses i huset, må få det til at tegne igen
    const s = new Set(), idx = H.areaIndex(this._h), P = this._plan; this.we = P.weather || Object.keys(this._h.states).find((e) => e.startsWith("weather."));
    for (const f of P.floors) { for (const o of [...f.items, ...f.openings]) if (o.entity) s.add(o.entity); for (const r of f.rooms) if (r.area) { (idx[r.area] || []).forEach((e) => s.add(e)); const t = this._h.areas?.[r.area]?.temperature_entity_id; if (t) s.add(t); } }
    for (const f of P.floors) for (const i of f.items) if ((i.kind === "vacuum" || i.kind === "mower") && i.entity) { const d = this._h.entities?.[i.entity]?.device_id; for (const e of Object.keys(this._h.states)) if ((d && this._h.entities[e]?.device_id === d) || (/^(camera|image)\./.test(e) && e.includes(i.entity.split(".")[1]))) s.add(e); }
    this.ill = null; this.care = null; const inside = new Set(P.floors.flatMap((f) => f.rooms.map((r) => r.area).filter(Boolean))); for (const [e, reg] of Object.entries(this._h.entities || {})) if (this._h.states[e] && !s.has(e) && inside.has(reg.area_id || this._h.devices?.[reg.device_id]?.area_id)) (this.care ||= new Set()).add(e);
    const d = H.dinner(this._h); if (d) s.add(d.e); if (P.people !== false) Object.keys(this._h.states).forEach((e) => { if (e.startsWith("person.")) s.add(e); }); this.ents = s; this.hasPower = H.powerSensors(this._h, P).length > 0; this.reg = this._h.entities;
  }
  changed(a, b) { if (!this.ents || this.reg !== b.entities) return true; for (const e of this.ents) if (a.states[e] !== b.states[e]) return true; for (const e of this.care || []) { const p = a.states[e], q = b.states[e]; if (p !== q && ((p?.state === "unavailable") !== (q?.state === "unavailable") || q?.attributes.device_class === "battery")) return true; } return false; }

  mount() {
    if (!this._h) return;
    this.watch(); this.$(".hello")?.remove();
    const any = this._plan.floors.some((f) => f.rooms.length);
    if (!any) { this.sc?.dispose(); this.sc = null; this.paint(); return this.hello(); }
    if (!this.sc) {
      try {
        this.sc = new HouseScene(this.$(".gl"), { pads: () => this.pads(), room: () => this.room, drawn: () => this.labels(), tap: (p) => this.tap(p), tool: (i) => this.power?.owner(i.entity), hold: (p) => this.hold(p), model: (id) => loadModel(this._h, id) });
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
    d.innerHTML = this.canEdit ? `<div><h2>${t("welcome")}</h2><p>${t("welcome_txt")}</p><div class="acts"><button class="btn p" data-b>${t("build")}</button><button class="btn" data-s>${t("scratch")}</button><button class="btn" data-i>${t("import")}</button><button class="btn" data-shots>${t("shots")}</button>${Object.keys(this._h.states).some((e) => e.startsWith("vacuum.")) ? `<button class="btn" data-bot>${t("bot")}</button>` : ""}${this.home?.previous ? `<button class="btn" data-r>${t("restore")}</button>` : ""}${this.trash?.length ? `<button class="btn" data-u>${t("undelete")}</button>` : ""}</div></div><button class="ib" data-m aria-label="${t("menu")}">${icon("more")}</button>` : `<div><h2>RoomMate</h2><p>${t("not_built")}</p></div>`;
    this.rm.appendChild(d); if (!this.canEdit) return;
    d.querySelector("[data-b]").onclick = () => areaPicker(this.rm, this._h, t, (p) => this.replace(p), this._plan.site);
    d.querySelector("[data-s]").onclick = () => this.edit(); d.querySelector("[data-shots]").onclick = () => this.fromShots(); d.querySelector("[data-bot]")?.addEventListener("click", () => this.fromShots("bot")); d.querySelector("[data-i]").onclick = () => this.pickFile(); d.querySelector("[data-m]").onclick = () => this.menu();
    d.querySelector("[data-r]")?.addEventListener("click", () => this.act("restore")); d.querySelector("[data-u]")?.addEventListener("click", () => this.act("undelete"));
  }
  pads() { const z = this.z || 1, side = this.room && this.wide, h = this.rm.clientHeight; return { t: (this._plan.buttons?.length && !this.rp && !this.short ? 116 : 66) * z, l: 14, r: side ? 378 * z : this.short ? 66 * z : 14, b: this.room ? (side ? 16 : (this.$(".sheet")?.getBoundingClientRect().height || h * 0.45) + 8) : this.rp ? 110 * z : this.short ? 22 : (this.rm.classList.contains("two") ? 122 : 70) * z }; }

  env() {
    if (!this._h || !this._plan) return; const now = this.now(), e = H.environment(this._h, this._plan, now), s = this._plan.season || "auto";
    e.season = s === "auto" ? seasonFor(now) : s; this.$(".sky").style.background = SKY(e); this.sc?.setEnv(e);
  }
  state() {
    if (!this._h || !this._plan) return; if (this.reg !== this._h.entities) this.watch();
    const h = this._h, placed = new Set(this._plan.floors.flatMap((f) => f.items.map((i) => i.entity).filter(Boolean))), idx = H.areaIndex(h);
    const al = (this.al = H.alarms(h, this._plan, this.now())), pw = this.look === "power" ? H.power(h, this._plan) : null; this.pw = pw; this.ill = this.rp ? [] : H.health(h, this._plan); this.ppl = H.people(h, this._plan); this.todo = this.rp ? [] : H.mates(h, this._plan, this.mateRows);
    this.sc?.setState({
      robot: (i) => (this.rp ? null : this.robot(i)),
      cover: this.look === "cover" && { planned: this.planned !== false, live: (i) => ["recording", "streaming"].includes(h.states[i.entity]?.state) },
      heat: this.look === "heat", power: pw, people: this.ppl, instant: !!this.rp, alarm: (r) => al.some((a) => a.kind === "danger" && a.room === r), light: (i) => i.entity && H.lightState(h, i.entity), active: (i) => i.entity && H.isActive(h, i.entity), open: (o) => H.isOpen(h, o.entity), cleaning: (i) => ["cleaning", "returning", "mowing"].includes(h.states[i.entity]?.state), temp: (r) => H.roomTemp(h, r)?.c,
      roomLight: (r) => { const L = (idx[r.area] || []).filter((e) => H.dom(e) === "light"); if (L.some((e) => placed.has(e))) return null; const on = L.find((e) => h.states[e].state === "on"); return on ? H.lightState(h, on) : null; },
    });
    this.paint(); if (this.room || this.mode) this.sheet();
  }
  lightsIn(room) { // rigtige lamper i rummet, uden grupper oven i
    const h = this._h, set = new Set(); for (const f of this._plan.floors) for (const r of f.rooms) { if (room && r.id !== room.id) continue; H.areaInfo(h, r.area).lights.forEach((e) => set.add(e)); f.items.forEach((i) => { if (i.entity && LAMPS.includes(i.kind) && within(r, i.x, i.y)) set.add(i.entity); }); } return [...set].filter((e) => h.states[e]);
  }
  quick() { const h = this._h; return (this._plan.buttons || []).filter((e) => h.states[e]).map((e) => `<button class="chip" data-run="${esc(e)}">${icon(H.dom(e))}<span>${esc(H.nameOf(h, e))}</span></button>`).join(""); }
  paint() {
    if (!this._h || !this._plan) return; const t = this.t, h = this._h, any = this._plan.floors.some((f) => f.rooms.length), top = this.$(".top"), bot = this.$(".bot");
    top.hidden = bot.hidden = this.$(".side").hidden = this.$(".top2").hidden = !any; if (!any) return;
    const on = this.lightsIn().filter((e) => h.states[e].state === "on").length, ops = this._plan.floors.flatMap((f) => f.openings).filter((o) => o.entity && H.isOpen(h, o.entity)), op = [...new Set(ops.map((o) => o.entity))], d = H.dinner(h);
    const dg = this.al?.filter((a) => a.kind === "danger") || [], late = this.al?.filter((a) => a.kind === "open") || [], dur = (m) => (m < 120 ? `${m} ${t("minutes")}` : `${Math.round(m / 60)} ${t("hours")}`);
    const red = dg.filter((a, i) => dg.findIndex((q) => q.entity === a.entity) === i).map((a) => `<button class="chip danger" data-x="info" data-e="${esc(a.entity)}">${icon("warn")}<span>${t(a.dc === "heat" ? "heat_dc" : a.dc)}: ${esc(a.room.name)}</span></button>`).join(""), slow = late.slice(0, 2).map((a) => `<button class="chip late" data-x="info" data-e="${esc(a.entity)}">${icon("clock")}<span>${esc(H.nameOf(h, a.entity))}: ${dur(a.min)}</span></button>`).join("");
    const cut = [...new Set(dg.map((a) => a.dc))].flatMap((dc) => this.shutoffs(dc)).map((c) => `<button class="chip danger" data-x="cut" data-id="${esc(c.id)}">${icon(c.kind)}<span>${t(`cut_${c.kind}`)}${c.room ? `: ${esc(c.room)}` : ""}</span></button>`).join("");
    const cv = this.coverage(), sum = cv ? `<button class="chip on" data-x="cams">${icon("camera")}<span>${Math.round(cv.all * 100)} % ${t("covered")}</span></button>${cv.planned ? `<button class="chip ${this.planned === false ? "" : "on"}" data-x="planned" aria-pressed="${this.planned !== false}">${icon(this.planned === false ? "plus" : "check")}<span>${t("planned_chip")}</span></button>` : ""}` : this.pw ? `<button class="chip on" data-x="watt">${icon("bolt")}<span>${H.watts(h, this.pw.reduce((n, p) => n + p.w, 0))}</span></button>` : "", ed = this.canEdit && !this.rp;
    const html = `<div class="scroll">${red}${cut}${sum}${slow}<button class="chip ${on ? "on" : ""}" data-x="lights">${icon("bulbs")}<span>${on} ${t(on === 1 ? "light_on" : "lights_on")}</span></button>${op.length ? `<button class="chip warn" data-x="open">${icon("door")}<span>${op.length === 1 ? esc(H.nameOf(h, op[0])) + " " + t("open") : op.length + " " + t("nopen")}</span></button>` : ""}${this.thirsty.length ? `<button class="chip warn" data-x="plants">${icon("water")}<span>${this.thirsty.length} ${t(this.thirsty.length === 1 ? "plants_dry1" : "plants_dry")}</span></button>` : ""}${this.todo?.length ? `<button class="chip" data-x="mates">${icon("clipboard")}<span>${this.todo.length} ${t("mates_n")}</span></button>` : ""}${this.ill?.length ? `<button class="chip" data-x="check">${icon(this.ill.some((q) => q.kind === "battery") ? "battery" : "offline")}<span>${this.ill.length} ${t(this.ill.length === 1 ? "check1" : "checks")}</span></button>` : ""}${d ? `<button class="chip on" data-x="food" data-e="${esc(d.e)}">${icon("food")}<span>${esc(d.s)}</span></button>` : ""}${this.short && !this.rp ? this.quick() : ""}</div>${ed ? `<button class="chip sq" data-x="edit" aria-label="${t("edit")}">${icon("edit")}</button>` : ""}${!this.rp ? `<button class="chip sq" data-x="menu" aria-label="${t("menu")}">${icon("more")}</button>` : ""}`;
    if (html !== this.topH) top.innerHTML = this.topH = html;
    const fl = this._plan.floors, b = `${fl.length > 1 ? `<div class="seg">${[[null, t("all")], ...fl.map((f) => [f.id, f.name])].map(([id, n]) => `<button data-f="${id || ""}" aria-pressed="${this.floor === id}">${esc(n)}</button>`).join("")}</div>` : ""}`;
    if (b !== this.botH) { this.botH = b; bot.querySelector(".seg")?.remove(); bot.insertAdjacentHTML("afterbegin", b); } if (this.power && this.power.parentNode !== bot) bot.append(this.power); const watt = !!this.power?.known; const nar = !this.wide, hist = this._h.demo || this._h.config?.components?.includes("history"), side = this.$(".side"), sb = (k, i, l, on2) => `<button class="chip sq" data-x="${k}" aria-pressed="${on2}" aria-label="${l}" title="${l}">${icon(i)}</button>`;
    side.hidden = !!this.rp || (nar && (!!this.room || !!this.mode)); side.classList.toggle("in", !!this.$(".sheet:not(.menu)"));
    const sh = `${sb("night", "moon", t("night"), this.mode?.kind === "night")}${this.canEdit || this._plan.things?.length || this.shutoffs().length ? sb("things", "find", t("things"), false) : ""}${hist ? sb("replay", "clock", t("replay"), false) : ""}${this.hasPower ? sb("power", "bolt", t("power"), this.look === "power") : ""}${this._plan.floors.some((f) => f.items.some((i) => i.kind === "camera")) ? sb("cover", "camera", t("cover_look"), this.look === "cover") : ""}${sb("heat", "heat", t("heat"), this.look === "heat")}`; if (sh !== this.sideH) side.innerHTML = this.sideH = sh;
    const t2 = this.$(".top2"), bh = this.quick(); t2.hidden = !bh || this.short || !!this.rp || (nar && !!this.room); if (bh !== this.bH) { this.bH = bh; t2.innerHTML = `<div class="scroll">${bh}</div>`; }
    bot.hidden = !!this.rp || (fl.length < 2 && !watt) || ((!!this.room || !!this.mode) && nar); this.rm.classList.toggle("two", nar && !this.short && watt && fl.length > 1 && !bot.hidden);
    const s = this.$(".scale"); s.hidden = this.look !== "heat" || !!this.rp || (!!this.room && nar); const [c0, c1] = H.heatScale(h); s.innerHTML = `${c0}<i></i>${c1}`;
    this.makeLabels();
  }
  dressUp() { if (this._h && !this._h.demo) wear(this, "roommate", this._h, (look) => { dressRoom(this, look); if (this.hideWatt !== look.watt) { this.hideWatt = look.watt; this.wattBar(); } }); }
  /* ----- WattMate nederst: forbrug og pris lige nu. Kun hvis WattMate er her ----- */
  wattBar() {
    const h = this.live || this._h, want = !!h && !h.demo && lookOf("roommate").watt !== "no" && h.config?.components?.includes("wattmate") && !!customElements.get("wattmate-home"), had = !!this.power;
    if (want && !this.power) {
      const p = (this.power = document.createElement("wattmate-home")); let known;
      p.addEventListener("wattmate-about", (e) => this.about(e.detail, true));
      p.addEventListener("wattmate-data", (e) => { if (known === e.detail) return; known = e.detail; if (this.sc && !this.rp) this.makeLabels(); this.paint(); });
    } else if (!want && this.power) { this.power.remove(); this.power = null; }
    if (this.power) this.power.hass = h; if (had !== !!this.power) this.paint();
  }
  looks() { openLook(this.live || this._h, "roommate", { accent: "#a85a00", base: true, use: ["color", "style", "tone"], more: this._h.config?.components?.includes("wattmate") ? [{ key: "watt", label: this.t("watt_bar"), options: [["", this.t("watt_show")], ["no", this.t("hide")]] }] : [] }); }
  call(domain, service, data = {}, e) { if (this.rp) return this.toast(this.t("replay_busy")); return Promise.resolve(this._h.callService(domain, service, data, { entity_id: e })).catch((x) => { console.warn("RoomMate", x); this.toast(this.t("failed")); }); }
  info(e) { if (!e) return; this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: e } })); }
  // Har FixMate købsdato og garanti på enheden, vises det først. Ellers åbner Home Assistants eget vindue
  async about(e, plain) {
    if (!plain && !this.rp && this.power?.show(e)) return; // en maskine, WattMate kan starte
    const h = this.live || this._h, device = h.entities?.[e]?.device_id; if (!device || !h.callWS || !h.config?.components?.includes("fixmate")) return this.info(e);
    let L; try { L = (await h.callWS({ type: "fixmate/do", action: "device", data: { device } }))?.things; } catch { /* en ældre FixMate kender ikke spørgsmålet */ }
    if (!L?.length) return this.info(e); this.$(".about")?.remove();
    const t = this.t, day = (s) => esc(new Date(`${s}T12:00`).toLocaleDateString(t.lang, { day: "numeric", month: "long", year: "numeric" })), line = (q, k) => { const n = q.left?.[k]; if (n == null) return ""; const est = q[k] == null ? ` (${t("estimate")})` : ""; return n < 0 ? `<li class="old">${t(`${k}_over`)}${est}</li>` : `<li><b>${t(`${k}_to`)} ${day(q.ends[k])}</b>${est}<small>${n} ${t("days_left")}</small></li>`; };
    const d = this.dialog(L.map((q) => `<h2>${esc(q.name)}</h2><ul>${q.bought ? `<li><b>${t("bought")} ${day(q.bought)}</b>${q.shop ? `<small>${esc(q.shop)}</small>` : ""}</li>${line(q, "claims")}${line(q, "warranty")}` : `<li>${t("no_bought")}</li>`}${q.files ? `<li>${t("receipts")}: ${q.files}</li>` : ""}</ul><div class="acts"><button class="btn p" data-fix="${esc(q.id)}">${icon("shield")}${t("in_fixmate")}</button></div>`).join("") + `<div class="acts"><button class="btn" data-more>${icon("home")}${t("in_ha")}</button><button class="btn" data-n>${t("back")}</button></div>`); d.classList.add("about");
    d.onclick = (ev) => { const b = ev.target.closest("button"); if (!b && ev.target !== d) return; d.remove(); if (b && "more" in b.dataset) this.info(e); if (b?.dataset.fix) { history.pushState(null, "", `/fixmate?thing=${encodeURIComponent(b.dataset.fix)}`); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); } };
  }
  toast(s) { this.$(".toast")?.remove(); const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = s; this.rm.appendChild(d); setTimeout(() => d.remove(), Math.max(2400, s.length * 60)); }

  topTap(e) { const run = e.target.closest("[data-run]")?.dataset.run; if (run) return this.runButton(run);
    const b = e.target.closest("[data-x]"); if (!b) return; const x = b.dataset.x;
    if (x === "planned") { this.planned = this.planned === false; this.state(); this.sc?.frame(this.room); } if (x === "cams") this.list(this.t("cover_look"), () => [...new Set(this._plan.floors.flatMap((f) => f.items).filter((i) => i.kind === "camera" && i.entity).map((i) => i.entity))].filter((e) => this._h.states[e])); if (x === "check") this.list(this.t("check_t"), () => this.ill.map((q) => q.entity), false, "check"); if (x === "edit") this.edit(); if (x === "menu") this.menu(); if (x === "food" || x === "info") this.info(b.dataset.e); if (x === "watt") this.list(this.t("measured"), () => H.power(this._h, this._plan).sort((p, q) => q.w - p.w).map((p) => p.entity));
    if (x === "cut") this.goTo(this.spot({ at: b.dataset.id }));
    if (x === "plants") this.plantDialog();
    if (x === "mates") this.list(this.t("mates_t"), () => [], false, "mates");
    if (x === "lights") this.list(this.t("lights_on").replace(/^./, (c) => c.toUpperCase()), () => this.lightsIn().filter((q) => this._h.states[q].state === "on"), true);
    if (x === "open") this.list(this.t("nopen").replace(/^./, (c) => c.toUpperCase()), () => [...new Set(this._plan.floors.flatMap((f) => f.openings).filter((o) => o.entity && H.isOpen(this._h, o.entity)).map((o) => o.entity))]);
  }
  botTap(e) { const f = e.target.closest("[data-f]"), x = e.target.closest("[data-x]"); if (f) { this.floor = f.dataset.f || null; this.leave(true); this.sc?.show(this.floor); this.paint(); } else if (x?.dataset.x === "replay") this.startReplay(); else if (x?.dataset.x === "night") this.list(this.t("night"), () => Object.values(this.nightLeft()).flat(), false, "night"); else if (x?.dataset.x === "things") this.thingDialog(); else if (x) { const was = this.look; this.look = was === x.dataset.x ? null : x.dataset.x; this.state(); if (was === "cover" || this.look === "cover") this.sc?.frame(this.room); } }
  async runButton(e) { try { await this._h.callService(H.dom(e), "turn_on", {}, { entity_id: e }); this.toast(`${H.nameOf(this._h, e)}: ${this.t("started")}`); } catch (x) { console.warn("RoomMate", x); this.toast(this.t("failed")); } }

  /* ----- afspil dagen ----- */
  async startReplay() {
    if (this.rp || this.loading) return; this.loading = true; this.toast(this.t("replay_load")); this.leave(true); this.watch();
    let data; try { data = await Replay.load(this._h, [...this.ents, this.we].filter((e) => e && this._h.states[e])); } catch (e) { console.warn("RoomMate", e); }
    this.loading = false; if (!this.isConnected || this.ed) return; if (!data || !Object.keys(data.h).length) return this.toast(this.t(data ? "replay_none" : "failed"));
    this.$(".toast")?.remove(); this.live = this._h; this.rp = { data, t: data.start, play: !matchMedia("(prefers-reduced-motion: reduce)").matches };
    const t = this.t, el = document.createElement("div"), A = data.activity(this.lightsIn()), stop = A.map((a, i) => `rgba(255,${Math.round(150 + 60 * a)},60,${(0.12 + 0.88 * a).toFixed(2)}) ${((i / (A.length - 1)) * 100).toFixed(1)}%`).join(); el.className = "player";
    el.innerHTML = `<button class="ib" data-p="play"></button><b aria-live="off"></b><button class="ib" data-p="stop" aria-label="${t("back")}">${icon("close")}</button><div class="trk"><div class="act" style="background:linear-gradient(90deg,${stop})"></div><input type="range" min="0" max="1440" step="1" value="0" aria-label="${t("time")}"></div>`;
    this.rm.appendChild(el); el.onclick = (e) => { const p = e.target.closest("[data-p]")?.dataset.p; if (p === "stop") this.stopReplay(); if (p === "play") { if (this.rp.t >= data.end) this.rp.t = data.start; this.rp.play = !this.rp.play; this.showTime(); } };
    el.querySelector("input").oninput = (e) => { this.rp.play = false; this.rp.t = data.start + (data.end - data.start) * (e.target.value / 1440); this.showTime(); };
    this.showTime(); this.sc?.frame();
    this.rpTick = setInterval(() => { const r = this.rp; if (!r?.play || document.hidden || !this.vis) return; r.t = Math.min(data.end, r.t + (data.end - data.start) / 400); if (r.t >= data.end) r.play = false; this.showTime(); }, 110);
  }
  showTime() {
    const r = this.rp, el = this.$(".player"), t = this.t; if (!r || !el) return; const d = new Date(r.t), tz = this.live.config?.time_zone, o = tz && this.live.locale?.time_zone !== "local" ? { timeZone: tz } : {}, day = (x) => x.toLocaleDateString("en-CA", o);
    el.querySelector("b").textContent = `${t(day(d) === day(new Date(r.data.end)) ? "today" : "yesterday")} ${d.toLocaleTimeString(t.lang, { hour: "2-digit", minute: "2-digit", ...o })}`; el.querySelector("input").value = Math.round(((r.t - r.data.start) / (r.data.end - r.data.start)) * 1440);
    const p = el.querySelector("[data-p=play]"), ic = r.play ? "pause" : "play"; if (p.dataset.ic !== ic) { p.dataset.ic = ic; p.innerHTML = icon(ic); p.setAttribute("aria-label", t(ic)); }
    this._h = { ...this.live, states: r.data.at(r.t) }; this.state(); this.env();
  }
  stopReplay(quiet) { if (!this.rp) return; clearInterval(this.rpTick); this._h = this.live; this.live = null; this.rp = null; this.$(".player")?.remove(); if (quiet) return; this.leave(true); this.watch(); this.state(); this.env(); this.sc?.frame(); }
  tap({ lamp, tool, room }) { if (lamp) return this.toggle(lamp.entity); if (tool && !this.rp && this.power?.show(tool.entity)) return; if (room) { if (this.room !== room.id) this.enter(room.id); } else if (this.room) this.leave(); }
  hold({ lamp, room }) { if (lamp) return this.about(lamp.entity); if (!room) return; const L = this.lightsIn(room); if (!L.length) return; navigator.vibrate?.(12); this.lights(L, !L.some((e) => this._h.states[e].state === "on")); }
  lights(L, on) { const by = {}; L.forEach((e) => (by[H.dom(e)] ||= []).push(e)); for (const [d, l] of Object.entries(by)) this.call(d, on ? "turn_on" : "turn_off", {}, l); }
  toggle(e) { const d = H.dom(e); if (["light", "switch", "fan", "humidifier"].includes(d)) this.call(d, "toggle", {}, e); else this.about(e); }
  enter(id) { this.room = id; this.mode = null; this.sheetH = null; this.sheet(true); this.paint(); this.sc?.frame(id); }
  leave(quiet) { this.hit = null; this.room = null; this.mode = null; this.$(".sheet")?.remove(); this.paint(); if (!quiet) this.sc?.frame(); }
  /* ----- godnat ----- */
  nightLeft() { return H.night(this._h, this._plan, this.lightsIn()); }
  nightRows() {
    const t = this.t, h = this._h, N = this.nightLeft(), all = Object.values(N).flat(), row = (e, i, s, a) => `<div class="row" data-e="${esc(e)}">${icon(i)}<div class="nm" data-a="more"><div>${esc(H.nameOf(h, e))}</div><small>${s}</small></div>${a ? `<button class="btn" data-a="${a}">${t(a === "nlock" ? "night_lock" : "night_off")}</button>` : ""}</div>`;
    if (!all.length) return `<div class="calm">${icon("moon")}<span>${t("night_ok")}</span></div>`; const act = N.lights.length + N.tv.length + N.locks.length;
    return `${N.open.map((e) => row(e, "door", t("opens"))).join("")}${N.locks.map((e) => row(e, "lock", t("unlocked"), "nlock")).join("")}${N.lights.map((e) => row(e, "light", t("on"), "noff")).join("")}${N.tv.map((e) => row(e, "media_player", t("on"), "noff")).join("")}${N.open.length ? `<p class="nt" style="padding:10px 0 0">${t("night_open")}</p>` : ""}${act ? `<div class="nightend"><button class="btn p" data-a="nall">${icon("moon")}${t(N.locks.length ? "night_all" : "night_lights")}</button></div>` : ""}`;
  }
  nightDone() { const N = this.nightLeft(); this.lights([...N.lights, ...N.tv], false); if (N.locks.length) this.call("lock", "lock", {}, N.locks); }
  /* ----- find min ting ----- */
  spot(q) { // hvor tingen er i huset lige nu. Er møblet væk, bruges rummet
    for (const f of this._plan.floors) { const i = q.at && f.items.find((o) => o.id === q.at); if (i) return { f, x: i.x, y: i.y, h: restY(f, i) + 1.1, room: roomAt(f, i.x, i.y), item: i }; }
    for (const f of this._plan.floors) { const r = f.rooms.find((o) => o.id === q.room); if (r) { const [x, y] = middle(r); return { f, x, y, h: 0.5, room: r }; } } return null;
  }
  // Hovedhaner og eltavle. Med en fare kun dem, der hjælper mod den
  shutoffs(danger) { return this._plan.floors.flatMap((f) => f.items.filter((i) => (danger ? SHUTOFFS[i.kind] === danger : i.kind in SHUTOFFS)).map((i) => ({ id: i.id, kind: i.kind, note: i.name, room: roomAt(f, i.x, i.y)?.name }))); }
  goTo(s) { if (!s) return this.toast(this.t("thing_lost")); if (this.floor && this.floor !== s.f.id) { this.floor = null; this.sc?.show(null); } if (s.room) this.enter(s.room.id); this.hit = s; this.lbH = null; this.makeLabels(); this.sc?.touch(); }
  thingDialog(typed = "") {
    const t = this.t, d = this.dialog(""), low = (s) => String(s || "").toLowerCase(); let L = [...(this._plan.things || [])];
    const where = (q) => { const s = this.spot(q); return s ? [s.item && (s.item.name || t(s.item.kind)), q.note, s.room?.name].filter(Boolean).join(" · ") : t("thing_lost"); };
    const places = () => this._plan.floors.flatMap((f) => f.rooms.map((r) => `<optgroup label="${esc(this._plan.floors.length > 1 ? `${r.name} · ${f.name}` : r.name)}"><option value="${esc(`|${r.id}`)}">${esc(r.name)}: ${t("thing_on_floor")}</option>${f.items.filter((i) => !SOFT.has(i.kind) && !i.entity && !["plant", "palm", "cactus", "tree", "bush", "stairs"].includes(i.kind) && roomAt(f, i.x, i.y) === r).map((i) => `<option value="${esc(`${i.id}|${r.id}`)}">${esc(r.name)}: ${esc(i.name || t(i.kind))}</option>`).join("")}</optgroup>`)).join("");
    const cuts = this.shutoffs();
    d.innerHTML = `<div>${cuts.length ? `<h2>${t("cut_title")}</h2>${cuts.map((c) => `<div class="mi"><button class="go" data-go="${esc(c.id)}">${icon(c.kind)}<span>${t(c.kind)}<small>${esc([c.note, c.room].filter(Boolean).join(" · "))}</small></span></button></div>`).join("")}` : ""}<h2>${t("things")}</h2><input type="search" placeholder="${t("things_ph")}" aria-label="${t("things")}" value="${esc(typed)}"><div class="out" style="margin-top:8px"></div>${this.canEdit ? `<details><summary class="btn" style="margin-top:14px">${icon("plus")}${t("thing_new")}</summary><form class="addt"><input type="text" name="name" maxlength="80" required placeholder="${t("thing_what")}" aria-label="${t("thing_what")}"><select name="at" aria-label="${t("thing_where")}">${places()}</select><input type="text" name="note" maxlength="80" placeholder="${t("thing_note")}" aria-label="${t("thing_note")}"><input type="number" name="value" min="0" max="10000000" step="any" inputmode="decimal" placeholder="${t("thing_value")}" aria-label="${t("thing_value")}"><button class="btn p">${t("save")}</button></form></details>` : ""}<div class="acts"><button class="btn" data-n>${t("back")}</button></div></div>`;
    const inp = d.querySelector("[type=search]"), out = d.querySelector(".out"), show = () => {
      const q = low(inp.value).trim(), M = L.filter((x) => !q || low(`${x.name} ${where(x)}`).includes(q) || (q.length > 3 && q.startsWith(low(x.name)))).sort((a, b) => a.name.localeCompare(b.name, t.lang));
      out.innerHTML = M.map((x) => `<div class="mi"><button class="go" data-go="${esc(x.id)}">${icon("pinned")}<span>${esc(x.name)}<small>${esc(where(x))}</small></span></button>${this.canEdit ? `<button class="ib" data-rm="${esc(x.id)}" aria-label="${t("del")} ${esc(x.name)}">${icon("del")}</button>` : ""}</div>`).join("") || `<p class="nt" style="padding:8px 0">${t(L.length ? "no_hits" : this.canEdit ? "things_none" : "things_none2")}</p>`;
    }; show(); inp.oninput = show;
    const keep = async (next) => { const p = await this.full(); if (!p) return false; if (!(await this.store({ ...p, things: next(p.things || []) }))) return false; L = [...(this._plan.things || [])]; return true; };
    d.querySelector("form")?.addEventListener("submit", async (e) => {
      e.preventDefault(); const F = e.target.elements, name = F.name.value.trim(), [at, room] = F.at.value.split("|"), b = e.target.querySelector("button"); if (!name) return; if (L.some((x) => low(x.name) === low(name))) return this.toast(t("thing_dup"));
      const it = at && this._plan.floors.flatMap((f) => f.items).find((i) => i.id === at); b.disabled = true;
      if (await keep((M) => [...M, { id: uid("h"), name, room, ...(at && { at, spot: (it?.name || t(it?.kind || "thing")).slice(0, 80) }), ...(F.note.value.trim() && { note: F.note.value.trim() }), ...(Number(F.value.value) > 0 && { value: Number(F.value.value) }) }])) { F.name.value = F.note.value = F.value.value = ""; inp.value = ""; show(); F.name.focus(); } b.disabled = false;
    });
    d.addEventListener("click", async (e) => {
      const b = e.target.closest("button"); if (!b) return; const { go, rm } = b.dataset; if ("n" in b.dataset) return d.remove();
      if (rm) { b.disabled = true; if (await keep((M) => M.filter((x) => x.id !== rm))) show(); else b.disabled = false; return; } if (!go) return;
      const s = this.spot(L.find((x) => x.id === go) || { at: go }); if (s) d.remove(); this.goTo(s);
    });
  }
  /* ----- planterne ----- */
  async plantDialog() {
    const t = this.t, first = await this.act("plants"); if (!first) return; const d = this.dialog(`<h2>${t("plants")}</h2><div class="out"></div><div class="acts"><button class="btn" data-n>${t("back")}</button></div>`), here = new Set(this._plan.floors.flatMap((f) => f.items.map((i) => i.id)));
    const day = (s) => new Date(`${s}T12:00`).toLocaleDateString(t.lang, { day: "numeric", month: "short" });
    const when = (r) => [r.done ? t("plant_done") : r.due ? t("plant_now") : r.left === 1 ? t("plant_soon") : r.left > 1 ? `${t("plant_in")} ${r.left}` : "", r.moisture !== null && `${t("plant_wet")} ${Math.round(r.moisture)} %`, r.day && !r.done && `${t("plant_last")} ${day(r.day)}`].filter(Boolean).join(" · ");
    const care = (r) => Object.entries(r.care).map(([k, c]) => `<small>${esc(`${t(`care_${k}`)}: ${c.done ? t("care_done") : c.due ? t("care_now") : c.rest ? t("care_rest") : day(ahead(c.left))}`)}</small>`).join("");
    const button = (r, n, k, on, due, name, pic) => `<button class="btn ${due ? "p" : ""}" data-w="${esc(r.id)}" data-care="${k}" aria-pressed="${on}" title="${name}" aria-label="${name}: ${n}">${icon(on ? "check" : pic)}</button>`;
    const ahead = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
    const show = (rows) => { const L = rows.filter((r) => here.has(r.id)); d.querySelector(".out").innerHTML = L.map((r) => { const n = esc(r.name || t(r.kind)); return `<div class="mi care"><button class="go" data-go="${esc(r.id)}">${icon("plants")}<span>${n}<small>${esc([r.room, when(r)].filter(Boolean).join(" · "))}</small>${care(r)}</span></button>${r.left !== null || r.moisture !== null || r.done ? button(r, n, "water", r.done, r.due, t(r.done ? "plant_undo" : "plant_water"), "water") : ""}${Object.entries(r.care).map(([k, c]) => button(r, n, k, c.done, c.due, c.done ? t("undo") : t(k === "feed" ? "plant_fed" : "plant_potted"), k)).join("")}</div>`; }).join("") || `<p>${t(this.canEdit ? "plants_none" : "plants_none2")}</p>`; };
    show(first.rows); d.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; const { go, w, care: what } = b.dataset; if ("n" in b.dataset) return d.remove(); if (go) { d.remove(); return this.goTo(this.spot({ at: go })); }
      b.disabled = true; const r = await this.act("plants", { watered: [w], care: what, undo: b.getAttribute("aria-pressed") === "true" }); if (r) { show(r.rows); (d.querySelector(`[data-w="${window.CSS.escape(w)}"][data-care=${what}]`) || d.querySelector("button")).focus(); } else b.disabled = false;
    };
  }
  /* ----- listen til forsikringen ----- */
  async insuranceDialog() {
    const t = this.t, r = await this.act("insurance"); if (!r) return;
    const money = (n) => { try { return new Intl.NumberFormat(t.lang, { style: "currency", currency: r.currency, maximumFractionDigits: 0 }).format(n); } catch { return `${n} ${r.currency}`; } };
    const rooms = new Map(); for (const x of r.rows) { const k = x.room || t("ins_noroom"); rooms.set(k, [...(rooms.get(k) || []), x]); }
    const sum = (L) => L.reduce((n, x) => n + (x.price || 0), 0), missing = r.rows.filter((x) => !x.price).length;
    const facts = (x) => [[x.brand, x.model].filter(Boolean).join(" "), x.serial && `S/N ${x.serial}`, x.bought && `${t("ins_bought")} ${new Date(`${x.bought}T12:00`).toLocaleDateString(t.lang)}`, x.shop].filter(Boolean).join(" · ");
    const d = this.dialog(`<h2>${t("insurance")}</h2><p>${t(r.fixmate ? "ins_txt" : "ins_nofix")}</p>${r.rows.length ? `<h3>${t("ins_total")}: ${esc(money(sum(r.rows)))}</h3>${missing ? `<p class="nt">${esc(missing)} ${t("ins_missing")}</p>` : ""}${[...rooms].map(([k, L]) => `<h3>${esc(k)} · ${esc(money(sum(L)))}</h3>${L.map((x) => `<div class="mi"><span>${esc(x.name)}<small>${esc([facts(x), x.files.length && `📎 ${x.files.length}`].filter(Boolean).join(" · "))}</small></span><b>${x.price ? esc(money(x.price)) : "–"}</b></div>`).join("")}`).join("")}` : `<p>${t("ins_none")}</p>`}<div class="acts">${r.rows.length ? `<button class="btn p" data-print>${t("ins_print")}</button><button class="btn" data-csv>${t("ins_csv")}</button>` : ""}<button class="btn" data-n>${t("back")}</button></div>`);
    d.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; if ("n" in b.dataset) return d.remove();
      if ("csv" in b.dataset) {
        const cell = (v) => `"${String(v ?? "").replace(/^[=+@-]/, "'$&").replaceAll('"', '""')}"`, lines = [["ins_room", "thing_what", "ins_brand", "ins_model", "ins_serial", "ins_price", "ins_bought", "ins_shop"].map((k) => cell(t(k))).join(";"), ...r.rows.map((x) => [x.room, x.name, x.brand, x.model, x.serial, x.price && String(x.price).replace(".", t.lang.startsWith("da") ? "," : "."), x.bought, x.shop].map(cell).join(";"))];
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([`\ufeff${lines.join("\r\n")}`], { type: "text/csv" })); a.download = "roommate-insurance.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); return;
      }
      const page = window.open("", "_blank"); if (!page) return this.toast(t("ins_browser")); b.disabled = true;
      // Billeder og kvitteringer ligger hos FixMate og hentes med links, der kun virker kort
      const pics = {}; for (const x of r.rows) for (const f of x.files.filter((f) => f.type.startsWith("image/")).slice(0, 3)) try { const { path } = await this._h.callWS({ type: "auth/sign_path", path: `/api/fixmate/file/${f.id}`, expires: 600 }); (pics[x.id] ||= []).push(new URL(this._h.hassUrl ? this._h.hassUrl(path) : path, location.origin).href); } catch { /* uden billedet er resten stadig med */ }
      b.disabled = false; if (page.closed) return;
      page.document.write(`<!doctype html><meta charset="utf-8"><title>${t("insurance")}</title><style>body{font:14px system-ui;margin:12mm;color:#111}h1{font-size:22px}h2{font-size:17px;margin:18px 0 4px;border-bottom:2px solid #111}div{display:flex;gap:12px;padding:6px 0;border-bottom:1px solid #ccc;break-inside:avoid}p{flex:1;margin:0}small{display:block;color:#555}img{height:90px;margin:4px 6px 0 0}</style><h1>${esc(this.home?.name || "RoomMate")}: ${t("insurance")}</h1><p>${esc(new Date().toLocaleDateString(t.lang))} · ${t("ins_total")}: <b>${esc(money(sum(r.rows)))}</b></p>${[...rooms].map(([k, L]) => `<h2>${esc(k)} · ${esc(money(sum(L)))}</h2>${L.map((x) => `<div><p><b>${esc(x.name)}</b><small>${esc(facts(x))}</small>${(pics[x.id] || []).map((u) => `<img src="${esc(u)}" alt="">`).join("")}${x.files.filter((f) => !f.type.startsWith("image/")).map((f) => `<small>📎 ${esc(f.name)}</small>`).join("")}</p><b>${x.price ? esc(money(x.price)) : "–"}</b></div>`).join("")}`).join("")}`); page.document.close();
      const wait = [...page.document.images].map((i) => i.complete || new Promise((ok) => { i.onload = i.onerror = ok; })); await Promise.race([Promise.all(wait), new Promise((ok) => setTimeout(ok, 8000))]); if (!page.closed) page.print();
    };
  }
  /* ----- beskeder på telefonen ----- */
  async alertDialog() {
    const t = this.t, r = await this.act("alerts"); if (!r) return; const S = r.settings, box = (k, on, l) => `<label class="ck"><input type="checkbox" name="${k}" ${on ? "checked" : ""}>${l}</label>`, gone = S.phones.filter((p) => !r.phones.some((x) => x.id === p));
    const d = this.dialog(`<h2>${t("alerts")}</h2><p>${t("alerts_txt")}</p><h3>${t("alerts_who")}</h3>${[...r.phones, ...gone.map((id) => ({ id, name: `${id} (${t("unavailable")})` }))].map((p) => `<label class="ck"><input type="checkbox" data-p="${esc(p.id)}" ${S.phones.includes(p.id) ? "checked" : ""}>${esc(p.name)}</label>`).join("") || `<p>${t("alerts_none")}</p>`}<h3>${t("alerts")}</h3>${box("danger", S.danger, t("alerts_danger"))}${box("open", S.open, t("alerts_open"))}${box("odd", S.odd, t("alerts_odd"))}${box("empty", S.empty, t("alerts_empty"))}<label class="at">💧 ${t("alerts_damp")} <select name="damp">${[0, 60, 65, 70, 75, 80].map((n) => `<option value="${n}" ${n === S.damp ? "selected" : ""}>${n ? `${n} %` : t("alerts_never")}</option>`).join("")}</select></label><label class="at">💧 ${t("alerts_wet")} <select name="wet">${[0, 60, 65, 70, 75, 80].map((n) => `<option value="${n}" ${n === S.wet ? "selected" : ""}>${n ? `${n} %` : t("alerts_never")}</option>`).join("")}</select></label><label class="at">🪟 ${t("alerts_air")} <select name="air">${[0, 800, 1000, 1200, 1400, 1700, 2000].map((n) => `<option value="${n}" ${n === S.air ? "selected" : ""}>${n ? `${n} ppm` : t("alerts_never")}</option>`).join("")}</select></label><label class="at">🥶 ${t("alerts_frost")} <select name="frost">${[0, 3, 5, 7, 10].map((n) => `<option value="${n}" ${n === S.frost ? "selected" : ""}>${n ? `${n} °C` : t("alerts_never")}</option>`).join("")}</select></label><label class="at">🪴 ${t("alerts_plants")} <input type="time" name="plants" value="${esc(S.plants)}"></label>${box("shut", S.shut, t("alerts_shut"))}${box("night", S.night, t("alerts_night"))}<label class="at" data-at ${S.night ? "" : "hidden"}>${t("alerts_at")} <input type="time" value="${esc(S.night || "22:30")}"></label><div class="acts"><button class="btn p" data-ok>${t("save")}</button><button class="btn" data-test>${t("alerts_test")}</button><button class="btn" data-n>${t("back")}</button></div>`);
    const q = (s) => d.querySelector(s), read = () => ({ phones: [...d.querySelectorAll("[data-p]:checked")].map((c) => c.dataset.p), danger: q("[name=danger]").checked, open: q("[name=open]").checked, odd: q("[name=odd]").checked, empty: q("[name=empty]").checked, damp: Number(q("[name=damp]").value), wet: Number(q("[name=wet]").value), air: Number(q("[name=air]").value), frost: Number(q("[name=frost]").value), shut: q("[name=shut]").checked, plants: q("[name=plants]").value, night: q("[name=night]").checked ? q("[data-at] input").value : "" });
    d.onchange = () => { q("[data-at]").hidden = !q("[name=night]").checked; };
    d.onclick = async (e) => { const b = e.target.closest("button"); if (!b) return; if ("n" in b.dataset) return d.remove(); b.disabled = true; const ok = await this.act("alerts", { settings: read(), ...("test" in b.dataset && { test: true }) }); b.disabled = false; if (!ok) return; this.toast(t("test" in b.dataset ? "alerts_sent" : "saved")); if ("ok" in b.dataset) d.remove(); };
  }
  list(title, get, off, kind) { this.room = null; this.mode = { title, get, off, kind }; this.sheetH = null; this.sheet(true); }

  sheet(fresh) {
    const h = this._h, t = this.t; let el = this.$(".sheet"), title, list, sub = "", here = "";
    if (this.sliding) return;
    if (this.mode) { title = this.mode.title; list = this.mode.get(); } else {
      const r = this._plan.floors.flatMap((f) => f.rooms.map((q) => [f, q])).find(([, q]) => q.id === this.room); if (!r) return this.leave(); const [f, q] = r; title = q.name; here = (this.todo || []).filter((m) => m.room === q).map((m) => this.mate(m)).join(""); const T = H.roomTemp(h, q); if (T) sub = H.deg(h, T.v);
      const inRoom = [...f.items, ...f.openings].filter((o) => o.entity && within(q, o.x, o.y, 0.1)).map((o) => o.entity);
      list = [...new Set([...inRoom, ...(H.areaIndex(h)[q.area] || [])])].filter((e) => h.states[e] && !q.hide?.includes(e)); const ord = ["light", "camera", "lawn_mower", "switch", "cover", "climate", "media_player", "vacuum", "fan", "humidifier", "lock", "binary_sensor", "sensor"]; list.sort((a, b) => ord.indexOf(H.dom(a)) - ord.indexOf(H.dom(b)));
    }
    if (!el) { el = document.createElement("section"); el.className = "sheet"; this.rm.appendChild(el); this.bind(el); }
    const L = this.mode ? (this.mode.off ? list : []) : list.filter((e) => H.dom(e) === "light"), on = L.some((e) => h.states[e].state === "on");
    const html = `<header><button class="ib" data-a="back" aria-label="${t("back")}">${icon(this.mode ? "close" : "back")}</button><h2>${esc(title)}${sub ? `<small>${sub}</small>` : ""}</h2>${L.length ? `<button class="btn" data-a="${on ? "off" : "on"}">${icon("bulb")}${t(on ? "turn_off_room" : "turn_on_room")}</button>` : ""}</header><div class="rows">${here}${this.mode?.kind === "mates" ? this.todo.map((m) => this.mate(m)).join("") || `<p style="color:var(--dim);padding:0 8px">${t("mates_ok")}</p>` : this.mode?.kind === "night" ? this.nightRows() : (this.mode?.kind === "check" ? this.ill.map((q) => this.sick(q)) : list.map((e) => this.row(e))).join("") || (here ? "" : `<p style="color:var(--dim);padding:0 8px">${t(this.mode?.kind === "check" ? "all_ok" : "room_empty")}</p>`)}</div>`;
    this.list_ = L; if (html === this.sheetH) return; const y = el.querySelector(".rows")?.scrollTop; el.innerHTML = this.sheetH = html; if (!fresh && y) el.querySelector(".rows").scrollTop = y;
  }
  // En række fra en af de andre Mate-apps. Trykket går derhen, hvor den kan ordnes
  mate(m) {
    const at = m.when && new Date(m.when), tz = this._h.config?.time_zone, o = tz && this._h.locale?.time_zone !== "local" ? { timeZone: tz } : {};
    return `<button class="row mate ${esc(m.level)}" data-a="mate" data-id="${esc(m.id)}"><i aria-hidden="true">${esc(m.icon || "•")}</i><span class="nm"><span>${esc(m.text)}</span>${m.note || (this.mode && m.room) ? `<small>${esc([m.note, this.mode && m.room?.name].filter(Boolean).join(" · "))}</small>` : ""}</span>${at && !Number.isNaN(+at) ? `<span class="val">${esc(at.toLocaleTimeString(this.t.lang, { hour: "2-digit", minute: "2-digit", ...o }))}</span>` : ""}</button>`;
  }
  sick(q) {
    const t = this.t;
    const state = this._h.states[q.entity];
    const changed = state?.state === "unavailable" && state.last_changed ? Date.parse(state.last_changed) : NaN;
    const since = Number.isFinite(changed) ? new Date(changed).toLocaleString(this._h.language || "en", { dateStyle: "short", timeStyle: "short" }) : "";
    const hint = q.kind === "offline" ? [since && t("offline_since") + " " + since, t("offline_help")].filter(Boolean).join(" · ") : "";
    return `<div class="row" data-e="${esc(q.entity)}">${icon(q.kind)}<div class="nm" data-a="more"><div>${esc(q.name)}</div><small>${esc([q.room?.name, t(q.kind === "battery" ? "low_bat" : "no_conn"), hint].filter(Boolean).join(" · "))}</small></div>${q.v != null ? `<span class="val">${q.v} %</span>` : ""}${this.canEdit ? `<button class="ib" data-a="quiet" aria-label="${t("hide")} ${esc(q.name)}">${icon("hide")}</button>` : ""}</div>`; }
  async quieten(e) { const p = await this.full(); if (p && (await this.store({ ...p, quiet: e ? [...new Set([...(p.quiet || []), e])] : [] }))) { if (e) this.toast(this.t("hidden_ok")); if (this.mode) { this.state(); this.sheet(); } } }
  /* ----- robotten ----- */
  robot(i) {
    const h = this._h, e = i.entity, st = h.states[e]; if (!st) return null; const f = this._plan.floors.find((q) => q.items.includes(i)), T = (this.trails[e] ||= { pts: [], fail: 0, on: false }), on = ["cleaning", "mowing"].includes(st.state), out = on || st.state === "returning";
    if (on && !T.on && !["paused", "returning", "error"].includes(T.was)) { T.pts = []; T.fail = 0; } T.on = on; T.was = st.state;
    const m = Bot.mapOf(h, e), last = T.pts.at(-1); if (m) { if (m.dock) T.dock = m.dock; if (out && (!last || last[0] !== m.at[0] || last[1] !== m.at[1])) T.pts.push(m.at); if (st.state === "docked" && !m.dock) T.dock = m.at; }
    const pts = m?.path.length > 1 ? m.path : T.pts, dock = T.dock || Bot.HOME[Bot.asks(h, e)] || pts[0]; if (!pts.length || !dock) return { room: Bot.roomSaid(h, e, f) };
    const key = `${dock}|${i.x},${i.y},${i.turn}|${pts.length >> 3}`; if (T.key !== key) { T.key = key; T.put = Bot.place(f, i, dock, pts); } return { at: out ? T.put(m?.at || pts.at(-1)) : null, path: pts.slice(-4000).map(T.put), room: Bot.roomSaid(h, e, f) };
  }
  async askRobots() {
    if (this.asking || this.rp || this.ed || !this.vis || document.hidden || !this._h?.callWS || !this._plan) return; this.asking = true;
    for (const i of this._plan.floors.flatMap((f) => f.items)) if (i.entity && Bot.asks(this._h, i.entity) && ["cleaning", "returning"].includes(this._h.states[i.entity]?.state)) {
      const T = (this.trails[i.entity] ||= { pts: [], fail: 0, on: true, was: "cleaning" }); if (T.fail > 2) continue; // kortet kan ikke læses. Så bruges rummet i stedet
      try { const p = await Bot.askPosition(this._h, i.entity), l = T.pts.at(-1); if (p && (!l || l[0] !== p[0] || l[1] !== p[1])) { T.pts.push(p); this.state(); } T.fail = 0; } catch { T.fail++; }
    } this.asking = false;
  }
  /* ----- vægskærm ----- */
  get wall() { if (this.cfg?.wall != null) return !!this.cfg.wall; if (this.wallOn == null) try { this.wallOn = localStorage.getItem("roommate-wall") === "1"; } catch { this.wallOn = false; } return this.wallOn; }
  get idle() { return Date.now() - this.touched > 60000 && !this.ed && !this.rp && !this.$(".menu") && !this.$(".hello"); }
  panelTick() {
    if (!this.rm.isConnected || !this._h) return; const h = this.now().getHours(), dark = this.wall && this.idle && (h >= 22 || h < 6) && !this.al?.some((a) => a.kind === "danger"); this.rm.classList.toggle("dim", dark);
    if (dark) this.$(".night").textContent = new Date().toLocaleTimeString(this.t.lang, { hour: "2-digit", minute: "2-digit" }); if (this.wall && this.idle && !this.spotted && (this.room || this.mode)) this.leave();
  }
  notice(a, b) { // viser det rum, hvor der lige er sket noget, og går så tilbage til hele huset
    if (!this.idle || !this.sc || this.rm.classList.contains("dim") || !this._plan || (this.spotted && Date.now() - this.spotted < 8000)) return; const q = H.stirred(a, b, this._plan); if (!q) return; if (this.floor) { this.floor = null; this.sc.show(null); this.paint(); }
    const t = this.t, s = b.states[q.entity], d = H.dom(q.entity), what = d === "binary_sensor" ? t(H.OPENING.includes(s.attributes.device_class) ? "ago_open" : "ago_motion") : d === "light" ? t(s.state === "on" ? "ago_on" : "ago_off") : t("ago_new");
    this.$(".what")?.remove(); const el = document.createElement("div"); el.className = "what"; el.textContent = `${q.room.name} · ${what}: ${H.nameOf(b, q.entity)}`; this.rm.appendChild(el); this.spotted = Date.now(); this.sc.frame(q.room.id); clearTimeout(this.unspotT); this.unspotT = setTimeout(() => this.unspot(), 20000);
  }
  unspot() { clearTimeout(this.unspotT); this.spotted = null; this.$(".what")?.remove(); if (!this.room) this.sc?.frame(); }
  async keepAwake() { // én lås ad gangen, og ingen, hvis visningen er lukket, mens der blev spurgt
    if (!this.wall || document.hidden || this.lock || this.locking || !navigator.wakeLock) return; this.locking = true;
    try { const lock = await navigator.wakeLock.request("screen"); if (!this.wall || !this.isConnected) return void lock.release().catch(() => {}); this.lock = lock; lock.addEventListener("release", () => { if (this.lock === lock) this.lock = null; }); } catch { /* fx lavt batteri */ } finally { this.locking = false; }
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
      if (a === "mate") { const m = this.todo.find((q) => q.id === ev.target.closest("[data-id]").dataset.id); if (m?.url) { history.pushState(null, "", m.url); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); } else if (m) this.info(m.entity || m.entities?.[0]); return; }
      if (a === "back") return this.mode ? this.leave(true) : this.leave(); if (a === "off" || a === "on") return this.lights(this.list_, a === "on");
      const step = s?.attributes.target_temp_step || 0.5, warm = (by) => { // flere hurtige tryk lægges sammen, også før svaret er kommet
        const w = (this.want ||= {})[e], from = w && Date.now() - w.t < 3000 ? w.v : s.attributes.temperature, v = Math.min(s.attributes.max_temp ?? 99, Math.max(s.attributes.min_temp ?? -50, +(from + by).toFixed(2))); this.want[e] = { v, t: Date.now() }; this.call("climate", "set_temperature", { temperature: v }, e);
      };
      ({ nall: () => this.nightDone(), noff: () => this.call(H.dom(e), "turn_off", {}, e), nlock: () => this.call("lock", "lock", {}, e), toggle: async () => { const lamp = this._plan.floors.some((f) => f.items.some((i) => i.entity === e && LAMPS.includes(i.kind))); if (H.dom(e) === "switch" && s.state === "on" && !lamp && !(await ask(this.rm, `${H.nameOf(this._h, e)}: ${this.t("ask_off")}`, this.t, this.t("turn_off_room")))) return; this.toggle(e); }, more: () => this.about(e), quiet: () => this.quieten(e), mp: () => this.call("media_player", "media_play_pause", {}, e), vs: () => this.call("vacuum", "start", {}, e), vp: () => this.call("vacuum", "pause", {}, e), vh: () => this.call("vacuum", "return_to_base", {}, e), cu: () => this.call("cover", "open_cover", {}, e), cs: () => this.call("cover", "stop_cover", {}, e), cd: () => this.call("cover", "close_cover", {}, e), "t-": () => warm(-step), "t+": () => warm(step) })[a]?.();
    });
    el.addEventListener("input", (ev) => { if (ev.target.matches("input[type=range]")) this.sliding = true; });
    for (const n of ["pointerup", "pointercancel", "touchend"]) el.addEventListener(n, () => setTimeout(() => { if (this.sliding) { this.sliding = false; this.sheet(); } }, 400));
    el.addEventListener("change", (ev) => { const e = ev.target.closest("[data-e]")?.dataset.e, v = +ev.target.value; this.sliding = false; if (ev.target.dataset.r === "bri") this.call("light", "turn_on", { brightness_pct: v }, e); else this.call("media_player", "volume_set", { volume_level: v / 100 }, e); });
  }

  coverage() { // hvor meget af hvert rum kameraerne kan se
    if (this.look !== "cover" || !this._plan) return (this.cv = null); const by = new Map(); let seen = 0, area = 0, n = 0, planned = 0;
    for (const f of this._plan.floors) {
      const C = f.items.filter((i) => i.kind === "camera"); planned += C.filter((i) => i.planned).length; const L = C.filter((i) => !i.planned || this.planned !== false), P = L.map((i) => sight(f, i, (o) => H.isOpen(this._h, o.entity))); n += L.length;
      for (const r of f.rooms) { const q = covered(r, P); by.set(r, q); seen += q * areaOf(r); area += areaOf(r); }
    } return (this.cv = { by, n, planned, all: area ? seen / area : 0 });
  }
  makeLabels() {
    const h = this._h, box = this.$(".labels"); if (!this.sc) return (box.innerHTML = ""); this.tags = []; let html = "";
    for (const f of this.sc.floors) {
      for (const r of f.fl.rooms) { const T = this.pw || this.cv ? null : H.roomTemp(h, r), q = this.cv?.by.get(r); html += `<div class="lb">${esc(r.name)}${q != null ? `<b>${Math.round(q * 100)} %</b>` : ""}${T ? `<b>${H.deg(h, T.v)}</b>` : ""}</div>`; const [mx, my] = middle(r); this.tags.push({ f, x: mx, y: my, h: 0, room: r }); }
      for (const o of f.fl.openings) if (o.entity && H.isOpen(h, o.entity)) { html += `<div class="pin ${this.al?.some((a) => a.opening === o.id) ? "late" : ""}">${icon(o.type === "window" ? "window" : "door")}</div>`; this.tags.push({ f, x: o.x, y: o.y, h: WALL_H + 0.25 }); }
    }
    if (this.cv) for (const f of this.sc.floors) for (const c of f.cams) if (!c.it.planned || this.planned !== false) { html += `<div class="pin" style="background:${c.it.planned ? "#2a55c8" : "#a86f08"}">${icon("camera")}</div>`; this.tags.push({ f, x: c.it.x, y: c.it.y, h: c.y + 0.1 }); }
    for (const p of this.pw || []) if (p.w >= 1) { html += `<div class="lb pw">${H.watts(h, p.w)}</div>`; this.tags.push({ f: this.sc.floors.find((f) => f.fl === p.f), x: p.x, y: p.y, h: 0.9 }); }
    if (!this.cv && !this.pw) for (const q of this.ill || []) { html += `<div class="pin sick ${q.kind === "offline" ? "off" : ""}">${icon(q.kind)}</div>`; this.tags.push({ f: this.sc.floors.find((f) => f.fl === q.f), x: q.x, y: q.y, h: 1.1 }); }
    const near = new Map(); if (!this.cv && !this.pw) for (const q of this.todo || []) if (q.f) { const k = q.item || q.room; near.has(k) ? near.get(k).n++ : near.set(k, { q, n: 1 }); } // ét mærke pr. ting
    for (const { q, n } of near.values()) { html += `<div class="pin mate ${esc(q.level)}">${esc(q.icon || "•")}${n > 1 ? `<b>${n}</b>` : ""}</div>`; this.tags.push({ f: this.sc.floors.find((f) => f.fl === q.f), x: q.x, y: q.y, h: q.item ? 1.35 : 0.9 }); }
    if (!this.cv && !this.pw && !this.rp && this.power?.known) for (const f of this.sc.floors) for (const i of f.fl.items) if (i.entity && !near.has(i) && this.power.owner(i.entity)) { html += `<div class="pin go">${icon("bolt")}</div>`; this.tags.push({ f, x: i.x, y: i.y, h: 1.1 }); }
    if (this.hit) { const f = this.sc.floors.find((q) => q.fl === this.hit.f); if (f) { html += `<div class="pin here">${icon("pinned")}</div>`; this.tags.push({ f, x: this.hit.x, y: this.hit.y, h: this.hit.h }); } }
    const F0 = this.sc.floors[0], who = (this.ppl || []).map((p, i) => [p, F0?.spots?.[i]]).filter(([, q]) => q); // ét skilt til alle, der er hjemme
    if (who.length) { const m = (k) => who.reduce((n, [, q]) => n + q[k], 0) / who.length; html += `<div class="lb who">${esc(who.map(([p]) => p.name).join(" · "))}</div>`; this.tags.push({ f: F0, x: m("x"), y: m("y"), h: 1.15, soft: true }); }
    if (html !== this.lbH) { box.innerHTML = this.lbH = html; [...box.children].forEach((e) => { e._w = e.offsetWidth; e._h = e.offsetHeight; }); } this.labels();
  }
  labels() {
    if (!this.tags || !this.sc) return; const k = this.$(".labels").children, used = [], W = this.rm.clientWidth;
    const small = this.tags.map((g, i) => [g, k[i]]).sort((a, b) => (b[0].room ? b[0].room.w * b[0].room.d : 999) - (a[0].room ? a[0].room.w * a[0].room.d : 999));
    for (const [g, e] of small) { // store rum først, og et skilt vises kun, hvis der er plads
      if (!e) continue; let show = g.f.g.visible && !(this.room && g.room); const p = show && this.sc.project(g.f, g.x, g.h, g.y);
      if (show && p.ok) { const x = p.x > 0 && p.x < W ? Math.max(4, Math.min(W - e._w - 4, p.x - e._w / 2)) : p.x - e._w / 2, b = [x, p.y - e._h / 2, x + e._w, p.y + e._h / 2]; if ((g.room || g.soft) && used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1])) show = false; else { used.push(b); e.style.transform = `translate(${b[0].toFixed(1)}px,${b[1].toFixed(1)}px)`; } } else show = false;
      e.style.visibility = show ? "" : "hidden";
    }
  }
  /* ----- menuen: huse, start forfra, fil og slet ----- */
  shut() { this.$(".menu")?.remove(); this.$(".shade")?.remove(); }
  menu(again) {
    const t = this.t, old = this.$(".menu"), typed = old?.querySelector("[data-new]")?.value || ""; if (again && old?.contains(this.shadowRoot.activeElement) && this.shadowRoot.activeElement.matches("input[type=text]")) return;
    const y = old?.querySelector(".rows").scrollTop || 0; this.shut(); if (!again) this.leave(true);
    const el = document.createElement("section"), sh = document.createElement("div"), H0 = this.home, drawn = this._plan.floors.some((f) => f.rooms.length), it = (a, i, l, c = "", s = "") => `<button class="mi ${c}" data-a="${a}">${icon(i)}<span>${l}${s ? `<small>${s}</small>` : ""}</span></button>`;
    el.className = "sheet menu"; sh.className = "shade"; sh.onclick = () => this.shut();
    const list = this.fixed ? "" : `<h3>${t("homes")}</h3>${this.homes.map((h) => `<button class="mi" data-go="${esc(h.id)}" aria-current="${h.id === this.homeId}">${icon("home")}<span>${esc(h.name)}</span>${h.id === this.homeId ? icon("check") : ""}</button>`).join("")}`;
    const make = this.canEdit && !this.fixed ? `<form class="nw"><input type="text" data-new maxlength="60" placeholder="${t("new_home")}" aria-label="${t("new_home")}" value="${esc(typed)}"><button class="btn">${icon("plus")}${t("create")}</button></form>` : "";
    const mine = !this.canEdit || !H0 ? "" : `<h3>${t("this_home")}</h3><div style="padding:4px 8px"><input type="text" data-name maxlength="60" aria-label="${t("home_name")}" value="${esc(H0.name)}"></div><div class="mi"><span>${t("in_sidebar")}</span><button class="sw" role="switch" data-a="side" aria-checked="${H0.sidebar}" aria-label="${t("in_sidebar")}"></button></div>
      ${H0.plan?.site?.year ? `<p class="nt" style="padding:0 8px 6px">${[`${t("built")} ${esc(H0.plan.site.year)}`, H0.plan.site.living && `${esc(H0.plan.site.living)} ${t("living_area")}`].filter(Boolean).join(" · ")}</p>` : ""}${drawn ? it("buttons", "run", t("buttons")) : ""}${drawn && !this._h.demo ? it("alerts", "bell", t("alerts")) + it("insurance", "file", t("insurance")) : ""}${this._plan.quiet?.length ? it("unhide", "restore", `${t("unhide")} (${this._plan.quiet.length})`) : ""}${this._h.demo ? "" : it("models", "cube", t("models"))}
      <h3>${t("start_over")}</h3>${it("build", "build", t("build"))}${it("shots", "camera2", t("shots"))}${Object.keys(this._h.states).some((e) => e.startsWith("vacuum.")) ? it("bot", "vacuum", t("bot")) : ""}${it("site", "compass", t("site"))}${drawn ? it("clear", "edit", t("clear")) : ""}${H0.previous ? it("restore", "restore", t("restore")) : ""}${this.trash?.length ? it("undelete", "restore", `${t("undelete")}: ${esc(this.trash.join(", "))}`) : ""}
      <h3>${t("file")}</h3>${it("import", "file", t("import"), "", `JSON, ${PICTURES}`)}${drawn && !this._h.demo ? `${it("export", "save", t("export"), "", "JSON")}${it("image", "image", t("export_img"), "", t("img_types"))}` : ""}<h3>${t("danger")}</h3>${it("delete", "del", t("del_home"), "r")}${this.homes.length > 1 && !this.fixed ? it("reset", "del", t("del_all"), "r") : ""}`;
    const aw = Object.keys(this._h.entities || {}).find((e) => e.startsWith("switch.") && this._h.entities[e].platform === "roommate" && this._h.states[e]), as = aw && this._h.states[aw], when = as?.attributes.next && new Date(as.attributes.next).toLocaleTimeString(t.lang, { hour: "2-digit", minute: "2-digit" }), at = as?.attributes.status, sub = at === "waiting" ? t("away_waiting") : at === "running" ? `${t("away_running")}${when ? ` ${when}` : ""}` : t("away_txt"), usual = as?.attributes.typical ? `<br>${t("away_typical")}` : "", tg = (a, n, s, on) => `<div class="mi" style="min-height:58px"><span style="white-space:normal">${t(n)}<small>${s}</small></span><button class="sw" role="switch" data-a="${a}" aria-checked="${on}" aria-label="${t(n)}"></button></div>`;
    const look = `${this._h.demo ? "" : `${it("planner", "scene", t.lang === "da" ? "Rumplan" : "Room plan") + it("hub", "bell", `✨ ${esc(hubTitle(this._h))}`)}` + it("look", "scene", lookTitle(this._h))}${aw ? tg("away", "vac_on", sub + usual, as.state === "on") : ""}<h3>${t("this_screen")}</h3>${this.cfg?.wall != null ? "" : tg("wall", "wall", t("wall_txt"), this.wall)}<h3>${t("size_txt")}</h3><div class="seg sz">${["s", "auto", "l"].map((k) => `<button data-size="${k}" aria-pressed="${(this.size || "auto") === k}">${t(`size_${k}`)}</button>`).join("")}</div>`;
    const grow = drawn && !this._h.demo && (this.canEdit || this._plan.floors.some((f) => f.items.some((i) => PLANTS.includes(i.kind) && (i.water || i.entity || i.feed || i.pot)))) ? it("plants", "plants", t("plants")) : "";
    el.innerHTML = `<header><h2 style="padding-left:12px">RoomMate</h2><button class="ib" data-a="close" aria-label="${t("back")}">${icon("close")}</button></header><div class="rows">${list}${make}${grow}${look}${mine}</div>`;
    this.rm.append(sh, el); if (again) { el.style.animation = "none"; el.querySelector(".rows").scrollTop = y; }
    el.querySelector("form")?.addEventListener("submit", async (e) => { e.preventDefault(); const i = el.querySelector("[data-new]"), n = i.value.trim(); if (!n) return i.focus(); i.blur(); i.value = ""; const r = await this.act("create", { name: n }); if (r?.home) { this.shut(); this.go(r.home); } });
    el.querySelector("[data-name]")?.addEventListener("change", (e) => { const n = e.target.value.trim(); if (n) this.act("update", { name: n }); else e.target.value = H0.name; });
    el.addEventListener("click", async (e) => {
      const sz = e.target.closest("[data-size]")?.dataset.size; if (sz) { try { localStorage.setItem("roommate-size", sz); } catch { /* ingen lagerplads */ } this.fitScreen(true); return this.menu(true); }
      const go = e.target.closest("[data-go]")?.dataset.go, a = e.target.closest("[data-a]")?.dataset.a;
      if (go) { this.shut(); return this.go(go); } if (a === "close") return this.shut(); if (a === "wall") { this.wallOn = !this.wall; try { localStorage.setItem("roommate-wall", this.wallOn ? "1" : "0"); } catch { /* ingen lagerplads */ } if (this.wallOn) this.keepAwake(); else { this.lock?.release().catch(() => {}); this.lock = null; } return this.menu(true); }
      if (a === "away") { const b = e.target.closest("[data-a]"); b.disabled = true; try { await this._h.callService("switch", "toggle", {}, { entity_id: aw }); setTimeout(() => { if (this.$(".menu")) this.menu(true); }, 400); } catch (x) { this.toast(x?.message || t("failed")); b.disabled = false; } return; }
      if (a === "side") return this.act("update", { sidebar: !this.home.sidebar }); if (!a) return;
      this.shut();
      if (a === "planner") openPlanner(this); if (a === "hub") openHub(this._h); if (a === "insurance") this.insuranceDialog(); if (a === "plants") this.plantDialog(); if (a === "look") this.looks(); if (a === "build") areaPicker(this.rm, this._h, t, (p) => this.replace(p), this._plan.site); if (a === "shots") this.fromShots(); if (a === "bot") this.fromShots("bot"); if (a === "site") this.siteDialog(); if (a === "buttons") this.buttonDialog(); if (a === "alerts") this.alertDialog(); if (a === "unhide") this.quieten(null); if (a === "models") this.modelDialog(); if (a === "import") this.pickFile(); if (a === "export") this.download(); if (a === "image") this.picture();
      if (a === "restore" || a === "undelete") if (await this.act(a)) this.toast(t("restored"));
      if (a === "clear" && (await ask(this.rm, t("ask_clear"), t, t("clear_yes"), t("can_restore")))) { if (await this.store({ ...emptyPlan(), weather: this._plan.weather, north: this._plan.north }, true)) this.edit(); }
      if (a === "delete" && (await ask(this.rm, t("ask_del"), t, t("del_yes"), drawn ? t("can_restore") : ""))) { const own = location.pathname.startsWith(`/roommate-${this.homeId}`); const x = await this.act("delete"); if (x) { this.gone(x); if (own) { history.replaceState(null, "", "/roommate"); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: true } })); } } }
      if (a === "reset" && (await ask(this.rm, t("ask_all"), t, t("del_yes"), t("can_restore")))) { const x = await this.act("reset"); if (x) this.gone(x); }
    });
  }
  gone(x) { if (x.undo && !this._h.demo) offerUndo(this._h, "roommate", x.undo); else this.toast(this.t("deleted")); }
  async act(what, data = {}) { try { return (await this.api(what, data)) || {}; } catch (e) { console.warn("RoomMate", e); this.toast(this.t("failed")); return null; } }
  async replace(p, own) { // et nyt hus i stedet for det gamle. Det gamle kan gendannes
    if (this._plan.floors.some((f) => f.rooms.length) && !(await ask(this.rm, this.t("replace"), this.t, this.t("replace_yes"), this.t("can_restore")))) return false;
    const old = this._plan; if (await this.store({ weather: old.weather, ...(!own && { north: old.north, site: old.site }), season: old.season, buttons: old.buttons, quiet: old.quiet, people: old.people, openMin: old.openMin, ...Object.fromEntries(Object.entries(p).filter(([, v]) => v !== "" && v != null)) }, true)) { this.floor = null; return true; } return false;
  }
  dialog(html) { const d = document.createElement("div"); d.className = "hello"; d.style.zIndex = 8; d.innerHTML = `<div>${html}</div>`; this.rm.appendChild(d); return d; }
  pickFile() { // siger først, hvilke filer der kan læses
    const t = this.t, d = this.dialog(`<h2>${t("import")}</h2><p>${t("import_types")}.</p><p>${t("import_no")}</p><div class="acts"><button class="btn p" data-y>${icon("file")}${t("pick_file")}</button><button class="btn" data-n>${t("cancel")}</button></div><input type="file" accept=".json,application/json,image/*,.heic,.heif,.pdf" hidden>`), i = d.querySelector("input");
    d.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if ("y" in b.dataset) i.click(); else d.remove(); };
    i.onchange = async () => {
      const f = i.files[0]; if (!f) return; i.value = ""; if (/json/i.test(f.type + f.name)) { let p; try { p = await readPlan(f); } catch { return this.toast(t("bad_file")); } d.remove(); return this.importDialog(p); }
      if (/pdf/i.test(f.type + f.name)) return this.toast(t("no_pdf")); if (!/^image\//.test(f.type) && !/\.(jpe?g|png|webp|gif|bmp|svg|hei[cf]|avif)$/i.test(f.name)) return this.toast(t("bad_type")); d.remove(); this.edit(f);
    };
  }
  async fromShots(kind = "shots") { await this.edit(); this.ed?.panel(kind); }
  importDialog(p) { // man vælger selv, hvad der kommer med fra filen
    const t = this.t, all = (k) => p.floors.flatMap((f) => f[k]), dev = (i) => !!i.entity || LAMPS.includes(i.kind), gone = [...all("items"), ...all("openings")].filter((o) => o.entity && !this._h.states[o.entity]);
    const N = { fur: all("items").filter((i) => !dev(i)).length, dev: all("items").filter(dev).length, open: all("openings").length, photo: p.floors.filter((f) => f.photo).length }, L = Object.keys(N).filter((k) => N[k]);
    const d = this.dialog(`<h2>${esc(p.name || t("imp_what"))}</h2><p>${all("rooms").length} ${t("imp_rooms")}: ${esc(all("rooms").map((r) => r.name).join(", ").slice(0, 160))}</p>${L.length ? `<p><b>${t("imp_what")}</b></p>${L.map((k) => `<label class="ck"><input type="checkbox" data-k="${k}" checked>${t(`imp_${k}`)}${k === "photo" ? "" : ` (${N[k]})`}</label>`).join("")}` : ""}${gone.length ? `<label class="ck"><input type="checkbox" data-k="unlink" checked>${t("imp_unlink")} (${gone.length})</label>` : ""}<div class="acts"><button class="btn p" data-y="1">${t("imp_go")}</button><button class="btn" data-y="2">${t("imp_edit")}</button><button class="btn" data-n>${t("cancel")}</button></div>`);
    d.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; if ("n" in b.dataset) return d.remove(); const on = (k) => d.querySelector(`[data-k=${k}]`)?.checked ?? true;
      if (gone.length && on("unlink")) for (const o of gone) delete o.entity; // stadig samme ting, bare uden enhed
      const was = new Set(gone); for (const f of p.floors) { f.items = f.items.filter((i) => on(dev(i) || was.has(i) ? "dev" : "fur")); if (!on("open")) f.openings = []; if (!on("photo")) delete f.photo; }
      const m = b.dataset.y; d.remove(); if ((await this.replace(p, true)) && m === "2") { await this.edit(); if (this.ed) { this.ed.tab = "all"; this.ed.panel("thing"); } }
    };
  }
  fileName(ext) { return `roommate-${(this.home?.name || "plan").toLowerCase().replace(/[^a-z0-9æøå]+/g, "-")}.${ext}`; }
  async give(blob, name) { // på telefonen åbnes del-menuen, ellers hentes filen
    const file = new File([blob], name, { type: blob.type });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) { try { return await navigator.share({ files: [file] }); } catch (e) { if (e.name === "AbortError") return; if (e.name === "NotAllowedError") { // tog filen lang tid at lave, skal der trykkes én gang til
      const t = this.t, d = this.dialog(`<h2>${t("file_ready")}</h2><div class="acts"><button class="btn p" data-y>${icon("save")}${t("save_share")}</button><button class="btn" data-n>${t("cancel")}</button></div>`); d.onclick = (x) => { const b = x.target.closest("button"); if (!b) return; d.remove(); if ("y" in b.dataset) navigator.share({ files: [file] }).catch(() => {}); }; return; } } }
    const l = document.createElement("a"); l.href = URL.createObjectURL(blob); l.download = name; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000);
  }
  async download() { const p = await this.full(); if (p) return this.give(new Blob([JSON.stringify(p)], { type: "application/json" }), this.fileName("json")); }
  picture() {
    const t = this.t, d = this.dialog(`<h2>${t("export_img")}</h2><p>${t("img_pick")}</p>${EXPORTS.map((k) => `<button class="mi" data-k="${k}">${icon("image")}<span>${k.toUpperCase()}<small>${t(`t_${k}`)}</small></span></button>`).join("")}<div class="acts"><button class="btn" data-n>${t("cancel")}</button></div>`);
    d.onclick = async (e) => { const b = e.target.closest("button"); if (!b) return; if ("n" in b.dataset) return d.remove(); d.querySelectorAll("button").forEach((q) => { q.disabled = true; }); try { const f = await this.planFile(b.dataset.k); d.remove(); await this.give(f, this.fileName(b.dataset.k)); } catch (x) { console.warn("RoomMate", x); d.remove(); this.toast(t("failed")); } };
  }
  async planFile(ext) { // plantegningen som fil
    let top = null; try { top = await topViews(this._plan, (id) => loadModel(this._h, id)); } catch (e) { console.warn("RoomMate", e); }
    const d = drawing(this._plan, this.home?.name || "RoomMate", this.t.lang, top); if (ext === "svg") return new Blob([d.svg], { type: "image/svg+xml" });
    const im = new Image(), c = document.createElement("canvas"), k = Math.min(2, 4000 / Math.max(d.w, d.h)), g = c.getContext("2d");
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(d.svg); await im.decode(); c.width = Math.round(d.w * k); c.height = Math.round(d.h * k); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    const blob = await new Promise((done, no) => c.toBlob((b) => (b ? done(b) : no(new Error("canvas"))), ext === "pdf" ? "image/jpeg" : "image/png", 0.92)); return ext === "pdf" ? pdf(new Uint8Array(await blob.arrayBuffer()), c.width, c.height) : blob;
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
    this.ed = new Editor(this.rm, { plan, hass: this._h, t: this.t, floor: this.floor, picture, toast: (s) => this.toast(s), api: (w, d) => this.api(w, d), things: things(), save: async (p) => { if (!(await this.store(p))) return false; this._plan = p; return true; }, close: () => { this.ed.remove(); this.ed = null; this.rev = null; this.go(this.homeId); this.mount(); } }); this.run();
  }

  async modelDialog() { // hentede modeller, hvem der har lavet dem, og dem en indlæst plan mangler
    const t = this.t, r = await this.act("models", { do: "list" }); if (!r) return; const used = new Map(this.homes.flatMap((h) => h.plan?.floors || []).concat(this._plan.floors).flatMap((f) => f.items).filter((i) => i.model).map((i) => [i.model, i.name])), d = document.createElement("div"); d.className = "hello"; d.style.zIndex = 8; let L = r.models;
    const show = () => {
      const miss = [...used].filter(([id]) => !L.some((m) => m.id === id)), mb = L.reduce((n, m) => n + (m.size || 0), 0) / 1e6;
      d.innerHTML = `<div><h2>${t("models")}</h2><p>${t(L.length || miss.length ? "models_txt" : "models_none")}${L.length ? ` ${mb.toLocaleString(t.lang, { maximumFractionDigits: 1 })} MB.` : ""}</p>${miss.map(([id, n]) => `<div class="mi">${icon("warn")}<span>${esc(n || id)}<small>${t("model_missing")}</small></span>${/^up-/.test(id) ? "" : `<button class="btn" data-get="${esc(id)}">${t("model_get")}</button>`}</div>`).join("")}${L.map((m) => `<div class="mi">${icon("cube")}<span>${esc(m.name)}<small>${/^https:/.test(m.url) ? `<a href="${esc(m.url)}" target="_blank" rel="noreferrer">${esc([m.author, m.license, m.source].filter(Boolean).join(" · "))}</a>` : ""}${used.has(m.id) ? ` ${t("in_use")}` : ""}</small></span>${used.has(m.id) ? "" : `<button class="ib" data-rm="${esc(m.id)}" aria-label="${t("del")} ${esc(m.name)}">${icon("del")}</button>`}</div>`).join("")}<div class="acts"><button class="btn" data-n>${t("back")}</button></div></div>`;
    }; show(); this.rm.appendChild(d); let got = false;
    d.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; const { get, rm } = b.dataset; if ("n" in b.dataset) { d.remove(); if (got) this.mount(); return; } b.disabled = true;
      if (rm) { const q = await this.act("models", { do: "delete", model: rm }); if (q) { L = q.models; forget(rm); } } if (get) { try { await this.api("models", { do: "fetch", model: get }); got = true; L = (await this.api("models", { do: "list" })).models; } catch (x) { console.warn("RoomMate", x); this.toast(t(/key/.test(x?.message) ? "model_key" : "model_err")); } } show();
    };
  }
  buttonDialog() {
    const t = this.t, h = this._h, on = new Set(this._plan.buttons || []), L = Object.keys(h.states).filter((e) => /^(script|scene)\./.test(e) && !h.entities?.[e]?.hidden).sort((a, b) => on.has(b) - on.has(a) || H.nameOf(h, a).localeCompare(H.nameOf(h, b))), d = document.createElement("div"); d.className = "hello"; d.style.zIndex = 8;
    d.innerHTML = `<div><h2>${t("buttons")}</h2><p>${t(L.length ? "buttons_txt" : "buttons_none")}</p>${L.length > 8 ? `<input type="search" placeholder="${t("search")}" aria-label="${t("search")}">` : ""}${L.map((e) => `<label class="ck"><input type="checkbox" value="${esc(e)}" ${on.has(e) ? "checked" : ""}><span>${esc(H.nameOf(h, e))}</span></label>`).join("")}<div class="acts" style="position:sticky;bottom:-20px;background:var(--sheet);padding:12px 0">${L.length ? `<button class="btn p" data-ok>${t("save")}</button>` : ""}<button class="btn" data-n>${t("cancel")}</button></div></div>`;
    this.rm.appendChild(d); const full = () => { const n = d.querySelectorAll("input:checked").length; d.querySelectorAll("[type=checkbox]:not(:checked)").forEach((c) => { c.disabled = n >= 12; }); }; full();
    d.oninput = (e) => { if (e.target.type === "search") { const q = e.target.value.toLowerCase(); d.querySelectorAll(".ck").forEach((l) => { l.hidden = !l.textContent.toLowerCase().includes(q); }); } else full(); };
    d.onclick = async (e) => { const b = e.target.closest("button"); if (!b) return; const pick = [...d.querySelectorAll("input:checked")].map((c) => c.value); d.remove(); if (!("ok" in b.dataset)) return; const p = await this.full(); if (p && (await this.store({ ...p, buttons: pick }))) this.sc?.frame(); };
  }

  /* ----- husets mål og retning ----- */
  siteDialog() {
    const t = this.t, S = this._h.states, zones = Object.keys(S).filter((e) => e.startsWith("zone.")).sort((a, b) => (b === "zone.home") - (a === "zone.home")), d = document.createElement("div"); d.className = "hello"; d.style.zIndex = 8;
    const dk = (this._h.config?.country || (t.lang === "da" ? "DK" : "")) === "DK"; let mode = dk ? "adr" : "zone", L = [], bbr = null;
    d.innerHTML = `<div><h2>${t("site")}</h2><p>${t("site_txt")}</p><div class="seg2" style="margin-bottom:10px"><button class="tab" data-m2="adr">${t("by_address")}</button><button class="tab" data-m2="zone">${t("by_zone")}</button></div><input type="search" placeholder="${t("address_ph")}" aria-label="${t("address_ph")}" autocomplete="off"><select aria-label="${t("place")}">${(zones.length ? zones : ["zone.home"]).map((z) => `<option value="${esc(z)}">${esc(S[z] ? H.nameOf(this._h, z) : t("this_home"))}</option>`).join("")}</select><div class="out" aria-live="polite"></div><div class="acts"><button class="btn p" data-q>${t("search")}</button><button class="btn" data-n>${t("cancel")}</button></div></div>`;
    this.rm.appendChild(d); const out = d.querySelector(".out"), inp = d.querySelector("[type=search]"), sel = d.querySelector("select"), q = d.querySelector("[data-q]");
    const show = () => { inp.hidden = mode !== "adr"; sel.hidden = mode === "adr"; d.querySelectorAll("[data-m2]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m2 === mode)); }; show();
    const n1 = (v) => v.toLocaleString(t.lang, { maximumFractionDigits: 1 }), busy = async (f) => { q.disabled = true; out.innerHTML = ""; try { return await f(); } catch (x) { console.warn("RoomMate", x); out.innerHTML = `<p>${t("site_net")}</p>`; return null; } finally { q.disabled = false; } };
    const homes = async (data) => {
      const r = await busy(() => this.api("site", data)); if (!r) return; L = r.buildings; bbr = r.bbr;
      const info = bbr ? `<p style="margin:12px 0 0">BBR: ${[bbr.year && `${t("built")} ${bbr.year}`, bbr.living && `${bbr.living} ${t("living_area")}`, bbr.levels && `${bbr.levels} ${t("levels")}`].filter(Boolean).join(" · ")}</p>` : r.bbr_error ? `<p style="margin:12px 0 0">${t(`bbr_${r.bbr_error}`)}</p>` : data.address ? `<p style="margin:12px 0 0;font-size:13px">${t("bbr_tip")}</p>` : "";
      out.innerHTML = info + (!L.length ? `<p>${t("site_none")}</p>` : `<h3>${t("site_pick")}</h3>${L.map((b, i) => `<button class="mi" data-i="${i}">${icon("home")}<span>${n1(b.w)} × ${n1(b.d)} m<small>${[b.name && esc(b.name), `${n1(b.area)} m²`, b.levels && `${n1(b.levels)} ${t("levels")}`, b.year && `${t("built")} ${esc(b.year)}`, b.dist > 0 && `${b.dist} ${t("away")}`].filter(Boolean).join(" · ")}</small></span></button>`).join("")}<p style="margin:8px 0 0;font-size:13px">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a></p>`);
    };
    const search = async () => {
      if (mode === "zone") return homes({ zone: sel.value }); const text = inp.value.trim(); if (text.length < 3) return inp.focus();
      const r = await busy(() => this.api("address", { text })); if (!r) return; const A = r.addresses;
      out.innerHTML = A.length ? A.map((a) => `<button class="mi" ${a.id ? `data-adr="${esc(a.id)}"` : `data-more="${esc(a.name)}"`}>${icon(a.id ? "home" : "more")}<span>${esc(a.name)}</span></button>`).join("") : `<p>${t("address_none")}</p>`;
    };
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); search(); } };
    d.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return; const D = b.dataset;
      if ("n" in D) return d.remove(); if (D.m2) { mode = D.m2; out.innerHTML = ""; return show(); } if ("q" in D) return search(); if (D.adr) return homes({ address: D.adr }); if (D.more) { inp.value = `${D.more} `; return inp.focus(); }
      if (D.i) {
        const c = L[+D.i], year = bbr?.year || +c.year || null, site = { w: c.w, d: c.d, poly: c.poly, ...(year && { year }), ...(bbr?.living && { living: bbr.living }) }, any = this._plan.floors.some((f) => f.rooms.length); d.remove();
        const p = await this.full(); if (!p) return;
        if (await this.store({ ...p, site, north: c.up })) { this.toast(t("site_done")); if (!any) areaPicker(this.rm, this._h, t, (x) => this.replace(x), site); }
      }
    };
  }
}
if (!customElements.get("roommate-view")) customElements.define("roommate-view", RoomMateView);
