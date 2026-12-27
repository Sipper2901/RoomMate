"""Kører mod en rigtig Home Assistant i testmiljøet."""

from homeassistant.config_entries import ConfigEntryState
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

ROOM = {"id": "r1", "name": "Stue", "x": 0, "y": 0, "w": 4, "d": 5}
PLAN = {"v": 1, "floors": [{"id": "f", "name": "1", "rooms": [ROOM], "openings": [], "items": []}]}


async def _setup(hass):
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain="roommate", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_flow(hass):
    result = await hass.config_entries.flow.async_init("roommate", context={"source": "user"})
    assert result["type"] is FlowResultType.FORM


async def test_files_panel_and_reload(hass, hass_client):
    entry = await _setup(hass)
    assert "roommate" in hass.data["frontend_panels"]
    client = await hass_client()
    for name in ("roommate-card.js", "roommate-3d.js"):
        assert (await client.get(f"/roommate_static/{name}")).status == 200
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert entry.state is ConfigEntryState.LOADED
    assert await hass.config_entries.async_unload(entry.entry_id)
    assert "roommate" not in hass.data["frontend_panels"]


async def test_save_pushes_and_persists(hass, hass_ws_client, hass_storage):
    await _setup(hass)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "roommate/plan/subscribe"})
    assert (await ws.receive_json())["success"]
    assert (await ws.receive_json())["event"]["plan"]["floors"] == []
    await ws.send_json({"id": 2, "type": "roommate/plan/save", "plan": PLAN})
    got = [await ws.receive_json(), await ws.receive_json()]
    assert any(m.get("success") for m in got)
    assert any(m.get("event", {}).get("plan") == PLAN for m in got)
    assert hass_storage["roommate.plan"]["data"] == PLAN


async def test_bad_plan_is_refused(hass, hass_ws_client):
    entry = await _setup(hass)
    ws = await hass_ws_client(hass)
    for i, floors in enumerate(
        ["x", [{"name": "a"}], [{**PLAN["floors"][0], "rooms": [{**ROOM, "w": "4"}]}]], 1
    ):
        await ws.send_json(
            {"id": i, "type": "roommate/plan/save", "plan": {"v": 1, "floors": floors}}
        )
        assert not (await ws.receive_json())["success"]
    assert entry.runtime_data.plan["floors"] == []


async def test_only_admins_save(hass, hass_ws_client, hass_read_only_access_token):
    await _setup(hass)
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    await ws.send_json({"id": 1, "type": "roommate/plan/save", "plan": PLAN})
    assert (await ws.receive_json())["error"]["code"] == "unauthorized"
