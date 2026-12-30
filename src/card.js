// Lille fil, der indlæses på alle dashboards. Selve 3D-delen hentes først, når et kort vises.
const VER = new URL(import.meta.url).search;
const load = () => (window.__roommate ||= import(new URL("./roommate-3d.js" + VER, import.meta.url).href).catch((e) => { window.__roommate = null; throw e; }));

class Base extends HTMLElement {
  set hass(h) { this._hass = h; if (this.view) this.view.hass = h; else this.start(); }
  get hass() { return this._hass; }
  connectedCallback() { this.start(); }
  disconnectedCallback() { this.link?.removeEventListener("ready", this.reopen); this.link = null; if (this.failed) this.failed = this.loading = false; // ellers prøves der aldrig igen, når kortet vises næste gang
    this.hangUp(); }
  hangUp() { clearTimeout(this.again); for (const k of ["unsub", "unmates"]) { this[k]?.then((u) => u()).catch(() => {}); this[k] = null; } }
  // Efter en genstart er Home Assistant klar, før RoomMate er det. Derfor åbner kortet selv igen
  reopen = () => { if (this.failed) return; this.hangUp(); this.start(); };
  async start() {
    if (!this._hass || !this.isConnected) return;
    if (!this.view && !this.loading) {
      this.loading = true;
      try { await load(); } catch (e) { this.textContent = "RoomMate: " + (e?.message || e); if (!this.isConnected) { this.loading = false; return; } this.failed = true; clearTimeout(this.again); this.again = setTimeout(() => { this.failed = this.loading = false; this.start(); }, 5000); return; }
      const v = document.createElement("roommate-view"); v.config = this._config; v.canEdit = !!this._hass.user?.is_admin;
      v.api = (what, data) => this._hass.callWS({ type: `roommate/homes/${what}`, ...(["save", "get", "update", "delete", "restore"].includes(what) && { home: v.homeId }), ...data });
      v.go = (id) => { this.want = id; try { localStorage.setItem("roommate-home", id); } catch { /* ingen lagerplads */ } this.push(); };
      v.hass = this._hass; v.style.height = "100%"; this.box().replaceChildren(v); this.view = v; this.loading = false;
    }
    if (this.view && !this.unsub && this.isConnected) {
      // Numrene begynder forfra efter en genstart, så det gamle må kun meldes fra på sin egen forbindelse
      // Bliver vi selv meldt fra ved en fejl, kommer der null, og så følges der med igen (se look.js)
      const link = this.link || this._hass.connection;
      const follow = (take, type) => {
        let stop = null, over = false;
        const open = () => link.subscribeMessage((x) => { if (x !== null) take(x); else if (!over) open().catch(() => {}); }, { type }, { resubscribe: false })
          .then((off) => { const socket = link.socket; stop = () => (link.socket === socket ? off() : Promise.resolve()); if (over) return stop(); });
        return open().then(() => () => { over = true; return stop(); });
      };
      if (!this.link) (this.link = link).addEventListener("ready", this.reopen);
      const u = (this.unsub = follow((m) => { this.data = m; this.push(); }, "roommate/homes/subscribe"));
      // lige efter en genstart kan RoomMate mangle et øjeblik. Så prøves igen
      u.catch(() => { if (this.unsub === u) { this.unsub = null; clearTimeout(this.again); this.again = setTimeout(() => this.start(), 3000); } });
      if (!this.unmates) { const m = (this.unmates = follow((x) => { if (this.view) this.view.mates = x.rows; }, "roommate/mates/subscribe")); m.catch(() => { if (this.unmates === m) this.unmates = null; }); } // de andre Mate-apps
    }
  }
  fixed() { return this._config?.home || this.panel?.config?.home || null; }
  push() { // vælg huset: det faste, det senest valgte eller det første
    const v = this.view, L = this.data?.homes; if (!v || !L) return;
    const fix = this.fixed(), by = (x) => L.find((h) => h.id === x) || L.find((h) => h.name.toLowerCase() === String(x).toLowerCase());
    let last = this.want; if (!last) try { last = localStorage.getItem("roommate-home"); } catch { /* ingen lagerplads */ }
    const h = fix ? by(fix) : (last && L.find((q) => q.id === last)) || L[0];
    v.dry = this.data.dry || []; v.fixed = !!fix; v.missing = fix && !h ? String(fix) : null; v.trash = this.data.trash; const other = v.homeId !== h?.id; if (other && v.ed) return;
    v.homeId = h?.id; const s = JSON.stringify([h?.plan, h?.previous, v.missing, this.data.trash.length]);
    if (!v.ed && s !== this.seen) { this.seen = s; if (other) { v.floor = null; v.room = null; } v.homes = L; v.plan = h?.plan; } else v.homes = L;
  }
}
class Card extends Base {
  setConfig(c) { this._config = c; if (this.view) { this.view.config = c; this.push(); } }
  static getStubConfig() { return {}; }
  getCardSize() { return 9; }
  getGridOptions() { return { columns: "full", rows: 8, min_rows: 5, min_columns: 6 }; }
  box() {
    const big = this.isPanel || this.layout === "panel" || this.parentElement?.localName === "hui-panel-view", c = document.createElement("ha-card");
    const h = this._config?.height ? (Number(this._config.height) ? `${this._config.height}px` : String(this._config.height)) : big ? "calc(100dvh - var(--header-height,56px) - env(safe-area-inset-top,0px))" : this.layout === "grid" ? "100%" : "460px";
    this.style.cssText = "display:block;height:" + (this.layout === "grid" ? "100%" : "auto"); c.style.cssText = `display:block;overflow:hidden;height:${h};min-height:300px;${big ? "border-radius:0;border:0" : ""}`; this.replaceChildren(c); return c;
  }
}
class Panel extends Base {
  get narrow() { return this._narrow; }
  set narrow(v) { const was = this._narrow; this._narrow = v; if (this.view && !!was !== !!v) { const w = this.view; this.box().replaceChildren(w); } }
  set hass(h) { super.hass = h; if (this.btn) this.btn.hass = h; }
  get hass() { return super.hass; }
  box() {
    this.style.cssText = "display:flex;flex-direction:column;height:100dvh;background:#1b1816;padding-top:env(safe-area-inset-top,0px)";
    const d = document.createElement("div"); d.style.cssText = "flex:1;min-height:0;position:relative";
    if (this._narrow || this._hass.dockedSidebar === "always_hidden") { const b = document.createElement("ha-menu-button"); b.hass = this._hass; b.narrow = this._narrow; this.btn = b; b.style.cssText = "color:#f6efe3;height:48px"; this.replaceChildren(b, d); } else this.replaceChildren(d);
    return d;
  }
}
// Home Assistant udskifter browserens liste over elementer, mens siden starter. Registreres kortet før det,
// forsvinder det igen ("Custom element doesn't exist"). Derfor ventes der, til Home Assistant selv er klar.
const register = () => { for (const [n, c] of [["roommate-card", Card], ["roommate-panel", Panel]]) if (!customElements.get(n)) customElements.define(n, c); setTimeout(hub, 500); };
// Kortet "Mate: Hjemmet" er fælles. Har ingen af de andre apps meldt det til, gør RoomMate det
const hub = () => { if (!customElements.get("mates-card")) import(new URL("./roommate-hub.js" + VER, import.meta.url).href).catch(() => {}); };
const ready = (left) => { if (customElements.get("home-assistant") || left <= 0) register(); else setTimeout(ready, 40, left - 1); };
ready(500);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "roommate-card")) window.customCards.push({ type: "roommate-card", name: "RoomMate", description: "Your home in 3D / Dit hus i 3D", preview: false, documentationURL: "https://github.com/Sipper2901/RoomMate" });
