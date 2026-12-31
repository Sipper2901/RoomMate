import { panel } from "./planner-ui.js";
import { roomTemp, areaIndex, areaInfo, isOpen } from "./ha.js";
import { areaOf, roomAt, footprint } from "./plan.js";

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
  const {section,t,node,input,select,live,notes,button,advice}=panel(h,app.t.lang==="da"?"Rumplan":"Room plan",app.t.lang==="da", {app:"RoomMate",sample:!!app.sample,start:["Tegn et rum og tilknyt et område med sensorer.","Draw a room and link it to an area with sensors."],help:["Prøv et møbel på 200 × 90 cm. Areal alene siger ikke, om det passer.","Try a 200 × 90 cm item. Floor area alone cannot confirm a fit."],demo:danish=>openPlanner(example(danish))});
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
  const compare=section(t("Sammenlign indretninger","Compare layouts"),"compare");
  node(compare,"p",t("Gem en skitse, flyt møbler i editoren, og gem en ny skitse. Rummets omrids er forenklet.","Save a sketch, move furniture in the editor and save again. Room outline is approximate."));
  const space=select(compare,t("Rum","Room"),rooms.map(r=>r.name));
  const title=input(compare,t("Navn på indretning","Layout name"));
  const sketches=node(compare,"article");
  sketches.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px";
  const key=h.user?.id && "roommate.sketches."+h.user.id;
  let saved=[];
  function render(){
    sketches.replaceChildren();
    for(const [index,s] of saved.entries()){
      const card=node(sketches,"article");
      node(card,"strong",s.title);
      const canvas=node(card,"canvas");
      canvas.width=400;canvas.height=300;
      canvas.style.width="100%";
      canvas.setAttribute("aria-label",s.name);
      const ctx=canvas.getContext("2d");
      const factor=Math.min(390/s.w,290/s.d);
      ctx.translate((400-s.w*factor)/2,(300-s.d*factor)/2);
      ctx.scale(factor,factor);
      ctx.fillStyle="#ede6db";ctx.fillRect(0,0,s.w,s.d);
      ctx.lineWidth=2/factor;
      for(const [x,y,w,d] of s.items){
        ctx.fillStyle="#367d7499";ctx.strokeStyle="#164e46";
        ctx.fillRect(x-w/2,y-d/2,w,d);ctx.strokeRect(x-w/2,y-d/2,w,d);
      }
      node(card,"p",s.name+" · "+s.items.length+t(" møbler"," items")+" · "+s.area+" m²");
      button(card,t("Fjern skitse","Remove sketch"),()=>save(saved.filter((_,i)=>i!==index)));
    }
  }
  const msg=node(compare,"p");
  msg.setAttribute("role","status");
  function save(list){
    try{
      if(!app.sample){
        if(!key)throw Error();
        localStorage.setItem(key,JSON.stringify(list));
      }
      saved=list;
      render();
      msg.textContent=app.sample?t("Kun demo","Demo only"):t("Gemt i denne browser","Saved in this browser");
    }catch{msg.textContent=t("Kunne ikke gemme. Tjek lagerplads.","Could not save. Check storage.");}
  }
  button(compare,t("Gem skitse","Save sketch"),()=>{
    if(saved.length>=6){msg.textContent=t("Slet en skitse først (maks. 6).","Remove a sketch first (max 6).");return;}
    const r=rooms[space.selectedIndex],floor=app._plan.floors.find(f=>f.rooms.includes(r));
    const items=(floor.items||[]).filter(i=>roomAt(floor,i.x,i.y)===r).map(i=>[i.x-r.x,i.y-r.y,...footprint(i)]);
    save([...saved,{items,name:r.name,title:title.value.trim()||r.name,w:r.w,d:r.d,area:areaOf(r).toFixed(1)}]);
  });
  if(!app.sample && key)try{
    const rows=JSON.parse(localStorage.getItem(key)||"[]");
    if(Array.isArray(rows)&&rows.length<=6 && rows.every(s=>s.w>0 && s.d>0 && Array.isArray(s.items)))saved=rows;
    render();
  }catch{msg.textContent=t("Skitser kan ikke læses.","Cannot read sketches.");}
}
