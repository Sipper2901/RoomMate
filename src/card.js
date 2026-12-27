// Lille fil, der indlæses på alle dashboards. Selve 3D-delen hentes først, når et kort vises.
const VER = new URL(import.meta.url).search;
const load = () => (window.__roommate ||= import(new URL("./roommate-3d.js" + VER, import.meta.url).href).catch((e) => { window.__roommate = null; throw e; }));

class Base extends HTMLElement {
  set hass(h) { this._hass = h; if (this.view) this.view.hass = h; else this.start(); }
  get hass() { return this._hass; }
  connectedCallback() { this.start(); }
  disconnectedCallback() { this.unsub?.then((u) => u()).catch(() => {}); this.unsub = null; }
  async start() {
    if (!this._hass || !this.isConnected) return;
    if (!this.view && !this.loading) {
      this.loading = true;
      try { await load(); } catch (e) { this.textContent = "RoomMate: " + (e?.message || e); this.loading = false; return; }
      const v = document.createElement("roommate-view"); v.config = this._config; v.canEdit = !!this._hass.user?.is_admin;
      v.save = (plan) => this._hass.callWS({ type: "roommate/plan/save", plan }); v.hass = this._hass; v.style.height = "100%";
      this.box().replaceChildren(v); this.view = v; this.loading = false;
    }
    if (this.view && !this.unsub && this.isConnected)
      this.unsub = this._hass.connection.subscribeMessage((m) => { const s = JSON.stringify(m.plan); if (s !== this.seen && !this.view.ed) { this.seen = s; this.view.plan = m.plan; } }, { type: "roommate/plan/subscribe" });
  }
}
class Card extends Base {
  setConfig(c) { this._config = c; if (this.view) this.view.config = c; }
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
  box() {
    this.style.cssText = "display:flex;flex-direction:column;height:100dvh;background:#1b1816;padding-top:env(safe-area-inset-top,0px)";
    const d = document.createElement("div"); d.style.cssText = "flex:1;min-height:0;position:relative";
    if (this.narrow || this._hass.dockedSidebar === "always_hidden") { const b = document.createElement("ha-menu-button"); b.hass = this._hass; b.narrow = this.narrow; b.style.cssText = "color:#f6efe3;height:48px"; this.replaceChildren(b, d); } else this.replaceChildren(d);
    return d;
  }
}
// Home Assistant udskifter browserens liste over elementer, mens siden starter. Registreres kortet før det,
// forsvinder det igen ("Custom element doesn't exist"). Derfor ventes der, til Home Assistant selv er klar.
const register = () => { for (const [n, c] of [["roommate-card", Card], ["roommate-panel", Panel]]) if (!customElements.get(n)) customElements.define(n, c); };
const ready = (left) => { if (customElements.get("home-assistant") || left <= 0) register(); else setTimeout(ready, 40, left - 1); };
ready(500);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "roommate-card")) window.customCards.push({ type: "roommate-card", name: "RoomMate", description: "Your home in 3D / Dit hus i 3D", preview: false, documentationURL: "https://github.com/Sipper2901/RoomMate" });
