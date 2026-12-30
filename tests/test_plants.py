"""Planterne: hvornår skal de have vand, og hvem får det at vide?"""

from datetime import date, timedelta

import pytest
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import async_mock_service
from test_guard import home, later, plan  # noqa: F401
from test_integration import _call

from custom_components.roommate.guard import WATERED
from custom_components.roommate.guard import clean as settings
from custom_components.roommate.plan import PlanError, check_plan
from custom_components.roommate.plants import DAYS, clean, months_on


def green(**more):
    house = plan()
    house["floors"][0]["items"] += [
        {"id": "p1", "kind": "plant", "x": 1, "y": 2, "name": "Monstera", "water": 7},
        {"id": "p2", "kind": "cactus", "x": 7, "y": 2, "entity": "sensor.jord", "dry": 20, **more},
        {"id": "p3", "kind": "palm", "x": 3, "y": 2},  # bare til pynt
    ]
    return house


def soil(hass, value):
    unit = {"unit_of_measurement": "%", "device_class": "humidity"}
    hass.states.async_set("sensor.jord", value, unit)


async def test_plants_that_need_water(hass, home, freezer):  # noqa: F811
    guard = home.runtime_data.guard
    start = dt_util.now().replace(hour=8, minute=58, second=0, microsecond=0)
    freezer.move_to(start)
    soil(hass, "95")
    sent = async_mock_service(hass, "notify", "mobile_app_min")
    quiet = {"phones": ["mobile_app_min"], "open": False, "odd": False, "empty": False}
    await guard.change(quiet)
    assert (await _call(home.ws, 3, "save", home="main", plan=green()))[0]["success"]
    rows = (await _call(home.ws, 4, "plants"))[0]["result"]["rows"]
    assert {r["id"]: (r["left"], r["moisture"], r["due"]) for r in rows} == {
        "p1": (7, None, False),
        "p2": (None, 95, False),
    }
    # Våd jord er ikke fugtig luft
    assert "sensor.jord" not in home.runtime_data.house.odd(70)
    rows = (await _call(home.ws, 5, "plants", watered=["p1"]))[0]["result"]["rows"]
    assert [r["done"] for r in rows if r["id"] == "p1"] == [True]
    msg, _ = await _call(home.ws, 6, "plants", watered=["p1"], undo=True)
    assert not any(r["done"] for r in msg["result"]["rows"])
    await later(hass, freezer, minutes=3)
    assert not sent and not guard.for_today()

    # Jorden er tør: den står i dag, men beskeden kommer først klokken ni
    soil(hass, "12")
    await later(hass, freezer, minutes=1)
    assert guard.plants.dry == ["p2"] and not sent
    assert guard.for_today()[-1]["text"] == "Kaktussen trænger til vand"
    freezer.move_to(start + timedelta(days=7))
    guard._last = dt_util.now()
    await later(hass, freezer, minutes=3)
    assert [c.data["title"] for c in sent] == ["Planterne trænger til vand"]
    assert set(sent[0].data["message"].split("\n")) == {
        "Monstera · Stue",
        "Kaktussen · Soveværelse · 12 %",
    }
    action = sent[0].data["data"]["actions"][0]["action"]
    assert action.startswith(WATERED)
    hass.bus.async_fire("mobile_app_notification_action", {"action": action})
    await hass.async_block_till_done()
    # Føleren har ikke mærket vandet endnu, men der bliver ikke sagt til igen i dag
    assert guard.plants.dry == [] and sent[-1].data["message"] == "clear_notification"
    assert all(r["done"] for r in guard.plants.rows())

    # Et forkert tryk kan tages tilbage, og en ukendt plante bliver ikke gemt
    await guard.water(["p1", "x"], undo=True)
    rows = guard.plants.rows()
    assert rows[0]["id"] == "p1" and rows[0]["due"] and rows[0]["left"] == 0
    assert "x" not in guard.plants.known
    # Uden forbindelse til føleren gælder dagene, hvis der er nogen
    soil(hass, "unavailable")
    assert guard.plants.rows()[-1]["left"] is None
    known = guard.plants.known
    await guard.plants.use(known)
    assert guard.plants.known == known


def test_plants_are_checked():
    for bad in (
        {"water": 0},
        {"water": 400},
        {"dry": 1.5},
        {"feed": 0},
        {"pot": 121},
        {"dry": True},
        {"water": "7"},
    ):
        with pytest.raises(PlanError):
            check_plan(green(**bad))
    check_plan(green(water=3))
    today = dt_util.now().date().isoformat()
    assert clean({"a": {"start": "x", "day": "2999-01-01"}, "b": 1, "": {}}) == {
        "a": {**dict.fromkeys(DAYS), "start": today, "day": today}
    }
    assert clean(None) == {} == clean([1])
    assert settings({})["plants"] == "09:00" and settings({"plants": "25:00"})["plants"] == ""


async def test_feeding_and_repotting(hass, home, freezer):  # noqa: F811
    guard = home.runtime_data.guard
    start = dt_util.now().replace(year=2027, month=8, day=1, hour=8, minute=58, second=0)
    freezer.move_to(start)
    guard._last = dt_util.now()
    sent = async_mock_service(hass, "notify", "mobile_app_min")
    quiet = {"phones": ["mobile_app_min"], "open": False, "odd": False, "empty": False}
    await guard.change(quiet)
    house = plan()
    house["floors"][0]["items"].append(
        {"id": "p1", "kind": "plant", "x": 1, "y": 2, "name": "Monstera", "feed": 14, "pot": 1}
    )
    assert (await _call(home.ws, 3, "save", home="main", plan=house))[0]["success"]
    msg, _ = await _call(home.ws, 4, "plants", watered=["p1"], care="pot")
    assert msg["result"]["rows"][0]["care"]["pot"]["done"]
    msg, _ = await _call(home.ws, 5, "plants", watered=["p1"], care="pot", undo=True)
    care = msg["result"]["rows"][0]["care"]
    assert (care["feed"]["left"], care["pot"]["left"]) == (14, 31)

    # Femten dage efter: gødning. Der er gået en dag over, så beskeden kommer først om en uge
    freezer.move_to(start + timedelta(days=15))
    guard._last = dt_util.now()
    await later(hass, freezer, minutes=3)
    assert guard.for_today()[-1]["text"] == "Monstera skal have gødning" and not sent
    freezer.move_to(start + timedelta(days=21))
    guard._last = dt_util.now()
    await later(hass, freezer, minutes=3)
    assert sent[-1].data["message"] == "Monstera skal have gødning · Stue"
    action = sent[-1].data["data"]["actions"][0]
    assert action["title"] == "Gødet"
    hass.bus.async_fire("mobile_app_notification_action", {"action": action["action"]})
    await hass.async_block_till_done()
    assert guard.plants.rows()[0]["care"]["feed"]["done"] and not guard.for_today()

    # Om vinteren hviler planten, men en ny potte bliver husket
    freezer.move_to(start.replace(month=12))
    care = guard.plants.rows()[0]["care"]
    assert care["feed"]["rest"] and not care["feed"]["due"] and care["pot"]["due"]
    await guard.water(["p1"], care="pot")
    assert guard.plants.rows()[0]["care"]["pot"]["done"]
    await guard.water(["p1"], True, "pot")
    assert guard.plants.rows()[0]["care"]["pot"]["due"]
    hass.config.latitude = -33.0
    assert guard.plants.rows()[0]["care"]["feed"]["due"]


def test_months():
    assert months_on(date(2027, 1, 31), 1) == date(2027, 2, 28)
    assert months_on(date(2027, 12, 15), 24) == date(2029, 12, 15)
