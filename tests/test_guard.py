"""Godnat, beskeder på telefonen, hyggelys og Find min ting."""

from datetime import timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.setup import async_setup_component
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import (
    async_fire_time_changed,
    async_mock_service,
)
from test_integration import _call, _open, _setup

from custom_components.roommate.guard import SHUT, clean
from custom_components.roommate.house import _match
from custom_components.roommate.plan import PlanError, check_plan


def plan(**more):
    stue = {"id": "r1", "name": "Stue", "kind": "living", "x": 0, "y": 0, "w": 5, "d": 4}
    sove = {"id": "r2", "name": "Soveværelse", "kind": "bed", "x": 5, "y": 0, "w": 4, "d": 4}
    items = [
        {"id": "i1", "kind": "lamp", "x": 1, "y": 1, "entity": "light.stue"},
        {"id": "i2", "kind": "tablelamp", "x": 2, "y": 1, "entity": "switch.lampe"},
        {"id": "i3", "kind": "lamp", "x": 7, "y": 1, "entity": "light.sove"},
        {"id": "i4", "kind": "tv", "x": 3, "y": 1, "entity": "media_player.tv"},
        {"id": "i5", "kind": "sensor", "x": 3, "y": 3, "entity": "binary_sensor.roeg"},
        {"id": "i6", "kind": "plug", "x": 3, "y": 3, "entity": "switch.server"},
        {"id": "i7", "kind": "sensor", "x": 1, "y": 3, "entity": "lock.dor"},
    ]
    door = {"id": "o1", "type": "door", "dir": "h", "x": 2, "y": 0, "w": 1}
    door["entity"] = "binary_sensor.dor"
    floor = {"id": "f", "name": "1", "rooms": [stue, sove], "openings": [door], "items": items}
    return {"v": 1, "floors": [floor], **more}


STATES = {
    "light.stue": ("on", {"supported_color_modes": ["color_temp"]}),
    "light.sove": ("off", {"supported_color_modes": ["brightness"]}),
    "switch.lampe": ("on", {}),
    "switch.server": ("on", {}),
    "media_player.tv": ("playing", {"device_class": "tv"}),
    "lock.dor": ("unlocked", {"friendly_name": "Hoveddøren"}),
    "binary_sensor.roeg": ("off", {"device_class": "smoke", "friendly_name": "Røgalarm"}),
    "binary_sensor.dor": ("on", {"device_class": "door", "friendly_name": "Terrassedør"}),
}


@pytest.fixture
async def home(hass, hass_ws_client):
    hass.config.language = "da"
    for entity_id, (state, attributes) in STATES.items():
        hass.states.async_set(entity_id, state, attributes)
    entry = await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    assert (await _call(ws, 2, "save", home="main", plan=plan()))[0]["success"]
    entry.ws = ws
    return entry


async def later(hass, freezer, **by):
    """Gå frem i små skridt, som uret gør."""
    end = dt_util.utcnow() + timedelta(**by)
    while dt_util.utcnow() < end:
        freezer.tick(30)
        async_fire_time_changed(hass)
        await hass.async_block_till_done()


async def test_good_night(hass, home):
    calls = {
        key: async_mock_service(hass, *key.split("."))
        for key in ("light.turn_off", "switch.turn_off", "media_player.turn_off", "lock.lock")
    }
    ask = {"blocking": True, "return_response": True}
    left = await hass.services.async_call("roommate", "good_night", {"shut_down": False}, **ask)
    assert left["open"] == ["Terrassedør"] and left["locks"] == ["Hoveddøren"]
    assert not any(calls.values())
    await hass.services.async_call("roommate", "good_night", {}, **ask)
    assert {k: [c.data["entity_id"] for c in v] for k, v in calls.items()} == {
        "light.turn_off": [["light.stue"]],
        "switch.turn_off": [["switch.lampe"]],  # serveren røres ikke
        "media_player.turn_off": [["media_player.tv"]],
        "lock.lock": [["lock.dor"]],
    }


async def test_cosy_lights_only_where_guests_are(hass, home):
    calls = async_mock_service(hass, "light", "turn_on")
    await hass.services.async_call("roommate", "cosy_lights", {}, blocking=True)
    data = {"entity_id": ["light.stue"], "transition": 3}
    assert [dict(c.data) for c in calls] in (
        [{**data, "brightness_pct": 45, "color_temp_kelvin": 2400}],
        [{**data, "entity_id": "light.stue", "brightness_pct": 45, "color_temp_kelvin": 2400}],
    )


async def test_danger_goes_to_the_phone_at_once(hass, home):
    sent = async_mock_service(hass, "notify", "mobile_app_min")

    async def broken(call):
        raise HomeAssistantError("væk")

    hass.services.async_register("notify", "mobile_app_vaek", broken)
    phones = ["mobile_app_min", "mobile_app_vaek", "andet"]
    msg, _ = await _call(home.ws, 3, "alerts", settings={"phones": phones}, test=True)
    assert msg["result"]["settings"]["phones"] == phones[:2]
    await hass.async_block_till_done()
    assert sent.pop().data["title"] == "RoomMate"

    async def smoke(state):
        hass.states.async_set("binary_sensor.roeg", state, STATES["binary_sensor.roeg"][1])
        await hass.async_block_till_done()

    await smoke("on")
    assert sent[-1].data["title"] == "Advarsel: røg · Stue"
    assert sent[-1].data["data"]["priority"] == "high"
    await smoke("unavailable")  # en død føler betyder ikke, at faren er ovre
    assert len(sent) == 1
    await smoke("on")
    assert len(sent) == 2
    await smoke("off")
    assert sent[-1].data["title"] == "Røg · Stue er væk igen"
    await _call(home.ws, 4, "alerts", settings={"phones": phones, "danger": False})
    await smoke("on")
    assert len(sent) == 3


async def test_a_sensor_taken_off_the_drawing_is_quiet(hass, home):
    sent = async_mock_service(hass, "notify", "mobile_app_min")
    guard, smoke = home.runtime_data.guard, STATES["binary_sensor.roeg"][1]
    await guard.change({"phones": ["mobile_app_min"]})
    assert guard._watched == {"binary_sensor.roeg"}

    # Væk et øjeblik, fx mens dens integration starter forfra: den følges stadig
    hass.states.async_remove("binary_sensor.roeg")
    guard.watch()
    hass.states.async_set("binary_sensor.roeg", "on", smoke)
    await hass.async_block_till_done()
    assert len(sent) == 1

    new = plan()
    new["floors"][0]["items"] = [i for i in new["floors"][0]["items"] if i["id"] != "i5"]
    assert (await _call(home.ws, 3, "save", home="main", plan=new))[0]["success"]
    assert guard._watched == set()
    hass.states.async_set("binary_sensor.roeg", "off", smoke)
    await hass.async_block_till_done()
    assert len(sent) == 1


async def test_a_door_left_open_is_told_once(hass, home, freezer: FrozenDateTimeFactory):
    guard = home.runtime_data.guard
    sent = async_mock_service(hass, "notify", "mobile_app_min")
    await guard.change({"phones": ["mobile_app_min"]})
    await later(hass, freezer, minutes=14)
    assert not sent
    await later(hass, freezer, minutes=30)
    assert len(sent) == 1 and "Terrassedør har stået åben i 15" in sent[0].data["title"]
    door = STATES["binary_sensor.dor"][1]
    hass.states.async_set("binary_sensor.dor", "off", door)
    await later(hass, freezer, minutes=1)
    assert sent[-1].data["message"] == "clear_notification"
    hass.states.async_set("binary_sensor.dor", "on", door)
    home.runtime_data.homes.save("main", plan(openMin=0))
    await later(hass, freezer, minutes=30)
    assert len(sent) == 2


async def test_the_check_at_bedtime(hass, home, freezer: FrozenDateTimeFactory):
    guard = home.runtime_data.guard
    sent = async_mock_service(hass, "notify", "mobile_app_min")
    locks = async_mock_service(hass, "lock", "lock")
    async_mock_service(hass, "light", "turn_off")
    async_mock_service(hass, "switch", "turn_off")
    async_mock_service(hass, "media_player", "turn_off")
    at = (dt_util.now() + timedelta(minutes=5)).strftime("%H:%M")
    settings = {"phones": ["mobile_app_min"], "open": False, "night": at}
    await guard.change(settings)
    hass.states.async_set("person.a", "not_home")
    await later(hass, freezer, minutes=8)
    assert not sent  # ingen hjemme
    hass.states.async_set("person.a", "home")
    settings["night"] = (dt_util.now() + timedelta(minutes=3)).strftime("%H:%M")
    await guard.change(settings)
    await later(hass, freezer, minutes=8)
    assert len(sent) == 1
    assert sent[0].data["message"].split("\n") == [
        "Terrassedør er åben",
        "Hoveddøren er ikke låst",
        "2 lamper er tændt",
        "tv er tændt",
    ]
    action = sent[0].data["data"]["actions"][0]
    assert action == {"action": SHUT, "title": "Sluk og lås"}
    hass.bus.async_fire("mobile_app_notification_action", {"action": "NOGET_ANDET"})
    await hass.async_block_till_done()
    assert not locks
    hass.bus.async_fire("mobile_app_notification_action", {"action": SHUT})
    await hass.async_block_till_done()
    assert len(locks) == 1


def test_only_good_settings_are_kept():
    assert clean(None)["phones"] == [] and clean({"night": "25:00"})["night"] == ""
    assert clean({"night": "22:30\n"})["night"] == ""
    assert clean({"phones": "mobile_app_x"})["phones"] == []


THINGS = [
    {"id": "h1", "name": "Boremaskine", "room": "r2", "at": "i9", "spot": "Reol", "note": "øverst"},
    {"id": "h2", "name": "Julepynt", "room": "væk"},
]


async def test_find_a_thing(hass, home):
    await _call(home.ws, 3, "save", home="main", plan=plan(things=THINGS))
    ask = {"blocking": True, "return_response": True}

    async def find(name):
        return await hass.services.async_call("roommate", "find_thing", {"name": name}, **ask)

    assert await find("boremaskinen") == {
        "name": "Boremaskine",
        "place": "Reol, øverst",
        "room": "Soveværelse",
    }
    assert await find("hammer") == {"name": None}
    voice = home.runtime_data.voice
    assert voice.answer("boremaskinen?") == "Boremaskine: Reol, øverst, Soveværelse."
    assert voice.answer("julepynten") == voice.answer("") == "Det ved jeg ikke."
    assert _match("ur", "gulvur") == 0 and _match("skruer", "skrue") == 2


async def test_ask_assist(hass):
    hass.config.language = "da"
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "conversation", {})
    entry = await _setup(hass)
    entry.runtime_data.homes.save("main", plan(things=THINGS))
    await hass.async_start()
    await hass.async_block_till_done()
    result = await hass.services.async_call(
        "conversation",
        "process",
        {"text": "Hvor ligger boremaskinen?", "language": "da"},
        blocking=True,
        return_response=True,
    )
    speech = result["response"]["speech"]["plain"]["speech"]
    assert speech == "Boremaskine: Reol, øverst, Soveværelse."


async def test_hidden_entities_are_left_alone(hass, home):
    registry = er.async_get(hass)
    entry = registry.async_get_or_create("light", "x", "1", suggested_object_id="skjult")
    hass.states.async_set(entry.entity_id, "on")
    data = plan()
    data["floors"][0]["items"].append(
        {"id": "i8", "kind": "lamp", "x": 1, "y": 1, "entity": entry.entity_id}
    )
    await _call(home.ws, 3, "save", home="main", plan=data)
    assert entry.entity_id in home.runtime_data.house.left()["lights"]
    registry.async_update_entity(entry.entity_id, hidden_by=er.RegistryEntryHider.USER)
    assert entry.entity_id not in home.runtime_data.house.left()["lights"]


def test_shapes_and_things_are_checked():
    def room(cut):
        data = plan()
        data["floors"][0]["rooms"][0]["cut"] = cut
        return data

    check_plan(room({"at": "ne", "w": 2, "d": 1.5, "slant": True}))
    for cut in ("x", {"at": "n", "w": 1, "d": 1}, {"at": "ne", "w": 0, "d": 1}, {"at": "ne"}):
        with pytest.raises(PlanError):
            check_plan(room(cut))
    check_plan(plan(things=THINGS))
    for things in ("x", [1], [{"id": "a", "name": ""}], [{"id": "a", "name": "b", "note": 4}]):
        with pytest.raises(PlanError):
            check_plan(plan(things=things))
