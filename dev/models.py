"""Klikker igennem i en browser: katalog, farver, 3D-modeller og kameraer."""

import io
import json
import struct
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "custom_components/roommate"))
import library  # noqa: E402

GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]


def box_glb():
    """En kasse på 40 x 180 x 20 enheder med et billede på, som en model i centimeter."""
    pos, nor, uv, idx = [], [], [], []
    for axis in range(3):
        for side in (-1, 1):
            n = len(pos) // 3
            for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                p = [0, 0, 0]
                p[axis], p[(axis + 1) % 3], p[(axis + 2) % 3] = side, a * side, b
                pos += [p[0] * 20, p[1] * 90, p[2] * 10]
                nor += [side if k == axis else 0 for k in range(3)]
                uv += [(a + 1) / 2, (b + 1) / 2]
            idx += [n, n + 1, n + 2, n, n + 2, n + 3]
    data = struct.pack("<72f72f48f36H", *pos, *nor, *uv, *idx)
    im = Image.new("RGB", (2048, 2048), "#2a6f97")
    im.paste("#f2c14e", (0, 0, 2048, 700))
    f = io.BytesIO()
    im.save(f, "PNG")
    view = lambda o, n: {"buffer": 0, "byteOffset": o, "byteLength": n}  # noqa: E731
    acc = lambda v, c, t, k=5126, **e: {"bufferView": v, "count": c, "type": t, "componentType": k, **e}  # noqa: E731
    doc = {
        "asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0}],
        "meshes": [{"primitives": [{"attributes": {"POSITION": 0, "NORMAL": 1, "TEXCOORD_0": 2}, "indices": 3, "material": 0}]}],
        "materials": [{"pbrMetallicRoughness": {"baseColorTexture": {"index": 0}, "metallicFactor": 0}}],
        "textures": [{"source": 0}], "images": [{"uri": "a%20b.png"}], "buffers": [{"uri": "x.bin", "byteLength": len(data)}],
        "bufferViews": [view(0, 288), view(288, 288), view(576, 192), view(768, 72)],
        "accessors": [acc(0, 24, "VEC3", min=[-20, -90, -10], max=[20, 90, 10]), acc(1, 24, "VEC3"), acc(2, 24, "VEC2"), acc(3, 36, "SCALAR", 5123)],
    }
    return library.check_glb(library.pack(json.dumps(doc).encode(), {"x.bin": data, "a b.png": f.getvalue()}))


(ROOT / "dev/dist/test.glb").write_bytes(box_glb())
MOCK = """()=>{const H=[["ph-Shelf_01","Wooden shelf","Poly Haven","CC0"],["sf-abc123","IKEA Billy bookcase","Sketchfab","CC BY"],["sf-def456","Philips Hue table lamp","Sketchfab","CC BY-NC"],["sf-bad","Broken","Sketchfab","CC BY"]].map(([id,name,source,license])=>({id,name,source,license,author:"Test <b>person",url:"https://example.org/"+id,thumb:""}));let mine=[];window.asked=[];window.keyed=true;
v.mockModels=async(d)=>{const keys={Sketchfab:window.keyed,"Poly Pizza":false};if(d.do==="search"){asked.push(d.text);return{results:H,errors:{"Poly Pizza":"no answer"},keys}}if(d.do==="fetch"){if(d.model==="sf-bad")throw{message:"too large"};const m=H.find(q=>q.id===d.model);mine=[...mine.filter(q=>q.id!==m.id),{...m,size:2e6}];return{model:m}}if(d.do==="delete")mine=mine.filter(q=>q.id!==d.model);return{models:mine,keys}};
const f=async(u)=>u.includes("missing")?new Response("",{status:404}):fetch("/dev/dist/test.glb");const set=()=>{v._h.fetchWithAuth=f;v._h.demo=false;v._h.devices={dl:{manufacturer:"Signify Netherlands B.V."}};if(v._h.entities["light.gulvlampe"])v._h.entities["light.gulvlampe"].device_id="dl"};set();window.setH=set}"""
bad = 0


def ok(name, good):
    global bad
    bad += not good
    print("OK  " if good else "FEJL", name)


with sync_playwright() as p:
    pg = p.chromium.launch(args=GL).new_page(viewport={"width": 390, "height": 800}, has_touch=True)
    pg.on("pageerror", lambda e: ok(f"fejl i siden: {e}", False))
    pg.goto("http://localhost:8765/dev/shot.html?season=off&day=1")
    pg.wait_for_function("window.v&&v.sc")
    pg.evaluate(MOCK)
    pg.evaluate("()=>{v.sc.stop();v.sc.start=()=>{}}")
    draw = "()=>{for(let i=0;i<14;i++)v.sc.step(.1);v.sc.render()}"
    # kameraer
    pg.locator("[data-x=cover]").click()
    pg.evaluate(draw)
    pg.screenshot(path="/tmp/cover.png")
    cv = pg.evaluate("()=>({n:v.cv.n,all:v.cv.all,p:v.cv.planned,stue:[...v.cv.by].find(([r])=>r.id==='stue')[1],barn:[...v.cv.by].find(([r])=>r.id==='barn')[1]})")
    ok(f"dækning regnes ud {cv}", cv["n"] == 3 and 0 < cv["all"] < 1 and cv["stue"] > 0.3 and cv["barn"] == 0)
    pg.locator("[data-x=planned]").click()
    ok("planlagte kan skjules", pg.evaluate("()=>v.cv.n===2&&[...v.cv.by].find(([r])=>r.id==='stue')[1]<.2"))
    ok("døren ændrer synsfeltet", pg.evaluate("()=>{const a=v.sc.floors[0].cvSig;c.set('binary_sensor.terrasse','on');return typeof a==='string'}"))
    pg.evaluate("()=>{window.more=null;v.addEventListener('hass-more-info',e=>more=e.detail.entityId)}")
    pos = pg.evaluate("()=>{const f=v.sc.floors[0],l=f.cams.find(q=>q.it.entity==='camera.terrasse');return v.sc.project(f,l.it.x,l.y,l.it.y)}")
    pg.mouse.click(pos["x"], pos["y"])
    ok("tryk på kamera åbner billedet", pg.evaluate("()=>more==='camera.terrasse'"))
    pg.locator("[data-x=cover]").click()
    ok("synsfelt slukkes", pg.evaluate("()=>v.sc.floors.every(f=>!f.cv)"))
    # katalog
    pg.evaluate("()=>setH()")
    pg.locator("[data-x=edit]").click()
    pg.wait_for_timeout(400)
    pg.locator("[data-t=thing]").click()
    pg.locator("[data-tab=fur]").click()
    pg.wait_for_timeout(300)
    pg.screenshot(path="/tmp/cat.png")
    ok("119 ting i kataloget", pg.locator(".cat2 [data-k]").count() == 119)
    pg.locator("[type=search]").fill("hjørne")
    pg.locator("[data-k=cornersofa]").click()
    pg.locator("[data-c='#3f5a46']").click()
    pg.wait_for_timeout(300)
    pg.screenshot(path="/tmp/sofa.png")
    ok("sofaen vælger et rum med plads", pg.evaluate("()=>{const i=v.ed.f.items.at(-1),r=v.ed.f.rooms.find(r=>r.id==='stue');return i.x>r.x&&i.x<r.x+r.w&&i.y>r.y&&i.y<r.y+r.d}"))
    ok("farve gemmes", pg.evaluate("()=>v.ed.f.items.at(-1).c==='#3f5a46'"))
    # model
    pg.locator("[data-a=ok]").click()
    pg.locator("[data-t=thing]").click()
    pg.locator("[data-tab=find]").click()
    pg.locator("[data-b=IKEA]").click()
    pg.locator("[type=search]").fill("reol")
    pg.wait_for_timeout(900)
    ok(f"dansk søgning med mærke {pg.evaluate('asked')}", pg.evaluate("asked.at(-1)==='IKEA bookshelf'"))
    pg.screenshot(path="/tmp/find.png")
    ok("navne bliver ikke til HTML", pg.locator(".cat2 small b").count() == 0)
    pg.locator("[data-m=sf-bad]").click()
    pg.wait_for_timeout(200)
    ok("fejl vises", "stor" in pg.locator(".toast").inner_text())
    pg.locator("[data-m=sf-abc123]").click()
    pg.wait_for_function("()=>v.ed.f.items.at(-1).model==='sf-abc123'")
    it = pg.evaluate("()=>v.ed.f.items.at(-1)")
    ok(f"modellen får rigtig størrelse {it['kind']} {it['w']} {it['d']}", it["kind"] == "shelf" and abs(it["w"] - 0.4) < 0.01 and abs(it["d"] - 0.2) < 0.01)
    pg.wait_for_timeout(500)
    pg.screenshot(path="/tmp/model.png")
    ok("ophavsmand vises", "CC BY" in pg.locator(".insp .by").last.inner_text())
    # skift udseende på en lampe
    pg.locator("[data-a=ok]").click()
    pg.evaluate("()=>{v.ed.sel=v.ed.f.items.find(i=>i.entity==='light.gulvlampe').id;v.ed.all()}")
    pg.locator("[data-a=look]").click()
    pg.wait_for_timeout(300)
    ok(f"mærket fra enheden bruges i søgningen {pg.evaluate('asked.at(-1)')}", pg.evaluate("asked.at(-1)==='philips hue floor lamp'"))
    pg.locator("[data-m=sf-def456]").click()
    pg.wait_for_function("()=>v.ed.f.items.find(i=>i.entity==='light.gulvlampe').model==='sf-def456'")
    ok("lampen er stadig en lampe", pg.evaluate("()=>v.ed.f.items.find(i=>i.entity==='light.gulvlampe').kind==='floorlamp'"))
    # kamera i tegningen
    pg.evaluate("()=>{v.ed.sel=v.ed.f.items.find(i=>i.entity==='camera.terrasse').id;v.ed.all()}")
    pg.wait_for_timeout(200)
    pg.screenshot(path="/tmp/cam.png")
    pg.wait_for_timeout(200)
    a = pg.evaluate("()=>{const e=v.ed,b=e.svg.getBoundingClientRect(),o=e.find(e.sel).o,t=[o.x+2,o.y+1],s=e.tip(o);return {x:b.x+e.X(s[0]),y:b.y+e.Y(s[1]),X:b.x+e.X(t[0]),Y:b.y+e.Y(t[1])}}")
    if 0 < a["x"] < 390:
        pg.mouse.move(a["x"], a["y"])
        pg.mouse.down()
        pg.mouse.move((a["x"] + a["X"]) / 2, (a["y"] + a["Y"]) / 2, steps=3)
        pg.mouse.move(a["X"], a["Y"], steps=3)
        pg.mouse.up()
        o = pg.evaluate("()=>{const o=v.ed.find(v.ed.sel).o;return [o.rot,o.range]}")
        ok(f"træk i prikken drejer kameraet {o}", abs(o[0] - 63) < 3 and abs(o[1] - 2.2) < 0.2)
    else:
        ok("prikken er uden for skærmen", False)
    pg.locator("[data-p=fov]").fill("60")
    ok("vinkel", pg.evaluate("()=>v.ed.find(v.ed.sel).o.fov===60"))
    pg.locator("[data-a=save]").click()
    pg.wait_for_function("()=>!v.ed&&v.sc")
    pg.evaluate("()=>{v.sc.stop();v.sc.start=()=>{}}")
    pg.wait_for_timeout(600)
    ok("modellerne står i huset", pg.evaluate("()=>{let n=0;v.sc.floors[0].g.traverse(o=>{if(o.isMesh&&o.material.map&&o.material.map.image?.width===1024)n++});return n===2}"))
    ok("lampemodellen lyser", pg.evaluate("()=>v.sc.floors[0].lamps.find(l=>l.it.model).mats[0].emissiveIntensity>0"))
    pg.evaluate("()=>v.enter('stue')")
    pg.evaluate(draw)
    pg.screenshot(path="/tmp/placed.png")
    pg.evaluate("()=>{v.leave(true);v.plan.floors[0].items.push({id:'zz',kind:'model',model:'sf-missing',name:'Væk',x:3,y:5,rot:0,w:1,d:1});v._h.demo=false}")
    pg.locator("[data-x=menu]").click()
    pg.locator(".menu [data-a=models]").click()
    pg.wait_for_timeout(200)
    pg.screenshot(path="/tmp/mods.png")
    ok("manglende model kan hentes", pg.locator("[data-get=sf-missing]").count() == 1)
    ok("modeller i brug kan ikke slettes", pg.locator("[data-rm]").count() == 0)
sys.exit(bool(bad))
