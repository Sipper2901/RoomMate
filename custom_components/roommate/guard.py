"""Beskeder på telefonen: fare, noget der har stået åbent længe, og et tjek før sengetid.

Kører i Home Assistant, så det virker, også når ingen skærm er åben.
"""

from __future__ import annotations

import logging
import re
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

import voluptuous as vol
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .house import DANGER, OPEN, House

_LOGGER = logging.getLogger(__name__)
STEP = timedelta(seconds=30)
PHONE = re.compile(r"^mobile_app_[a-z0-9_]{1,80}\Z")
CLOCK = re.compile(r"^([01]\d|2[0-3]):[0-5]\d\Z")
SHUT = "ROOMMATE_GOOD_NIGHT"
DEFAULTS: dict[str, Any] = {"phones": [], "danger": True, "open": True, "night": ""}
SAY = {
    "danger": ("Advarsel: {x}", "Warning: {x}"),
    "over": ("{x} er væk igen", "{x} is over"),
    "open": ("{x} har stået åben i {n} minutter", "{x} has been open for {n} minutes"),
    "night": ("Klar til natten?", "Ready for the night?"),
    "light1": ("1 lampe er tændt", "1 light is on"),
    "lights": ("{n} lamper er tændt", "{n} lights are on"),
    "tv": ("{x} er tændt", "{x} is on"),
    "lock": ("{x} er ikke låst", "{x} is not locked"),
    "opened": ("{x} er åben", "{x} is open"),
    "shut": ("Sluk og lås", "Turn off and lock"),
    "smoke": ("røg", "smoke"),
    "moisture": ("vand", "water"),
    "gas": ("gas", "gas"),
    "carbon_monoxide": ("kulilte", "carbon monoxide"),
    "heat": ("kraftig varme", "high heat"),
    "safety": ("fare", "danger"),
}


def clean(data: Any) -> dict[str, Any]:
    """Kun det, der kan bruges, bliver gemt."""
    data = data if isinstance(data, dict) else {}
    phones = data.get("phones")
    night = data.get("night")
    return {
        "phones": [p for p in (phones if isinstance(phones, list) else []) if PHONE.match(str(p))][
            :10
        ],
        "danger": bool(data.get("danger", True)),
        "open": bool(data.get("open", True)),
        "night": night if isinstance(night, str) and CLOCK.match(night) else "",
    }


class Guard:
    """Holder øje og sender besked. Uden valgte telefoner sker der ingenting."""

    def __init__(self, hass: HomeAssistant, house: House) -> None:
        self.hass = hass
        self.house = house
        self.settings = dict(DEFAULTS)
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.guard")
        self._watched: set[str] = set()
        self._unwatch: Callable[[], None] | None = None
        self._stops: list[Callable[[], None]] = []
        self._told: dict[str, datetime] = {}  # åbninger, der er sendt besked om
        self._last = dt_util.now()

    async def load(self) -> None:
        self.settings = clean(await self._store.async_load())
        self._last = dt_util.now()
        self._stops = [
            async_track_time_interval(self.hass, self._tick, STEP),
            self.hass.bus.async_listen("mobile_app_notification_action", self._tapped),
        ]
        self.watch()

    async def change(self, data: Any) -> None:
        self.settings = clean(data)
        self._told = {}
        await self._store.async_save(self.settings)
        self.watch()

    @callback
    def stop(self) -> None:
        for stop in self._stops:
            stop()
        self._stops = []
        if self._unwatch:
            self._unwatch()
            self._unwatch = None
        self._watched = set()

    def phones(self) -> list[dict[str, str]]:
        found = self.hass.services.async_services_for_domain("notify")
        return [
            {"id": n, "name": n.removeprefix("mobile_app_").replace("_", " ").capitalize()}
            for n in sorted(found)
            if PHONE.match(n)
        ]

    def say(self, key: str, **values: Any) -> str:
        danish = (self.hass.config.language or "en").startswith("da")
        return SAY[key][0 if danish else 1].format(**values)

    @callback
    def watch(self) -> None:
        """Følg følerne for røg, vand og gas. Listen passes til, når huset bliver ændret."""
        on = self.settings["phones"] and self.settings["danger"]
        wanted = set()
        for entity_id in self.house.places() if on else ():
            state = self.hass.states.get(entity_id)
            if state.domain == "binary_sensor" and state.attributes.get("device_class") in DANGER:
                wanted.add(entity_id)
        # En føler, der er væk et øjeblik, skal stadig følges, når den kommer igen
        if on:
            wanted |= {e for e in self._watched if self.hass.states.get(e) is not None}
        if wanted == self._watched:
            return
        if self._unwatch:
            self._unwatch()
            self._unwatch = None
        self._watched = wanted
        if wanted:
            self._unwatch = async_track_state_change_event(self.hass, sorted(wanted), self._danger)

    @callback
    def _danger(self, event: Event[EventStateChangedData]) -> None:
        old, new = event.data["old_state"], event.data["new_state"]
        if new is None:
            return
        was, now = old is not None and old.state == "on", new.state == "on"
        kind = new.attributes.get("device_class")
        if was == now or kind not in DANGER or (was and new.state != "off"):
            return  # en føler, der mister forbindelsen, melder ikke, at faren er ovre
        entity_id = event.data["entity_id"]
        room = self.house.places().get(entity_id) or new.name
        what = f"{self.say(kind)} · {room}"
        self._send(
            self.say("danger" if now else "over", x=what),
            new.name,
            entity_id,
            {"ttl": 0, "priority": "high", "push": {"interruption-level": "time-sensitive"}}
            if now
            else {},
        )

    async def _tick(self, _: datetime) -> None:
        now, last = dt_util.now(), self._last
        self._last = now
        self.watch()
        if not self.settings["phones"]:
            return
        if self.settings["open"]:
            self._check_open(now)
        if self.settings["night"] and self._passed(last, now):
            self._check_night()

    def _passed(self, last: datetime, now: datetime) -> bool:
        hour, minute = map(int, self.settings["night"].split(":"))
        at = now.replace(hour=hour, minute=minute, second=0, microsecond=0)
        return last < at <= now and now - last < timedelta(minutes=5)

    @callback
    def _check_open(self, now: datetime) -> None:
        seen = set()
        for home in self.house.homes():
            plan = home["plan"]
            limit = plan.get("openMin", 15)
            quiet = plan.get("quiet") or []
            for floor in plan["floors"]:
                for opening in floor["openings"]:
                    entity_id = opening.get("entity")
                    state = self.hass.states.get(entity_id) if entity_id else None
                    if state is None or state.state not in OPEN or entity_id in quiet:
                        continue
                    seen.add(entity_id)
                    minutes = (now - state.last_changed).total_seconds() / 60
                    if limit <= 0 or minutes < limit or entity_id in self._told:
                        continue
                    self._told[entity_id] = state.last_changed
                    text = self.say("open", x=state.name, n=round(minutes))
                    self._send(text, "RoomMate", entity_id)
        for entity_id in set(self._told) - seen:
            state = self.hass.states.get(entity_id)
            if state is not None and state.state in ("unavailable", "unknown"):
                continue
            del self._told[entity_id]
            self._post({"message": "clear_notification", "data": {"tag": f"roommate-{entity_id}"}})

    def summary(self) -> list[str]:
        left = self.house.left()
        lines = [self.say("opened", x=self.house.name(e)) for e in left["open"]]
        lines += [self.say("lock", x=self.house.name(e)) for e in left["locks"]]
        if count := len(left["lights"]):
            lines.append(self.say("light1") if count == 1 else self.say("lights", n=count))
        lines += [self.say("tv", x=self.house.name(e)) for e in left["tv"]]
        return lines

    @callback
    def _check_night(self) -> None:
        """Kun når der er noget at gøre, og nogen er hjemme."""
        people = self.hass.states.async_all("person")
        if people and not any(p.state == "home" for p in people):
            return
        if not (lines := self.summary()):
            return
        left = self.house.left()
        actions = (
            [{"action": SHUT, "title": self.say("shut")}]
            if left["lights"] or left["tv"] or left["locks"]
            else []
        )
        self._send(self.say("night"), "\n".join(lines), "night", {"actions": actions})

    async def _tapped(self, event: Event[Any]) -> None:
        if event.data.get("action") == SHUT:
            await self.house.shut_down()

    @callback
    def _send(
        self, title: str, message: str, tag: str, extra: dict[str, Any] | None = None
    ) -> None:
        link = {"url": "/roommate", "clickAction": "/roommate"}
        data = {"tag": f"roommate-{tag}", "group": "roommate", **link, **(extra or {})}
        self._post({"title": title[:1].upper() + title[1:], "message": message, "data": data})

    @callback
    def _post(self, data: dict[str, Any]) -> None:
        for phone in self.settings["phones"]:
            if self.hass.services.has_service("notify", phone):
                self.hass.async_create_task(self._call(phone, data), eager_start=False)

    async def _call(self, phone: str, data: dict[str, Any]) -> None:
        try:
            await self.hass.services.async_call("notify", phone, data, blocking=True)
        except (HomeAssistantError, vol.Invalid) as err:
            _LOGGER.warning("Beskeden til %s kunne ikke sendes: %s", phone, err)

    async def test(self) -> None:
        self._send("RoomMate", "👍", "test")
