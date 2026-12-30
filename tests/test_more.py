"""Noget er anderledes, huset er tomt, rejse, godnat, kom i gang og forsikringslisten."""

from datetime import timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import State
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import (
    MockConfigEntry,
    async_fire_time_changed,
    async_mock_service,
)
from test_guard import STATES, plan
from test_integration import _call, _open, _setup

from custom_components.roommate import address, mates
from custom_components.roommate.guard import clean
from custom_components.roommate.house import _freezer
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


@pytest.mark.parametrize(
    ("name", "entity_id", "yes"),
    [
        ("Fryser", "sensor.a", True),
        ("Temperatur", "sensor.fryser_temperatur", True),
        ("Køle-/fryseskab Fryser", "sensor.a", True),
        ("Fridge Freezer temperature", "sensor.a", True),
        ("Køle-/fryseskab Køleskab", "sensor.kole_fryseskab_koleskab", False),
        ("Kølefryseskab temperatur", "sensor.kolefryseskab", False),
        ("Fridge-freezer Fridge", "sensor.a", False),
        ("Stue", "sensor.stue", False),
    ],
)
def test_koeleskabet_er_ikke_en_fryser(name, entity_id, yes) -> None:
    assert _freezer(State(entity_id, "4", {"friendly_name": name})) is yes


async def test_for_fugtigt(hass, hass_ws_client, freezer) -> None:
    hass.config.language = "da"
    names = ("fugt", "fugt_to", "ude_fugt", "frys_fugt")
    mate, _, _ = await ready(hass, hass_ws_client, [(f"sensor.{n}", "sensor") for n in names])
    sent = async_mock_service(hass, "notify", "mobile_app_a")
    wet = {"device_class": "humidity", "unit_of_measurement": "%"}

    def air(value, other="50"):
        hass.states.async_set("sensor.fugt", value, wet)
        hass.states.async_set("sensor.fugt_to", other, wet)
        for name in names[2:]:  # ude og i fryseren må det gerne være fugtigt
            hass.states.async_set(f"sensor.{name}", "95", wet)

    air("90")
    await mate.guard.change({"phones": ["mobile_app_a"], "open": False, "odd": False})
    await later(hass, freezer, 120)
    air("50")  # et bad, der er luftet ud igen
    await later(hass, freezer, 2)
    air("76", "72")
    await later(hass, freezer, 178)
    assert not sent
    air("71", "90")  # en anden føler er højere nu, men det er stadig det samme rum
    await later(hass, freezer, 3)
    assert [c.data["title"] for c in sent] == ["Det er for fugtigt: Stue"]
    assert sent[0].data["message"].startswith("71 % fugt, og over 70 % i 3 timer.")
    assert [(r["level"], r["entities"]) for r in mate.guard.for_today()] == [
        ("today", ["sensor.fugt"])
    ]
    air("68")  # lige under grænsen er det ikke ovre endnu
    await later(hass, freezer, 1)
    air("unavailable")  # og en føler, der er væk, siger heller ikke, at det er ovre
    await later(hass, freezer, 1)
    assert len(sent) == 1
    air("66")
    await later(hass, freezer, 1)
    assert sent[1].data["message"] == "clear_notification" and not mate.guard.for_today()
    for value in ("nan", "inf", "-5", "101", "vrøvl", ""):
        air(value)
        assert mate.house.reading("sensor.fugt", "damp") is None
    air("99")
    await mate.guard.change({"phones": ["mobile_app_a"], "open": False, "damp": 0})
    await later(hass, freezer, 200)
    assert len(sent) == 2 and not mate.guard.for_today()


async def test_luft_ud(hass, hass_ws_client, freezer) -> None:
    hass.config.language = "da"
    mate, _, _ = await ready(hass, hass_ws_client, [("sensor.co2", "sensor")])
    sent = async_mock_service(hass, "notify", "mobile_app_a")

    def air(value):
        kind = {"device_class": "carbon_dioxide", "unit_of_measurement": "ppm"}
        hass.states.async_set("sensor.co2", value, kind)

    air("1500")
    await mate.guard.change({"phones": ["mobile_app_a"], "open": False, "odd": False, "damp": 0})
    await later(hass, freezer, 18)
    assert not sent
    air("1350")  # lige under grænsen er det ikke ovre
    await later(hass, freezer, 3)
    assert [c.data["title"] for c in sent] == ["Luft ud: Stue"]
    assert sent[0].data["message"].startswith("Luften er tung: 1350 ppm CO₂, og over 1400 i 2")
    assert [(r["icon"], r["level"]) for r in mate.guard.for_today()] == [("🪟", "today")]
    air("700")
    await later(hass, freezer, 1)
    assert sent[1].data["message"] == "clear_notification" and not mate.guard.for_today()
    air("3000")
    await mate.guard.change({**mate.guard.settings, "air": 0})
    await later(hass, freezer, 60)
    assert len(sent) == 2
    assert [clean({"air": a})["air"] for a in (0, 1000, 999, None, [1])] == [0, 1000] + [1400] * 3


async def test_hvor_der_skal_lukkes(hass, hass_ws_client) -> None:
    hass.config.language = "da"
    mate, _, _ = await ready(hass, hass_ws_client, [("binary_sensor.vand", "sensor")])
    sent = async_mock_service(hass, "notify", "mobile_app_a")
    wet = {"device_class": "moisture", "friendly_name": "Vandføler"}
    hass.states.async_set("binary_sensor.vand", "off", wet)
    await mate.guard.change({"phones": ["mobile_app_a"]})
    floor = next(iter(mate.house.floors()))
    valve = {"id": "v", "kind": "watervalve", "x": 1, "y": 1, "name": "bag lågen"}
    floor["items"] += [valve, {"id": "u", "kind": "watervalve", "x": 90, "y": 90}]
    assert mate.house.shutoffs("smoke") == mate.house.shutoffs("gas") == []
    hass.states.async_set("binary_sensor.vand", "on", wet)
    await hass.async_block_till_done()
    assert sent[0].data["message"] == "Vandføler\nLuk for vandet her: Stue (bag lågen)"
    hass.states.async_set("binary_sensor.vand", "off", wet)
    await hass.async_block_till_done()
    assert sent[1].data["message"] == "Vandføler"


async def test_luk_selv_for_vandet(hass, hass_ws_client, freezer) -> None:
    hass.config.language = "da"
    more = [("binary_sensor.vand", "sensor"), ("binary_sensor.regn", "sensor")]
    mate, _, _ = await ready(hass, hass_ws_client, more)
    sent = async_mock_service(hass, "notify", "mobile_app_a")
    closed = async_mock_service(hass, "valve", "close_valve")
    off = async_mock_service(hass, "switch", "turn_off")

    def wet(value, name="vand"):
        data = {"device_class": "moisture", "friendly_name": name.capitalize()}
        hass.states.async_set(f"binary_sensor.{name}", value, data)

    wet("off")
    wet("off", "regn")
    hass.states.async_set("valve.vand", "open", {"friendly_name": "Stophane"})
    hass.states.async_set("switch.vand", "on")
    floor = next(iter(mate.house.floors()))
    for n, entity in enumerate(("valve.vand", "switch.vand", "light.stue", None)):
        valve = {"id": f"v{n}", "kind": "watervalve", "x": 90, "y": 1}
        floor["items"].append({**valve, **({"entity": entity} if entity else {})})
    await mate.guard.change({"phones": ["mobile_app_a"]})
    wet("on")
    await hass.async_block_till_done()
    assert not closed  # først når man trykker
    [action] = sent[0].data["data"]["actions"]
    assert action["title"] == "Luk for vandet"
    for bad in ("ROOMMATE_CLOSE_WATER switch.andet", "ROOMMATE_CLOSE_WATER", None):
        hass.bus.async_fire("mobile_app_notification_action", {"action": bad})
    hass.bus.async_fire("mobile_app_notification_action", {"action": action["action"]})
    await hass.async_block_till_done()
    assert [c.data["entity_id"] for c in (*closed, *off)] == ["valve.vand", "switch.vand"]
    hass.states.async_set("switch.vand", "off")  # men ventilen sidder fast
    await later(hass, freezer, 2)
    assert sent[-1].data["title"] == "Vandet kunne ikke lukkes"
    assert sent[-1].data["message"] == "Luk selv for det nu: Stophane"

    # Helt af sig selv, også uden besked om fare. En regnføler lukker ikke for noget
    await mate.guard.change({"phones": ["mobile_app_a"], "danger": False, "shut": True})
    wet("on", "regn")
    wet("off")
    await hass.async_block_till_done()
    assert len(closed) == 1
    wet("on")
    await hass.async_block_till_done()
    assert len(closed) == 2 and len(sent) == 2
    hass.states.async_set("valve.vand", "closed", {"friendly_name": "Stophane"})
    await later(hass, freezer, 2)
    assert sent[-1].data["title"] == "Der er lukket for vandet"
    # Er huset væk, inden der er set efter, sker der ikke mere
    wet("off")
    await hass.async_block_till_done()
    wet("on")
    await hass.async_block_till_done()
    count = len(sent)
    mate.guard.stop()
    await later(hass, freezer, 2)
    assert len(sent) == count
    assert clean({})["shut"] is clean({"shut": "ja"})["shut"] is False


async def test_frostfare(hass, hass_ws_client, freezer) -> None:
    hass.config.language = "da"
    names = ("sensor.temp", "sensor.dugpunkt", "sensor.fryser", "climate.stue")
    mate, _, _ = await ready(hass, hass_ws_client, [(n, "sensor") for n in names])
    sent = async_mock_service(hass, "notify", "mobile_app_a")

    def cold(value, unit="°C", name="temp"):
        kind = {"device_class": "temperature", "unit_of_measurement": unit}
        hass.states.async_set(f"sensor.{name}", value, kind)

    cold("8")
    cold("-4", name="dugpunkt")
    cold("-20", name="fryser")
    hass.states.async_set("climate.stue", "off", {"current_temperature": 7})
    await mate.guard.change({"phones": ["mobile_app_a"], "open": False, "odd": False})
    await later(hass, freezer, 40)
    assert not sent
    cold("35.6", "°F")  # 2 grader
    await later(hass, freezer, 28)
    assert not sent
    await later(hass, freezer, 4)
    assert [c.data["title"] for c in sent] == ["Frostfare: Stue"]
    assert sent[0].data["message"].startswith("Der er kun 2,0 °C.")
    assert [(r["icon"], r["level"]) for r in mate.guard.for_today()] == [("🥶", "now")]
    cold("3.5")
    await later(hass, freezer, 1)
    assert len(sent) == 1
    cold("4.5")
    await later(hass, freezer, 1)
    assert sent[1].data["message"] == "clear_notification"
    for value in ("nan", "inf", "-99", "vrøvl", "unavailable"):
        cold(value)
        assert mate.house.degrees("sensor.temp") is None
    cold("20")
    hass.states.async_set("climate.stue", "off", {"current_temperature": 1.5})
    assert mate.house.odd(frost=3) == {"climate.stue": ("frost", "Stue", 30)}
    assert [clean({"frost": f})["frost"] for f in (0, 7, 4, None, [3])] == [0, 7, 3, 3, 3]


async def test_foelere_i_rummets_omraade_taeller_med(hass, hass_ws_client) -> None:
    mate, _, _ = await ready(hass, hass_ws_client, [])
    entry = MockConfigEntry(domain="test")
    entry.add_to_hass(hass)
    entities, devices = er.async_get(hass), dr.async_get(hass)
    area = ar.async_get(hass).async_create("Bad").id
    device = devices.async_get_or_create(config_entry_id=entry.entry_id, identifiers={("t", "1")})
    devices.async_update_device(device.id, area_id=area)
    own = entities.async_get_or_create("sensor", "t", "1", suggested_object_id="egen")
    entities.async_update_entity(own.entity_id, area_id=area)
    entities.async_get_or_create(
        "sensor", "t", "2", suggested_object_id="fugt", device_id=device.id
    )
    moved = entities.async_get_or_create(
        "sensor", "t", "3", suggested_object_id="flyttet", device_id=device.id
    )
    other = ar.async_get(hass).async_create("Kælder").id
    entities.async_update_entity(moved.entity_id, name="Flyttet", area_id=other)
    assert mate.house.in_area(area) == {"sensor.egen", "sensor.fugt"}
    hass.states.async_set("sensor.fugt", "88", {"device_class": "humidity"})
    room = next(iter(mate.house.floors()))["rooms"][0]
    room["area"] = area
    assert mate.house.odd(70)["sensor.fugt"][:2] == ("damp", room["name"])
    room["hide"] = ["sensor.fugt"]
    assert mate.house.odd(70) == {}


def test_graensen_for_fugt() -> None:
    assert [clean({"damp": d})["damp"] for d in (0, 65, 70.0, 66, "65", None, [65])] == [
        0, 65, 70, 70, 70, 70, 70
    ]  # fmt: skip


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
    with monkeypatch.context() as patch:
        patch.setattr(mate.house, "lamps", lambda _kinds=None: [])
        lines = await mate.trip(True)  # uden lamper er der intet at tænde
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
