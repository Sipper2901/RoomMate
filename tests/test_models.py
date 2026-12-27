"""3D-modeller: søgning, hentning, upload og filerne. Bibliotekerne er efterlignet."""

import json
import struct

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from test_integration import _call, _open, _setup

from custom_components.roommate import library
from custom_components.roommate.library import ModelError
from custom_components.roommate.plan import PlanError, check_plan

DOC = {
    "asset": {"version": "2.0"},
    "buffers": [{"uri": "a.bin", "byteLength": 6}],
    "bufferViews": [{"buffer": 0, "byteOffset": 2, "byteLength": 4}],
    "images": [{"uri": "tex/wood%201.jpg"}],
}
FILES = {"a.bin": b"abcdef", "tex/wood 1.jpg": b"\xff\xd8jpeg"}
GLB = library.pack(json.dumps(DOC).encode(), FILES)
DL = "https://dl.polyhaven.org/file"
ASSETS = {
    "wooden_shelf": {"name": "Wooden Shelf", "authors": {"Ann": "All"}, "tags": ["bookcase"]},
    "old_sofa": {"name": "Old Sofa", "authors": {"Bo": "All"}, "categories": ["seating"]},
}
SF = {
    "uid": "abc123",
    "name": "Sofa <b>",
    "user": {"displayName": "Cy"},
    "license": {"label": "CC Attribution"},
    "faceCount": 900,
    "thumbnails": {"images": [{"url": "https://media.sketchfab.com/a.jpg", "width": 256}]},
}


def test_pack_gives_a_whole_file():
    assert library.check_glb(GLB) == GLB
    assert struct.unpack_from("<I", GLB, 8)[0] == len(GLB)
    length = struct.unpack_from("<I", GLB, 12)[0]
    doc, blob = json.loads(GLB[20 : 20 + length]), GLB[28 + length :]
    for view, want in zip(doc["bufferViews"], (b"cdef", b"\xff\xd8jpeg"), strict=True):
        assert blob[view["byteOffset"] :][: view["byteLength"]] == want
    assert "uri" not in doc["images"][0]


@pytest.mark.parametrize(
    "data",
    [
        b"",
        b"<html>nej</html>" * 9,
        GLB[:40],
        GLB.replace(b'"asset"', b'"uri_x"')[:12] + b"\xff" * 40,
    ],
)
def test_bad_files_are_refused(data):
    with pytest.raises(ModelError):
        library.check_glb(data)


def test_a_file_must_not_point_elsewhere():
    doc = json.dumps({"images": [{"uri": "https://example.org/x.png"}]}).encode()
    doc += b" " * (-len(doc) % 4)
    data = struct.pack("<4sIII4s", b"glTF", 2, 20 + len(doc), len(doc), b"JSON") + doc
    with pytest.raises(ModelError, match="other files"):
        library.check_glb(data)


def test_polyhaven_only_from_its_own_server():
    part = {"url": "https://evil.example/x.gltf", "size": 1, "include": {}}
    with pytest.raises(ModelError, match="address"):
        library.polyhaven_files({"gltf": {"1k": {"gltf": part}}})


def test_plan_with_models_and_cameras():
    item = {"id": "t", "kind": "camera", "x": 1, "y": 1, "rot": 37, "fov": 110, "range": 8.5}
    plan = {"v": 1, "floors": [{"id": "f", "name": "1", "rooms": [], "openings": []}]}
    good = {**item, "planned": True, "c": "#aabbcc", "model": "ph-old_sofa", "z": 0}
    check_plan({**plan, "floors": [{**plan["floors"][0], "items": [good]}]})
    for bad in ({"fov": 0}, {"planned": 1}, {"c": "red"}, {"model": "../../secrets"}, {"z": "1"}):
        with pytest.raises(PlanError):
            check_plan({**plan, "floors": [{**plan["floors"][0], "items": [{**item, **bad}]}]})


def _mocks(mock):
    mock.get("https://api.polyhaven.com/assets", json=ASSETS)
    include = {k.replace(" ", " "): {"url": f"{DL}/{i}", "size": 9} for i, k in enumerate(FILES)}
    main = {"url": f"{DL}/s.gltf", "size": 9, "include": include}
    mock.get(
        "https://api.polyhaven.com/files/old_sofa",
        json={"gltf": {"4k": {"gltf": main}, "1k": {"gltf": main}}},
    )
    mock.get(f"{DL}/s.gltf", content=json.dumps(DOC).encode())
    for i, data in enumerate(FILES.values()):
        mock.get(f"{DL}/{i}", content=data)
    mock.get("https://api.sketchfab.com/v3/search", json={"results": [SF]})


async def test_search_fetch_and_delete(hass, hass_ws_client, hass_client, aioclient_mock, tmp_path):
    hass.config.config_dir = str(tmp_path)
    _mocks(aioclient_mock)
    await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 2, "models", do="search", text="sofa")
    found = msg["result"]
    assert [m["id"] for m in found["results"]] == ["ph-old_sofa", "sf-abc123"]
    assert found["results"][1]["license"] == "CC BY"
    assert found["keys"] == {"Sketchfab": False, "Poly Pizza": False}
    assert found["errors"] == {}
    assert "RoomMate/" in aioclient_mock.mock_calls[0][3]["User-Agent"]

    msg, _ = await _call(ws, 3, "models", do="fetch", model="ph-old_sofa")
    assert msg["result"]["model"]["author"] == "Bo"
    calls = aioclient_mock.call_count
    msg, _ = await _call(ws, 4, "models", do="fetch", model="ph-old_sofa")
    assert msg["success"] and aioclient_mock.call_count == calls  # hentes ikke igen

    client = await hass_client()
    answer = await client.get("/api/roommate/model/ph-old_sofa")
    assert answer.status == 200 and await answer.read() == GLB
    for wrong in ("ph-nope", "..%2F..%2Fsecrets", "xx-1"):
        assert (await client.get(f"/api/roommate/model/{wrong}")).status in (400, 404)

    msg, _ = await _call(ws, 5, "models", do="fetch", model="sf-abc123")
    assert msg["error"]["message"] == "key"
    msg, _ = await _call(ws, 6, "models", do="delete", model="ph-old_sofa")
    assert msg["result"]["models"] == []
    assert (await client.get("/api/roommate/model/ph-old_sofa")).status == 404
    msg, _ = await _call(ws, 7, "models", do="delete", model="../x")
    assert not msg["success"]


async def test_keys_are_used_but_not_passed_on(hass, hass_ws_client, aioclient_mock, tmp_path):
    hass.config.config_dir = str(tmp_path)
    keys = {"sketchfab_key": "sf-hemmelig", "polypizza_key": "pp-hemmelig"}
    entry = MockConfigEntry(domain="roommate", data={}, options=keys)
    await _setup(hass, entry)
    aioclient_mock.get("https://api.sketchfab.com/v3/models/abc123", json=SF)
    aioclient_mock.get(
        "https://api.sketchfab.com/v3/models/abc123/download",
        json={"glb": {"url": "https://files.example/m.glb?sig=1"}},
    )
    aioclient_mock.get("https://files.example/m.glb?sig=1", content=GLB)
    pizza = {"ID": "p1", "Title": "Lamp", "Download": "https://static.poly.pizza/p1.glb"}
    aioclient_mock.get("https://api.poly.pizza/v1.1/model/p1", json=pizza)
    aioclient_mock.get("https://static.poly.pizza/p1.glb", status=403)
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 2, "models", do="fetch", model="sf-abc123")
    assert msg["result"]["model"]["name"] == "Sofa <b>"
    heads = [(str(c[1]), c[3]) for c in aioclient_mock.mock_calls]
    assert all(("Authorization" in h) == ("api.sketchfab.com" in u) for u, h in heads)
    msg, _ = await _call(ws, 3, "models", do="fetch", model="pp-p1")
    assert msg["error"]["message"] == "refused"
    assert "hemmelig" not in json.dumps(msg)


async def test_one_library_down_does_not_stop_the_rest(
    hass, hass_ws_client, aioclient_mock, tmp_path
):
    hass.config.config_dir = str(tmp_path)
    aioclient_mock.get("https://api.polyhaven.com/assets", status=500)
    aioclient_mock.get("https://api.sketchfab.com/v3/search", json={"results": [SF]})
    await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 2, "models", do="search", text="sofa")
    assert len(msg["result"]["results"]) == 1
    assert list(msg["result"]["errors"]) == ["Poly Haven"]


async def test_upload(
    hass, hass_client, hass_read_only_access_token, hass_client_no_auth, tmp_path
):
    hass.config.config_dir = str(tmp_path)
    await _setup(hass)
    client = await hass_client()
    answer = await client.post("/api/roommate/upload?name=Min%20stol", data=GLB)
    model = await answer.json()
    assert answer.status == 200 and model["name"] == "Min stol"
    assert (await client.get(f"/api/roommate/model/{model['id']}")).status == 200
    assert (await client.post("/api/roommate/upload", data=b"nej")).status == 400
    other = await hass_client_no_auth()
    assert (await other.post("/api/roommate/upload", data=GLB)).status == 401
    assert (await other.get(f"/api/roommate/model/{model['id']}")).status == 401
    head = {"Authorization": f"Bearer {hass_read_only_access_token}"}
    assert (await other.post("/api/roommate/upload", data=GLB, headers=head)).status == 403
    assert (await other.get(f"/api/roommate/model/{model['id']}", headers=head)).status == 200
