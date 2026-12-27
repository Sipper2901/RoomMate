"""Tegner prøvearket: python3 dev/sheet.py ud.png [px] [kolonner] [ting ...]"""
import asyncio, base64, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        pg = await b.new_page()
        pg.on("console", lambda m: print(m.type, m.text[:900]) if m.type in ("error", "warning") and "GPU stall" not in m.text and "GL Driver" not in m.text else None)
        pg.on("pageerror", lambda e: print("ERR", str(e)[:900]))
        await pg.goto("http://localhost:8765/dev/sheet.html"); await pg.wait_for_function("window.ok", timeout=60000)
        px, cols, kinds = int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
        r = await pg.evaluate("([p,c,k])=>sheet(p,c,k.length?k:kinds)", [px, cols, kinds])
        open(sys.argv[1], "wb").write(base64.b64decode(r["url"].split(",")[1]))
        t = r["tris"]; print(len(t), "ting, i alt", round(sum(t.values()) / 1000), "k trekanter; tungest", sorted(t.items(), key=lambda x: -x[1])[:14])
        await b.close()
asyncio.run(main())
