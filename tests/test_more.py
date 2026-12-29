"""Noget er anderledes, huset er tomt, rejse, godnat, kom i gang og forsikringslisten."""

from datetime import timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.helpers import area_registry as ar
from pytest_homeassistant_custom_component.common import (
    async_fire_time_changed,
    async_mock_service,
)
from test_guard import STATES, plan
from test_integration import _call, _open, _setup

from custom_components.roommate import address, mates
from custom_components.roommate.plan import PlanError, check_plan


async def ready(hass, client, more=()):
    """Et hus med nogle ekstra ting på tegningen."""
    entry = await _setup(hass)
    for entity_id, (state, attributes) in STATES.items():
        hass.states.async_set(entity_id, state, attributes)
    drawing = plan()
    for n, (entity_id, kind) in enumerate(more):
        item = {"id": f"x{n}", "kind": kind, "x": 1, "y": 2, "entity": entity_id}
        drawing["floors"][0]["items"].append(item)
    window = {"id": "o9", "type": "window", "dir": "h", "x": 1, "y": 0, "w": 1}
    drawing["floors"][0]["openings"].append({**window, "entity": "binary_sensor.vindue"})
    ws, _ = await _open(hass, client)
    made, _ = await _call(ws, 2, "create", name="Hus", plan=drawing)
    return entry.runtime_data, ws, made["result"]["home"]


async def later(hass, freezer: FrozenDateTimeFactory, minutes):
    for _ in range(minutes * 2):
        freezer.tick(timedelta(seconds=30))
        async_fire_time_changed(hass)
        await hass.async_block_till_done()


async def test_noget_er_anderledes(hass, hass_ws_client, freezer) -> None:
    hass.config.language = "da"
    more = [("binary_sensor.frys", "fridge"), ("sensor.frys", "sensor"), ("climate.stue", "sensor")]
    mate, _, _ = await ready(hass, hass_ws_client, more)
    sent = async_mock_service(hass, "notify", "mobile_app_a")
    door = {"device_class": "door", "friendly_name": "Fryser"}
    warm = {"device_class": "temperature", "unit_of_measurement": "°C", "friendly_name": "Fryser"}
    hass.states.async_set("binary_sensor.frys", "on", door)
    hass.states.async_set("sensor.frys", "-5", warm)
    hass.states.async_set("binary_sensor.vindue", "on", {"device_class": "window"})
    hass.states.async_set("climate.stue", "heat", {"hvac_action": "heating"})
    await mate.guard.change({"phones": ["mobile_app_a"], "open": False})
    await later(hass, freezer, 2)
    assert not sent
    await later(hass, freezer, 3)
    assert [c.data["title"] for c in sent] == ["Fryser står åben"]
    await later(hass, freezer, 8)
    assert sent[1].data["title"] == "Varmen er tændt med åbent vindue · Stue"
    await later(hass, freezer, 20)
    assert sent[2].data["title"] == "Fryser er for varm" and len(sent) == 3
    assert {r["level"] for r in mate.guard.for_today()} == {"now"}
    hass.states.async_set("binary_sensor.frys", "off", door)
    hass.states.async_set("sensor.frys", "0", {**warm, "unit_of_measurement": "°F"})
    hass.states.async_set("binary_sensor.vindue", "off", {"device_class": "window"})
    await later(hass, freezer, 1)
    assert [c.data["message"] for c in sent[3:]] == ["clear_notification"] * 3
    assert not mate.guard.for_today()


async def test_alle_er_gaaet(hass, hass_ws_client, freezer) -> None:
    hass.states.async_set("person.a", "home")
    mate, _, _ = await ready(hass, hass_ws_client)
    sent = async_mock_service(hass, "notify", "mobile_app_a")
    await mate.guard.change({"phones": ["mobile_app_a"], "open": False, "odd": False})
    await later(hass, freezer, 1)
    hass.states.async_set("person.a", "not_home")
    await later(hass, freezer, 3)
    hass.states.async_set("person.a", "home")  # kun ude med skraldet
    await later(hass, freezer, 3)
    assert not sent
    hass.states.async_set("person.a", "not_home")
    await later(hass, freezer, 12)
    assert len(sent) == 1 and sent[0].data["title"] == "Everyone has left"


async def test_rejse_og_godnat(hass, hass_ws_client, monkeypatch) -> None:
    mate, _, _ = await ready(hass, hass_ws_client)
    rows = mates.ask(hass, "night")["roommate"]
    assert len(rows) == len(mate.guard.summary()) and all(r["icon"] for r in rows)
    lines = await mate.trip(True)  # uden historik kan lyset ikke spilles af
    assert "couldn't start" in lines[0] and not mate.away.trip and lines[1].startswith("Remember")

    async def read(_lights):
        return [{"e": "light.stue", "d": 0, "t": 0, "on": True}]

    monkeypatch.setattr(mate.away, "_read", read)
    await mate.trip(True)
    assert mate.away.on and mate.away.trip
    assert await mate.trip(False) == ["Holiday home is off"] and not mate.away.on
    await mate.away.turn_on()  # slået til i hånden, så rejsen må ikke slå det fra
    await mate.trip(True)
    assert await mate.trip(False) == [] and mate.away.on
    mate.away.stop()


async def test_kom_i_gang(hass, hass_ws_client) -> None:
    mate, _, _ = await ready(hass, hass_ws_client)
    (night,) = mate.setup()
    await mate.use_setup([night["id"]])
    assert mate.guard.settings["night"] == "22:30" and mate.setup()[0]["done"]


async def test_forsikringslisten(hass, hass_ws_client) -> None:
    mate, ws, home = await ready(hass, hass_ws_client)
    area = ar.async_get(hass).async_create("Køkken")
    tv = {"id": "1", "name": "Ovn", "price": 5000, "area": area.id, "files": []}
    leave = mates.join(hass, "fixmate", "FixMate", "/fixmate", insurance=lambda: [tv])
    drawing = mate.homes.get(home)["plan"]
    drawing["things"] = [
        {"id": "a", "name": "Ur", "room": "r2", "value": 12000},
        {"id": "b", "name": "Skruer", "room": "r2"},
    ]
    found = (await _call(ws, 3, "insurance", home=home))[0]["result"]
    assert [(r["room"], r["name"], r["price"]) for r in found["rows"]] == [
        ("Køkken", "Ovn", 5000),
        ("Soveværelse", "Ur", 12000),
    ]
    assert found["fixmate"]
    leave()
    assert not (await _call(ws, 4, "insurance", home=home))[0]["result"]["fixmate"]


def test_vaerdien_er_et_tal() -> None:
    thing = {"id": "a", "name": "Ur", "value": 12000}
    assert check_plan({**plan(), "things": [thing]})["things"][0]["value"] == 12000
    for wrong in ("12", True, -1, float("inf")):
        with pytest.raises(PlanError):
            check_plan({**plan(), "things": [{**thing, "value": wrong}]})


@pytest.mark.parametrize("data", [None, 3, [], {"data": "x"}, {"fund": 5}, {"fund": [3]},
    {"data": {"BBR_Bygning": {"nodes": 3}}}, {"data": {"BBR_Bygning": {"nodes": [None]}}}],
)  # fmt: skip
def test_vroevl_fra_adresser_og_bbr(data) -> None:
    assert address.suggestions(data) == [] and address.facts(data) is None


def test_et_umuligt_tal_i_bbr() -> None:
    house = {"byg038SamletBygningsareal": 100, "byg026Opfoerelsesaar": float("inf")}
    found = address.facts({"data": {"BBR_Bygning": {"nodes": [house, 3]}}})
    assert found["total"] == 100 and found["year"] is None
