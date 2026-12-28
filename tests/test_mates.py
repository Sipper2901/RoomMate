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
