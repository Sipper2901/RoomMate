"""Laver en plantegning ud fra et opdigtet kort fra en robotstøvsuger, og prøver at starte den."""

import io
import sys

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]


def ok(name, good, info=""):
    print("OK  " if good else "FEJL", name, info)


def fake():
    im = Image.new("RGB", (1400, 1000), (19, 87, 148))
    d = ImageDraw.Draw(im)
    box = lambda x0, y0, x1, y1, c: d.rectangle([x0 * 80, y0 * 80, x1 * 80, y1 * 80], fill=c)  # noqa: E731
    for r in ((1.9, 1.9, 7.1, 6.1), (6.9, 3.9, 9.1, 6.1), (1.9, 6.1, 7.1, 9.3)):
        box(*r, (93, 109, 126))
    for r, c in (((2, 2, 7, 6), (240, 178, 122)), ((7, 4, 9, 6), (240, 178, 122)), ((2, 6.2, 7, 9.2), (217, 136, 128)), ((4, 6, 4.8, 6.3), (240, 178, 122))):
        box(*r, c)
        for k in range(int((r[3] - r[1]) / 0.3)):
            box(r[0] + 0.15, r[1] + 0.2 + k * 0.3, r[2] - 0.15, r[1] + 0.24 + k * 0.3, (147, 194, 238))
    box(4, 3, 5, 4.5, (93, 109, 126))
    d.ellipse([2.1 * 80, 2.15 * 80, 2.5 * 80, 2.55 * 80], fill="white")
    out = io.BytesIO()
    im.save(out, "PNG")
    return out.getvalue()


with sync_playwright() as p:
    pg = p.chromium.launch(args=GL).new_page(viewport={"width": 390, "height": 800})
    pg.on("pageerror", lambda e: print("FEJL side", e))
    pic = open(sys.argv[1], "rb").read() if len(sys.argv) > 1 else fake()
    pg.route("**/kort.png*", lambda r: r.fulfill(body=pic, content_type="image/png"))
    pg.goto("http://localhost:8765/dev/shot.html?season=off&day=1&empty=1")
    pg.wait_for_function("window.v&&window.c")
    pg.evaluate("""()=>{const h=c.h;Object.assign(h.entities,{'image.robot_kort':{entity_id:'image.robot_kort',platform:'roborock',device_id:'d_r'}});h.entities['vacuum.robot'].device_id='d_r';
      h.states['image.robot_kort']={entity_id:'image.robot_kort',state:'1',attributes:{entity_picture:'/kort.png?token=a',friendly_name:'Robot kort'}};const old=h.callWS;h.callWS=async(m)=>m.service==='get_maps'?{response:{'vacuum.robot':{maps:[{flag:0,name:'kort',rooms:{1:'Stue',3:'Køkken'}}]}}}:old(m);c.set('vacuum.robot','docked')}""")
    pg.locator(".hello [data-bot]").click()
    pg.wait_for_selector(".ed .botmap")
    pg.wait_for_timeout(500)
    pg.screenshot(path="/tmp/b1.png")
    pg.locator(".ed [data-a=use]").click()
    pg.wait_for_timeout(1500)
    pg.screenshot(path="/tmp/b2.png")
    f = pg.evaluate("()=>({r:v.ed.f.rooms.map(r=>[r.name,r.x,r.y,r.w,r.d]),o:v.ed.f.openings.map(o=>[o.type,o.w]),i:v.ed.f.items})")
    print("    ", f)
    if len(sys.argv) < 2:
        ok("rum med navne og mål", sorted(r[0] for r in f["r"])[-2:] == ["Rum 1", "Stue"] or {"Stue", "Køkken"} <= {r[0] for r in f["r"]})
        ok("robotten står i ladestationen", f["i"] and f["i"][0]["entity"] == "vacuum.robot")
        ok("kortet ligger under", pg.evaluate("()=>!!v.ed.f.photo"))
        # nyt kort: robotten startes, kører og kommer hjem
        pg.evaluate("()=>{v.ed.f.rooms=[];v.ed.panel('bot');const F=v.ed.followBot.bind(v.ed);window.F=F}")
        pg.locator(".ed [data-a=start]").click()
        pg.wait_for_timeout(300)
        ok("robotten er startet", pg.evaluate("()=>c.h.states['vacuum.robot'].state==='cleaning'") and pg.locator(".ed [data-a=start]").count() == 0)
        pg.evaluate("()=>F()")
        pg.screenshot(path="/tmp/b3.png")
        pg.evaluate("()=>{c.set('vacuum.robot','returning');F();c.set('vacuum.robot','docked');c.set('image.robot_kort','2');F()}")
        pg.wait_for_timeout(1500)
        ok("plantegningen kom af sig selv", pg.evaluate("()=>v.ed.f.rooms.length") == 3)
    pg.locator(".ed [data-a=save]").click()
    pg.wait_for_function("!v.ed")
    pg.wait_for_timeout(1500)
    pg.screenshot(path="/tmp/b4.png")
