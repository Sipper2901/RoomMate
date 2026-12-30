"""Feriehjem: planen for ugen og kontakten i Home Assistant."""

from datetime import datetime, timedelta
from unittest.mock import patch

import pytest
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import async_fire_time_changed, async_mock_service
from pytest_homeassistant_custom_component.components.recorder.common import (
    async_wait_recording_done,
)
from test_integration import _setup

from custom_components.roommate import week

NOW = datetime(2026, 12, 23, 12, 0, 0)  # en onsdag


def test_only_changes_count():
    rows = [
        (NOW, "off", None),
        (NOW + timedelta(minutes=1), "on", 120),
        (NOW + timedelta(minutes=2), "on", 200),
        (NOW + timedelta(minutes=3), "unavailable", None),
        (NOW + timedelta(minutes=4), "on", 200),
        (NOW + timedelta(minutes=5), "off", None),
    ]
    at = 2 * week.DAY + 12 * 3600
    assert week.changes(rows) == [
        {"t": at + 60, "on": True, "b": 120},
        {"t": at + 300, "on": False},
    ]


def test_short_history_is_repeated():
    event = {"t": week.second(NOW) - 3600, "on": True, "e": "light.a"}
    assert week.fill([event], NOW, NOW - timedelta(hours=20)) == []
    assert len(week.fill([event], NOW, NOW - timedelta(days=1, hours=2))) == 7
    assert len(week.fill([event], NOW, NOW - timedelta(days=3))) == 3
    assert len(week.fill([event], NOW, NOW - timedelta(days=8))) == 1


def test_every_event_happens_once():
    events = [
        {"t": t, "on": bool(i % 2), "e": f"light.l{i}"}
        for i, t in enumerate(range(60, week.WEEK, 7013))
    ]
    start = datetime(2026, 12, 21, 0, 0, 0)
    seen, last = [], start
    for step in range(1, 7 * 24 * 60 + 1):
        now = start + timedelta(minutes=step)
        seen += [e["e"] for e in week.due(events, last, now)]
        last = now
    assert sorted(seen) == sorted(e["e"] for e in events)
    assert week.due(events, start, start + timedelta(hours=5)) == []
    assert week.upcoming([], start) is None
    at = [week.upcoming(events, start.replace(microsecond=m)) for m in (1, 900_000)]
    assert at[0] == at[1]


def test_on_and_off_never_swap():
    on, off = {"t": 100, "on": True, "e": "light.a"}, {"t": 130, "on": False, "e": "light.a"}
    assert week.shift(on) == week.shift(off)
    day = datetime(2026, 12, 21, 1, 0, 0)
    assert week.due([on, off], day - timedelta(minutes=59), day)[-1:] in ([], [off])


def test_an_ordinary_evening():
    groups = {"cosy": ["light.a", "switch.b", "light.c"], "bath": ["light.d"], "bed": ["light.e"]}
    for dusk in (0, 16 * 3600, 23 * 3600):  # også hvor solen går ned midt om natten
        events = week.typical(groups, dusk)
        assert {e["e"] for e in events} >= {"light.a", "switch.b", "light.d", "light.e"}
        for lamp in {e["e"] for e in events}:
            mine = [e for e in events if e["e"] == lamp]
            assert [e["on"] for e in mine] == [True, False] * (len(mine) // 2)
            assert all(15 * 3600 < e["t"] % week.DAY < week.DAY - week.SHIFT for e in mine)
    assert week.typical({"cosy": [], "bath": [], "bed": []}, 0) == []


async def test_lamps_on_a_plug_are_played_too(hass, freezer):
    freezer.move_to("2026-12-23 18:00:00+00:00")
    entry = await _setup(hass)
    mate = entry.runtime_data
    for key in ("light.stue", "switch.lampe"):
        hass.states.async_set(key, "off")
    items = [
        {"id": str(n), "kind": "lamp", "x": 1, "y": 1, "entity": key}
        for n, key in enumerate(("light.stue", "switch.lampe", "switch.borte"))
    ]
    room = {"id": "r", "name": "Stue", "kind": "living", "x": 0, "y": 0, "w": 3, "d": 3}
    floor = {"id": "f", "name": "1", "rooms": [room], "openings": [], "items": items}
    mate.homes.homes[0]["plan"] = {"v": 1, "floors": [floor]}
    assert mate.house.lamps(("living",)) == ["light.stue", "switch.lampe"]
    assert mate.house.lamps(("bed",)) == []
    await mate.away.turn_on()
    assert {e["e"] for e in mate.away.events} == {"light.stue", "switch.lampe"}
    light = async_mock_service(hass, "light", "turn_off")
    plug = async_mock_service(hass, "switch", "turn_off")
    mate.away.lit = {"light.stue", "switch.lampe"}
    await mate.away.turn_off()
    await hass.async_block_till_done()
    assert light[0].data["entity_id"] == ["light.stue"]
    assert plug[0].data["entity_id"] == ["switch.lampe"]


async def test_reads_real_history(recorder_mock, hass, freezer):
    entry = await _setup(hass)
    away = entry.runtime_data.away
    freezer.move_to("2026-12-20 08:00:00+00:00")
    for hours, state in ((0, "off"), (9, "on"), (5, "off"), (19, "on"), (5, "off"), (3, None)):
        freezer.tick(timedelta(hours=hours))
        if state:
            hass.states.async_set("light.stue", state, {"brightness": 77} if state == "on" else {})
        await async_wait_recording_done(hass)
    events = await away._read(["light.stue"])
    assert len(events) >= 8
    assert {e["b"] for e in events if e["on"]} == {77}
    assert {(e["t"] % week.DAY) // 3600 for e in events if e["on"]} == {
        dt_util.as_local(datetime(2026, 12, 20, 17, tzinfo=dt_util.UTC)).hour
    }


async def test_switch(hass, freezer):
    freezer.move_to("2026-12-23 18:00:00+00:00")
    hass.states.async_set("light.stue", "off")
    hass.states.async_set("person.ida", "home")
    entry = await _setup(hass)
    room_mate = entry.runtime_data
    switch = "switch.roommate_vacation_lights"
    assert hass.states.get(switch).state == "off"
    calls_on = async_mock_service(hass, "light", "turn_on")
    calls_off = async_mock_service(hass, "light", "turn_off")

    async def press(service):
        await hass.services.async_call("switch", service, {"entity_id": switch}, blocking=True)

    with pytest.raises(HomeAssistantError):  # ingen lamper i huset
        await press("turn_on")
    lamp = {"id": "i", "kind": "lamp", "x": 1, "y": 1, "entity": "light.stue"}
    floor = {"id": "f", "name": "1", "rooms": [], "openings": [], "items": [lamp]}
    room_mate.homes.homes[0]["plan"] = {"v": 1, "floors": [floor]}
    await press("turn_on")  # ingen historik, så det bliver en almindelig aften
    assert hass.states.get(switch).attributes["typical"]
    assert hass.states.get(switch).attributes["next"]
    await press("turn_off")

    now = dt_util.now()
    event = {"t": week.second(now) + 600, "on": True, "b": 90, "e": "light.stue"}
    with patch.object(room_mate.away, "_read", return_value=[event]):
        await press("turn_on")
    state = hass.states.get(switch)
    assert state.state == "on" and state.attributes["status"] == "waiting"

    async def wait(minutes):
        for _ in range(minutes * 2):
            freezer.tick(30)
            async_fire_time_changed(hass)
            await hass.async_block_till_done()

    hass.states.async_set("person.ida", "not_home")
    await wait(20)
    assert len(calls_on) == 1 and calls_on[0].data["brightness"] == 90
    assert hass.states.get(switch).attributes["status"] == "running"
    # stadig tændt efter en genstart af integrationen
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(switch).state == "on"
    await press("turn_off")
    assert calls_off[0].data["entity_id"] == ["light.stue"]
    assert hass.states.get(switch).state == "off"
