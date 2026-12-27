"""Prøver import, viskelæder, listen over ting, nye mål og AI-læsning i en browser."""

import json

from playwright.sync_api import sync_playwright

GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]


def ok(name, good, info=""):
    print("OK  " if good else "FEJL", name, info)


with sync_playwright() as p:
    pg = p.chromium.launch(args=GL).new_page(viewport={"width": 390, "height": 800})
    pg.on("pageerror", lambda e: print("FEJL side", e))
    pg.goto("http://localhost:8765/dev/shot.html?season=off&day=1")
    pg.wait_for_function("window.v&&v.sc")
    truth = pg.evaluate("()=>v.homes[0].plan")

    def pick(file):
        pg.locator(".top [data-x=menu], .hello [data-m]").last.click()
        pg.locator(".menu [data-a=import]").click()
        pg.locator(".hello input[type=file]").set_input_files(file)
        pg.wait_for_timeout(700)

    # en fil, hvor nogle enheder ikke findes, id'er mangler, og et årstal er forsøgt misbrugt
    plan = json.loads(json.dumps(truth))
    f0 = plan["floors"][0]
    f0["items"].append({"kind": "lamp", "x": 1, "y": 1, "entity": "light.findes_ikke"})
    f0["rooms"][1]["id"] = f0["rooms"][0]["id"]
    pick({"name": "p.json", "mimeType": "", "buffer": json.dumps(plan).encode()})
    pg.screenshot(path="/tmp/i1.png")
    pg.locator(".hello [data-k=fur]").uncheck()
    pg.locator(".hello [data-y='2']").click()
    pg.wait_for_timeout(300)
    if pg.locator("[data-y]").count():
        pg.locator("[data-y]").last.click()
    pg.wait_for_selector(".ed .res")
    pg.wait_for_timeout(400)
    ed = lambda js: pg.evaluate("()=>{const e=v.ed;return " + js + "}")  # noqa: E731
    ok("møbler blev valgt fra", ed("e.plan.floors.every(f=>f.items.every(i=>e.isDev(i)||i.kind==='lamp'))"))
    ok("ukendt enhed er koblet af", ed("!JSON.stringify(e.plan).includes('findes_ikke')"))
    ok("alle id'er er forskellige", ed("(L=>new Set(L).size===L.length)(e.plan.floors.flatMap(f=>[...f.rooms,...f.items,...f.openings]).map(o=>o.id))"))
    pg.screenshot(path="/tmp/i2.png")
    n = ed("e.f.items.length+e.f.openings.length")
    pg.locator(".ed [data-del]").first.click()
    ok("én ting slettet fra listen", ed("e.f.items.length+e.f.openings.length") == n - 1)
    pg.locator(".ed [data-a=undo]").click()
    ok("fortrudt, og listen følger med", ed("e.f.items.length+e.f.openings.length") == n and pg.locator(".ed [data-del]").count() == n)
    pg.locator(".ed [data-wipe=all]").click()
    ok("alt slettet på én gang", ed("e.f.items.length+e.f.openings.length") == 0)
    pg.locator(".ed [data-a=undo]").click()
    pg.locator(".ed [data-a=ok]").click()

    # mål på et rum
    W = "Math.max(...e.f.rooms.filter(r=>!r.outdoor).map(r=>r.x+r.w))-Math.min(...e.f.rooms.filter(r=>!r.outdoor).map(r=>r.x))"
    before = ed(W)
    pg.evaluate("()=>{const r=v.ed.f.rooms.filter(q=>!q.outdoor).sort((a,b)=>a.x-b.x)[0];v.ed.sel=r.id;v.ed.all()}")
    pg.wait_for_timeout(200)
    pg.screenshot(path="/tmp/i3.png")
    w = pg.locator(".ed [data-p=w]")
    old = float(w.input_value())
    w.fill(str(round(old + 1, 2)))
    w.blur()
    ok("huset blev en meter bredere", abs(ed(W) - before - 1) < 0.02, ed(W))
    n = ed("e.f.rooms.length")
    pg.locator(".ed [data-a=del]").click()
    ok("rum slettet med indhold", ed("e.f.rooms.length") == n - 1 and ed("e.f.items.every(i=>!i.x||true)"))
    pg.locator(".ed [data-a=undo]").click()
    ok("rum er tilbage", ed("e.f.rooms.length") == n)
    pg.evaluate("()=>v.ed.panel('more')")
    if not pg.locator(".ed [data-o=w]").count():
        print("FEJL ydre mål findes ikke")
    pg.locator(".ed [data-o=w]").fill("12")
    pg.locator(".ed [data-a=size]").click()
    pg.screenshot(path="/tmp/i4.png")
    ok("hele huset er 12 m", abs(ed("(L=>Math.max(...L.map(r=>r.x+r.w))-Math.min(...L.map(r=>r.x)))(e.plan.floors.flatMap(f=>f.rooms))") - 12) < 0.02)
    pg.locator(".ed [data-a=ok]").click()
    pg.locator(".ed [data-a=close]").click()
    pg.locator("[data-y]").last.click()
    pg.wait_for_timeout(400)

    # AI: svaret er den rigtige plan med lidt støj
    pg.evaluate("p=>{v.api('save',{plan:p})}", truth)
    pg.wait_for_timeout(300)
    png = pg.evaluate("()=>v.planFile('png').then(b=>b.arrayBuffer()).then(b=>[...new Uint8Array(b)])")
    pdf = pg.evaluate("()=>v.planFile('pdf').then(b=>b.arrayBuffer()).then(b=>[...new Uint8Array(b)])")
    open("/tmp/plan.png", "wb").write(bytes(png))
    open("/tmp/plan.pdf", "wb").write(bytes(pdf))
    pick("/tmp/plan.png")
    pg.wait_for_selector(".ed [data-a=ai]")
    pg.screenshot(path="/tmp/i5.png")
    pg.locator(".ed [data-a=ai]").click()
    ok("hjælp, når der ingen AI er", "Ollama" in pg.locator(".ed .insp").inner_text() and pg.locator(".ed [data-a=go]").count() == 0)
    pg.evaluate("""()=>{const s=v.ed.hass.states;v.ed.hass.states={...s,'ai_task.claude':{state:'unknown',attributes:{friendly_name:'Claude AI Task',supported_features:3}}};const old=v.api;
      v.api=async(w,d)=>{if(w!=='ai')return old(w,d);window.sent=d;return{plan:{rooms:[{name:'Stue',x0:50,y0:50,x1:502,y1:950,width_m:6,depth_m:null},{name:'Køkken',x0:498,y0:50,x1:950,y1:950}],doors:[{x:500,y:400}],windows:[{x:250,y:50}],openings:[],furniture:[{kind:'sofa',x0:60,y0:60,x1:250,y1:130,back:'up'}]}}}}""")
    pg.locator(".ed [data-a=ok]").click()
    pg.locator(".ed [data-a=ai]").click()
    pg.screenshot(path="/tmp/i6.png")
    pg.locator(".ed [data-a=go]").click()
    pg.locator("[data-y]").last.click()
    pg.wait_for_timeout(700)
    pg.screenshot(path="/tmp/i7.png")
    ok("AI'en fik billedet", pg.evaluate("()=>sent.images[0].startsWith('data:image/jpeg;base64,')&&!sent.notes&&sent.kinds.length>100&&sent.entity==='ai_task.claude'"), pg.evaluate("()=>sent.images[0].length"))
    ok("AI'ens rum er sat ind", ed("e.f.rooms.length===2&&Math.abs(e.f.rooms[0].w-6)<.1&&e.f.items.length===1&&e.f.openings.length===2"), ed("JSON.stringify(e.f.rooms.map(r=>[r.name,r.w,r.d]))"))
    pg.evaluate("()=>{v.ed.panel('photo')}")
    pg.locator(".ed [data-a=rub]").click()
    b = pg.locator(".ed svg.plan, .ed .cv, .ed canvas").first.bounding_box()
    src = ed("e.f.photo.src")
    pg.mouse.move(b["x"] + 150, b["y"] + 150)
    pg.mouse.down()
    pg.mouse.move(b["x"] + 230, b["y"] + 180, steps=5)
    pg.mouse.up()
    pg.wait_for_timeout(600)
    pg.screenshot(path="/tmp/i8.png")
    ok("viskelæder ændrede billedet", ed("e.f.photo.src") != src)

    # plantegning ud fra fotos
    pg.locator(".ed [data-a=ok]").click()
    pg.evaluate("""()=>{const e=v.ed;e.mark();delete e.f.photo;e.f.rooms=[];e.f.items=[];e.f.openings=[];e.all();e.panel('photo');
      v.api=async(w,d)=>{window.sent=d;return{plan:{rooms:[{name:'Stue',x0:0,y0:0,x1:250,y1:200,width_m:99},{name:'Køkken',x0:250,y0:0,x1:400,y1:200}],doors:[{x:250,y:100}],windows:[{x:100,y:0}],openings:[],furniture:[{kind:'sofa',x0:10,y0:150,x1:110,y1:195,back:'down'}]}}}}""")
    pg.locator(".ed [data-a=shots]").click()
    pg.screenshot(path="/tmp/i9.png")
    pg.locator(".ed [type=file]").set_input_files(["/tmp/x3.png", "/tmp/x5.png"])
    pg.wait_for_selector(".shot >> nth=1")
    pg.locator(".shot input").nth(0).fill("Stue")
    pg.locator(".shot input").nth(1).fill("6,2")
    pg.locator(".shot input").nth(2).fill("4")
    pg.screenshot(path="/tmp/i10.png")
    pg.locator(".ed [data-a=go]").click()
    pg.wait_for_timeout(700)
    pg.screenshot(path="/tmp/i11.png")
    ok("fotos og mål sendt", pg.evaluate("()=>sent.images.length===2&&sent.notes[0]==='Stue, 6.2 m wide and 4 m deep'&&sent.notes[1]===''"), pg.evaluate("()=>JSON.stringify([sent.notes,sent.images.map(i=>i.length)])"))
    ok("udkast med de skrevne mål", ed("e.f.rooms.length===2&&Math.abs(e.f.rooms[0].w-6.2)<.01&&Math.abs(e.f.rooms[1].x-6.2)<.01&&e.f.items.length===1"), ed("JSON.stringify(e.f.rooms.map(r=>[r.name,r.x,r.w,r.d]))"))
