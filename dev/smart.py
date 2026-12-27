"""Prøver tjek af batterier, vægskærm, robottens rute, feriehjem og at gå rundt med telefonen."""

import json
import math

from playwright.sync_api import sync_playwright

GL = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"]


def ok(name, good, info=""):
    print("OK  " if good else "FEJL", name, info)


with sync_playwright() as p:
    cx = p.chromium.launch(args=GL).new_context(viewport={"width": 390, "height": 800}, permissions=["camera", "accelerometer", "gyroscope", "magnetometer"])
    pg = cx.new_page()
    pg.on("pageerror", lambda e: print("FEJL side", e))
    pg.on("console", lambda m: print("LOG", m.text[:200]) if m.type in ("error", "warning") and "GPU" not in m.text and "GL" not in m.text else None)
    pg.goto("http://localhost:8765/dev/shot.html?season=off&day=1")
    pg.wait_for_function("window.v&&v.sc")
    pg.wait_for_timeout(800)
    js = lambda s: pg.evaluate("()=>(" + s + ")")  # noqa: E731

    # tjek
    ok("batteri vist på huset", pg.locator(".pin.sick").count() == 1)
    pg.screenshot(path="/tmp/x1.png")
    pg.locator("[data-x=check]").click()
    ok("batteri i listen", "9 %" in pg.locator(".sheet .rows").inner_text())
    pg.wait_for_timeout(300)
    pg.screenshot(path="/tmp/x2.png")
    pg.locator("[data-a=quiet]").click()
    pg.wait_for_timeout(500)
    ok("skjult", pg.locator(".pin.sick").count() == 0 and js("v.plan.quiet.length===1"))
    if pg.locator(".sheet [data-a=back]").count():
        pg.locator(".sheet [data-a=back]").click()
    pg.locator(".top [data-x=menu]").click()
    pg.locator(".menu [data-a=unhide]").click()
    pg.wait_for_timeout(500)
    ok("vist igen", pg.locator(".pin.sick").count() == 1)

    # robotten
    pg.evaluate("""()=>{const P=[];for(let y=0;y<3.6;y+=.3)for(let i=0;i<=20;i++)P.push([25500+(Math.round(y/.3)%2?20-i:i)*170,25500-500-y*3000]);
      window.P=P;c.set('vacuum.robot','cleaning',{vacuum_position:{x:P[60][0],y:P[60][1]},charger:{x:25500,y:25500},path:{path:[P.slice(0,61).map(([x,y])=>({x,y}))]}})}""")
    pg.wait_for_timeout(2500)
    ok("ruten er tegnet", js("!!v.sc.floors[0].vacs[0].line"))
    ok("robotten står på ruten", js("(q=>Math.hypot(q.v.position.x-q.at[0],q.v.position.z-q.at[1])<4)(v.sc.floors[0].vacs[0])"), js("JSON.stringify([v.sc.floors[0].vacs[0].at,v.sc.floors[0].vacs[0].v.position.toArray()])"))
    pg.screenshot(path="/tmp/x3.png")
    pg.evaluate("()=>c.set('vacuum.robot','docked')")

    # vægskærm
    pg.locator(".top [data-x=menu]").click()
    pg.screenshot(path="/tmp/x4.png")
    pg.locator(".menu [data-a=wall]").click()
    ok("vægskærm slået til", js("v.wall"))
    pg.locator(".menu [data-a=close]").click()
    pg.evaluate("()=>{v.touched=0;v.spotted=null;c.set('light.kontor','on',{brightness:200})}")
    pg.wait_for_timeout(1200)
    ok("rummet vises af sig selv", pg.locator(".what").count() == 1, pg.locator(".what").inner_text() if pg.locator(".what").count() else "")
    pg.screenshot(path="/tmp/x5.png")
    pg.evaluate("()=>{v.unspot();v.now=()=>new Date(2026,11,27,23,0);v.touched=0;v.panelTick()}")
    ok("mørk om natten", js("getComputedStyle(v.$('.night')).display==='grid'"))
    pg.screenshot(path="/tmp/x6.png")
    before = js("JSON.stringify(Object.values(v._h.states).map(s=>s.state))")
    pg.mouse.click(200, 420)
    pg.wait_for_timeout(500)
    ok("et tryk vækker den uden at tænde noget", js("!v.rm.classList.contains('dim')") and js("JSON.stringify(Object.values(v._h.states).map(s=>s.state))") == before and js("!v.room"))
    pg.evaluate("()=>{v.wallOn=false}")

    # feriehjem
    pg.evaluate("""()=>{const h=c.h;h.entities['switch.roommate_away']={entity_id:'switch.roommate_away',platform:'roommate'};c.set('switch.roommate_away','off',{status:'off',next:null,friendly_name:'Feriehjem'});
      const old=v._h.callService;v._h.callService=(d,s,x,t)=>{window.sw=[d,s,t.entity_id];c.set('switch.roommate_away','on',{status:'waiting'});return Promise.resolve()}}""") if js("!!c.h.states['switch.roommate_away']") else pg.evaluate("""()=>{const h=v._h;h.entities={...h.entities,'switch.rm':{entity_id:'switch.rm',platform:'roommate'}};h.states={...h.states,'switch.rm':{state:'off',attributes:{status:'off'}}};h.callService=async(d,s,x,t)=>{window.sw=[d,s,t.entity_id];h.states['switch.rm']={state:'on',attributes:{status:'waiting'}}}}""")
    pg.locator(".top [data-x=menu]").click()
    pg.locator(".menu [data-a=away]").click()
    pg.wait_for_timeout(700)
    ok("feriehjem slået til", js("sw.join()==='switch,toggle,switch.rm'") and pg.locator(".menu [data-a=away]").get_attribute("aria-checked") == "true")
    pg.locator(".menu [data-a=close]").click()

    # gå rundt
    pg.locator(".top [data-x=edit]").click()
    pg.wait_for_selector(".ed [data-t=thing]")
    pg.evaluate("()=>{const e=v.ed;e.last='stue';e.f.items=e.f.items.filter(i=>i.entity!=='light.gulvlampe');e.panel('thing')}")
    pg.locator(".ed [data-tab=dev]").click()
    pg.locator(".ed [data-walk]").click()
    pg.wait_for_timeout(1800)
    ok("uden retning kan man trykke på kortet", pg.locator(".walk [data-w=put]").count() == 0 and pg.locator(".walk .map circle").count() > 0)
    pg.screenshot(path="/tmp/x7.png")

    def aim(x, y):
        """Vinkler for en telefon 1,5 m oppe i (4.1, 5.2), hvor kompasset er 25 grader forkert."""
        dx, dy = x - 4.1, y - 5.2
        turn = math.degrees(math.atan2(dx, -dy)) - 25
        down = math.degrees(math.atan2(1.5, math.hypot(dx, dy)))
        pg.evaluate("a=>{for(let i=0;i<8;i++)window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',a))}", {"alpha": (-turn) % 360, "beta": 90 - down, "gamma": 0, "absolute": True})
        pg.wait_for_timeout(200)

    aim(4, 4)
    print("    ", js("JSON.stringify([v.ed.walk.last.length,v.ed.walk.step,v.ed.walk.safe,v.ed.walk.seen,typeof DeviceOrientationEvent])"))
    ok("telefonen peger, og kameraet vises", pg.locator(".walk video").count() == 1)
    pg.locator(".walk [data-w=here]").click()
    mark = js("({x:v.ed.walk.mark.x,y:v.ed.walk.mark.y})")
    aim(mark["x"], mark["y"])
    pg.screenshot(path="/tmp/x8.png")
    pg.locator(".walk [data-w=mark]").click()
    aim(2.0, 6.2)
    pg.screenshot(path="/tmp/x9.png")
    ok("gulvlampen er valgt først", js("v.ed.walk.now.entity") == "light.gulvlampe")
    pg.locator(".walk [data-w=put]").click()
    it = js("(i=>i&&[i.x,i.y])(v.ed.f.items.find(i=>i.entity==='light.gulvlampe'))")
    ok("lampen står, hvor der blev sigtet", it and math.hypot(it[0] - 2.0, it[1] - 6.2) < 0.08, it)
    pg.locator(".walk [data-w=close]").click()
    ok("kameraet er slukket igen", js("!v.ed.walk") and pg.locator(".walk").count() == 0)
    pg.screenshot(path="/tmp/x10.png")
    json.dumps(it)
