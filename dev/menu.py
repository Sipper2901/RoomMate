"""Klikker menuen igennem i en browser: flere huse, start forfra, fil, slet og gendan."""

import json
import sys

from playwright.sync_api import sync_playwright

GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
ROOMS = "()=>v.plan.floors.reduce((s,f)=>s+f.rooms.length,0)"


def ok(name, good):
    print("OK  " if good else "FEJL", name)


with sync_playwright() as p:
    pg = p.chromium.launch(args=GL).new_page(viewport={"width": 390, "height": 800})
    pg.on("pageerror", lambda e: print("FEJL side", e))
    pg.goto("http://localhost:8765/dev/shot.html?season=off")
    pg.wait_for_function("window.v&&v.sc")

    def do(action):
        pg.locator(".top [data-x=menu], .hello [data-m]").last.click()
        if action:
            pg.locator(f".menu [data-a={action}]").click()
        pg.wait_for_timeout(250)

    do(None)
    pg.screenshot(path="/tmp/menu1.png")
    pg.locator(".menu [data-new]").fill("Sommerhus")
    pg.locator(".menu form button").click()
    pg.wait_for_timeout(300)
    ok("nyt tomt hus vises", pg.locator(".hello [data-i]").count() == 1 and pg.evaluate("()=>v.homes.length===2"))
    pg.screenshot(path="/tmp/menu2.png")
    pg.locator(".hello [data-b]").click()
    pg.locator("[data-ok]").click()
    pg.wait_for_timeout(500)
    ok("bygget fra områder", pg.evaluate(ROOMS) == 10)
    # enheder og møbler
    pg.evaluate("()=>v.edit()")
    pg.wait_for_function("v.ed")
    pg.evaluate("()=>{for(const f of v.ed.plan.floors){f.items=[];for(const o of f.openings)delete o.entity}v.ed.all()}")
    pg.locator("[data-t=thing]").click()
    n = pg.locator(".res [data-e]").count()
    pg.screenshot(path="/tmp/dev1.png")
    pg.locator(".pick input").fill("gulv")
    ok(f"søgning i enheder ({n})", pg.locator(".res [data-e]").count() == 1)
    pg.locator(".res [data-e]").click()
    ok("enhed sat ind og valgt", pg.evaluate("()=>v.ed.find(v.ed.sel).o.entity") == "light.gulvlampe")
    pg.locator(".ft [data-a=ok]").click()
    pg.locator("[data-t=thing]").click()
    pg.locator("[data-all]").click()
    ok("alle sat ind", pg.locator(".res [data-e]").count() == 0)
    pg.locator("[data-tab=fur]").click()
    pg.screenshot(path="/tmp/dev2.png")
    pg.locator(".ft [data-a=ok]").click()
    pg.evaluate("()=>{v.ed.sel=v.ed.f.rooms.find(r=>r.kind==='living').id;v.ed.all()}")
    before = pg.evaluate("()=>v.ed.f.items.length")
    pg.locator("[data-a=furn]").click()
    ok("rummet møbleret", pg.evaluate("()=>v.ed.f.items.length") > before + 2)
    pg.locator(".ed [data-a=save]").click()
    pg.wait_for_timeout(400)
    do("site")
    pg.locator("[data-m2=zone]").click()
    pg.locator(".hello [data-q]").click()
    pg.wait_for_timeout(200)
    pg.screenshot(path="/tmp/dev3.png")
    pg.locator(".hello [data-i='0']").click()
    pg.wait_for_timeout(400)
    ok("retning og omrids gemt", pg.evaluate("()=>v.plan.north===20&&v.plan.site.w===8.4"))
    do(None)
    pg.locator(".menu [data-a=side]").click()
    ok("sidemenu til", pg.locator(".menu [data-a=side]").get_attribute("aria-checked") == "true")
    pg.locator(".menu [data-name]").fill("Hytten")
    pg.locator(".menu [data-name]").press("Tab")
    ok("nyt navn", pg.evaluate("()=>v.home.name") == "Hytten")
    pg.locator(".menu [data-a=close]").click()
    do("clear")
    pg.screenshot(path="/tmp/menu3.png")
    pg.locator("[data-y]").click()
    pg.wait_for_timeout(300)
    ok("ryddet, tegneværktøjet er åbent", pg.evaluate(ROOMS) == 0 and pg.locator(".ed").count() == 1)
    pg.locator(".ed [data-a=close]").click()
    pg.wait_for_timeout(200)
    pg.locator(".hello [data-r]").click()
    pg.wait_for_timeout(400)
    ok("gendannet", pg.evaluate(ROOMS) == 10)
    plan = {"v": 1, "floors": [{"id": "a", "name": "A", "rooms": [{"id": "r", "name": "Rum", "x": 0, "y": 0, "w": 4, "d": 4}], "openings": [], "items": []}]}
    for name, data, rooms in (("forkert fil afvises", {"x": 1}, 10), ("fil indlæst", plan, 1)):
        with pg.expect_file_chooser() as fc:
            do("import")
            pg.locator(".hello [data-y]").click()
        fc.value.set_files({"name": "p.json", "mimeType": "application/json", "buffer": json.dumps(data).encode()})
        pg.wait_for_timeout(300)
        if rooms == 1:
            pg.screenshot(path="/tmp/imp1.png")
            pg.locator(".hello [data-y='1']").click()
            pg.wait_for_timeout(400)
            if pg.locator("[data-y]").count():
                pg.locator("[data-y]").last.click()
                pg.wait_for_timeout(400)
        else:
            pg.locator(".hello [data-n]").last.click()
        ok(name, pg.evaluate(ROOMS) == rooms)
    from pathlib import Path

    pg.evaluate("()=>{v._h.demo=false;const d=HTMLAnchorElement.prototype;d.click=function(){window.dl=this.download;fetch(this.href).then(r=>r.arrayBuffer()).then(b=>{window.dlb=[...new Uint8Array(b)]})}}")
    pg.evaluate("p=>{v.plan=p}", pg.evaluate("()=>v.homes[0].plan"))
    do("image")
    pg.screenshot(path="/tmp/imp2.png")
    pg.locator(".hello [data-k=png]").click()
    pg.wait_for_function("window.dlb", timeout=20000)
    img = bytes(pg.evaluate("()=>window.dlb"))
    Path("/tmp/plan.png").write_bytes(img)
    ok("hentet som billede: " + pg.evaluate("()=>window.dl"), img[:4] == b"\x89PNG")
    with pg.expect_file_chooser() as fc:
        do("import")
        pg.locator(".hello [data-y]").click()
    fc.value.set_files(sys.argv[1] if len(sys.argv) > 1 else "/tmp/plan.png")
    pg.wait_for_timeout(900)
    ok("billede ligger under tegningen", pg.evaluate("()=>!!v.ed?.f.photo"))
    pg.locator(".insp input[type=number]").fill(sys.argv[2] if len(sys.argv) > 2 else "9.7")
    pg.locator("[data-a=find]").click()
    if pg.locator("[data-y]").count():
        pg.locator("[data-y]").click()
    pg.wait_for_timeout(900)
    print("    fundne rum:", pg.evaluate("()=>v.ed.f.rooms.map(r=>[r.x,r.y,r.w,r.d])"))
    pg.screenshot(path="/tmp/menu4.png")
    pg.locator(".ed [data-a=close]").click()
    pg.locator("[data-y]").click()
    pg.wait_for_timeout(300)
    do("delete")
    pg.locator("[data-n]").click()
    ok("annuller sletter ikke", pg.evaluate("()=>v.homes.length") == 2)
    do("delete")
    pg.locator("[data-y]").click()
    pg.wait_for_timeout(300)
    ok("hus slettet, det andet vises", pg.evaluate("()=>v.homes.length===1&&v.trash[0]==='Hytten'"))
    do("undelete")
    ok("slettet hus gendannet", pg.evaluate("()=>v.homes.length") == 2)
    do("reset")
    pg.locator("[data-y]").click()
    pg.wait_for_timeout(300)
    ok("alt slettet", pg.locator(".hello [data-b]").count() == 1 and pg.evaluate("()=>v.homes.length") == 1)
    pg.locator(".hello [data-u]").click()
    pg.wait_for_timeout(400)
    ok("alt gendannet", pg.evaluate("()=>v.homes.length") == 2 and pg.evaluate(ROOMS) > 0)
