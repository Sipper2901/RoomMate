import * as M from "@mdi/js";
const I = {
  edit: M.mdiPencil, bulb: M.mdiLightbulb, bulbs: M.mdiLightbulbGroup, door: M.mdiDoorOpen, window: M.mdiWindowOpenVariant, food: M.mdiSilverwareForkKnife, heat: M.mdiThermometer, back: M.mdiArrowLeft, close: M.mdiClose, undo: M.mdiUndo,
  room: M.mdiVectorSquare, doorc: M.mdiDoor, winc: M.mdiWindowClosedVariant, open: M.mdiArrowExpandHorizontal, sofa: M.mdiSofa, photo: M.mdiImageOutline, more: M.mdiDotsHorizontal, rotate: M.mdiRotateRight, del: M.mdiDeleteOutline, copy: M.mdiContentCopy, plus: M.mdiPlus,
  light: M.mdiLightbulb, switch: M.mdiPowerSocketEu, fan: M.mdiFan, cover: M.mdiBlindsHorizontal, climate: M.mdiThermostat, media_player: M.mdiSpeaker, vacuum: M.mdiRobotVacuum, lock: M.mdiLock, humidifier: M.mdiAirHumidifier, binary_sensor: M.mdiMotionSensor, sensor: M.mdiGauge, camera: M.mdiCctv, lawn_mower: M.mdiRobotMower, cube: M.mdiCubeOutline, key: M.mdiLock, erase: M.mdiEraser, ai: M.mdiCreation,
  play: M.mdiPlay, pause: M.mdiPause, up: M.mdiArrowUp, down: M.mdiArrowDown, stop: M.mdiStop, home: M.mdiHome, build: M.mdiHomeEdit, file: M.mdiFileUploadOutline, save: M.mdiFileDownloadOutline, image: M.mdiFloorPlan, compass: M.mdiCompassOutline, bolt: M.mdiFlash, clock: M.mdiHistory, warn: M.mdiAlert, run: M.mdiGestureTapButton, scene: M.mdiPalette, script: M.mdiScriptTextPlay, restore: M.mdiHistory, check: M.mdiCheck, minus: M.mdiMinus,
};
export const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n] || I.sensor}"/></svg>`;
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const CSS = `
:host{display:block;--ink:#f6efe3;--dim:#b9ad9c;--sheet:#1b1816;--line:#3a332d;--amber:#ffb347;--ember:#f2742c;--r:14px;font:15px/1.35 var(--ha-font-family-body,ui-rounded,"SF Pro Rounded",system-ui,sans-serif);color:var(--ink)}
*{box-sizing:border-box}[hidden]{display:none!important}
.rm{position:relative;height:100%;overflow:hidden;background:#14161d;border-radius:inherit;isolation:isolate}
.sky{position:absolute;inset:0;transition:opacity .6s}.gl{position:absolute;inset:0}.gl canvas{display:block;touch-action:none;outline:0}
button,input,select{font:inherit;color:inherit}button{border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
:is(button,input,select):focus-visible{outline:2px solid var(--amber);outline-offset:2px}
.ic{width:20px;height:20px;fill:currentColor;flex:none;display:block}
.bar{position:absolute;left:12px;right:12px;display:flex;gap:8px;align-items:center;pointer-events:none}.bar>*{pointer-events:auto}
.top{top:12px}.bot{bottom:calc(12px + env(safe-area-inset-bottom,0px));justify-content:center}
.scroll{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;flex:1;min-width:0}.scroll::-webkit-scrollbar{display:none}
.chip{display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 14px;border-radius:22px;background:rgba(27,24,22,.86);white-space:nowrap;flex:none;font-weight:600}
.chip.sq{width:44px;padding:0;justify-content:center}.chip .ic{color:var(--dim)}.chip.on .ic{color:var(--amber)}.chip.warn .ic{color:var(--ember)}
.chip span{max-width:46vw;overflow:hidden;text-overflow:ellipsis}
.seg{display:flex;background:rgba(27,24,22,.86);border-radius:24px;padding:4px;max-width:100%;overflow-x:auto;scrollbar-width:none}
.seg button{height:40px;padding:0 15px;border-radius:20px;color:var(--dim);font-weight:600;white-space:nowrap}.seg button[aria-pressed=true]{background:var(--amber);color:#241703}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.lb{position:absolute;left:0;top:0;will-change:transform;white-space:nowrap;text-align:center;font-weight:650;font-size:13px;padding:3px 9px;border-radius:11px;background:rgba(20,17,15,.68)}
.lb b{font-weight:500;color:#ffd9a3;margin-left:5px;font-variant-numeric:tabular-nums}
.pin{position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:var(--ember);color:#fff;display:grid;place-items:center}.pin .ic{width:18px;height:18px}
.sheet{position:absolute;left:0;right:0;bottom:0;max-height:52%;background:var(--sheet);border-radius:20px 20px 0 0;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom,0px);animation:up .28s cubic-bezier(.2,.8,.3,1)}
@keyframes up{from{transform:translateY(40%);opacity:0}}
.sheet header{display:flex;align-items:center;gap:6px;padding:8px 8px 4px}.sheet h2{font-size:19px;margin:0;font-weight:700;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sheet h2 small{font-size:14px;color:#ffd9a3;font-weight:500;margin-left:8px}
.ib{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none}
.rows{overflow-y:auto;padding:0 12px 14px;overscroll-behavior:contain}
.row{display:flex;align-items:center;gap:10px;min-height:52px;border-top:1px solid var(--line)}.row:first-child{border:0}
.row>.ic{color:var(--dim)}.row.on>.ic{color:var(--amber)}.row .nm{flex:1;min-width:0;text-align:left;padding:6px 0}.row .nm div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row small{color:var(--dim);display:block}
.row.off{opacity:.55}
.sw{width:50px;height:30px;border-radius:15px;background:#4a423b;position:relative;flex:none;transition:background .15s}.sw:after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .15s}.sw[aria-checked=true]{background:var(--ember)}.sw[aria-checked=true]:after{transform:translateX(20px)}
.val{font-weight:650;font-variant-numeric:tabular-nums}
input[type=range]{-webkit-appearance:none;appearance:none;height:30px;width:100%;background:none;margin:0;touch-action:pan-y}
input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,#4a3320,var(--amber))}input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:linear-gradient(90deg,#4a3320,var(--amber))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;margin-top:-8px}input[type=range]::-moz-range-thumb{width:24px;height:24px;border:0;border-radius:50%;background:#fff}
.btn{height:44px;padding:0 18px;border-radius:22px;font-weight:650;background:#37302a;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap}.btn.p{background:var(--amber);color:#241703}.btn.r{color:#ff9b7d}.btn:disabled{opacity:.4}
.toast{position:absolute;left:50%;bottom:84px;transform:translateX(-50%);background:#f6efe3;color:#241a10;font-weight:650;padding:10px 16px;border-radius:20px;z-index:9;max-width:86%}
.hello{position:absolute;inset:0;display:grid;place-items:center;padding:20px;overflow:auto;background:#1b1816;z-index:4}.hello>div{max-width:440px;width:100%}.hello h2{font-size:27px;line-height:1.15;margin:0 0 10px}.hello p{color:var(--dim);margin:0 0 20px}.acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.ck{display:flex;align-items:center;gap:12px;min-height:44px}.ck input{width:22px;height:22px;accent-color:var(--amber)}.hello h3{font-size:14px;color:var(--dim);margin:16px 0 2px;font-weight:600}
.scale{position:absolute;left:12px;bottom:72px;display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;background:rgba(27,24,22,.86);padding:6px 11px;border-radius:14px}.scale i{width:84px;height:8px;border-radius:4px;background:linear-gradient(90deg,#3f7fd0,#5fb7b0,#e8c55a,#e8793a,#c93b2f)}
.menu{max-height:82%;z-index:6}.menu h3{font-size:14px;color:var(--dim);font-weight:600;margin:14px 8px 2px}.menu .rows{padding-bottom:18px}
.mi{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:0 8px;text-align:left;border-radius:12px;font-weight:600}.mi .ic{color:var(--dim)}.mi>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mi[aria-current=true]{background:#37302a}.mi[aria-current=true] .ic{color:var(--amber)}.mi.r,.mi.r .ic{color:#ff9b7d}
.menu input[type=text]{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.nw{display:flex;gap:8px;padding:4px 8px}.nw input{flex:1;min-width:0}
.shade{position:absolute;inset:0;background:rgba(10,8,7,.5);z-index:5}.hello .ib{position:absolute;right:10px;top:10px}
.mi small{display:block;color:var(--dim);font-weight:500;font-size:13px}.pick{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 10px}.seg2{display:flex;gap:4px}.pick input{flex:1 1 140px;min-width:0;height:44px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.gh{font-size:13px;color:var(--dim);margin:6px 14px 0;font-weight:600}.nt{color:var(--dim);padding:0 14px 14px;margin:0}
.insp details{border-top:1px solid var(--line);padding-top:6px}.insp summary{min-height:44px;display:flex;align-items:center;font-weight:600;cursor:pointer}.gl{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}.hello select{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}.hello a{color:var(--amber)}.hello .mi small{white-space:normal}
.cat2{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;padding:4px 12px 12px}.cat2 button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;background:#2a2521;border-radius:14px;padding:6px 4px 8px;font-size:13px;font-weight:600;line-height:1.2;min-width:0;text-align:center}.cat2 button>span{overflow-wrap:anywhere;hyphens:auto}.cat2 small{color:var(--dim);font-weight:500;font-size:11px;display:block}
.th{width:78px;height:78px;background-repeat:no-repeat;border-radius:10px;background-color:#e9e2d6;object-fit:cover;flex:none}.cat2 .ic{position:absolute;right:8px;top:8px;width:17px;height:17px;color:#241a10;background:#e9e2d6;border-radius:6px}.cat2 button[disabled]{opacity:.45}
.mi .go{flex:1;display:flex;align-items:center;gap:12px;text-align:left;min-width:0;background:none;padding:0}.mi .go .ic{margin:0 11px}.th.mini{zoom:.56}.wipe{display:flex;flex-direction:column;gap:8px;padding:16px 12px}.seg2{overflow-x:auto;scrollbar-width:none}.seg2 .tab{flex:none}[aria-pressed=true].btn{outline:2px solid var(--amber)}
.brs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 12px 10px}.brs::-webkit-scrollbar{display:none}.brs .tab{flex:none}.sws{display:flex;flex-wrap:wrap;gap:4px}.sws button{width:40px;height:40px;border-radius:50%;display:grid;place-items:center}.sws i{width:28px;height:28px;border-radius:50%;border:1px solid rgba(255,255,255,.35)}.sws button[aria-pressed=true]{outline:2px solid var(--amber);outline-offset:-3px}
.pv{width:64px;height:64px;border-radius:12px;background:#e9e2d6;flex:none;margin-left:4px}.rng{display:flex;flex-direction:column;gap:0}.rng b{float:right;font-variant-numeric:tabular-nums;color:var(--ink)}.by{color:var(--dim);font-size:13px}.by a,.nt a{color:var(--amber)}.insp .by{align-self:center}
.lb.cv{background:rgba(120,82,10,.88)}
.top2{top:64px}.chip.danger{background:#c93b2f;color:#fff}.chip.danger .ic{color:#fff}.chip.late{background:#8f4a16}.chip.late .ic{color:#ffd9a3}
.side{position:absolute;right:12px;bottom:calc(70px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:8px}.side .chip[aria-pressed=true]{background:var(--amber)}.side .chip[aria-pressed=true] .ic{color:#241703}
.pin.late{animation:pulse 1.2s infinite}@keyframes pulse{50%{transform-origin:center;box-shadow:0 0 0 9px rgba(242,116,44,.35)}}.lb.pw{background:rgba(201,59,47,.88)}.lb.who{background:rgba(246,239,227,.92);color:#241a10;font-size:12px;padding:1px 7px}
.player{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));background:rgba(27,24,22,.94);border-radius:20px;padding:8px 8px 10px;display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;gap:2px 6px;max-width:620px;margin:auto}.player b{text-align:center;font-variant-numeric:tabular-nums}.player .trk{position:relative;grid-column:1/-1;padding:0 8px}.player .act{position:absolute;left:18px;right:18px;top:7px;height:16px;border-radius:8px}.player input{position:relative;display:block}.player input::-webkit-slider-runnable-track{background:none!important}.player input::-moz-range-track{background:none!important}
.hello input[type=search]{width:100%;height:46px;border-radius:12px;border:1px solid var(--line);background:#2a2521;padding:0 12px;font-size:16px}
/* editor */
.ed{position:absolute;inset:0;z-index:5;background:#221e1b;display:flex;flex-direction:column}.ed .hd{display:flex;gap:6px;align-items:center;padding:8px}.ed .hd .scroll{gap:4px}
.tab{height:44px;padding:0 14px;border-radius:22px;color:var(--dim);font-weight:600;white-space:nowrap}.tab[aria-pressed=true]{background:#37302a;color:var(--ink)}
.cv{flex:1;min-height:0;position:relative;background:#f3ecdf}.cv svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none}
.hint{position:absolute;left:12px;right:12px;top:10px;text-align:center;color:#6d5f4e;font-weight:600;font-size:13px;pointer-events:none}
.tools{display:flex;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px))}.tools button{flex:1;max-width:96px;min-height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12px;font-weight:600;color:var(--dim);border-radius:12px}.tools button[aria-pressed=true]{background:var(--amber);color:#241703}
.insp{padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.insp .full{grid-column:1/-1}
.insp label{display:block;font-size:13px;color:var(--dim);font-weight:600}.insp :is(input:not([type=checkbox]),select){width:100%;height:44px;border-radius:10px;border:1px solid var(--line);background:#2a2521;padding:0 11px;margin-top:4px;font-size:16px}
.ft{flex:none;max-height:54%;overflow-y:auto;overscroll-behavior:contain}.ft>.hd{position:sticky;top:0;background:#221e1b;z-index:1}
.cat{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;padding:6px 12px 14px}.cat button{min-height:48px;border-radius:12px;background:#2e2824;font-size:13.5px;font-weight:600;padding:6px}
.rm{--z:1}:is(.bar,.side,.sheet,.toast,.scale,.player,.hello>div,.ed .hd,.ft){zoom:var(--z)}.ft .hd{zoom:1}.lb{font-size:calc(13px*var(--z))}.pin{width:calc(30px*var(--z));height:calc(30px*var(--z))}:is(input:not([type=checkbox]),select){font-size:max(16px,calc(16px/var(--z)))!important}
.side{right:12px}.sz{background:#2a2521;margin:4px 8px 8px}.sz button{flex:1;padding:0 8px}
.rm:not(.wide) .sheet{margin:auto;max-width:620px}
.wide .sheet{left:auto;right:14px;top:70px;bottom:14px;width:350px;border-radius:20px;height:fit-content;max-height:calc(100% - 84px)}.wide .side.in{right:378px}.wide .side.in~.bot{right:430px}.wide .pick .tab{padding:0 9px;font-size:14px}
.wide .ed{display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) auto}.wide .ed>.hd{grid-column:1/-1}.wide .ft{width:370px;max-height:none;height:100%}.wide .ft:has(>.tools){width:92px}.wide .tools{flex-direction:column;justify-content:flex-start;gap:4px;padding:6px}.wide .tools button{flex:none;max-width:none}.wide .insp{grid-template-columns:1fr 1fr}
.short .sheet{top:62px;bottom:8px;max-height:calc(100% - 70px)}.short .menu{top:8px;max-height:calc(100% - 16px)}.short.wide .sheet,.short.wide .ft{width:330px}.short.wide .ft:has(>.tools){width:84px}.short .tools button{min-height:44px;gap:0}.short .bot{justify-content:flex-start}.short .hello{place-items:start center}.short .side{bottom:12px;gap:4px}.short .toast{bottom:16px}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
