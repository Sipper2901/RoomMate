import { bounds, shape, slants, cutBox, middle, wallLines, wallPieces, nearestWall, placeOnWall, footprint, roomAt, uid, buildFromAreas, emptyPlan, roomKind, onWall, connect, placeDevice, placer, furnish, surface, LAMPS, SHUTOFFS, SOFT, SIZE, stretch, resize, outer } from "./plan.js";
import { fromAI, readers, PAPER, sized } from "./ai.js";
import { readMap, mapsOf, pixelsPerMeter, namesFor, floorFrom } from "./robotmap.js";
import { Walk } from "./walk.js";
import { sight, FOV, RANGE } from "./cams.js";
import { COLORS as SWATCH, KINDS_DRAWN } from "./furniture.js";
import { Preview } from "./preview.js";
import { loadModel, english, guess, fitModel, readModel, BRANDS } from "./models.js";
import { GROUPS } from "./i18n.js";
import { areaInfo, nameOf, dom, OPENING, areaIndex, unplaced, isOpen } from "./ha.js";
import { icon, esc } from "./ui.js";
import { findRooms } from "./detect.js";

const LIFT = ["model", "tablelamp", "speaker", "soundbar", "console", "projector", "router", "camera", "coffeemachine", "microwave", "pizzaoven", "cactus", "printer", "computer", "sensor", "plug", "watervalve", "gasvalve", "fusebox"], COLS = 12;
const thumb = (k, url) => { const i = KINDS_DRAWN.indexOf(k); return `<i class="th" style="background-image:url(${esc(url)});background-size:${COLS * 78}px auto;background-position:-${(i % COLS) * 78}px -${Math.floor(i / COLS) * 78}px"></i>`; };
const DOMAINS = { ...Object.fromEntries(LAMPS.map((k) => [k, ["light", "switch"]])), ...Object.fromEntries(["tv", "speaker", "towerspeaker", "soundbar", "console", "projector"].map((k) => [k, ["media_player", "switch"]])), camera: ["camera", "binary_sensor"], mower: ["lawn_mower"], aircon: ["climate"], heatpump: ["climate", "water_heater", "sensor", "switch"], evcharger: ["switch", "sensor", "lock"], vacuum: ["vacuum"], watervalve: ["valve", "switch"], gasvalve: ["valve", "switch"], radiator: ["climate", "switch", "sensor"], fireplace: ["climate", "switch", "binary_sensor"], plant: ["sensor"], palm: ["sensor"], cactus: ["sensor"] };
export const PLANTS = ["plant", "palm", "cactus"];
const COLORS = { bath: "#cfe0e2", kitchen: "#f0ddb4", living: "#f3d3b3", bed: "#dcd3e6", kid: "#d8e4c4", office: "#d3dcea", hall: "#e6ddcf", outdoor: "#c8d9ae", room: "#eadfce" };
const g1 = (n) => Math.round(n * 10) / 10, clone = (o) => JSON.parse(JSON.stringify(o));

// Eget spørgsmål i stedet for browserens, som nogle apps ikke viser
export const ask = (host, text, t, yes, note = "") => new Promise((done) => {
  const el = document.createElement("div"); el.className = "hello"; el.style.zIndex = 8;
  el.innerHTML = `<div role="alertdialog"><h2>${esc(text)}</h2>${note ? `<p>${esc(note)}</p>` : ""}<div class="acts"><button class="btn p" data-y>${yes}</button><button class="btn" data-n>${t("cancel")}</button></div></div>`;
  el.onclick = (e) => { const b = e.target.closest("button"); if (b) { el.remove(); done("y" in b.dataset); } };
  host.appendChild(el); el.querySelector("[data-n]").focus();
});

export const readPlan = async (file) => { // giver fejl, hvis filen ikke er en plan
  const p = JSON.parse(await file.text());
  if (!Array.isArray(p.floors) || !p.floors.length || !p.floors.every((x) => Array.isArray(x.rooms) && Array.isArray(x.items) && Array.isArray(x.openings))) throw new Error("plan");
  // hver etage og ting skal have sit eget id, også i en fil, der er rettet i hånden eller sat sammen af to
  const seen = new Set(), own = (o, k) => { if (!o || typeof o !== "object") throw new Error("plan"); if (typeof o.id !== "string" || !o.id || seen.has(o.id)) o.id = uid(k); seen.add(o.id); };
  for (const f of p.floors) { own(f, "f"); f.rooms.forEach((o) => own(o, "r")); f.openings.forEach((o) => own(o, "o")); f.items.forEach((o) => own(o, "t")); }
  return { ...emptyPlan(), ...p };
};

/* ---------- første gang: vælg områder ---------- */
export function areaPicker(host, hass, t, done, size) {
  const floors = Object.values(hass.floors || {}).sort((a, b) => (a.level ?? 0) - (b.level ?? 0)), areas = Object.values(hass.areas || {});
  const groups = [...floors.map((f) => ({ id: f.floor_id, name: f.name, areas: areas.filter((a) => a.floor_id === f.floor_id) })), { id: null, name: t("no_floor"), areas: areas.filter((a) => !a.floor_id || !hass.floors?.[a.floor_id]) }].filter((g) => g.areas.length);
  const el = document.createElement("div"); el.className = "hello";
  el.innerHTML = `<div><h2>${t("pick_areas")}</h2>${groups.map((g, i) => `<h3>${esc(g.name)}</h3>${g.areas.map((a) => `<label class="ck"><input type="checkbox" data-g="${i}" value="${esc(a.area_id)}" ${(g.id || !floors.length) && !/server|netværk|network|system/i.test(a.name + g.name) ? "checked" : ""}>${esc(a.name)}</label>`).join("")}`).join("")}<div class="acts"><button class="btn p" data-ok>${t("build")}</button><button class="btn" data-no>${t("cancel")}</button></div></div>`;
  const ok = el.querySelector("[data-ok]"), upd = () => { ok.disabled = !el.querySelector("input:checked"); };
  el.addEventListener("change", upd); upd();
  el.querySelector("[data-no]").onclick = () => { el.remove(); };
  ok.onclick = () => {
    const pick = groups.map((g, i) => ({ name: g.id ? g.name : floors.length ? g.name : t("floor") + " 1", areas: [...el.querySelectorAll(`input[data-g="${i}"]:checked`)].map((c) => ({ id: c.value, name: hass.areas[c.value].name, ...areaInfo(hass, c.value) })) }));
    el.remove(); done(buildFromAreas(pick, "", size));
  };
  host.appendChild(el);
}

// Et foto gjort lille, så otte kan sendes på én gang
async function small(file) {
  const url = URL.createObjectURL(file); try { const im = new Image(); im.src = url; await im.decode(); const k = Math.min(1, 1024 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); let q = 0.8, s; do { s = c.toDataURL("image/jpeg", q); q -= 0.15; } while (s.length > 480000 && q > 0.2); return s; } catch { return null; } finally { URL.revokeObjectURL(url); }
}
/* ---------- tegneværktøjet ---------- */
export class Editor {
  constructor(host, { plan, hass, t, floor, save, close, toast, picture, api, things }) {
    this.pics = []; Object.assign(this, { host, hass, t, save, close: () => { if (!this.gone) close(); }, toast, api, things }); /* lukkes den, mens der gemmes, må den ikke lukkes igen */ this.plan = this.lift(clone(plan));
    if (!this.plan.floors.length) this.plan.floors.push({ id: uid("f"), name: t("floor") + " 1", rooms: [], openings: [], items: [] });
    this.fi = Math.max(0, this.plan.floors.findIndex((f) => f.id === floor));
    this.hist = []; this.tool = null; this.sel = null; this.ptr = new Map(); this.orig = JSON.stringify(this.plan);
    this.el = document.createElement("div"); this.el.className = "ed";
    this.el.innerHTML = `<div class="hd"></div><div class="cv"><svg></svg><div class="hint"></div></div><div class="ft"></div>`;
    host.appendChild(this.el);
    this.svg = this.el.querySelector("svg"); this.ft = this.el.querySelector(".ft");
    this.events(); requestAnimationFrame(() => { this.fit(); this.all(); if (picture) this.setPhoto(picture); });
    this.ro = new ResizeObserver(() => { if (!this.fitted) this.fit(); this.draw(); }); this.ro.observe(this.svg);
  }
  lift(p) { for (const f of p.floors) if (f.photo?.src?.startsWith("data:")) f.photo.src = `#${this.pics.push(f.photo.src) - 1}`; return p; }
  pic(src) { return src[0] === "#" ? this.pics[+src.slice(1)] : src; }
  get f() { return this.plan.floors[this.fi]; }
  remove() { this.gone = true; clearInterval(this.watchBot); this.walk?.close(); this.pre?.dispose(); this.ro.disconnect(); this.el.remove(); }
  mark() { this.hist.push(JSON.stringify(this.plan)); if (this.hist.length > 60) this.hist.shift(); }
  undo() { const s = this.hist.pop(); if (!s) return; this.plan = JSON.parse(s); this.fi = Math.min(this.fi, this.plan.floors.length - 1); this.sel = null; if (this.pan) this.panel(this.pan); this.all(); }
  fit() {
    const W = this.svg.clientWidth, H = this.svg.clientHeight; if (!W || !H) return;
    const b = bounds(this.f), w = b.x1 - b.x0, h = b.y1 - b.y0; this.s = Math.min((W - 50) / w, (H - 80) / h, 110);
    this.ox = (W - w * this.s) / 2 - b.x0 * this.s; this.oy = (H - h * this.s) / 2 + 8 - b.y0 * this.s; this.fitted = true;
  }
  all() { const q = this.f.rooms.find((r) => r.id === this.sel); if (q) this.last = q.id; this.head(); this.draw(); this.foot(); this.reveal(); }
  reveal() { // den valgte ting skal kunne ses over panelet, og et kamera sammen med hele sit synsfelt
    if (this.seen === this.sel || this.drag) return; this.seen = this.sel; const h = this.sel && this.find(this.sel); if (!h) return;
    requestAnimationFrame(() => { const W = this.svg.clientWidth, H = this.svg.clientHeight, o = h.o; if (!W || !H || this.sel !== o.id) return; let [x, y] = h.k === "rooms" ? middle(o) : [o.x, o.y]; const cam = o.kind === "camera"; if (cam) { const [a, b] = this.tip(o); this.s = Math.max(12, Math.min(this.s, (W - 70) / Math.max(0.1, Math.abs(a - x)), (H - 70) / Math.max(0.1, Math.abs(b - y)))); x = (x + a) / 2; y = (y + b) / 2; } const X = this.X(x), Y = this.Y(y); if (cam || X < 40 || X > W - 40 || Y < 40 || Y > H - 40) { this.ox = W / 2 - x * this.s; this.oy = H / 2 - y * this.s; } this.draw(); });
  }
  head() {
    const h = this.el.querySelector(".hd"), t = this.t;
    // Knapperne bliver de samme hele tiden. Ellers går trykket på Gem tabt, når man kommer direkte fra et felt
    if (!h.firstChild) h.innerHTML = `<button class="ib" data-a="close" aria-label="${t("cancel")}">${icon("close")}</button><div class="scroll"></div><button class="ib" data-a="undo" aria-label="${t("undo")}">${icon("undo")}</button><button class="btn p" data-a="save">${t("save")}</button>`;
    const undo = h.querySelector("[data-a=undo]"); undo.disabled = !this.hist.length; undo.style.opacity = undo.disabled ? 0.35 : "";
    h.querySelector(".scroll").innerHTML = `${this.plan.floors.map((f, i) => `<button class="tab" data-f="${i}" aria-pressed="${i === this.fi}">${esc(f.name)}</button>`).join("")}<button class="ib" data-a="addf" aria-label="${t("floor")}">${icon("plus")}</button>`;
    h.onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.f) { if (+b.dataset.f === this.fi) this.panel("floor"); else { this.fi = +b.dataset.f; this.sel = null; this.tool = null; this.fit(); if (this.pan) this.panel(this.pan); this.all(); } } else if (b.dataset.a === "undo") this.undo();
      else if (b.dataset.a === "addf") { this.mark(); this.plan.floors.push({ id: uid("f"), name: `${t("floor")} ${this.plan.floors.length + 1}`, rooms: [], openings: [], items: [] }); this.fi = this.plan.floors.length - 1; this.sel = null; this.tool = null; this.fit(); if (this.pan) this.panel(this.pan); this.all(); } else if (b.dataset.a === "close") { if (JSON.stringify(this.plan) === this.orig || (await ask(this.el, t("discard"), t, t("discard_yes")))) this.close(); } else if (b.dataset.a === "save") {
        b.disabled = true; await this.rubs;
        const p = clone(this.plan); for (const f of p.floors) if (f.photo) f.photo.src = this.pic(f.photo.src);
        for (const f of p.floors) { const L = wallLines(f); f.openings = f.openings.filter((o) => L.some((w) => onWall(w, o))); }
        p.floors = p.floors.filter((f) => f.rooms.length || f.items.length || f.photo || p.floors.length === 1);
        if (await this.save(p)) this.close(); else b.disabled = false;
      }
    };
  }
  X(x) { return x * this.s + this.ox; } Y(y) { return y * this.s + this.oy; }
  draw() {
    if (!this.s) return;
    const f = this.f, s = this.s, X = (n) => this.X(n).toFixed(1), Y = (n) => this.Y(n).toFixed(1), out = [], sel = this.sel;
    const W = this.svg.clientWidth, H = this.svg.clientHeight;
    for (let x = Math.ceil(-this.ox / s); x * s + this.ox < W; x++) out.push(`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#e0d6c4"/>`);
    for (let y = Math.ceil(-this.oy / s); y * s + this.oy < H; y++) out.push(`<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#e0d6c4"/>`);
    if (f.photo) out.push(`<image href="${esc(this.pic(f.photo.src))}" x="${X(f.photo.x)}" y="${Y(f.photo.y)}" width="${f.photo.w * s}" height="${f.photo.w * f.photo.ratio * s}" preserveAspectRatio="none" opacity=".6" ${this.tool === "photo" ? 'data-photo="1"' : ""}/>`);
    const num1 = (n) => n.toLocaleString(this.t.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const site = this.plan.site; if (site) { const b = bounds(f), cx = f.rooms.length ? (b.x0 + b.x1) / 2 : 0, cy = f.rooms.length ? (b.y0 + b.y1) / 2 : 0; out.push(`<path pointer-events="none" d="M${site.poly.map(([x, y]) => `${X(cx + x)} ${Y(cy + y)}`).join("L")}Z" fill="none" stroke="#2a55c8" stroke-width="2" stroke-dasharray="9 6"/>`); }
    for (const r of f.rooms) out.push(`<path data-id="${esc(r.id)}" d="M${shape(r).map(([x, y]) => `${X(x)} ${Y(y)}`).join("L")}Z" fill="${COLORS[r.outdoor ? "outdoor" : r.kind] || COLORS.room}" fill-opacity="${this.tool === "erase" ? 0.12 : f.photo ? 0.45 : 1}" ${r.outdoor ? 'stroke="#8fa56f" stroke-dasharray="6 5" stroke-width="2"' : ""}/>`);
    for (const p of wallPieces(f)) { const h = p.o === "h", th = Math.max(4, 0.12 * s); out.push(h ? `<rect pointer-events="none" x="${X(p.a)}" y="${this.Y(p.c) - th / 2}" width="${(p.b - p.a) * s}" height="${th}" fill="${p.h < 1 ? "#b8d3dc" : "#4a4038"}"/>` : `<rect pointer-events="none" x="${this.X(p.c) - th / 2}" y="${Y(p.a)}" width="${th}" height="${(p.b - p.a) * s}" fill="${p.h < 1 ? "#b8d3dc" : "#4a4038"}"/>`); }
    for (const w of slants(f)) out.push(`<line pointer-events="none" x1="${X(w.x1)}" y1="${Y(w.y1)}" x2="${X(w.x2)}" y2="${Y(w.y2)}" stroke="#4a4038" stroke-width="${Math.max(4, 0.12 * s)}" stroke-linecap="round"/>`);
    const flat = (i) => i.kind === "rug" || i.kind === "roundrug", rank = (i) => (flat(i) ? 0 : SOFT.has(i.kind) ? 2 : 1), items = [...f.items].sort((a, b) => rank(a) - rank(b));
    for (const i of f.items) if (i.kind === "camera") { const on = sel === i.id, P = sight(f, i, (o) => isOpen(this.hass, o.entity)), c = i.planned ? "#2a55c8" : "#c98a12"; out.push(`<path pointer-events="none" d="M${P.map(([x, y]) => `${X(x)} ${Y(y)}`).join("L")}Z" fill="${c}" fill-opacity="${on ? 0.26 : 0.13}" stroke="${c}" stroke-width="${on ? 2 : 1.2}"/>`); }
    for (const i of items) {
      const [w, d] = footprint(i), on = sel === i.id, lamp = LAMPS.includes(i.kind), col = on ? "#f2742c" : i.entity ? "#a5601b" : "#8d7d6a";
      if (lamp) out.push(`<circle data-id="${esc(i.id)}" cx="${X(i.x)}" cy="${Y(i.y)}" r="${Math.max(9, 0.2 * s)}" fill="${i.entity ? "#ffc861" : "#fff"}" stroke="${col}" stroke-width="2.5"/>`);
      else {
        const small = Math.max(w, d) < 0.3, ww = small ? 0.3 : w, dd = small ? 0.3 : d;
        out.push(`<rect data-id="${esc(i.id)}" x="${X(i.x - ww / 2)}" y="${Y(i.y - dd / 2)}" width="${ww * s}" height="${dd * s}" rx="${Math.min(6, 0.07 * s)}" fill="${on ? "#ffe3cc" : i.c && /^#[0-9a-f]{6}$/i.test(i.c) ? i.c : flat(i) ? "#e3b79e" : "#fffaf0"}" fill-opacity="${flat(i) ? 0.6 : i.c && !on ? 0.75 : 0.95}" stroke="${col}" stroke-width="${on ? 2.5 : 1.4}"/>`);
        const a = ((i.rot || 0) * Math.PI) / 180, L = ((i.rot || 0) % 180 ? w : d) / 2 - 0.07; // stregen viser ryggen
        if (!small && !flat(i)) { const bx = i.x - Math.sin(a) * L, by = i.y - Math.cos(a) * L, hw = ((i.rot || 0) % 180 ? d : w) / 2 - 0.06; out.push(`<line pointer-events="none" x1="${X(bx - Math.cos(a) * hw)}" y1="${Y(by - Math.sin(a) * hw)}" x2="${X(bx + Math.cos(a) * hw)}" y2="${Y(by + Math.sin(a) * hw)}" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`); }
      }
    }
    for (const r of f.rooms) { const fs = Math.max(11, Math.min(15, (r.w * s) / (r.name.length * 0.62 + 1))), [mx, my] = middle(r); out.push(`<text pointer-events="none" x="${X(mx)}" y="${Y(my)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#33291f" stroke="#f8f1e4" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(r.name)}</text>`); }
    const L = wallLines(f);
    for (const o of f.openings) {
      const h = o.dir === "h", on = sel === o.id, bad = !L.some((w) => onWall(w, o)), c = bad ? "#c8321e" : on ? "#f2742c" : o.entity ? "#a5601b" : "#7d8d92";
      out.push(`<line pointer-events="none" x1="${X(o.x - (h ? o.w / 2 : 0))}" y1="${Y(o.y - (h ? 0 : o.w / 2))}" x2="${X(o.x + (h ? o.w / 2 : 0))}" y2="${Y(o.y + (h ? 0 : o.w / 2))}" stroke="${c}" stroke-width="${o.type === "opening" ? 2 : o.type === "window" ? 5 : 3}" ${o.type === "opening" ? 'stroke-dasharray="5 5"' : ""}/>`);
      if (o.type === "door") out.push(`<path pointer-events="none" d="${h ? `M${X(o.x - o.w / 2)} ${Y(o.y)} V${Y(o.y - o.w)} A${o.w * s} ${o.w * s} 0 0 1 ${X(o.x + o.w / 2)} ${Y(o.y)}` : `M${X(o.x)} ${Y(o.y + o.w / 2)} H${X(o.x - o.w)} A${o.w * s} ${o.w * s} 0 0 1 ${X(o.x)} ${Y(o.y - o.w / 2)}`}" fill="none" stroke="${c}" stroke-width="1.6"/>`);
      const hit = 26; out.push(h ? `<rect data-id="${esc(o.id)}" x="${X(o.x - o.w / 2)}" y="${this.Y(o.y) - hit / 2}" width="${o.w * s}" height="${hit}" fill="transparent"/>` : `<rect data-id="${esc(o.id)}" x="${this.X(o.x) - hit / 2}" y="${Y(o.y - o.w / 2)}" width="${hit}" height="${o.w * s}" fill="transparent"/>`);
    }
    const cam = f.items.find((q) => q.id === sel && q.kind === "camera"); if (cam) { const [x, y] = this.tip(cam); out.push(`<circle data-h="cam" cx="${X(x)}" cy="${Y(y)}" r="24" fill="transparent"/><circle pointer-events="none" cx="${X(x)}" cy="${Y(y)}" r="9" fill="#fff" stroke="#f2742c" stroke-width="3"/>`); }
    const r = f.rooms.find((q) => q.id === sel);
    if (r) {
      const cb = cutBox(r), [mx, my] = middle(r); out.push(`<path pointer-events="none" d="M${shape(r).map(([x, y]) => `${X(x)} ${Y(y)}`).join("L")}Z" fill="none" stroke="#f2742c" stroke-width="3" stroke-linejoin="round"/>`);
      for (const [k, x, y] of [["n", r.x + r.w / 2, r.y], ["s", r.x + r.w / 2, r.y + r.d], ["w", r.x, r.y + r.d / 2], ["e", r.x + r.w, r.y + r.d / 2]]) out.push(`<circle data-h="${k}" cx="${X(x)}" cy="${Y(y)}" r="22" fill="transparent"/><circle pointer-events="none" cx="${X(x)}" cy="${Y(y)}" r="8.5" fill="#fff" stroke="#f2742c" stroke-width="3"/>`);
      if (cb) { const x = X(cb.e ? cb.x : cb.x + cb.w), y = Y(cb.s ? cb.y : cb.y + cb.d); out.push(`<circle data-h="cut" cx="${x}" cy="${y}" r="20" fill="transparent"/><circle pointer-events="none" cx="${x}" cy="${y}" r="7.5" fill="#f2742c" stroke="#fff" stroke-width="3"/>`); }
      out.push(`<text pointer-events="none" x="${X(mx)}" y="${this.Y(my) + 17}" text-anchor="middle" font-size="12" font-weight="600" fill="#6d5f4e" stroke="#f8f1e4" stroke-width="3" paint-order="stroke">${num1(r.w)} × ${num1(r.d)} m</text>`);
    }
    if (this.drag?.type === "erase") out.push(`<polyline pointer-events="none" points="${this.drag.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ")}" fill="none" stroke="#fff" stroke-width="${this.brush * s}" stroke-linecap="round" stroke-linejoin="round"/>`);
    this.svg.innerHTML = out.join("");
    this.el.querySelector(".hint").textContent = ["door", "window", "opening"].includes(this.tool) ? this.t("tap_wall") : !sel && f.rooms.length && !this.tool ? this.t("hint") : "";
  }
  tip(o) { const a = ((o.rot || 0) * Math.PI) / 180, R = o.range || RANGE; return [o.x + Math.sin(a) * R, o.y + Math.cos(a) * R]; }
  find(id) { const f = this.f; for (const k of ["rooms", "openings", "items"]) { const o = f[k].find((q) => q.id === id); if (o) return { o, k }; } return null; }

  events() {
    const at = (e) => { const b = this.svg.getBoundingClientRect(); return { px: e.clientX - b.left, py: e.clientY - b.top }; };
    const m = (p) => ({ x: (p.px - this.ox) / this.s, y: (p.py - this.oy) / this.s });
    this.svg.addEventListener("pointerdown", (e) => {
      this.svg.setPointerCapture(e.pointerId); const p = at(e); this.ptr.set(e.pointerId, p);
      if (this.ptr.size === 2) { const D = this.drag, back = D?.moved && D.type !== "pan"; if (back) { this.plan = JSON.parse(D.snap); this.hist.pop(); } const [a, b] = [...this.ptr.values()]; this.drag = null; this.pinch = { d: Math.hypot(a.px - b.px, a.py - b.py), s: this.s, w: m({ px: (a.px + b.px) / 2, py: (a.py + b.py) / 2 }) }; if (back) { if (this.pan) this.panel(this.pan); this.all(); } return; } // panelet skal rette i den plan, der gælder nu
      const q = m(p), tg = e.target;
      if (["door", "window", "opening"].includes(this.tool)) { const n = nearestWall(this.f, q.x, q.y); if (n) { this.mark(); const o = { id: uid("o"), type: this.tool, ...placeOnWall(n, this.tool === "door" ? 0.85 : 1.3) }; this.f.openings.push(o); this.sel = o.id; this.tool = null; this.all(); } return; }
      const d = { p, q, snap: JSON.stringify(this.plan) };
      if (this.tool === "erase" && this.f.photo) { d.type = "erase"; d.pts = [[q.x, q.y]]; } else if (tg.dataset.photo) { d.type = "photo"; d.o = { ...this.f.photo }; } else if (tg.dataset.h === "cam") { d.type = "aim"; } else if (tg.dataset.h === "cut") { d.type = "cut"; } else if (tg.dataset.h) { d.type = "edge"; d.h = tg.dataset.h; this.edge(d); } else if (tg.dataset.id) { d.type = "obj"; d.id = tg.dataset.id; const h = this.find(d.id); d.o = { ...h.o }; d.k = h.k; if (h.k === "rooms") this.grab(d, h.o); } else { d.type = "pan"; d.ox = this.ox; d.oy = this.oy; }
      this.drag = d;
    });
    this.svg.addEventListener("pointermove", (e) => {
      if (!this.ptr.has(e.pointerId)) return; const p = at(e); this.ptr.set(e.pointerId, p);
      if (this.pinch && this.ptr.size === 2) { const [a, b] = [...this.ptr.values()], c = this.pinch; this.s = Math.min(260, Math.max(12, (c.s * Math.hypot(a.px - b.px, a.py - b.py)) / c.d)); this.ox = (a.px + b.px) / 2 - c.w.x * this.s; this.oy = (a.py + b.py) / 2 - c.w.y * this.s; return this.draw(); }
      const d = this.drag; if (!d) return;
      if (!d.moved) { if (Math.hypot(p.px - d.p.px, p.py - d.p.py) < 6) return; d.moved = true; if (d.type !== "pan") this.hist.push(d.snap); if (d.id && this.sel !== d.id) { this.sel = d.id; } }
      const q = m(p), dx = q.x - d.q.x, dy = q.y - d.q.y;
      if (d.type === "erase") d.pts.push([q.x, q.y]); else if (d.type === "pan") { this.ox = d.ox + p.px - d.p.px; this.oy = d.oy + p.py - d.p.py; } else if (d.type === "photo") { this.f.photo.x = d.o.x + dx; this.f.photo.y = d.o.y + dy; } else if (d.type === "aim") { const o = this.find(this.sel).o, vx = q.x - o.x, vy = q.y - o.y; o.rot = (Math.round((Math.atan2(vx, vy) * 180) / Math.PI) + 360) % 360; o.range = Math.min(30, Math.max(1, g1(Math.hypot(vx, vy)))); } else if (d.type === "cut") { const r = this.find(this.sel).o, e = r.cut.at[1] === "e", so = r.cut.at[0] === "s", lim = (v, l) => g1(Math.max(0.2, Math.min(l - 0.4, v))); r.cut.w = lim(e ? r.x + r.w - q.x : q.x - r.x, r.w); r.cut.d = lim(so ? r.y + r.d - q.y : q.y - r.y, r.d); } else if (d.type === "edge") this.moveEdge(d, d.h === "n" || d.h === "s" ? dy : dx);
      else if (d.k === "rooms") this.moveRoom(d, dx, dy);
      else { const o = this.find(d.id).o; if (d.k === "openings") { const n = nearestWall(this.f, d.o.x + dx, d.o.y + dy, 1.2); if (n) Object.assign(o, placeOnWall(n, d.o.w)); } else this.moveItem(o, d.o.x + dx, d.o.y + dy); }
      this.draw();
    });
    const up = (e) => {
      this.ptr.delete(e.pointerId); if (this.ptr.size < 2) this.pinch = null;
      const d = this.drag; this.drag = null; if (!d) return;
      if (d.type === "erase") { if (!d.moved) this.mark(); this.rubs = (this.rubs || Promise.resolve()).then(() => this.rub(d.pts)).catch(() => this.toast(this.t("failed"))); return; }
      if (!d.moved && e.type === "pointerup") { if (d.type === "obj") this.sel = d.id; else if (d.type === "pan") { this.sel = null; this.pan = null; } }
      this.all();
    };
    this.svg.addEventListener("pointerup", up); this.svg.addEventListener("pointercancel", up);
    this.svg.addEventListener("wheel", (e) => { e.preventDefault(); const p = at(e), w = m(p); this.s = Math.min(260, Math.max(12, this.s * (e.deltaY < 0 ? 1.12 : 0.89))); this.ox = p.px - w.x * this.s; this.oy = p.py - w.y * this.s; this.draw(); }, { passive: false });
  }
  onEdge(r, o) { if (r.cut) return wallLines({ rooms: [{ ...r, outdoor: false }] }).some((w) => onWall(w, o)); return o.dir === "h" ? (Math.abs(o.y - r.y) < 0.12 || Math.abs(o.y - r.y - r.d) < 0.12) && o.x > r.x && o.x < r.x + r.w : (Math.abs(o.x - r.x) < 0.12 || Math.abs(o.x - r.x - r.w) < 0.12) && o.y > r.y && o.y < r.y + r.d; }
  grab(d, r) {
    const f = this.f, others = f.rooms.filter((q) => q.id !== r.id && !q.outdoor);
    d.with = [...f.items.filter((i) => roomAt(f, i.x, i.y)?.id === r.id), ...f.openings.filter((o) => this.onEdge(r, o) && !others.some((q) => this.onEdge(q, o)))].map((o) => ({ id: o.id, x: o.x, y: o.y }));
  }
  moveRoom(d, dx, dy) {
    const f = this.f, r = this.find(d.id).o, others = f.rooms.filter((q) => q.id !== d.id), snap = (v, len, ed) => { let best = g1(v), bd = 0.22; for (const e of ed) for (const c of [e, e - len]) if (Math.abs(c - v) < bd) { bd = Math.abs(c - v); best = c; } return best; };
    r.x = snap(d.o.x + dx, r.w, others.flatMap((q) => [q.x, q.x + q.w])); r.y = snap(d.o.y + dy, r.d, others.flatMap((q) => [q.y, q.y + q.d]));
    for (const w of d.with) { const o = this.find(w.id).o; o.x = w.x + r.x - d.o.x; o.y = w.y + r.y - d.o.y; }
  }
  edge(d) { // at trække i en væg flytter også naborummet, der deler den
    const f = this.f, r = this.find(this.sel).o, h = d.h === "n" || d.h === "s", c = { n: r.y, s: r.y + r.d, w: r.x, e: r.x + r.w }[d.h];
    const lap = (q) => (h ? q.x < r.x + r.w - 0.05 && q.x + q.w > r.x + 0.05 : q.y < r.y + r.d - 0.05 && q.y + q.d > r.y + 0.05);
    d.c = c; d.horiz = h; d.parts = [];
    for (const q of f.rooms) { if (q !== r && !lap(q)) continue; const lo = h ? q.y : q.x, len = h ? q.d : q.w; if (Math.abs(lo - c) < 0.06) d.parts.push({ id: q.id, side: "lo", lo, len }); else if (Math.abs(lo + len - c) < 0.06) d.parts.push({ id: q.id, side: "hi", lo, len }); }
    d.ops = f.openings.filter((o) => o.dir === (h ? "h" : "v") && Math.abs((h ? o.y : o.x) - c) < 0.12).map((o) => o.id);
    d.min = Math.max(...d.parts.filter((p) => p.side === "hi").map((p) => p.lo + 0.8), -1e3); d.max = Math.min(...d.parts.filter((p) => p.side === "lo").map((p) => p.lo + p.len - 0.8), 1e3);
    d.lines = f.rooms.filter((q) => !d.parts.some((p) => p.id === q.id)).flatMap((q) => (h ? [q.y, q.y + q.d] : [q.x, q.x + q.w]));
  }
  moveEdge(d, by) {
    let c = g1(d.c + by); for (const l of d.lines) if (Math.abs(l - d.c - by) < 0.2) c = l; c = Math.min(d.max, Math.max(d.min, c));
    for (const p of d.parts) { const q = this.find(p.id).o, lo = p.side === "lo" ? c : p.lo, len = p.side === "lo" ? p.lo + p.len - c : c - p.lo; if (d.horiz) { q.y = lo; q.d = len; } else { q.x = lo; q.w = len; } }
    for (const id of d.ops) this.find(id).o[d.horiz ? "y" : "x"] = c;
  }
  moveItem(o, x, y) {
    const r = roomAt(this.f, x, y), [w, d] = footprint(o); o.x = Math.round(x * 20) / 20; o.y = Math.round(y * 20) / 20; if (!r) return;
    const s = 0.22, e = 0.08; // klikker på plads ind mod væggen
    if (Math.abs(x - w / 2 - r.x) < s) o.x = r.x + w / 2 + e; else if (Math.abs(r.x + r.w - x - w / 2) < s) o.x = r.x + r.w - w / 2 - e;
    if (Math.abs(y - d / 2 - r.y) < s) o.y = r.y + d / 2 + e; else if (Math.abs(r.y + r.d - y - d / 2) < s) o.y = r.y + r.d - d / 2 - e;
  }

  foot() {
    const t = this.t, h = this.sel && this.find(this.sel);
    if (this.pan) return;
    if (h) return this.inspect(h);
    this.ft.innerHTML = `<div class="tools">${[["room", "room"], ["door", "doorc"], ["window", "winc"], ["opening", "open"], ["thing", "sofa"], ["photo", "photo"], ["more", "more"]].map(([k, i]) => `<button data-t="${k}" aria-pressed="${this.tool === k}">${icon(i)}${t(k)}</button>`).join("")}</div>`;
    this.ft.onclick = (e) => {
      const k = e.target.closest("[data-t]")?.dataset.t; if (!k) return;
      if (k === "room") { this.mark(); const b = bounds(this.f), has = this.f.rooms.length, r = { id: uid("r"), name: t("room"), kind: "room", x: has ? b.x1 : 0, y: has ? b.y0 : 0, w: 3, d: 3 }; this.f.rooms.push(r); this.sel = r.id; this.fit(); this.all(); } else if (["thing", "photo", "more"].includes(k)) this.panel(k); else { this.tool = this.tool === k ? null : k; this.all(); }
    };
  }
  entities(doms, classes) {
    const S = this.hass.states;
    return Object.keys(S).filter((e) => (!doms || doms.includes(dom(e))) && (!classes || dom(e) !== "binary_sensor" || classes.includes(S[e].attributes.device_class))).map((e) => [e, nameOf(this.hass, e)]).sort((a, b) => a[1].localeCompare(b[1]));
  }
  entField(o, doms, classes) {
    const soil = (e) => { const a = this.hass.states[e].attributes; return a.device_class === "moisture" || (a.unit_of_measurement === "%" && a.device_class !== "battery"); };
    const cur = o.entity || "", list = this.entities(doms, classes).filter(([e]) => !PLANTS.includes(o.kind) || soil(e));
    return `<label class="full">${this.t("entity")}<select data-p="entity"><option value="">${this.t("none")}</option>${cur && !list.some(([e]) => e === cur) ? `<option value="${esc(cur)}" selected>${esc(nameOf(this.hass, cur))}</option>` : ""}${list.map(([e, n]) => `<option value="${esc(e)}" ${e === cur ? "selected" : ""}>${esc(n)}${n === e ? "" : ` (${esc(e)})`}</option>`).join("")}</select></label>`;
  }
  inspect({ o, k }) {
    const t = this.t, num = (p, v, l) => `<label>${l}<input type="number" inputmode="decimal" step="any" min="0.02" max="60" data-p="${p}" value="${+v.toFixed(2)}"></label>`;
    let html;
    if (k === "rooms") {
      const areas = Object.values(this.hass.areas || {}).sort((a, b) => a.name.localeCompare(b.name));
      html = `<label>${t("name")}<input data-p="name" maxlength="80" value="${esc(o.name)}"></label><label>${t("area")}<select data-p="area"><option value="">${t("none")}</option>${areas.map((a) => `<option value="${esc(a.area_id)}" ${a.area_id === o.area ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select></label>${num("w", o.w, `${t("width")} (m)`)}${num("d", o.d, `${t("depth")} (m)`)}${o.outdoor || this.f.rooms.length < 2 ? "" : `<label class="ck full"><input type="checkbox" data-follow ${this.follow === false ? "" : "checked"}>${t("follow")}</label>`}<label>${t("form")}<select data-cut="form">${["rect", "ell", "slant"].map((x) => `<option value="${x}" ${x === (!o.cut ? "rect" : o.cut.slant ? "slant" : "ell") ? "selected" : ""}>${t(`form_${x}`)}</option>`).join("")}</select></label>${o.cut ? `<label>${t("form_at")}<select data-cut="at">${["nw", "ne", "sw", "se"].map((x) => `<option value="${x}" ${x === o.cut.at ? "selected" : ""}>${t(`at_${x}`)}</option>`).join("")}</select></label><label>${t("form_w")}<input type="number" inputmode="decimal" step="any" min="0.2" max="60" data-cut="w" value="${+o.cut.w.toFixed(2)}"></label><label>${t("form_d")}<input type="number" inputmode="decimal" step="any" min="0.2" max="60" data-cut="d" value="${+o.cut.d.toFixed(2)}"></label>` : ""}<label>${t("flooring")}<select data-p="floor"><option value="">${t("auto") && "–"}</option>${["wood", "dark", "tile", "concrete", "carpet", "grass", "paving", "deck"].map((x) => `<option value="${x}" ${x === o.floor ? "selected" : ""}>${t(x)}</option>`).join("")}</select></label><label class="ck" style="margin-top:18px"><input type="checkbox" data-p="outdoor" ${o.outdoor ? "checked" : ""}>${t("outdoor")}</label><button class="btn full" data-a="furn">${icon("sofa")}${t("furnish")}</button>${(() => { const L = areaIndex(this.hass)[o.area] || []; return L.length ? `<details class="full"><summary>${t("hidden")} (${L.length - L.filter((e) => o.hide?.includes(e)).length}/${L.length})</summary>${L.map((e) => `<label class="ck"><input type="checkbox" data-show="${esc(e)}" ${o.hide?.includes(e) ? "" : "checked"}>${esc(nameOf(this.hass, e))}</label>`).join("")}</details>` : ""; })()}`;
    } else if (k === "openings") html = `${o.type === "opening" ? "" : this.entField(o, ["binary_sensor", "cover", "lock"], OPENING)}${num("w", o.w, t("width"))}`;
    else {
      const [w, d] = footprint({ ...o, rot: 0 }), M = o.model && this.mine?.find((m) => m.id === o.model), sw = !o.model && SWATCH[o.kind]?.length > 1 ? SWATCH[o.kind] : null, rng = (p, l, v, a, b, s, u) => `<label class="full rng"><span>${l}<b>${v.toLocaleString(t.lang)}${u}</b></span><input type="range" min="${a}" max="${b}" step="${s}" value="${v}" data-p="${p}" data-u="${u}"></label>`;
      html = `${o.kind in SHUTOFFS ? `<label class="full">${t("cut_where")}<input data-p="name" maxlength="80" value="${esc(o.name)}" placeholder="${t("cut_ph")}"></label>${o.kind === "watervalve" ? `<div class="full by">${t("cut_auto")}</div>` : ""}` : ""}${PLANTS.includes(o.kind) ? `<label class="full">${t("plant_name")}<input data-p="name" maxlength="80" value="${esc(o.name)}" placeholder="${t("plant_ph")}"></label><label class="full">${t("plant_days")}<input type="number" inputmode="numeric" step="1" min="1" max="365" data-p="water" placeholder="–" value="${o.water ?? ""}"></label>${o.entity ? `<label class="full">${t("plant_limit")}<input type="number" inputmode="numeric" step="1" min="1" max="90" data-p="dry" placeholder="25" value="${o.dry ?? ""}"></label>` : ""}<label>${t("plant_feed")}<input type="number" inputmode="numeric" step="1" min="1" max="365" data-p="feed" placeholder="–" value="${o.feed ?? ""}"></label><label>${t("plant_pot")}<input type="number" inputmode="numeric" step="1" min="1" max="120" data-p="pot" placeholder="–" value="${o.pot ?? ""}"></label><div class="full by">${t("plant_hint")} ${t("plant_care")}</div>` : ""}${this.entField(o, DOMAINS[o.kind])}${o.kind === "camera" ? `<div class="full by">${t("cam_hint")}</div>${rng("rot", t("aim"), o.rot || 0, 0, 359, 1, "°")}${rng("fov", t("fov"), o.fov || FOV, 10, 360, 5, "°")}${rng("range", t("range"), o.range || RANGE, 1, 30, 0.5, " m")}<label class="ck full"><input type="checkbox" data-p="planned" ${o.planned ? "checked" : ""}>${t("planned")}</label>` : o.model ? num("w", w, t("size")) + (o.kind === "vacuum" || o.kind === "mower" ? rng("turn", t("route_turn"), o.turn || 0, 0, 359, 1, "°") : "") : `${num("w", w, t("width"))}${num("d", d, t("depth"))}${(o.kind === "vacuum" || o.kind === "mower") && o.entity ? rng("turn", t("route_turn"), o.turn || 0, 0, 359, 1, "°") : ""}`}${LIFT.includes(o.kind) || o.model ? `<label>${t("height")}<input type="number" inputmode="decimal" step="0.05" min="0" max="5" data-p="z" placeholder="–" value="${o.z ?? ""}"></label>` : ""}${sw ? `<div class="full"><div class="by">${t("color")}</div><div class="sws">${sw.map((c) => `<button data-c="${c}" aria-label="${t("color")} ${c}" aria-pressed="${(o.c || sw[0]) === c}"><i style="background:${c}"></i></button>`).join("")}</div></div>` : ""}${M ? `<div class="full by">${this.credit(M)}</div>` : ""}<button class="btn full" data-a="look">${icon("cube")}${t("look_btn")}</button>${o.model && o.kind !== "model" ? `<button class="btn full" data-a="plain">${t("look_own")}</button>` : ""}`;
      if (o.model && !this.mine) this.api("models", { do: "list" }).then((q) => { this.mine = q.models; if (this.sel === o.id && !this.pan && !this.gone) this.foot(); }).catch(() => { this.mine = []; });
    }
    this.ft.innerHTML = `<div class="hd">${k === "items" ? `<canvas class="pv" width="128" height="128"></canvas>` : ""}<b style="flex:1;padding-left:8px;font-size:16px;line-height:1.2;min-width:0;overflow-wrap:anywhere;max-height:40px;overflow:hidden">${esc(k === "rooms" ? o.name : k === "items" ? (o.kind === "model" && o.name) || t(o.kind) : t(o.type))}</b>${k === "items" ? `<button class="ib" data-a="rot" aria-label="${t("rotate")}">${icon("rotate")}</button><button class="ib" data-a="copy" aria-label="${t("copy")}">${icon("copy")}</button>` : ""}<button class="ib" data-a="del" aria-label="${t("del")}" style="color:#ff9b7d">${icon("del")}</button>${k === "items" ? `<button class="ib" data-a="ok" aria-label="${t("done")}" style="background:#37302a">${icon("check")}</button>` : `<button class="btn" data-a="ok">${t("done")}</button>`}</div><div class="insp" style="padding-top:0">${html}</div>`;
    if (k === "items") this.peek(o);
    this.ft.oninput = (e) => { const p = e.target.type === "range" && e.target.dataset.p; if (!p) return; if (!this.slid) { this.mark(); this.slid = true; } o[p] = +e.target.value; e.target.closest("label").querySelector("b").textContent = o[p].toLocaleString(t.lang) + e.target.dataset.u; this.draw(); };
    this.ft.onclick = (e) => {
      const c = e.target.closest("[data-c]")?.dataset.c; if (c) { this.mark(); o.c = c; if (c === SWATCH[o.kind][0]) delete o.c; this.ft.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.c === c)); this.draw(); this.head(); return this.peek(o); }
      const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
      if (a === "look") { this.swap = o.id; this.tab = "find"; return this.panel("thing"); }
      if (a !== "ok") this.mark();
      if (a === "plain") { delete o.model; delete o.name; const [w0, d0] = SIZE[o.kind]; o.w = w0; o.d = d0; }
      if (a === "furn") { const n = this.f.items.length; furnish(this.f, o); this.sel = this.f.items.length > n ? null : this.sel; if (this.f.items.length === n) this.toast(t("no_space")); return this.all(); }
      if (a === "rot") { o.rot = ((o.rot || 0) + 90) % 360; this.draw(); this.head(); return; }
      if (a === "copy") { const c = { ...o, id: uid("t"), x: o.x + 0.4, y: o.y + 0.4 }; delete c.entity; this.f.items.push(c); this.sel = c.id; }
      if (a === "del") {
        if (k === "rooms") { const F = this.f, gone = new Set(F.items.filter((i) => roomAt(F, i.x, i.y) === o)), rest = F.rooms.filter((q) => q !== o); F.items = F.items.filter((i) => !gone.has(i)); F.openings = F.openings.filter((q) => !this.onEdge(o, q) || rest.some((x) => !x.outdoor && this.onEdge(x, q))); if (gone.size) this.toast(`${gone.size} ${t("room_gone")}`); }
        this.f[k] = this.f[k].filter((q) => q !== o); this.sel = null;
      }
      if (a === "ok") this.sel = null;
      this.all();
    };
    this.ft.onchange = (e) => {
      if ("follow" in e.target.dataset) { this.follow = e.target.checked; return; }
      const cut = e.target.dataset.cut, cv = e.target.value; if (cut) {
        this.mark(); if (cut === "form") { if (cv === "rect") delete o.cut; else o.cut = { at: "ne", w: g1(o.w * 0.4), d: g1(o.d * 0.4), ...o.cut, slant: cv === "slant" }; } else if (cut === "at") o.cut.at = cv; else { const v = parseFloat(cv.replace(",", ".")), len = cut === "w" ? o.w : o.d; if (v >= 0.2 && v <= len - 0.4) o.cut[cut] = v; }
        const F = this.f, lost = F.items.filter((i) => !roomAt(F, i.x, i.y) && i.x >= o.x && i.x <= o.x + o.w && i.y >= o.y && i.y <= o.y + o.d); for (const i of lost) [i.x, i.y] = middle(o).map(g1); // det, der stod i hjørnet, flyttes ind i rummet
        this.head(); this.draw(); return this.foot();
      }
      const show = e.target.dataset.show; if (show) { this.mark(); o.hide = (o.hide || []).filter((x) => x !== show); if (!e.target.checked) o.hide.push(show); if (!o.hide.length) delete o.hide; this.head(); return; }
      const p = e.target.dataset.p; if (!p) return; if (e.target.type === "range") { this.slid = false; return this.head(); } this.mark();
      if (p === "planned") { if (e.target.checked) o.planned = true; else delete o.planned; this.head(); return this.draw(); }
      const top = { water: 365, dry: 90, feed: 365, pot: 120 }[p]; if (top) { const v = Math.round(parseFloat(e.target.value.replace(",", "."))); if (v >= 1) o[p] = Math.min(top, v); else delete o[p]; e.target.value = o[p] ?? ""; return this.head(); }
      if (p === "z") { const v = parseFloat(e.target.value.replace(",", ".")); if (v >= 0 && v <= 10) o.z = v; else delete o.z; return this.head(); }
      if (p === "w" && o.model) { const v = parseFloat(e.target.value.replace(",", ".")), [w0, d0] = footprint({ ...o, rot: 0 }); if (v >= 0.02 && v <= 60) { o.d = +((d0 * v) / w0).toFixed(3); o.w = v; } this.head(); return this.draw(); }
      if (p === "outdoor") { o.outdoor = e.target.checked; } else if (p === "w" || p === "d") { const v = parseFloat(e.target.value.replace(",", ".")); if (v >= 0.1 && v <= 60) { if (k !== "rooms" || o.outdoor || this.follow === false || this.f.rooms.length < 2) o[p] = v; else { const x = p === "w" ? "x" : "y"; stretch(this.f, x, o[x], o[x] + o[p], v); } } else e.target.value = o[p]; } else if (e.target.value.trim()) o[p] = e.target.value.trim(); else if (p !== "name" || k !== "rooms") delete o[p];
      if (p === "entity" && PLANTS.includes(o.kind)) { if (!o.entity) delete o.dry; this.foot(); }
      if (p === "name" && k === "rooms") { const q = roomKind(o.name).kind; o.kind = q; if (q === "outdoor") o.outdoor = true; }
      if (p === "area" && o.area && new RegExp(`^${t("room")}( \\d+)?$`).test(o.name)) { o.name = this.hass.areas[o.area].name; o.kind = roomKind(o.name).kind; this.foot(); }
      this.head(); this.draw();
    };
  }
  peek(o) { const c = this.ft.querySelector(".pv"); if (!c) return; try { this.pre ||= new Preview(); this.pre.draw(c, o, (id) => loadModel(this.hass, id)); } catch (e) { console.warn("RoomMate", e); c.remove(); } }
  credit(m) { const s = [m.author && esc(m.author), m.license && esc(m.license), m.source && esc(m.source)].filter(Boolean).join(" · "); return `${esc(m.name)}${s ? ` · ${/^https:/.test(m.url) ? `<a href="${esc(m.url)}" target="_blank" rel="noreferrer">${s}</a>` : s}` : ""}`; }
  // Sætter en ting ind midt i det, der vises, eller langs en ledig væg
  put(k, extra = {}) {
    const f = this.f, c = { x: (this.svg.clientWidth / 2 - this.ox) / this.s, y: (this.svg.clientHeight / 2 - this.oy) / this.s }, out = GROUPS.g_out.includes(k), here = f.rooms.find((q) => q.id === this.last) || roomAt(f, c.x, c.y);
    // det rum, man sidst har trykket på, ellers et, hvor der er plads
    const R = [here, ...[...f.rooms].sort((a, b) => b.w * b.d - a.w * a.d)].filter((q, i, L) => q && L.indexOf(q) === i).sort((a, b) => !!b.outdoor === out ? (!!a.outdoor === out ? 0 : 1) : !!a.outdoor === out ? -1 : 0), [iw, id] = footprint({ kind: k, rot: 0, ...extra }), r = R.find((q) => out === !!q.outdoor && q.w > iw && q.d > id) || R[0]; let it = null;
    if (!extra.model) for (const q of R) { const top = surface(f, q, k); if (top) { f.items.push((it = { id: uid("t"), kind: k, ...top, ...extra })); return it; } }
    if (!SOFT.has(k) || ["camera", "picture", "aircon", "hood", "speaker"].includes(k)) for (const q of R) if (out === !!q.outdoor && (it = placer(f, q).wall(k, undefined, extra))) break;
    if (!it && out && !r?.outdoor && f.rooms.length) { const b = bounds(f), [, d] = footprint({ kind: k, rot: 0, ...extra }); f.items.push((it = { id: uid("t"), kind: k, x: g1((b.x0 + b.x1) / 2), y: g1(b.y1 + 0.6 + d / 2), rot: 0, ...extra })); }
    if (!it) f.items.push((it = { id: uid("t"), kind: k, x: g1(r ? r.x + r.w / 2 : c.x), y: g1(r ? r.y + r.d / 2 : c.y), rot: 0, ...extra })); return it;
  }
  // Søgning i åbne 3D-biblioteker. Modellen hentes af Home Assistant og gemmes der
  finder(inp, res) {
    const t = this.t, o = this.swap && this.find(this.swap)?.o; let n = 0, hits = null, brand = "", keys = {}, errs = {};
    const say = (e) => this.toast(t(/key/.test(e?.message) ? "model_key" : /too large/.test(e?.message) ? "model_large" : /refused/.test(e?.message) ? "model_refused" : /GLB|glTF|compressed|other files/.test(e?.message) ? "model_glb" : "model_err"));
    const card = (m, own) => { const lock = !own && keys[m.source] === false; return `<button data-m="${esc(m.id)}" title="${esc(m.name)}">${m.thumb ? `<img class="th" src="${esc(m.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<i class="th" style="display:grid;place-items:center;color:#7a6a58">${icon("cube").replace('class="ic"', 'width="34" fill="currentColor"')}</i>`}${lock ? icon("key") : ""}<span>${esc(m.name.length > 38 ? `${m.name.slice(0, 36)}…` : m.name)}<small>${esc([m.author, m.license].filter(Boolean).join(" · ").slice(0, 44) || m.source)}</small></span></button>`; };
    const show = () => {
      const down = Object.keys(errs), lock = hits?.some((m) => keys[m.source] === false);
      res.innerHTML = `<div class="brs" role="group" aria-label="${t("brands")}">${["", ...BRANDS].map((b) => `<button class="tab" data-b="${esc(b)}" aria-pressed="${b === brand}">${esc(b || t("any_brand"))}</button>`).join("")}</div>${hits ? `${hits.length ? `<div class="cat2">${hits.map((m) => card(m)).join("")}</div>` : `<p class="nt">${t("no_hits")}</p>`}${lock || (keys.Sketchfab === false && !hits.length) ? `<p class="nt">${t("model_need")}</p>` : ""}${down.length ? `<p class="nt">${esc(down.join(", "))} ${t("model_down")}.</p>` : ""}<p class="nt" style="font-size:13px">Powered by <a href="https://polyhaven.com" target="_blank" rel="noreferrer">Poly Haven</a> · <a href="https://sketchfab.com" target="_blank" rel="noreferrer">Sketchfab</a> · <a href="https://poly.pizza" target="_blank" rel="noreferrer">Poly Pizza</a></p>` : n ? `<p class="nt">${t("searching")}</p>` : `<p class="nt">${t("model_from")}</p>${this.mine?.length ? `<h3 class="gh">${t("mine_models")}</h3><div class="cat2">${this.mine.map((m) => card(m, true)).join("")}</div>` : ""}<div style="padding:0 12px 14px"><button class="btn" style="width:100%" data-up>${icon("file")}${t("own_file")}</button><p class="nt" style="padding:6px 0 0">${t("own_types")}</p><input type="file" accept=".glb,model/gltf-binary" hidden></div>`}`;
    };
    const search = async () => { const q = inp.value.trim(), k = ++n; if (!q && !brand) { hits = null; n = 0; return show(); } hits = null; show(); try { const r = await this.api("models", { do: "search", text: `${brand} ${english(q)}`.trim().slice(0, 100) }); if (k !== n) return; hits = r.results; keys = r.keys; errs = r.errors; } catch (e) { if (k !== n) return; console.warn("RoomMate", e); hits = []; errs = {}; this.toast(t("failed")); } if (this.tab === "find" && !this.gone) show(); };
    const use = async (m) => { // henter, måler og sætter ind
      const M = await loadModel(this.hass, m.id); if (this.gone) return; this.mine = [...(this.mine || []).filter((q) => q.id !== m.id), m]; const word = english(inp.value), g = guess(word) !== "model" ? guess(word) : guess(m.name); this.mark();
      if (o) { const big = Math.max(...footprint({ ...o, rot: 0 })), k = big / Math.max(M.size.x, M.size.z), s = o.kind === "model" ? fitModel(g, M.size) : { w: +(M.size.x * k).toFixed(3), d: +(M.size.z * k).toFixed(3) }; Object.assign(o, s, { model: m.id, name: m.name.slice(0, 100) }); delete o.c; this.sel = o.id; } else this.sel = this.put(g, { ...fitModel(g, M.size), model: m.id, name: m.name.slice(0, 100) }).id;
      this.pan = null; this.swap = null; this.all(); if (M.tris > 250000) this.toast(t("model_large"));
    };
    this.api("models", { do: "list" }).then((r) => { this.mine = r.models; keys = r.keys; if (!hits && this.pan === "thing" && this.tab === "find") show(); }).catch(() => {});
    res.onclick = async (e) => {
      const b = e.target.closest("[data-b]"), c = e.target.closest("[data-m]"); if (b) { brand = b.dataset.b === brand ? "" : b.dataset.b; const x = res.querySelector(".brs").scrollLeft; search(); res.querySelector(".brs").scrollLeft = x; return; }
      if (e.target.closest("[data-up]")) return res.querySelector("[type=file]").click(); if (!c || this.busy) return;
      const m = [...(hits || []), ...(this.mine || [])].find((q) => q.id === c.dataset.m), own = this.mine?.some((q) => q.id === m.id); if (!own && keys[m.source] === false) return this.toast(t("model_key"));
      this.busy = true; c.querySelector("span").textContent = t("fetching"); res.querySelectorAll("[data-m]").forEach((q) => { q.disabled = q !== c; });
      try { await use(own ? m : { ...m, ...(await this.api("models", { do: "fetch", model: m.id })).model }); } catch (x) { console.warn("RoomMate", x); say(x); if (!this.gone && this.pan === "thing") show(); } finally { this.busy = false; }
    };
    res.onchange = async (e) => {
      const file = e.target.files?.[0]; if (!file || this.busy) return; e.target.value = ""; this.busy = true; this.toast(t("fetching"));
      try { if (file.size > 40e6) throw new Error("too large"); try { await readModel(await file.arrayBuffer()); } catch { throw new Error("GLB"); } const r = await this.hass.fetchWithAuth(`/api/roommate/upload?name=${encodeURIComponent(file.name.replace(/\.glb$/i, ""))}`, { method: "POST", body: file }), j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || (r.status === 413 ? "too large" : "failed")); await use(j); } catch (x) { console.warn("RoomMate", x); say(x); } finally { this.busy = false; }
    };
    return { show, search, stop: () => { res.onclick = res.onchange = null; } };
  }
  async setPhoto(file) { // billedet lægges under tegningen
    if (/pdf/i.test(file.type + file.name)) return this.toast(this.t("no_pdf"));
    const url = URL.createObjectURL(file);
    try {
      const im = new Image(); im.src = url; await im.decode(); const W = im.naturalWidth || 1200, H = im.naturalHeight || 900, k = Math.min(1, 1400 / Math.max(W, H)), c = document.createElement("canvas"); c.width = W * k; c.height = H * k;
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      const f = this.f, b = bounds(f); this.mark(); f.photo = { src: `#${this.pics.push(c.toDataURL("image/jpeg", 0.72)) - 1}`, x: f.rooms.length ? b.x0 : 0, y: f.rooms.length ? b.y0 : 0, w: f.rooms.length ? g1(b.x1 - b.x0) : 10, ratio: c.height / c.width }; this.fit(); this.head(); this.panel("photo");
    } catch { this.toast(this.t("bad_type")); } finally { URL.revokeObjectURL(url); }
  }
  followBot() { // venter på, at robotten er hjemme igen og har afleveret sit kort
    const B = this.bot, R = B?.run, s = this.hass.states[B?.e]?.state; if (!R || this.gone) return clearInterval(this.watchBot); if (["cleaning", "returning"].includes(s)) R.out = true; if (s !== R.was) { R.was = s; if (this.pan === "bot") this.panel("bot"); }
    if (!R.out && Date.now() - R.at > 120000) { B.run = null; clearInterval(this.watchBot); if (this.pan === "bot") this.panel("bot"); return; } if (!R.out || !["docked", "idle"].includes(s)) { R.home = null; return; } R.home ||= Date.now();
    if (this.hass.states[B.map || mapsOf(this.hass, B.e)[0]]?.state !== R.stamp || Date.now() - R.home > 60000) { B.run = null; clearInterval(this.watchBot); this.panel("bot"); this.useMap(this.ft.querySelector("[data-a=use]")); }
  }
  async useMap(btn) {
    const t = this.t, f = this.f, B = this.bot, st = this.hass.states[B.map]; if (this.busy || !st) return; if (f.rooms.length && !(await ask(this.el, t("replace_rooms"), t, t("replace_yes")))) return; this.busy = true; if (btn) btn.disabled = true; let url = "";
    try {
      const got = await fetch(st.attributes.entity_picture); if (!got.ok) throw new Error(`status ${got.status}`); url = URL.createObjectURL(await got.blob()); const im = new Image(); im.src = url; await im.decode(); const W = im.naturalWidth, H = im.naturalHeight, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0);
      const roborock = this.hass.entities?.[B.map]?.platform === "roborock", ppm = pixelsPerMeter(st.attributes, roborock) || W / parseFloat(String(B.wide || "").replace(",", ".")); if (!(ppm > 3)) { this.toast(t("bot_scale")); return; }
      const m = readMap(g.getImageData(0, 0, W, H).data, W, H, ppm); if (!m) throw new Error("map"); let names = []; if (roborock) try { const r = await this.hass.callWS({ type: "call_service", domain: "roborock", service: "get_maps", target: { entity_id: B.e }, return_response: true }), L = r?.response?.[B.e]?.maps || [], q = L.find((x) => nameOf(this.hass, B.map).endsWith(x.name)) || L[0]; names = namesFor(m.colors, q?.rooms); } catch { /* så hedder de Rum 1, Rum 2 */ }
      if (this.gone || !this.plan.floors.includes(f)) return; const S = this.hass.states[B.e], q = floorFrom(m, { names, areas: Object.values(this.hass.areas || {}), t, vacuum: this.plan.floors.some((x) => x !== f && x.items.some((i) => i.entity === B.e)) ? null : B.e, docked: ["docked", "idle"].includes(S?.state) }, { uid, roomKind, connect });
      // kortet lægges under tegningen, så væggene kan trækkes på plads
      const mw = Math.max(...m.rooms.map((r) => r.x1)) - q.x0, mh = Math.max(...m.rooms.map((r) => r.y1)) - q.y0, pad = 1.5, k = Math.min(ppm, 1600 / Math.max(mw + 2 * pad, mh + 2 * pad)), o = document.createElement("canvas"); o.width = Math.round((mw + 2 * pad) * k); o.height = Math.round((mh + 2 * pad) * k); const h = o.getContext("2d"), a = (m.turn * Math.PI) / 180, w = m.turn ? Math.ceil(Math.abs((W / ppm) * 10 * Math.cos(a)) + Math.abs((H / ppm) * 10 * Math.sin(a))) / 10 : W / ppm, d = m.turn ? Math.ceil(Math.abs((W / ppm) * 10 * Math.sin(a)) + Math.abs((H / ppm) * 10 * Math.cos(a))) / 10 : H / ppm;
      h.fillStyle = "#fff"; h.fillRect(0, 0, o.width, o.height); h.scale(k, k); h.translate(pad - q.x0 + w / 2, pad - q.y0 + d / 2); h.rotate(-a); h.drawImage(im, -W / ppm / 2, -H / ppm / 2, W / ppm, H / ppm);
      this.mark(); this.fi = Math.max(0, this.plan.floors.indexOf(f)); f.rooms = q.rooms; f.openings = q.openings; f.items = q.items; f.photo = { src: `#${this.pics.push(o.toDataURL("image/jpeg", 0.8)) - 1}`, x: -pad, y: -pad, w: +(o.width / k).toFixed(3), ratio: o.height / o.width }; this.pan = null; this.tool = null; this.fit(); this.all(); this.toast(`${q.rooms.length} ${t("bot_done")}`);
    } catch (e) { console.warn("RoomMate", e); if (!this.gone) this.toast(t("bot_fail")); } finally { if (url) URL.revokeObjectURL(url); this.busy = false; if (btn) btn.disabled = false; }
  }
  // Sender billedet til den valgte AI gennem Home Assistant og sætter svaret ind på etagen
  async askAI(entity, btn, shots) {
    const t = this.t, f = this.f; if (this.busy) return; if (f.rooms.length && !(await ask(this.el, t("replace_rooms"), t, t("replace_yes")))) return;
    this.busy = true; btn.disabled = true; btn.textContent = t(shots ? "shots_wait" : "ai_wait");
    try {
      await this.rubs; const num = (v) => parseFloat(String(v).replace(",", ".")), notes = shots?.map((s) => [s.name.trim(), num(s.w) > 0 && num(s.d) > 0 ? `${num(s.w)} m wide and ${num(s.d)} m deep` : ""].filter(Boolean).join(", ")), r = await this.api("ai", { entity, images: shots ? shots.map((s) => s.src) : [this.pic(f.photo.src)], kinds: KINDS_DRAWN, language: t.lang, ...(shots && { notes }) }); if (this.gone || !this.plan.floors.includes(f)) return;
      const q = fromAI(shots ? { ...r.plan, rooms: r.plan.rooms.map((q) => ({ ...q, width_m: null, depth_m: null, area_m2: null })) } : r.plan, shots ? PAPER : f.photo, t); if (q && shots) sized(q, shots); if (!q) throw new Error("answer"); this.mark(); this.fi = Math.max(0, this.plan.floors.indexOf(f)); if (f.photo && !shots) f.photo.w = q.w; f.rooms = q.rooms; f.openings = q.openings; f.items = q.items; this.pan = null; this.tool = null; this.fit(); this.all(); this.toast(`${q.rooms.length} ${t(shots ? "shots_done" : "ai_done")}`);
    } catch (e) { console.warn("RoomMate", e); if (this.gone) return; const m = String(e?.message || ""); this.toast(m.startsWith("ai: ") ? `${t("ai_err")}: ${m.slice(4, 140)}` : t("ai_fail")); if (this.pan === "ai" || this.pan === "shots") this.panel(this.pan); } finally { this.busy = false; }
  }
  async detect() {
    const f = this.f, P = f.photo, t = this.t; if (f.rooms.length && !(await ask(this.el, t("replace_rooms"), t, t("replace_yes")))) return;
    const im = new Image(); im.src = this.pic(P.src); await im.decode();
    const w = Math.round(Math.min(900, P.w * 40)), h = Math.round(w * P.ratio), c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.drawImage(im, 0, 0, w, h);
    const px = g.getImageData(0, 0, w, h).data, gray = new Uint8Array(w * h); for (let i = 0; i < gray.length; i++) gray[i] = (px[i * 4] * 3 + px[i * 4 + 1] * 6 + px[i * 4 + 2]) / 10;
    const R = findRooms(gray, w, h, w / P.w); if (!R.length) return this.toast(t("found0"));
    this.mark(); f.rooms = R.map((r, i) => ({ id: uid("r"), name: `${t("room")} ${i + 1}`, kind: "room", ...r, x: +(r.x + P.x).toFixed(2), y: +(r.y + P.y).toFixed(2) })); f.openings = []; f.items = []; connect(f);
    this.pan = null; this.tool = null; this.fit(); this.all(); this.toast(`${R.length} ${t("found")}`);
  }
  // Alt på etagen som en liste, så også små ting og ting under andre kan rettes og slettes
  named(o) { const n = o.entity && this.hass.states[o.entity] ? nameOf(this.hass, o.entity) : ""; return n || (o.kind === "model" && o.name) || this.t(o.kind || o.type); }
  isDev(o) { return !!o.entity || LAMPS.includes(o.kind); }
  listing(res, hit) {
    const t = this.t, f = this.f, R = [...f.rooms, null], where = (o) => (o.type ? f.rooms.find((r) => this.onEdge(r, o)) : roomAt(f, o.x, o.y)) || null, L = [...f.items, ...f.openings].map((o) => ({ o, r: where(o), n: this.named(o) })).filter((q) => hit(`${q.n} ${q.r?.name || ""} ${t(q.o.kind || q.o.type)}`)), n = f.items.filter((i) => !this.isDev(i)).length, m = f.items.length - n;
    const row = ({ o, n: name }) => `<div class="mi"><button class="go" data-pick="${esc(o.id)}">${o.kind && KINDS_DRAWN.includes(o.kind) ? thumb(o.kind, this.things).replace('class="th"', 'class="th mini"') : icon({ door: "doorc", window: "winc", opening: "open" }[o.type] || "cube")}<span>${esc(name)}${name !== t(o.kind || o.type) ? `<small>${t(o.kind || o.type)}</small>` : ""}</span></button><button class="ib" data-del="${esc(o.id)}" aria-label="${t("del")} ${esc(name)}">${icon("del")}</button></div>`;
    res.innerHTML = L.length ? `${R.map((r) => { const Q = L.filter((q) => q.r === r); return Q.length ? `<h3 class="gh">${esc(r?.name || t("outside"))}</h3>${Q.map(row).join("")}` : ""; }).join("")}<div class="wipe">${n ? `<button class="btn r" data-wipe="fur">${t("wipe_fur")} (${n})</button>` : ""}${m ? `<button class="btn r" data-wipe="dev">${t("wipe_dev")} (${m})</button>` : ""}<button class="btn r" data-wipe="all">${t("wipe_all")}</button></div>` : `<p class="nt">${t(f.items.length + f.openings.length ? "no_hits" : "on_plan0")}</p>`;
  }
  pickListed(e, show) {
    const f = this.f, { pick, del, wipe } = e.target.closest("button")?.dataset || {}; if (pick) { this.pan = null; this.sel = pick; this.seen = null; return this.all(); } if (!del && !wipe) return;
    const res = this.ft.querySelector(".res"), y = res.scrollTop, was = f.items.length + f.openings.length; this.mark();
    f.items = f.items.filter((i) => (del ? i.id !== del : wipe === "fur" ? this.isDev(i) : wipe === "dev" ? !this.isDev(i) : false)); f.openings = f.openings.filter((o) => (del ? o.id !== del : wipe !== "all"));
    this.head(); this.draw(); show(); res.scrollTop = y; if (wipe) this.toast(`${was - f.items.length - f.openings.length} ${this.t("wiped")}`);
  }
  // Viskelæder: maler hvidt på billedet af plantegningen
  async rub(pts) {
    const P = this.f.photo, im = new Image(); im.src = this.pic(P.src); await im.decode(); const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const g = c.getContext("2d"), k = c.width / P.w; g.drawImage(im, 0, 0);
    g.strokeStyle = "#fff"; g.lineCap = g.lineJoin = "round"; g.lineWidth = this.brush * k; g.beginPath(); pts.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"]((x - P.x) * k, (y - P.y) * k)); if (pts.length === 1) g.lineTo((pts[0][0] - P.x) * k + 0.1, (pts[0][1] - P.y) * k); g.stroke();
    P.src = `#${this.pics.push(c.toDataURL("image/jpeg", 0.85)) - 1}`; this.head(); this.draw();
  }
  panel(kind) {
    const t = this.t, f = this.f, P = this.plan, end = () => { this.pan = null; this.tool = null; this.all(); };
    this.sel = null; this.pan = kind; this.ft.onchange = this.ft.oninput = null;
    const hd = (x) => `<div class="hd"><b style="flex:1;padding-left:8px;font-size:17px">${x}</b><button class="btn" data-a="ok">${t("done")}</button></div>`;
    if (kind === "thing") {
      const list = () => unplaced(this.hass, P), tab0 = this.tab || (list().length ? "dev" : "fur"); this.tab = tab0; const back = () => { this.swap = null; }; let F = null, wait = 0;
      this.ft.innerHTML = `${hd(t("choose_thing"))}<div class="pick"><div class="seg2"><button class="tab" data-tab="dev">${t("my_devices")}</button><button class="tab" data-tab="fur">${t("furniture")}</button><button class="tab" data-tab="find">${t("find_model")}</button><button class="tab" data-tab="all">${t("on_plan")}</button></div><input type="search" placeholder="${t("search")}" aria-label="${t("search")}"></div><div class="res"></div>`;
      const inp = this.ft.querySelector("[type=search]"), res = this.ft.querySelector(".res");
      const so = this.swap && this.find(this.swap)?.o; if (so) { const dv = this.hass.devices?.[this.hass.entities?.[so.entity]?.device_id], mk = /signify/i.test(dv?.manufacturer || "") ? "Philips Hue" : (dv?.manufacturer || "").replace(/,? (inc|ltd|gmbh|b\.?v|a\/s|co|corp|electronics|netherlands).*$/i, ""); inp.value = `${mk} ${so.kind === "model" ? "" : t(so.kind)}`.trim(); }
      const show = () => {
        if (this.tab === "find") { this.ft.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === "find")); inp.placeholder = t("model_ph"); if (!F) { F = this.finder(inp, res); if (inp.value) F.search(); else F.show(); } return; }
        F?.stop(); F = null; inp.placeholder = t("search");
        this.ft.querySelector(`[data-tab=${this.tab}]`).scrollIntoView?.({ block: "nearest", inline: "nearest" });
        const q = inp.value.trim().toLowerCase(), hit = (x) => !q || x.toLowerCase().includes(q);
        this.ft.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === this.tab));
        if (this.tab === "dev") {
          const L = list(), S = L.filter((d) => hit(`${nameOf(this.hass, d.entity)} ${d.room.name} ${t(d.kind)}`)), linked = P.floors.some((x) => x.rooms.some((r) => r.area));
          const go = f.rooms.length && (L.length || f.items.some((i) => i.entity)) ? `<div style="padding:0 12px 8px"><button class="btn" style="width:100%" data-walk>${icon("aim")}${t("walk")}</button></div>` : "";
          res.innerHTML = L.length ? `${go}<div style="padding:0 12px 8px"><button class="btn p" style="width:100%" data-all>${t("place_all")} (${S.length})</button></div>${S.map((d) => `<button class="mi" data-e="${esc(d.entity)}">${icon({ lamp: "bulb", window: "winc", door: "doorc" }[d.kind] || dom(d.entity))}<span>${esc(nameOf(this.hass, d.entity))}<small>${esc(d.room.name)} · ${t(d.kind)}</small></span>${icon("plus")}</button>`).join("") || `<p class="nt">${t("no_hits")}</p>`}` : `${go}<p class="nt">${t(linked ? "all_placed" : "need_area")}</p>`;
        } else if (this.tab === "all") this.listing(res, hit);
        else res.innerHTML = Object.entries(GROUPS).map(([g, ks]) => { const K = ks.filter((k) => hit(t(k))); return K.length ? `<h3 class="gh">${t(g)}</h3><div class="cat2">${K.map((k) => `<button data-k="${k}">${thumb(k, this.things)}<span>${t(k)}</span></button>`).join("")}</div>` : ""; }).join("") || `<p class="nt">${t("no_hits")}</p>`;
      };
      show(); this.ft.oninput = null; inp.oninput = () => { if (this.tab !== "find") return show(); clearTimeout(wait); wait = setTimeout(() => F?.search(), 600); };
      const add = (d) => placeDevice(P.floors[d.fi], d.room, d.kind, d.entity);
      this.ft.onclick = (e) => {
        const T = e.target.closest("[data-tab]")?.dataset.tab, k = e.target.closest("[data-k]")?.dataset.k, en = e.target.closest("[data-e]")?.dataset.e;
        if (e.target.closest("[data-a]")) { back(); return end(); } if (T) { this.tab = T; return show(); } if (this.tab === "find") return;
        if (this.tab === "all") return this.pickListed(e, show);
        if (e.target.closest("[data-walk]")) { this.walk = new Walk(this); return; }
        if (e.target.closest("[data-all]")) { this.mark(); const q = inp.value.trim().toLowerCase(), n = list().filter((d) => !q || `${nameOf(this.hass, d.entity)} ${d.room.name} ${t(d.kind)}`.toLowerCase().includes(q)).filter((d) => add(d)).length; this.head(); this.draw(); show(); return this.toast(`${n} ${t("added")}`); }
        if (en) { this.mark(); const d = list().find((x) => x.entity === en), o = add(d); if (!o) return this.toast(t("no_space")); if (this.fi !== d.fi) { this.fi = d.fi; this.fit(); } this.pan = null; this.sel = o.id; return this.all(); }
        if (!k) return;
        this.mark(); const so = this.swap && this.find(this.swap)?.o; // skift udseende til en af RoomMates egne
        if (so) { so.kind = k; delete so.model; delete so.name; delete so.c; delete so.w; delete so.d; this.swap = null; this.pan = null; this.sel = so.id; return this.all(); }
        const it = this.put(k); this.pan = null; this.sel = it.id; this.all();
      };
    } else if (kind === "photo") {
      this.tool = this.tool === "erase" && f.photo ? "erase" : "photo"; this.brush ||= 0.3; this.draw(); const rub = this.tool === "erase";
      this.ft.innerHTML = `${hd(t("photo"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${rub ? t("erase_txt") : `${t("photo_txt")}<br>${t("photo_types")}.`}</div>${rub ? `<label class="full rng"><span>${t("erase_w")}</span><input type="range" min="0.05" max="1.5" step="0.05" value="${this.brush}" data-brush></label>` : ""}<button class="btn ${f.photo ? "" : "p"} full" data-a="pick">${t("photo_pick")}</button>${f.photo ? "" : `<button class="btn full" data-a="shots">${icon("camera2")}${t("shots")}</button><button class="btn full" data-a="bot">${icon("vacuum")}${t("bot")}</button>`}${f.photo ? `<label>${t("photo_w")}<input type="number" step="0.1" min="1" max="80" value="${f.photo.w}"></label><button class="btn p" data-a="find" style="align-self:end">${t("find")}</button><button class="btn full" data-a="ai">${icon("ai")}${t("ai_read")}</button><button class="btn" data-a="rub" aria-pressed="${rub}">${icon("erase")}${t("erase")}</button><button class="btn r" data-a="rm">${t("photo_del")}</button>` : ""}<input type="file" accept="image/*,.heic,.heif" hidden></div>`;
      this.ft.onclick = async (e) => { const a = e.target.closest("[data-a]")?.dataset.a; if (a === "ok") end(); if (a === "pick") this.ft.querySelector("[type=file]").click(); if (a === "rm") { this.mark(); delete f.photo; this.panel("photo"); } if (a === "find") { await this.rubs; this.detect(); } if (a === "ai") this.panel("ai"); if (a === "shots") this.panel("shots"); if (a === "bot") this.panel("bot"); if (a === "rub") { this.tool = rub ? "photo" : "erase"; this.panel("photo"); } };
      this.ft.onchange = async (e) => {
        if ("brush" in e.target.dataset) { this.brush = +e.target.value; return; } if (e.target.type === "number") { const v = parseFloat(e.target.value); if (v > 0 && v <= 200) { this.mark(); f.photo.w = v; this.draw(); } return; }
        const file = e.target.files[0]; e.target.value = ""; if (file) this.setPhoto(file); // samme fil skal kunne vælges igen
      };
    } else if (kind === "ai") {
      const L = readers(this.hass); let last = ""; try { last = localStorage.getItem("roommate-ai") || ""; } catch { /* ingen lagerplads */ }
      this.ft.innerHTML = `${hd(t("ai_read"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${t(L.length ? "ai_txt" : "ai_none")}</div>${L.length ? `<label class="full">${t("ai_which")}<select>${L.map((e) => `<option value="${esc(e)}" ${e === last ? "selected" : ""}>${esc(nameOf(this.hass, e))}</option>`).join("")}</select></label><button class="btn p full" data-a="go">${t("ai_go")}</button>` : ""}</div>`;
      this.ft.onclick = (e) => { const b = e.target.closest("[data-a]"), a = b?.dataset.a; if (a === "ok") return this.panel("photo"); if (a !== "go") return; const pick = this.ft.querySelector("select").value; try { localStorage.setItem("roommate-ai", pick); } catch { /* ingen lagerplads */ } this.askAI(pick, b); };
    } else if (kind === "shots") {
      const L = readers(this.hass), S = (this.shots ||= []); let last = ""; try { last = localStorage.getItem("roommate-ai") || ""; } catch { /* ingen lagerplads */ }
      this.ft.innerHTML = `${hd(t("shots"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${t(L.length ? "shots_txt" : "ai_none")}</div>${L.length ? `${S.map((s, i) => `<div class="full shot"><img src="${s.src}" alt=""><div><input data-i="${i}" data-n="name" maxlength="40" placeholder="${t("shots_which")}" aria-label="${t("shots_which")}" value="${esc(s.name)}"><input data-i="${i}" data-n="w" inputmode="decimal" placeholder="${t("w_m")}" aria-label="${t("w_m")}" value="${esc(s.w)}"><input data-i="${i}" data-n="d" inputmode="decimal" placeholder="${t("d_m")}" aria-label="${t("d_m")}" value="${esc(s.d)}"></div><button class="ib" data-rm="${i}" aria-label="${t("del")}">${icon("del")}</button></div>`).join("")}<button class="btn ${S.length ? "" : "p"} full" data-a="add">${icon("camera2")}${t(S.length ? "shots_more" : "shots_pick")}</button>${S.length ? `<label class="full">${t("ai_which")}<select data-ai>${L.map((e) => `<option value="${esc(e)}" ${e === last ? "selected" : ""}>${esc(nameOf(this.hass, e))}</option>`).join("")}</select></label><button class="btn p full" data-a="go">${t("shots_go")}</button>` : ""}<div class="full by">${t("shots_priv")}</div><input type="file" accept="image/*" multiple hidden>` : ""}</div>`;
      const inp = this.ft.querySelector("[type=file]");
      this.ft.oninput = (e) => { const { i, n } = e.target.dataset; if (n) S[+i][n] = e.target.value; };
      if (inp) inp.onchange = async () => { const F = [...inp.files]; if (F.length > 8 - S.length) this.toast(t("shots_max")); for (const x of F.slice(0, 8 - S.length)) { const src = await small(x); if (src) S.push({ src, name: "", w: "", d: "" }); else this.toast(t("shots_bad")); } if (this.pan === "shots") this.panel("shots"); };
      this.ft.onclick = (e) => {
        const r = e.target.closest("[data-rm]")?.dataset.rm; if (r) { S.splice(+r, 1); return this.panel("shots"); } const b = e.target.closest("[data-a]"), a = b?.dataset.a; if (a === "ok") return end(); if (a === "add") inp.click(); if (a !== "go") return;
        const pick = this.ft.querySelector("[data-ai]").value; try { localStorage.setItem("roommate-ai", pick); } catch { /* ingen lagerplads */ } this.askAI(pick, b, S);
      };
    } else if (kind === "bot") {
      const S = this.hass.states, V = Object.keys(S).filter((e) => e.startsWith("vacuum.")), B = (this.bot ||= {}); if (!V.includes(B.e)) B.e = V[0]; const maps = B.e ? mapsOf(this.hass, B.e) : []; if (!maps.includes(B.map)) B.map = maps[0]; const m = S[B.map], roborock = this.hass.entities?.[B.map]?.platform === "roborock", ppm = m && pixelsPerMeter(m.attributes, roborock), busy = B.run;
      this.ft.innerHTML = `${hd(t("bot"))}<div class="insp" style="padding-top:0"><div class="full" style="color:var(--dim)">${t(!V.length ? "bot_none" : busy ? "bot_run" : m ? "bot_txt" : "bot_nomap")}</div>${V.length > 1 ? `<label class="full">${t("bot_which")}<select data-v>${V.map((e) => `<option value="${esc(e)}" ${e === B.e ? "selected" : ""}>${esc(nameOf(this.hass, e))}</option>`).join("")}</select></label>` : ""}${maps.length > 1 ? `<label class="full">${t("bot_map")}<select data-m>${maps.map((e) => `<option value="${esc(e)}" ${e === B.map ? "selected" : ""}>${esc(nameOf(this.hass, e))}</option>`).join("")}</select></label>` : ""}${m ? `<img class="full botmap" src="${esc(m.attributes.entity_picture)}" alt="${esc(nameOf(this.hass, B.map))}">` : ""}${m && !ppm ? `<label class="full">${t("bot_scale")}<input type="number" inputmode="decimal" step="any" min="1" max="100" data-wide value="${esc(B.wide || "")}"></label>` : ""}${m && !busy ? `<button class="btn p full" data-a="use">${t("bot_use")}</button>` : ""}${V.length && !busy ? `<button class="btn full" data-a="start">${icon("play")}${t("bot_start")}</button>` : ""}${busy ? `<div class="full"><b>${esc(nameOf(this.hass, B.e))}: ${esc(this.hass.formatEntityState?.(S[B.e]) || S[B.e].state)}</b></div>` : ""}<div class="full by">${V.length ? t("bot_note") : ""}</div></div>`;
      this.ft.onchange = (e) => { if ("v" in e.target.dataset) { B.e = e.target.value; B.map = null; } else if ("m" in e.target.dataset) B.map = e.target.value; else { B.wide = e.target.value; return; } this.panel("bot"); };
      this.ft.onclick = async (e) => {
        const b = e.target.closest("[data-a]"), a = b?.dataset.a; if (a === "ok") return end(); if (a === "use") return this.useMap(b); if (a !== "start") return; b.disabled = true;
        try { await this.hass.callService("vacuum", "start", {}, { entity_id: B.e }); } catch (x) { this.toast(x?.message || t("failed")); b.disabled = false; return; } B.run = { at: Date.now(), was: "", out: false, stamp: S[B.map]?.state }; this.panel("bot"); clearInterval(this.watchBot); this.watchBot = setInterval(() => this.followBot(), 3000);
      };
    } else if (kind === "floor") {
      this.ft.innerHTML = `${hd(t("floor"))}<div class="insp" style="padding-top:0"><label>${t("name")}<input maxlength="80" value="${esc(f.name)}"></label>${P.floors.length > 1 ? `<button class="btn r" data-a="del" style="align-self:end">${t("del_floor")}</button>` : ""}</div>`;
      this.ft.onchange = (e) => { if (e.target.value.trim()) { this.mark(); f.name = e.target.value.trim(); this.head(); } };
      this.ft.onclick = (e) => { const a = e.target.closest("[data-a]")?.dataset.a; if (a === "del") { this.mark(); P.floors.splice(this.fi, 1); this.fi = 0; this.fit(); } if (a) end(); };
    } else {
      const we = this.entities(["weather"]);
      const O = outer(P); this.ft.innerHTML = `${hd(t("more"))}<div class="insp" style="padding-top:0">${O ? `<div class="full"><b>${t("outer")}</b><div style="color:var(--dim)">${t("outer_txt")}</div></div><label>${t("outer_w")}<input type="number" step="any" inputmode="decimal" data-o="w" value="${+O.w.toFixed(2)}"></label><label>${t("outer_d")}<input type="number" step="any" inputmode="decimal" data-o="d" value="${+O.d.toFixed(2)}"></label><button class="btn full" data-a="size">${t("apply")}</button>` : ""}<label>${t("season")}<select data-p="season">${["auto", "off", "christmas", "newyear", "easter", "halloween"].map((s) => `<option value="${s}" ${s === (P.season || "auto") ? "selected" : ""}>${t(s)}</option>`).join("")}</select></label><label>${t("weather_ent")}<select data-p="weather"><option value="">–</option>${we.map(([e, n]) => `<option value="${esc(e)}" ${e === P.weather ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label><label class="full">${t("north")}<input type="number" min="0" max="359" data-p="north" value="${P.north || 0}"></label><label class="full">${t("open_min")}<input type="number" min="0" max="1440" data-p="openMin" value="${P.openMin ?? 15}"></label><label class="ck full"><input type="checkbox" data-p="people" ${P.people === false ? "" : "checked"}>${t("show_people")}</label></div>`;
      this.ft.onchange = (e) => {
        if (e.target.dataset.o) return; this.mark(); const p = e.target.dataset.p; if (p === "north" || p === "openMin") { const n = parseFloat(e.target.value); P[p] = Number.isFinite(n) ? Math.min(p === "north" ? 359 : 1440, Math.max(0, n)) : p === "openMin" ? 15 : 0; } else if (p === "people") P.people = e.target.checked; else if (e.target.value) P[p] = e.target.value; else delete P[p]; this.head();
      };
      this.ft.onclick = (e) => {
        const a = e.target.closest("[data-a]")?.dataset.a; if (a === "ok") return end(); if (a !== "size") return;
        const [w, d] = ["w", "d"].map((k) => parseFloat(this.ft.querySelector(`[data-o=${k}]`).value.replace(",", "."))); if (!(w >= 1 && w <= 200 && d >= 1 && d <= 200)) return; this.mark(); resize(P, w, d); this.fit(); this.head(); this.draw(); this.toast(t("resized"));
      };
    }
  }
}
