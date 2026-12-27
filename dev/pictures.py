"""Laver logofiler og README-billeder. Kræver en webserver på port 8765 i repoets rod og `npm run build`."""

import asyncio
import io
from pathlib import Path

from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
GL = [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
]
STOP = "()=>{v.sc.stop();v.sc.start=()=>{}}"
DRAW = "()=>{for(let i=0;i<12;i++)v.sc.step(.1);v.sc.render()}"
SHOTS = {
    "rum": ("season=off", "()=>v.enter('stue')"),
    "tegn": ("", "()=>v.edit()"),
    "varme": ("day=1&season=off", "()=>{v.floor='f1';v.sc.show('f1');v.look='heat';v.state()}"),
    "katalog": (
        "",
        "async()=>{await v.edit();v.ed.fi=0;v.ed.tab='fur';v.ed.panel('thing')}",
    ),
    "kamera": (
        "day=1&season=off&plain=1",
        "()=>{v.floor='f0';v.sc.show('f0');v.look='cover';v.state();v.sc.frame(null,true)}",
    ),
    "jul": ("season=christmas", None),
    "strom": ("season=off", "()=>{v.look='power';v.state()}"),
    "afspil": (
        "season=off",
        "async()=>{await v.startReplay();v.rp.play=false;const d=new Date(v.rp.data.start);"
        "const h=d.getHours()+d.getMinutes()/60;v.rp.t=v.rp.data.start+((20.2-h+24)%24)*36e5;v.showTime()}",
    ),
}
LAMPS = [
    "light.koekken",
    "light.spisebord",
    "light.gulvlampe",
    "light.entre",
    "light.barn",
    "light.sove",
    "light.terrasse",
]


async def png(page):
    return Image.open(io.BytesIO(await page.screenshot(timeout=90000))).convert("RGB")


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=GL)
        pg = await b.new_page(viewport={"width": 1320, "height": 512})
        brand = ROOT / "custom_components/roommate/brand"
        for src, name, size in (
            ("logo.svg", "icon", (512, 512)),
            ("logo-wide.svg", "logo", (1320, 400)),
            ("logo-wide-dark.svg", "dark_logo", (1320, 400)),
        ):
            await pg.set_content(
                f"<body style='margin:0'>{(ROOT / 'docs' / src).read_text()}<style>svg{{display:block;width:{size[0]}px}}"
            )
            im = Image.open(
                io.BytesIO(
                    await pg.screenshot(
                        omit_background=True,
                        clip={"x": 0, "y": 0, "width": size[0], "height": size[1]},
                    )
                )
            )
            for n in [name, "dark_icon"] if name == "icon" else [name]:
                if name == "icon":
                    im.save(brand / f"{n}@2x.png")
                    im.resize((256, 256), Image.LANCZOS).save(brand / f"{n}.png")
                else:
                    im.save(brand / f"{n}@2x.png")
                    im.resize((800, 242), Image.LANCZOS).save(brand / f"{n}.png")
        for lang in ("da", "en"):
            end = "-en" if lang == "en" else ""
            for name, (query, js) in SHOTS.items():
                pg = await b.new_page(
                    viewport={"width": 390, "height": 760}, device_scale_factor=1.5
                )
                await pg.goto(f"http://localhost:8765/dev/shot.html?lang={lang}&{query}")
                await pg.wait_for_function("window.v&&v.sc")
                await pg.wait_for_timeout(400)
                if js:
                    await pg.evaluate(js)
                    await pg.wait_for_timeout(300)
                if name not in ("tegn", "katalog"):
                    await pg.evaluate(STOP)
                    await pg.evaluate(DRAW)
                (await png(pg)).save(ROOT / f"docs/{name}{end}.webp", quality=84)
                await pg.close()
            pg = await b.new_page(viewport={"width": 1000, "height": 600})
            await pg.goto(f"http://localhost:8765/dev/shot.html?lang={lang}&day=1&season=off")
            await pg.wait_for_function("window.v&&v.sc")
            await pg.wait_for_timeout(400)
            await pg.evaluate(STOP)
            await pg.evaluate(
                "l=>{for(const e of l)c.set(e,'off');c.set('binary_sensor.sovevindue','off')}",
                LAMPS,
            )
            frames, times = [], []
            for i in range(46):
                k = min(1, max(0, (i - 5) / 24))
                await pg.evaluate(
                    "([e,az])=>{c.set('sun.sun',null,{elevation:e,azimuth:az});v.sc.az=.5}",
                    [38 - 50 * k, 200 + 90 * k],
                )
                if i >= 16 and (i - 16) % 3 == 0 and (i - 16) // 3 < len(LAMPS):
                    await pg.evaluate(
                        "e=>c.set(e,'on',{brightness:210,rgb_color:e==='light.barn'?[255,120,150]:[255,188,110]})",
                        LAMPS[(i - 16) // 3],
                    )
                if i == 38:
                    await pg.evaluate("()=>c.set('binary_sensor.terrasse','on')")
                await pg.evaluate("()=>{v.sc.step(.1);v.sc.render()}")
                frames.append(await png(pg))
                times.append(110)
            times[0], times[-1] = 900, 2600
            frames[0].save(
                ROOT / f"docs/hero{end}.webp",
                save_all=True,
                append_images=frames[1:],
                duration=times,
                loop=0,
                quality=76,
                method=4,
            )
            frames[0].save("/tmp/h0.png")
            frames[25].save("/tmp/h1.png")
            frames[-1].save("/tmp/h2.png")
        await b.close()


asyncio.run(main())
