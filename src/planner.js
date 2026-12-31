import { panel } from "./planner-ui.js";
import { roomTemp, areaIndex, areaInfo, isOpen } from "./ha.js";
import { areaOf } from "./plan.js";

export function comfort(temp,humidity,co2) {
  const values=[];
  if(Number.isFinite(temp)) values.push(temp>=18 && temp<=24);
  if(Number.isFinite(humidity)) values.push(humidity>=30 && humidity<=60);
  if(Number.isFinite(co2)) values.push(co2<1000);
  return values.length ? Math.round(values.filter(Boolean).length*100/values.length) : null;
}

export function climateAction(c,humidity,gas,open) {
  if(gas>=1000 || humidity>60) return open?"check":"air";
  if(Number.isFinite(c) && c<18) return open?"window":"cold";
  if(c>24) return "shade";
  if(Number.isFinite(humidity) && humidity<30) return "dry";
  return "";
}

export function example(da) {
  const t=(dk,en)=>da?dk:en;
  const h={states:{},user:{id:"example"},config:{time_zone:"UTC"}};
  const lang=da?"da":"en";

  h.entities={"sensor.demo":{area_id:"demo"}};
  h.states["sensor.demo"]={state:"73",attributes:{device_class:"humidity",unit_of_measurement:"%"}};
  return {sample:true,_h:h,t:{lang},_plan:{floors:[{rooms:[{name:t("Stue","Living room"),area:"demo",w:4,d:3,x:0,y:0}]}]}};
}

export function openPlanner(app) {
  const h=app._h;
  const {section,t,node,input,select,live,notes,advice}=panel(h,app.t.lang==="da"?"Rumplan":"Room plan",app.t.lang==="da", {app:"RoomMate",sample:!!app.sample,start:["Tegn et rum og tilknyt et område med sensorer.","Draw a room and link it to an area with sensors."],help:["Prøv et møbel på 200 × 90 cm. Areal alene siger ikke, om det passer.","Try a 200 × 90 cm item. Floor area alone cannot confirm a fit."],demo:danish=>openPlanner(example(danish))});
  const rooms=app._plan.floors.flatMap(f=>f.rooms);
  const box=section(t("Indeklima","Indoor climate"),"box");
  node(box,"p",t("Andel af tilgængelige målinger i målområdet. Ikke en sikkerhedsmåling.","Share of available readings within target. Not a safety assessment.")+" 18–24 °C · 30–60 % · CO₂ < 1000 ppm");
  const tips=[];
  const index=areaIndex(h);
  for(const r of rooms) {
    const sensor=(kind,unit)=>{
      const s=(index[r.area]||[]).map(id=>h.states[id]).find(x=>x?.attributes.device_class===kind && x.attributes.unit_of_measurement===unit && Number.isFinite(parseFloat(x.state)));
      return s?parseFloat(s.state):null;
    };
    const c=roomTemp(h,r)?.c, humid=sensor("humidity","%"), gas=sensor("carbon_dioxide","ppm");
    const score=comfort(c,humid,gas);
    const line=node(box,"p",[r.name,score==null?t("Ingen data","No readings"):score+"%",c!=null&&c.toFixed(1)+" °C",humid!=null&&humid+" %",gas!=null&&gas+" ppm"].filter(Boolean).join(" · "));
    if(c!=null) { line.style.borderInlineStart="8px solid "+(c<18?"#459cda":c>24?"#eb8040":"#319785"); line.style.paddingInlineStart="8px"; }
    const action=climateAction(c,humid,gas,!!r.area && areaInfo(h,r.area).windows.some(id=>isOpen(h,id)));
    if(action) tips.push([action,r.name,line.textContent,score]);
    if(humid>60||gas>=1000) node(box,"p",areaInfo(h,r.area).windows.some(id=>isOpen(h,id))?t("Vindue åbent · tjek igen om lidt.","Window open · check back soon."):t("Overvej kort udluftning, hvis forholdene tillader det.","Consider airing briefly if conditions allow."));
  }
  const actions={
    air:t("Overvej kort udluftning, hvis forholdene tillader det.","Consider airing briefly if conditions allow."),
    check:t("Vindue åbent. Tjek igen om lidt.","Window open. Check again soon."),
    window:t("Lav temperatur. Tjek det åbne vindue.","Low temperature. Check the open window."),
    cold:t("Tjek varmekilde og træk.","Check heating and drafts."),
    shade:t("Overvej solafskærmning.","Consider blocking direct sunlight."),
    dry:t("Lav fugtighed. Kontrollér målingen igen senere.","Low humidity. Recheck the reading later."),
  };
  if(rooms.length) advice("room",tips.sort((a,b)=>a[3]-b[3]).map(([kind,name,values])=>[kind,name,values+" · "+actions[kind]]),
    t("Ingen afvigelser i kendte målinger.","No deviations in available readings."));
  if(!rooms.length) {node(box,"p",t("Tegn et rum først.","Draw a room first.")); return;}
  const plan=section(t("Møbler og renovering","Furniture and renovation"),"plan");
  const room=select(plan,t("Rum","Room"),rooms.map(r=>r.name));
  const w=input(plan,t("Bredde i cm","Width in cm"),100,"number");
  const d=input(plan,t("Dybde i cm","Depth in cm"),60,"number");
  w.min=d.min="1";
  live(plan,()=>{
    const r=rooms[room.selectedIndex], area=areaOf(r), size=w.value*d.value/10000;
    const tooBig=size>area || Math.min(+w.value,+d.value)>Math.min(r.w,r.d)*100 || Math.max(+w.value,+d.value)>Math.max(r.w,r.d)*100;
    return area.toFixed(1)+" m² · "+(100*size/area).toFixed(1)+"% · "+(tooBig?t("For stor langs væggene","Too large along walls"):t("Kontrollér hjørner, møbler og døre i 3D.","Check corners, furniture and doors in 3D."));
  });
  const task=input(plan,t("Renoveringstrin","Renovation step"));
  notes(plan,t("Føj til arbejdslisten","Add to work list"),"room.work",()=>task.value.trim() && rooms[room.selectedIndex].name+" · "+task.value.trim());
}
