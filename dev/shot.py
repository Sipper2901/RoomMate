import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        for name,qs,w,h,js in SHOTS:
            pg=await b.new_page(viewport={"width":w,"height":h},device_scale_factor=1)
            pg.on("console",lambda m:print(name,m.type,m.text[:300]) if m.type in("error","warning") and "GPU stall" not in m.text and "GL Driver" not in m.text else None)
            pg.on("pageerror",lambda e:print(name,"ERR",str(e)[:600]))
            await pg.goto("http://localhost:8765/dev/shot.html?"+qs)
            await pg.wait_for_function("window.v&&(v.sc||v.shadowRoot.querySelector('.hello'))",timeout=60000)
            await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{if(v.sc){v.sc.stop();v.sc.start=()=>{}}}")
            if js: print(name,await pg.evaluate(js))
            await pg.evaluate("()=>{if(v.sc&&!v.ed){for(let i=0;i<12;i++)v.sc.step(.1);v.sc.render()}}")
            await pg.screenshot(path=f"/tmp/{name}.png",timeout=90000)
            await pg.close()
        await b.close()
ALL={
 "night":("season=christmas",390,800,None),
 "day":("day=1&season=off",1200,760,None),
 "room":("season=off&day=1",390,800,"()=>{v.enter('stue')}"),
 "edit":("",390,800,"()=>{v.edit()}"),
 "pick":("empty=1",390,800,"()=>{v.shadowRoot.querySelector('[data-b]').click()}"),
 "auto":("empty=1&day=1",1200,760,"async()=>{v.shadowRoot.querySelector('[data-b]').click();v.shadowRoot.querySelector('[data-ok]').click();await new Promise(r=>setTimeout(r,500));v.sc.stop();return JSON.stringify(v.plan.floors.map(f=>[f.name,f.rooms.length,f.openings.length,f.items.length]))}"),
 "heat":("day=1&season=off",390,800,"()=>{v.floor='f1';v.sc.show('f1');v.heat=true;v.state()}"),
}
SHOTS=[(k,*ALL[k]) for k in (sys.argv[1:] or ALL)]
asyncio.run(main())
