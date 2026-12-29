"""Det, de andre Mate-apps har til i dag, når frem til huset."""

from datetime import timedelta

from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import async_fire_time_changed
from test_integration import _setup

from custom_components.roommate import mates


async def test_overblik(hass, hass_ws_client):
    await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "roommate/mates/subscribe"})
    assert (await client.receive_json())["success"]
    assert (await client.receive_json())["event"] == {"rows": []}  # ingen andre apps er her

    def broken():
        raise RuntimeError("nej")

    mates.join(hass, "wattmate", "WattMate", "/wattmate", today=broken)
    rows = [{"id": 1, "text": "Filter", "devices": ["d"]}, {"id": 2}]
    leave = mates.join(hass, "fixmate", "FixMate", "/fixmate", today=lambda: rows)
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=2))
    assert (await client.receive_json())["event"]["rows"] == [
        {"id": "fixmate:1", "text": "Filter", "devices": ["d"], "app": "fixmate"}
    ]
    leave()
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(seconds=4))
    assert (await client.receive_json())["event"] == {"rows": []}


async def test_melder_sig_til_og_fra(hass):
    entry = await _setup(hass)
    assert "roommate" in mates.apps(hass, "")
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert "roommate" not in mates.apps(hass, "")


async def test_soeg_og_fortryd(hass, hass_ws_client):
    entry = await _setup(hass)
    mate, client = entry.runtime_data, await hass_ws_client(hass)
    square = [[0, 0], [4, 0], [4, 4], [0, 4]]
    room = {"id": "r1", "name": "Stue", "points": square}
    plan = mate.homes.get("main")["plan"]
    plan["floors"] = [{"id": "f", "name": "1", "rooms": [room], "openings": [], "items": []}]
    plan["things"] = [{"id": "t", "name": "Boremaskine", "room": "r1", "spot": "Skabet"}]
    rows = mates.ask(hass, "find")["roommate"]
    assert [(r["text"], r["note"]) for r in rows] == [
        ("Stue", "RoomMate"),
        ("Boremaskine", "Stue, Skabet"),
    ]
    await client.send_json_auto_id({"type": "roommate/homes/delete", "home": "main"})
    key = (await client.receive_json())["result"]["undo"]
    assert mates.ask(hass, "find")["roommate"] == []
    assert not await mate.undo("forkert") and not await mate.undo("")
    assert await mate.undo(key) and not await mate.undo(key)
    assert mates.ask(hass, "find")["roommate"] == rows
    # Et tomt hus kan ikke hentes tilbage, og så er der heller ikke noget at fortryde
    await client.send_json_auto_id({"type": "roommate/homes/create", "name": "Sommerhus"})
    new = (await client.receive_json())["result"]["home"]
    await client.send_json_auto_id({"type": "roommate/homes/delete", "home": new})
    assert "undo" not in (await client.receive_json())["result"]
