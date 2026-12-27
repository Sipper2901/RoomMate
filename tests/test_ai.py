"""AI-læsning af plantegninger med en rigtig AI Task-entitet i Home Assistant."""

import base64
from pathlib import Path

import pytest
from homeassistant.components.ai_task import AITaskEntity, AITaskEntityFeature, GenDataTaskResult
from homeassistant.components.ai_task.const import DATA_COMPONENT
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
from test_integration import _call, _open, _setup

from custom_components.roommate.ai import AIError, parse, picture

JPEG = b"\xff\xd8\xff\xe0billede"
IMAGE = "data:image/jpeg;base64," + base64.b64encode(JPEG).decode()
ANSWER = 'Her er planen:\n```json\n{"rooms":[{"name":"Stue"}],"doors":"ingen"}\n```'


class FakeAI(AITaskEntity):
    _attr_name = "Test"
    entity_id = "ai_task.test"
    _attr_supported_features = (
        AITaskEntityFeature.GENERATE_DATA | AITaskEntityFeature.SUPPORT_ATTACHMENTS
    )
    error = None
    seen = None

    async def _async_generate_data(self, task, chat_log):
        path = Path(task.attachments[-1].path)
        self.count = len(task.attachments)
        self.seen = (
            task.instructions,
            path,
            await self.hass.async_add_executor_job(path.read_bytes),
        )
        if self.error:
            raise HomeAssistantError(self.error)
        return GenDataTaskResult(conversation_id=chat_log.conversation_id, data=ANSWER)


async def test_ai_reads_and_cleans_up(hass, hass_ws_client, tmp_path):
    hass.config.media_dirs = {"local": str(tmp_path / "media")}
    assert await async_setup_component(hass, "homeassistant", {})
    assert await async_setup_component(hass, "media_source", {})
    assert await async_setup_component(hass, "ai_task", {})
    await _setup(hass)
    entity = FakeAI()
    await hass.data[DATA_COMPONENT].async_add_entities([entity])
    ws, _ = await _open(hass, hass_ws_client)
    ask = {"entity": "ai_task.test", "images": [IMAGE], "kinds": ["sofa", "x} y"], "language": "da"}
    msg, _ = await _call(ws, 5, "ai", **ask)
    assert msg["success"], msg
    assert msg["result"]["plan"]["rooms"] == [{"name": "Stue"}]
    assert msg["result"]["plan"]["doors"] == []
    prompt, path, data = entity.seen
    assert data == JPEG
    assert "list: sofa.\n" in prompt and "in Danish" in prompt and '{"rooms"' in prompt
    assert not path.exists()
    entity.error = "nøglen er udløbet"
    msg, _ = await _call(ws, 6, "ai", **ask)
    assert msg["error"]["message"] == "ai: nøglen er udløbet"
    assert not entity.seen[1].exists()
    entity.error = None
    msg, _ = await _call(
        ws, 8, "ai", **{**ask, "images": [IMAGE] * 3, "notes": ["Stue 4 x 5", "", "{x}"]}
    )
    assert msg["success"], msg
    prompt, path, _ = entity.seen
    assert entity.count == 3 and "3 photos" in prompt and "Photo 1: Stue 4 x 5\n" in prompt
    assert "Photo 2" not in prompt and not list(path.parent.glob("roommate-*"))
    msg, _ = await _call(ws, 9, "ai", **{**ask, "images": [IMAGE] * 9})
    assert not msg["success"]
    msg, _ = await _call(ws, 10, "ai", **{**ask, "entity": "light.test"})
    assert not msg["success"]


async def test_ai_missing(hass, hass_ws_client):
    await _setup(hass)
    ws, _ = await _open(hass, hass_ws_client)
    msg, _ = await _call(ws, 5, "ai", entity="ai_task.test", images=[IMAGE], kinds=[])
    assert msg["error"]["message"] == "missing"


@pytest.mark.parametrize(
    "url", ["", "http://x/a.jpg", "data:image/jpeg;base64,AAAA", "data:image/jpeg;base64,æ"]
)
def test_bad_picture(url):
    with pytest.raises(AIError):
        picture(url)


@pytest.mark.parametrize("answer", [None, "nej", "{", '{"rooms":3}', [1]])
def test_bad_answer(answer):
    with pytest.raises(AIError):
        parse(answer)


def test_answer_with_thoughts():
    assert parse('<think>{"rooms":1}</think>{"rooms":[{}, 4]} færdig')["rooms"] == [{}]
