"""Tager billeder af huset, et rum og tegneværktøjet på mobil, iPad og computer."""

from playwright.sync_api import sync_playwright

GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
SIZES = {"lille": (320, 568), "mobil": (390, 844), "mobil-tv": (844, 390), "ipad": (820, 1180), "ipad-tv": (1180, 820), "pc": (1920, 1080)}

with sync_playwright() as p:
    b = p.chromium.launch(args=GL)
    for name, (w, h) in SIZES.items():
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.on("pageerror", lambda e: print("FEJL side", e))
        pg.goto("http://localhost:8765/dev/shot.html?season=off&day=1")
        pg.wait_for_function("window.v&&v.sc")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=f"/tmp/s-{name}-1.png")
        pg.evaluate("()=>v.enter(v.plan.floors[0].rooms.find(r=>r.name==='Stue').id)")
        pg.wait_for_timeout(1500)
        pg.screenshot(path=f"/tmp/s-{name}-2.png")
        pg.evaluate("()=>{v.leave();v.edit()}")
        pg.wait_for_selector(".ed [data-t=thing]")
        pg.locator(".ed [data-t=thing]").click()
        pg.locator(".ed [data-tab=fur]").click()
        pg.wait_for_timeout(600)
        pg.screenshot(path=f"/tmp/s-{name}-3.png")
        wide = pg.evaluate("()=>{const L=[];const g=n=>{for(const e of n.querySelectorAll('*')){const r=e.getBoundingClientRect();if(r.width&&r.right>innerWidth+1&&!e.closest('svg,.labels')&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('.scroll,.seg2,.brs,.gl'))L.push(e.className||e.tagName);if(e.shadowRoot)g(e.shadowRoot)}};g(document);return L.slice(0,5)}")
        pg.evaluate("()=>{v.ed.close()}")
        pg.wait_for_timeout(300)
        pg.locator(".top [data-x=menu]").click()
        before = pg.evaluate("()=>v.z")
        pg.locator(".menu [data-size=l]").click()
        pg.wait_for_timeout(300)
        pg.screenshot(path=f"/tmp/s-{name}-4.png")
        if pg.evaluate("()=>v.z") <= before:
            print("FEJL størrelse")
        print("OK  " if not wide else "FEJL", name, wide)
        pg.close()
