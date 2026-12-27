"""Feriehjem: lyset tændes og slukkes som i en normal uge, mens ingen er hjemme."""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import week
from .const import DOMAIN

STEP = timedelta(seconds=30)


class Away:
    """Ugen gemmes, når det slås til. Så virker det også, når historikken er slettet."""

    def __init__(self, hass: HomeAssistant, homes: Callable[[], list[dict[str, Any]]]) -> None:
        self.hass = hass
        self.homes = homes
        self.on = False
        self.events: list[dict[str, Any]] = []
        self.lit: set[str] = set()
        self.changed: Callable[[], None] = lambda: None
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.away")
        self._last = dt_util.now()
        self._stop: Callable[[], None] | None = None

    async def load(self) -> None:
        data = await self._store.async_load() or {}
        self.events = data.get("events", [])
        self.lit = set(data.get("lit", []))
        if data.get("on"):
            self._start()

    @property
    def someone_home(self) -> bool:
        return any(s.state == "home" for s in self.hass.states.async_all("person"))

    @property
    def info(self) -> dict[str, Any]:
        status = "off" if not self.on else "waiting" if self.someone_home else "running"
        return {
            "status": status,
            "lights": len({e["e"] for e in self.events}),
            "next": week.upcoming(self.events, dt_util.now()) if self.on else None,
        }

    @callback
    def lights(self) -> list[str]:
        """Lamperne i husene: dem, der er sat ind, og dem i rummenes områder."""
        entities, devices = er.async_get(self.hass), dr.async_get(self.hass)
        found: set[str] = set()
        for home in self.homes():
            for floor in home["plan"]["floors"]:
                found.update(i["entity"] for i in floor["items"] if i.get("entity"))
                for room in floor["rooms"]:
                    if not (area := room.get("area")):
                        continue
                    here = {e.entity_id for e in er.async_entries_for_area(entities, area)}
                    for device in dr.async_entries_for_area(devices, area):
                        here.update(
                            e.entity_id
                            for e in er.async_entries_for_device(entities, device.id)
                            if not e.area_id
                        )
                    found.update(here - set(room.get("hide") or []))
        out = []
        for entity_id in found:
            state = self.hass.states.get(entity_id)
            entry = entities.async_get(entity_id)
            if state is None or state.domain != "light" or (entry and entry.hidden_by):
                continue
            if state.attributes.get("is_hue_group") or state.attributes.get("entity_id"):
                continue  # en gruppe. Lamperne i den er med hver for sig
            out.append(entity_id)
        return sorted(out)

    async def turn_on(self) -> None:
        if self.on:
            return
        if not (lights := self.lights()):
            raise HomeAssistantError(translation_domain=DOMAIN, translation_key="away_no_lights")
        self.events = await self._read(lights)
        if not self.events:
            raise HomeAssistantError(translation_domain=DOMAIN, translation_key="away_no_history")
        self.lit = set()
        self._start()
        await self._save()

    async def turn_off(self) -> None:
        if not self.on:
            return
        self.stop()
        self.on = False
        if self.lit and not self.someone_home:  # ellers har de hjemme selv styr på lyset
            await self._call("turn_off", sorted(self.lit), {})
        self.lit = set()
        await self._save()

    async def _read(self, lights: list[str]) -> list[dict[str, Any]]:
        if "recorder" not in self.hass.config.components:
            return []
        from homeassistant.components.recorder import get_instance, history  # noqa: PLC0415

        now = dt_util.utcnow()

        def load() -> dict[str, list[Any]]:
            return history.get_significant_states(
                self.hass,
                now - timedelta(days=7),
                now,
                lights,
                include_start_time_state=True,
                significant_changes_only=False,
            )

        found = await get_instance(self.hass).async_add_executor_job(load)
        events: list[dict[str, Any]] = []
        oldest = now
        for entity_id, states in found.items():
            rows = []
            for state in states:
                oldest = min(oldest, state.last_updated)
                local = dt_util.as_local(state.last_updated)
                rows.append((local, state.state, state.attributes.get("brightness")))
            events += [{**e, "e": entity_id} for e in week.changes(rows)]
        return week.fill(events, dt_util.as_local(now), dt_util.as_local(oldest))

    def _start(self) -> None:
        self.on = True
        self._last = dt_util.now()
        self.stop()
        self._stop = async_track_time_interval(self.hass, self._tick, STEP)

    @callback
    def stop(self) -> None:
        if self._stop:
            self._stop()
            self._stop = None

    async def _tick(self, _: datetime) -> None:
        now, last = dt_util.now(), self._last
        self._last = now
        if self.someone_home:
            if self.lit:
                self.lit = set()
                await self._save()
            self.changed()
            return
        events = week.due(self.events, last, now)
        for event in events:
            state = self.hass.states.get(event["e"])
            if state is None or state.state == "unavailable":
                continue
            data = {"brightness": event["b"]} if event.get("b") else {}
            await self._call("turn_on" if event["on"] else "turn_off", [event["e"]], data)
            (self.lit.add if event["on"] else self.lit.discard)(event["e"])
        if events:
            await self._save()
        self.changed()

    async def _call(self, service: str, lights: list[str], data: dict[str, Any]) -> None:
        await self.hass.services.async_call(
            "light", service, {"entity_id": lights, **data}, blocking=False
        )

    async def _save(self) -> None:
        await self._store.async_save(
            {"on": self.on, "events": self.events, "lit": sorted(self.lit)}
        )
        self.changed()
