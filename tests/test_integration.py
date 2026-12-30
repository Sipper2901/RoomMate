"""Kører mod en rigtig Home Assistant i testmiljøet."""

import math

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.roommate.const import ADDRESS_URL, BBR_URL, OVERPASS_URL
from custom_components.roommate.plan import PlanError, check_plan

ROOM = {"id": "r1", "name": "Stue", "x": 0, "y": 0, "w": 4, "d": 5}
PLAN = {"v": 1, "floors": [{"id": "f", "name": "1", "rooms": [ROOM], "openings": [], "items": []}]}


async def _setup(hass, entry=None):
    assert await async_setup_component(hass, "http", {})
    entry = entry or MockConfigEntry(domain="roommate", data={})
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


async def _call(ws, id_, command, **data):
    """Send en kommando, og returnér svaret og den seneste besked om husene."""
    await ws.send_json({"id": id_, "type": f"roommate/homes/{command}", **data})
    pushed = None
    while True:
        msg = await ws.receive_json()
        if msg["type"] == "event":
            pushed = msg["event"]
        elif msg["id"] == id_:
            return msg, pushed


async def _open(hass, hass_ws_client):
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "roommate/homes/subscribe"})
    assert (await ws.receive_json())["success"]
    return ws, (await ws.receive_json())["event"]


async def test_save_pushes_and_persists(hass, hass_ws_client, hass_storage):
    await _setup(hass)
    ws, first = await _open(hass, hass_ws_client)
    assert [h["id"] for h in first["homes"]] == ["main"]
    msg, pushed = await _call(ws, 2, "save", home="main", plan=PLAN)
    assert msg["success"] and pushed["homes"][0]["plan"] == PLAN
    assert hass_storage["roommate.plan"]["data"]["homes"][0]["plan"] == PLAN


async def test_plan_from_first_version_is_kept(hass, hass_ws_client, hass_storage):
    hass_storage["roommate.plan"] = {"version": 1, "key": "roommate.plan", "data": PLAN}
    await _setup(hass)
    _, first = await _open(hass, hass_ws_client)
    assert first["homes"][0]["plan"] == PLAN


async def test_more_homes_and_sidebar(hass, hass_ws_client):
    entry = await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    msg, pushed = await _call(ws, 2, "create", name="  Sommerhus ")
    new = msg["result"]["home"]
    assert [h["name"] for h in pushed["homes"]] == ["RoomMate", "Sommerhus"]
    path = f"roommate-{new}"
    await _call(ws, 3, "update", home=new, sidebar=True)
    assert hass.data["frontend_panels"][path].sidebar_title == "Sommerhus"
    await _call(ws, 4, "update", home=new, name="Hytte")
    assert hass.data["frontend_panels"][path].sidebar_title == "Hytte"
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert path in hass.data["frontend_panels"]
    await _call(ws, 5, "delete", home=new)
    assert path not in hass.data["frontend_panels"] and "roommate" in hass.data["frontend_panels"]
    assert not (await _call(ws, 6, "create", name="  "))[0]["success"]


async def test_start_over_delete_and_restore(hass, hass_ws_client):
    await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    empty = {"v": 1, "floors": []}
    await _call(ws, 2, "save", home="main", plan=PLAN)
    _, pushed = await _call(ws, 3, "save", home="main", plan=empty, backup=True)
    assert pushed["homes"][0]["previous"] and pushed["homes"][0]["plan"] == empty
    _, pushed = await _call(ws, 4, "restore", home="main")
    assert pushed["homes"][0]["plan"] == PLAN and not pushed["homes"][0]["previous"]
    await _call(ws, 5, "create", name="To", plan=PLAN)
    _, pushed = await _call(ws, 6, "reset")
    assert len(pushed["homes"]) == 1 and pushed["homes"][0]["plan"]["floors"] == []
    assert pushed["trash"] == ["RoomMate", "To"]
    _, pushed = await _call(ws, 7, "undelete")
    assert [h["name"] for h in pushed["homes"]] == ["RoomMate", "To"] and pushed["trash"] == []
    assert pushed["homes"][1]["plan"] == PLAN


async def test_bad_plan_is_refused(hass, hass_ws_client):
    entry = await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    wrong = [{**PLAN["floors"][0], "rooms": [{**ROOM, "w": "4"}]}]
    for i, floors in enumerate(["x", [{"name": "a"}], wrong], 2):
        msg, _ = await _call(ws, i, "save", home="main", plan={"v": 1, "floors": floors})
        assert not msg["success"]
    assert not (await _call(ws, 9, "save", home="nope", plan=PLAN))[0]["success"]
    assert entry.runtime_data.homes.homes[0]["plan"]["floors"] == []


async def test_only_admins_change(hass, hass_ws_client, hass_read_only_access_token):
    await _setup(hass)
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    calls = {
        "save": {"home": "main", "plan": PLAN},
        "create": {"name": "x"},
        "update": {"home": "main", "name": "x"},
        "delete": {"home": "main"},
        "restore": {"home": "main"},
        "reset": {},
        "undelete": {},
        "get": {"home": "main"},
        "site": {},
        "address": {"text": "Prøvevej 1"},
    }
    for i, (name, data) in enumerate(calls.items(), 1):
        assert (await _call(ws, i, name, **data))[0]["error"]["code"] == "unauthorized"


async def test_photo_only_for_admins_who_edit(hass, hass_ws_client):
    await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    photo = {"src": "data:image/jpeg;base64,AAAA", "x": 0, "y": 0, "w": 10, "ratio": 0.7}
    plan = {**PLAN, "floors": [{**PLAN["floors"][0], "photo": photo}]}
    _, pushed = await _call(ws, 2, "save", home="main", plan=plan)
    assert pushed["homes"][0]["plan"]["floors"][0]["photo"]["src"] == "#kept"
    msg, _ = await _call(ws, 3, "get", home="main")
    assert msg["result"]["plan"] == plan
    # henvisningen må aldrig kunne gemmes oven i det rigtige foto
    msg, _ = await _call(ws, 4, "save", home="main", plan=pushed["homes"][0]["plan"])
    assert not msg["success"]


async def test_two_people_editing(hass, hass_ws_client):
    await _setup(hass)
    ws, first = await _open(hass, hass_ws_client)
    rev = first["homes"][0]["rev"]
    assert (await _call(ws, 2, "save", home="main", plan=PLAN, rev=rev))[0]["success"]
    msg, _ = await _call(ws, 3, "save", home="main", plan=PLAN, rev=rev)
    assert msg["error"]["code"] == "conflict"


async def test_card_opened_before_ready(hass, hass_ws_client):
    entry = await _setup(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "roommate/homes/subscribe"})
    assert (await ws.receive_json())["success"]
    assert await hass.config_entries.async_setup(entry.entry_id)
    assert (await ws.receive_json())["event"]["homes"][0]["id"] == "main"


def _way(points, **tags):
    lat, lon = 55.0, 10.0
    geometry = [{"lat": lat + n / 111320, "lon": lon + e / (111320 * 0.573576)} for e, n in points]
    return {
        "type": "way",
        "geometry": [*geometry, geometry[0]],
        "tags": {"building": "yes", **tags},
    }


async def test_building_lookup(hass, hass_ws_client, aioclient_mock):
    # 10 x 6 meter, drejet 30 grader med uret, og en nabobygning
    angle = math.radians(30)
    turn = [
        (x * math.cos(angle) + y * math.sin(angle), -x * math.sin(angle) + y * math.cos(angle))
        for x, y in ((-5, -3), (5, -3), (5, 3), (-5, 3))
    ]
    near = [(20, 0), (24, 0), (24, 5), (20, 5)]
    house = _way(turn, **{"building:levels": "2", "start_date": "1978-05"})
    data = {"elements": [_way(near), house, {"type": "way"}, {"type": "node"}]}
    aioclient_mock.post(OVERPASS_URL, json=data)
    await _setup(hass)
    hass.states.async_set("zone.hytte", "0", {"latitude": 55.0, "longitude": 10.0})
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 2, "site", zone="zone.hytte")
    first, second = msg["result"]["buildings"]
    assert (first["w"], first["d"], first["up"]) == (10.0, 6.0, 30)
    assert (first["levels"], first["year"], first["dist"], first["area"]) == (2, "1978", 0, 60)
    assert second["dist"] == 20
    await _call(ws, 3, "site", zone="zone.hytte")
    assert aioclient_mock.call_count == 1  # samme opslag hentes ikke igen
    assert "RoomMate/" in aioclient_mock.mock_calls[0][3]["User-Agent"]
    site = {k: first[k] for k in ("w", "d", "poly")}
    plan = {**PLAN, "site": site, "north": first["up"]}
    assert (await _call(ws, 4, "save", home="main", plan=plan))[0]["success"]


async def test_building_lookup_fails_nicely(hass, hass_ws_client, aioclient_mock):
    aioclient_mock.post(OVERPASS_URL, status=504)
    await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    assert not (await _call(ws, 2, "site"))[0]["success"]


def test_odd_plans_are_refused():
    floor = PLAN["floors"][0]
    item = {"id": "i", "kind": "sofa", "x": 1, "y": 1}
    door = {"id": "o", "type": "door", "dir": "h", "x": 1, "y": 0, "w": 1}
    assert check_plan({"v": 1, "floors": [{**floor, "items": [item], "openings": [door]}]})
    for bad in (
        {"items": [{**item, "rot": "90"}]},
        {"items": [{**item, "w": 0}]},
        {"items": [{**item, "kind": 3}]},
        {"openings": [{**door, "dir": "x"}]},
        {"openings": [{**door, "x": float("nan")}]},
        {"photo": {"src": "https://example.com/a.jpg", "x": 0, "y": 0, "w": 1, "ratio": 1}},
    ):
        with pytest.raises(PlanError):
            check_plan({"v": 1, "floors": [{**floor, **bad}]})


NUMBER = "0a3f5090-48fe-32b8-e044-0003ba298018"


def _address_mocks(aioclient_mock):
    aioclient_mock.get(
        f"{ADDRESS_URL}/soeg",
        json={
            "status": "ok",
            "fund": [
                {"type": "husnummer", "id": NUMBER, "titel": "Prøvevej 1, 1000 By"},
                {"type": "navngivenvejpostnummer", "titel": "Prøvevej, 1000 By"},
                {"type": "husnummer", "id": "../x", "titel": "Mærkeligt id"},
                "skrald",
            ],
        },
    )
    spot = {"x": 724000.0, "y": 6175000.0}
    found = {"status": "ok", "husnummer": {"adgangspunkt": {"koordinater": spot}}}
    aioclient_mock.get(f"{ADDRESS_URL}/{NUMBER}", json=found)
    aioclient_mock.post(OVERPASS_URL, json={"elements": []})


async def test_address_and_bbr(hass, hass_ws_client, aioclient_mock):
    _address_mocks(aioclient_mock)
    shed = {"status": "6", "byg021BygningensAnvendelse": "910", "byg038SamletBygningsareal": 400}
    gone = {"status": "10", "byg021BygningensAnvendelse": "120", "byg038SamletBygningsareal": 900}
    home = {
        "status": "6",
        "byg021BygningensAnvendelse": "130",
        "byg026Opfoerelsesaar": 1978,
        "byg038SamletBygningsareal": 150,
        "byg039BygningensSamledeBoligAreal": 142,
        "byg054AntalEtager": 2,
    }
    nodes = {"data": {"BBR_Bygning": {"nodes": [shed, gone, home]}}}
    aioclient_mock.post(BBR_URL, json=nodes)
    entry = await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 2, "address", text="Prøvevej 1")
    assert [a["id"] for a in msg["result"]["addresses"]] == [NUMBER, None, None]
    msg, _ = await _call(ws, 3, "site", address=NUMBER)
    assert msg["result"] == {"bbr": None, "bbr_error": None, "buildings": []}
    assert "55.669" in str(aioclient_mock.mock_calls[-1][2])

    # nøglen sættes ind under Konfigurer
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    done = await hass.config_entries.options.async_configure(
        flow["flow_id"], {"bbr_key": " hemmelig "}
    )
    assert done["data"] == {"bbr_key": "hemmelig"}
    msg, _ = await _call(ws, 4, "site", address=NUMBER)
    assert msg["result"]["bbr"]["year"] == 1978 and msg["result"]["bbr"]["living"] == 142
    assert "hemmelig" not in str(msg)
    assert not (await _call(ws, 5, "site", address="../../x"))[0]["success"]


async def test_bbr_key_refused_keeps_buildings(hass, hass_ws_client, aioclient_mock, caplog):
    _address_mocks(aioclient_mock)
    aioclient_mock.post(BBR_URL, status=401)
    entry = await _setup(hass)
    hass.config_entries.async_update_entry(entry, options={"bbr_key": "hemmelig"})
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 2, "site", address=NUMBER)
    assert msg["result"]["bbr_error"] == "key" and msg["result"]["buildings"] == []
    assert "hemmelig" not in caplog.text


def test_buttons_must_be_scenes_or_scripts():
    good = {"v": 1, "floors": [], "buttons": ["script.godnat", "scene.film"], "openMin": 10}
    assert check_plan(good)
    for buttons in (["lock.dør"], ["script.a"] * 13, "script.a", [3]):
        with pytest.raises(PlanError):
            check_plan({**good, "buttons": buttons})


def test_open_warning_can_wait_a_whole_day():
    """Feltet på siden går til 1440 minutter, så det skal kunne gemmes."""
    good = {"v": 1, "floors": [], "openMin": 1440}
    assert check_plan(good)
    for bad in (1441, -1441, "15", True, None):
        with pytest.raises(PlanError):
            check_plan({**good, "openMin": bad})
