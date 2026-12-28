"""Spørg Home Assistants Assist: "Hvor ligger boremaskinen?" """

from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import CALLBACK_TYPE, Context, HomeAssistant, callback
from homeassistant.helpers.script import ScriptRunResult
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.trigger import async_initialize_triggers

from .const import DOMAIN
from .house import House

_LOGGER = logging.getLogger(__name__)
# "Hvor er" bruges allerede af Home Assistant til personer, så den tages ikke
SENTENCES = [
    "hvor (ligger|opbevarer vi|har vi lagt) [min|mit|mine|vores|den|det|de] {thing}",
    "where (do we keep|did we put) [my|our|the] {thing}",
]


class Voice:
    """Svarer, hvor en ting ligger."""

    def __init__(self, hass: HomeAssistant, house: House) -> None:
        self.hass = hass
        self.house = house
        self._stops: list[CALLBACK_TYPE] = []
        self._gone = False

    @callback
    def listen(self) -> None:
        self._stops.append(async_at_started(self.hass, self._add))

    @callback
    def stop(self) -> None:
        self._gone = True
        for stop in self._stops:
            stop()
        self._stops = []

    async def _add(self, _hass: HomeAssistant) -> None:
        if self._gone or "conversation" not in self.hass.config.components:
            return
        trigger = {"platform": "conversation", "command": SENTENCES}
        stop = await async_initialize_triggers(
            self.hass, [trigger], self._heard, DOMAIN, "RoomMate", _LOGGER.log
        )
        if stop is None:
            return
        if self._gone:
            stop()
        else:
            self._stops.append(stop)

    async def _heard(
        self, run_variables: dict[str, Any], context: Context | None = None
    ) -> ScriptRunResult:
        slots = run_variables["trigger"].get("slots") or {}
        return ScriptRunResult(self.answer(str(slots.get("thing", ""))), None, {})

    def answer(self, wanted: str) -> str:
        danish = (self.hass.config.language or "en").startswith("da")
        if (hit := self.house.find(wanted.strip(" ?.!"))) is None:
            return "Det ved jeg ikke." if danish else "I don't know."
        name, spot, room = hit
        place = ", ".join(p for p in (spot, room) if p)
        if not place:
            return "Det ved jeg ikke." if danish else "I don't know."
        return f"{name}: {place}."
