"""Tegneværktøjet: lav et rum, flyt det, gem, åbn igen, og slet det.

run.py kører den med et hus med ét rum."""

import json
import os
from pathlib import Path


async def run(page, house, base) -> None:
    async def rooms():
        found = await house.ask({"type": "roommate/homes/get", "home": "main"})
        return {r["name"]: r for r in found["plan"]["floors"][0]["rooms"]}

    async def draw():
        await page.goto(base + "/roommate", timeout=90000)
        await page.locator("[data-x=edit]").click()
        await page.locator(".ed svg path[data-id]").first.wait_for()

    async def save():
        await page.locator(".ed .hd [data-a=save]").click()
        await page.locator(".ed").wait_for(state="detached")

    await draw()
    await page.locator(".ed [data-t=room]").click()
    name = page.locator(".ed [data-p=name]")
    await name.fill("Testrum")
    await name.dispatch_event("change")
    new = page.locator(".ed svg path[data-id]").last
    box = await new.bounding_box()
    x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + box["width"] / 2, y + box["height"], steps=8)
    await page.mouse.up()
    await save()
    found = await rooms()
    assert set(found) == {"Genstartet", "Testrum"}, found
    assert found["Testrum"]["x"] > 5 and found["Testrum"]["y"] > 1, found["Testrum"]
    assert found["Genstartet"]["w"] == 5, found["Genstartet"]

    await draw()  # hentet igen: det gemte rum er der, og det kan slettes
    await page.locator(f".ed svg path[data-id='{found['Testrum']['id']}']").click()
    assert await name.input_value() == "Testrum"
    await page.locator(".ed [data-a=del]").click()
    await save()
    assert set(await rooms()) == {"Genstartet"}

    # Stophanen: sæt den ind, skriv hvor den sidder, gem direkte fra feltet, og find den igen
    async def shot(name):
        if folder := os.environ.get("SHOTS"):
            await page.wait_for_timeout(600)
            await page.screenshot(path=f"{folder}/{name}.png")

    await draw()
    await page.locator(".ed [data-t=thing]").click()
    await page.locator(".ed [data-k=watervalve]").click()
    await name.fill("Bag lågen")
    await shot("hane")
    await save()
    await page.locator(".side [data-x=things]").click()
    await page.locator("[data-go]", has_text="Bag lågen · Genstartet").wait_for()
    await shot("luk-hurtigt")
    await page.locator("[data-go]", has_text="Bag lågen").click()
    await page.locator(".pin.here").wait_for()
    await shot("fundet")

    # En plante, der skal have vand hver uge. Et tryk mere tager vandet tilbage
    await draw()
    await page.locator(".ed [data-t=thing]").click()
    await page.locator(".ed [data-tab=fur]").click()
    await page.locator(".ed [data-k=plant]").click()
    await name.fill("Monstera <b>")
    often = page.locator(".ed [data-p=water]")
    await often.fill("7")
    await often.dispatch_event("change")
    for key, value in (("feed", "14"), ("pot", "24")):
        field = page.locator(f".ed [data-p={key}]")
        await field.fill(value)
        await field.dispatch_event("change")
    await shot("plante")
    await save()
    await page.locator("[data-x=menu]").click()
    await page.locator(".menu [data-a=plants]").click()
    row = page.locator(".hello .mi", has_text="Monstera <b>")
    await row.get_by_text("Dage til næste vand: 7").wait_for()
    await row.locator("[data-care=water]").click()
    await row.get_by_text("Vandet i dag").wait_for()
    await row.locator("[data-care=pot]").click()
    await row.get_by_text("Ny potte: klaret i dag").wait_for()
    await shot("planter")
    await row.locator("[data-care=water]").click()
    await row.get_by_text("Dage til næste vand: 7").wait_for()

    # Det store hus tilbage, før der bliver trykket løs
    data = json.loads(Path(__file__).with_name("data.json").read_text())
    for message in data["fill"]:
        await house.ask(message)
    print("Tegneværktøjet virker", flush=True)
