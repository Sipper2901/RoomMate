"""Beskeder på telefonen: fare, noget der har stået åbent længe, og et tjek før sengetid.

Kører i Home Assistant, så det virker, også når ingen skærm er åben.
"""

from __future__ import annotations

import logging
import math
import re
from collections.abc import Callable
from datetime import datetime, timedelta
from typing import Any

import voluptuous as vol
from homeassistant.core import Event, EventStateChangedData, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import mates, post
from .const import DOMAIN
from .damp import DAYS, Damp
from .house import DANGER, OPEN, House
from .plants import Plants

_LOGGER = logging.getLogger(__name__)
STEP = timedelta(seconds=30)
PHONE = re.compile(r"^mobile_app_[a-z0-9_]{1,80}\Z")
CLOCK = re.compile(r"^([01]\d|2[0-3]):[0-5]\d\Z")
SHUT = "ROOMMATE_GOOD_NIGHT"
CUT = "ROOMMATE_CLOSE_WATER "  # og ventilerne
WATERED = "ROOMMATE_WATERED "  # og planterne
CARED = {"ROOMMATE_FED ": "feed", "ROOMMATE_POTTED ": "pot"}
CHECK = 60  # sekunder, en ventil har til at lukke
DEFAULTS: dict[str, Any] = {
    "phones": [], "danger": True, "open": True, "odd": True, "empty": True, "night": "",
    "damp": 70,  # procent fugt i et rum. 0 = sig ikke til
    "wet": 65,  # procent fugt i snit i tre dage. 0 = sig ikke til
    "air": 1400,  # CO₂ i et rum. 0 = sig ikke til
    "frost": 3,  # grader i et rum. 0 = sig ikke til
    "plants": "09:00",  # planter, der skal have vand. Tom = sig ikke til
    "shut": False,  # luk selv for vandet, når der er vand på gulvet
}  # fmt: skip
URGENT = {"ttl": 0, "priority": "high", "push": {"interruption-level": "time-sensitive"}}
DAMP = (0, 60, 65, 70, 75, 80)  # de grænser, man kan vælge
CO2 = (0, 800, 1000, 1200, 1400, 1700, 2000)
FROST = (0, 3, 5, 7, 10)
GONE = 5  # minutter, huset skal være tomt, så en tur til postkassen ikke tæller
SAY = {
    "danger": ("Advarsel: {x}", "Warning: {x}"),
    "over": ("{x} er væk igen", "{x} is over"),
    "open": ("{x} har stået åben i {n} minutter", "{x} has been open for {n} minutes"),
    "cold": ("{x} står åben", "{x} is open"),
    "thaw": ("{x} er for varm", "{x} is too warm"),
    "window": ("Varmen er tændt med åbent vindue · {x}", "Heating is on with a window open · {x}"),
    "damp": ("Det er for fugtigt: {x}", "It's too humid: {x}"),
    "damp_text": (
        "{v} % fugt, og over {limit} % i {h} timer. Luft ud, og hold rummet varmt, så der ikke "
        "kommer skimmel.",
        "{v}% humidity, and above {limit}% for {h} hours. Air the room and keep it warm, so "
        "mould doesn't form.",
    ),
    "wet": ("Fugtigt i flere dage: {x}", "Damp for days: {x}"),
    "wets": ("{n} rum har været fugtige i flere dage", "{n} rooms have been damp for days"),
    "wet_text": (
        "Fugten har været mindst {v} % i snit hver dag i {n} dage. Luft ud flere gange om dagen, "
        "og hold rummet varmt, så der ikke kommer skimmel.",
        "Humidity has averaged at least {v}% every day for {n} days. Air the room several times a "
        "day and keep it warm, so mould doesn't form.",
    ),
    "air": ("Luft ud: {x}", "Open a window: {x}"),
    "air_text": (
        "Luften er tung: {v} ppm CO₂, og over {limit} i {n} minutter. Ti minutter med åbent vindue "
        "er nok.",
        "The air is stale: {v} ppm CO₂, and above {limit} for {n} minutes. Ten minutes with a "
        "window open is enough.",
    ),
    "frost": ("Frostfare: {x}", "Risk of frost: {x}"),
    "frost_text": (
        "Der er kun {v} °C. Vandrør kan fryse og springe. Skru op for varmen, eller luk for "
        "vandet.",
        "It's only {v} °C. Water pipes can freeze and burst. Turn up the heating, or shut off the "
        "water.",
    ),
    "plants": ("Planterne trænger til vand", "The plants need water"),
    "plants1": ("{x} trænger til vand", "{x} needs water"),
    "plant": ("En plante", "A plant"),
    "palm": ("Palmen", "The palm"),
    "cactus": ("Kaktussen", "The cactus"),
    "watered": ("Vandet", "Watered"),
    "care": ("Planterne skal passes", "The plants need care"),
    "feed": ("{x} skal have gødning", "{x} needs feeding"),
    "pot": ("{x} skal have ny potte", "{x} needs repotting"),
    "fed": ("Gødet", "Fed"),
    "potted": ("Omplantet", "Repotted"),
    "closing": ("RoomMate lukker for vandet.", "RoomMate is shutting off the water."),
    "close": ("Luk for vandet", "Shut off the water"),
    "is_closed": ("Der er lukket for vandet", "The water is shut off"),
    "is_closed_text": (
        "Åbn selv igen, når det er tørt: {x}",
        "Open it again yourself when it's dry: {x}",
    ),
    "not_closed": ("Vandet kunne ikke lukkes", "The water couldn't be shut off"),
    "not_closed_text": ("Luk selv for det nu: {x}", "Shut it off yourself now: {x}"),
    "cut_moisture": ("Luk for vandet her: {x}", "Shut off the water here: {x}"),
    "cut_gas": ("Luk for gassen her: {x}", "Shut off the gas here: {x}"),
    "minutes": ("I {n} minutter", "For {n} minutes"),
    "empty": ("Alle er gået", "Everyone has left"),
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
    night, damp = data.get("night"), data.get("damp", DEFAULTS["damp"])
    wet = data.get("wet", DEFAULTS["wet"])
    plants = data.get("plants", DEFAULTS["plants"])
    air, frost = data.get("air", DEFAULTS["air"]), data.get("frost", DEFAULTS["frost"])
    return {
        "phones": [p for p in (phones if isinstance(phones, list) else []) if PHONE.match(str(p))][
            :10
        ],
        "danger": bool(data.get("danger", True)),
        "open": bool(data.get("open", True)),
        "odd": bool(data.get("odd", True)),
        "empty": bool(data.get("empty", True)),
        "night": night if isinstance(night, str) and CLOCK.match(night) else "",
        "damp": int(damp) if damp in DAMP else DEFAULTS["damp"],
        "wet": int(wet) if wet in DAMP else DEFAULTS["wet"],
        "air": int(air) if air in CO2 else DEFAULTS["air"],
        "frost": int(frost) if frost in FROST else DEFAULTS["frost"],
        "plants": plants if isinstance(plants, str) and CLOCK.match(plants) else "",
        "shut": data.get("shut") is True,
    }


class Guard:
    """Holder øje og sender besked. Uden valgte telefoner sker der ingenting."""

    def __init__(self, hass: HomeAssistant, house: House) -> None:
        self.hass = hass
        self.house = house
        self.plants = Plants(hass, house)
        self.damp = Damp(hass, house)
        self.tell: Callable[[], None] = lambda: None  # når andre planter trænger
        self.settings = dict(DEFAULTS)
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.guard")
        self._watched: set[str] = set()
        self._unwatch: Callable[[], None] | None = None
        self._stops: list[Callable[[], None]] = []
        self._told: dict[str, datetime] = {}  # åbninger, der er sendt besked om
        self._odd: dict[str, tuple[str, str, float]] = {}  # det, der er anderledes lige nu
        self._since: dict[str, datetime] = {}
        self._said: set[str] = set()
        self._left: datetime | None = None  # da den sidste gik
        self._home = False
        self._checks: set[Callable[[], None]] = set()  # ventiler, der skal ses efter
        self._last = dt_util.now()

    async def load(self) -> None:
        self.settings = clean(await self._store.async_load())
        await self.plants.load()
        await self.damp.load()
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
        for stop in self._checks:
            stop()
        self._stops, self._checks = [], set()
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
        on = (self.settings["phones"] and self.settings["danger"]) or self.settings["shut"]
        wanted = set()
        for entity_id in self.house.places() if on else ():
            state = self.hass.states.get(entity_id)
            if state.domain == "binary_sensor" and state.attributes.get("device_class") in DANGER:
                wanted.add(entity_id)
        # En føler, der er væk et øjeblik, skal stadig følges, når den kommer igen. Men er den
        # fjernet fra tegningen, skal den ikke
        if on:
            wanted |= self._watched & self.house.drawn().keys()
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
        what, lines = f"{self.say(kind)} · {room}", [new.name]
        extra: dict[str, Any] = {}
        valves = self.house.valves(entity_id) if now and kind == "moisture" else []
        if valves and self.settings["shut"]:
            lines.append(self.say("closing"))
            self.hass.async_create_task(self._close(valves), eager_start=False)
        elif valves:
            action = {"action": CUT + ",".join(valves), "title": self.say("close")}
            extra = {"actions": [{**action, "destructive": True}]}
        if now and (places := self.house.shutoffs(kind)):
            lines.append(self.say(f"cut_{kind}", x=", ".join(places)))
        if not self.settings["danger"]:
            return
        self._send(
            self.say("danger" if now else "over", x=what),
            "\n".join(lines),
            entity_id,
            {**URGENT, **extra} if now else {},
        )

    async def _close(self, valves: list[str]) -> None:
        """Luk for vandet, og se efter, om det også skete. Der bliver aldrig åbnet igen herfra."""
        await self.house.close(valves)

        @callback
        def check(_: datetime) -> None:
            self._checks.discard(stop)
            left = [v for v in valves if not self.house.closed(v)]
            key = "not_closed" if left else "is_closed"
            names = ", ".join(self.house.name(v) for v in left or valves)
            self._send(self.say(key), self.say(f"{key}_text", x=names), "water", dict(URGENT))

        stop = async_call_later(self.hass, CHECK, check)
        self._checks.add(stop)

    async def _tick(self, _: datetime) -> None:
        now, last = dt_util.now(), self._last
        self._last = now
        self.watch()
        self._look(now)
        await self.look_plants()
        if not self.settings["phones"]:
            return
        if any(self.settings[k] for k in ("odd", "damp", "air", "frost")):
            self._check_odd(now)
        if self.settings["empty"]:
            self._check_empty(now)
        if self.settings["open"]:
            self._check_open(now)
        if self.settings["night"] and self._passed("night", last, now):
            self._check_night()
        if self.settings["plants"] and self._passed("plants", last, now):
            self._check_plants()
            self._check_care()
        await self._check_wet(now)

    async def look_plants(self) -> None:
        if await self.plants.look():
            self.tell()
            mates.news(self.hass, DOMAIN)

    async def water(self, ids: list[str], undo: bool = False, care: str = "water") -> None:
        """Planterne er passet. Er der ikke flere, der trænger til vand, forsvinder beskeden."""
        before = self.plants.dry
        await self.plants.water(ids, undo, care)
        await self.look_plants()
        if before and not self.plants.dry:
            self._post({"message": "clear_notification", "data": {"tag": "roommate-plants"}})

    def _plant(self, row: dict[str, Any]) -> str:
        return row["name"] or self.say(row["kind"])

    @callback
    def _check_plants(self) -> None:
        """Én besked om dagen, så længe nogen trænger."""
        if not (rows := [r for r in self.plants.rows() if r["due"]]):
            return
        lines = []
        for row in rows:
            facts = [self._plant(row), row["room"]]
            if row["moisture"] is not None:
                facts.append(f"{round(row['moisture'])} %")
            lines.append(" · ".join(filter(None, facts)))
        ids = ",".join(r["id"] for r in rows[:30])
        actions = {"actions": [{"action": WATERED + ids, "title": self.say("watered")}]}
        self._send(self.say("plants"), "\n".join(lines), "plants", actions, level="normal")

    async def _check_wet(self, now: datetime) -> None:
        for key, name, avg in await self.damp.look(self.settings["wet"], now):
            text = self.say("wet_text", v=math.floor(avg), n=DAYS)
            self._send(self.say("wet", x=name), text, f"wet-{key}", level="normal")

    def _cares(self) -> list[tuple[str, dict[str, Any]]]:
        """Dem, der skal have gødning eller ny potte: [(slags, plante)]."""
        rows = self.plants.rows()
        return [(k, r) for k in ("feed", "pot") for r in rows if r["care"].get(k, {}).get("due")]

    def _care_text(self, care: str, row: dict[str, Any]) -> str:
        text = self.say(care, x=self._plant(row))
        return text[:1].upper() + text[1:]

    @callback
    def _check_care(self) -> None:
        """Gødning og ny potte haster ikke: sig det på dagen og så én gang om ugen."""
        due = self._cares()
        if not any(r["care"][k]["left"] % 7 == 0 for k, r in due):
            return
        lines = [" · ".join(filter(None, (self._care_text(k, r), r["room"]))) for k, r in due]
        actions = []
        for start, care in CARED.items():
            if ids := [r["id"] for k, r in due if k == care][:30]:
                title = self.say("fed" if care == "feed" else "potted")
                actions.append({"action": start + ",".join(ids), "title": title})
        body = "\n".join(lines)
        self._send(self.say("care"), body, "care", {"actions": actions}, level="normal")

    @callback
    def _look(self, now: datetime) -> None:
        """Hvad er anderledes nu, og hvornår begyndte det?"""
        s = self.settings
        self._odd = self.house.odd(s["damp"], self._odd, s["air"], s["frost"])
        self._since = {k: self._since.get(k, now) for k in self._odd}

    def odd(self) -> list[str]:
        """Det, der har været anderledes længe nok til, at det er værd at sige."""
        now = dt_util.now()
        return [k for k, row in self._odd.items() if self._minutes(k, now) >= row[2]]

    def _minutes(self, key: str, now: datetime) -> float:
        return (now - self._since[key]).total_seconds() / 60

    @callback
    def _check_odd(self, now: datetime) -> None:
        late = self.odd()
        for key in late:
            if key in self._said or (
                self._odd[key][0] not in ("damp", "air", "frost") and not self.settings["odd"]
            ):
                continue
            self._said.add(key)
            kind, name, _ = self._odd[key]
            minutes = self._minutes(key, now)
            if kind in ("damp", "air"):  # det haster ikke, så den må vente til i morgen
                value, limit = round(self.house.reading(key, kind) or 0), self.settings[kind]
                spent = {"h": round(minutes / 60), "n": round(minutes)}
                text = self.say(f"{kind}_text", v=value, limit=limit, **spent)
                self._send(self.say(kind, x=name), text, f"odd-{key}", level="normal")
                continue
            text = self.say("minutes", n=round(minutes))
            if kind == "frost":
                degrees = f"{self.house.degrees(key) or 0:.1f}"
                danish = (self.hass.config.language or "en").startswith("da")
                text = self.say("frost_text", v=degrees.replace(".", ",") if danish else degrees)
            self._send(self.say(kind, x=name), text, f"odd-{key}")
        for key in self._said - set(self._odd):
            state = self.hass.states.get(key)
            if state is not None and state.state in ("unavailable", "unknown"):
                continue
            self._said.discard(key)
            gone = {"message": "clear_notification", "data": {"tag": f"roommate-odd-{key}"}}
            self._post(gone)

    @callback
    def _check_empty(self, now: datetime) -> None:
        """Når den sidste er gået: er noget åbent, ulåst eller tændt?"""
        people = self.hass.states.async_all("person")
        if any(p.state == "home" for p in people):
            self._home, self._left = True, None
            return
        if not people or not self._home:
            return
        self._left = self._left or now
        if now - self._left < timedelta(minutes=GONE):
            return
        self._home = False
        self._remind("empty")

    def _passed(self, key: str, last: datetime, now: datetime) -> bool:
        hour, minute = map(int, self.settings[key].split(":"))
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

    @callback
    def join(self) -> dict[str, Any]:
        """Det, de andre apps kan bruge."""
        return {"today": self.for_today, "night": self.for_night, "shut_down": self.house.shut_down}

    def for_today(self) -> list[dict[str, Any]]:
        rows = []
        for key in self.odd():
            kind, name, _ = self._odd[key]
            icons = {"damp": ("💧", "today"), "air": ("🪟", "today"), "frost": ("🥶", "now")}
            icon, level = icons.get(kind, ("⚠️", "now"))
            row = {"id": f"odd-{key}", "icon": icon, "text": self.say(kind, x=name)}
            rows.append({**row, "level": level, "url": "/roommate", "entities": [key]})
        wet = [r for r in self.damp.rooms(self.settings["wet"]) if r[0] not in self._odd]
        if wet:
            text = self.say("wet", x=wet[0][1]) if len(wet) == 1 else self.say("wets", n=len(wet))
            ids = [r[0] for r in wet]
            rows.append({"id": "wet", "icon": "💧", "text": text, "level": "info",
                         "url": "/roommate", "entities": ids})  # fmt: skip
        if dry := [r for r in self.plants.rows() if r["due"]]:
            one = self.say("plants1", x=self._plant(dry[0]))
            text = one if len(dry) == 1 else self.say("plants")
            row = {"id": "plants", "icon": "🪴", "text": text[:1].upper() + text[1:]}
            rows.append({**row, "level": "today", "url": "/roommate"})
        if due := self._cares():
            text = self._care_text(*due[0]) if len(due) == 1 else self.say("care")
            rows.append({"id": "care", "icon": "🪴", "text": text, "level": "info",
                         "url": "/roommate"})  # fmt: skip
        return rows

    def for_night(self) -> list[dict[str, str]]:
        left = self.house.left()
        icons = {"open": "🚪", "locks": "🔓", "lights": "💡", "tv": "📺"}
        order = [k for k in ("open", "locks") for _ in left[k]]
        order += ["lights"] * bool(left["lights"]) + ["tv"] * len(left["tv"])
        rows = zip(order, self.summary(), strict=True)
        return [{"icon": icons[kind], "text": text} for kind, text in rows]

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
        self._remind("night")

    @callback
    def _remind(self, key: str) -> None:
        """Kun når der er noget at gøre."""
        if not (lines := self.summary()):
            return
        left = self.house.left()
        actions = (
            [{"action": SHUT, "title": self.say("shut")}]
            if left["lights"] or left["tv"] or left["locks"]
            else []
        )
        self._send(self.say(key), "\n".join(lines), key, {"actions": actions})

    async def _tapped(self, event: Event[Any]) -> None:
        action = str(event.data.get("action") or "")
        if action == SHUT:
            await self.house.shut_down()
        elif action.startswith(WATERED):
            await self.water(action.removeprefix(WATERED).split(","))
        elif start := next((x for x in CARED if action.startswith(x)), None):
            await self.water(action.removeprefix(start).split(","), care=CARED[start])
        elif action.startswith(CUT):
            # Kun ventiler, der er tegnet ind som stophane
            drawn = {i.get("entity") for f in self.house.floors() for i in f["items"]
                     if i["kind"] == "watervalve"}  # fmt: skip
            if valves := [v for v in action.removeprefix(CUT).split(",") if v in drawn]:
                await self._close(valves)

    @callback
    def _send(
        self,
        title: str,
        message: str,
        tag: str,
        extra: dict[str, Any] | None = None,
        level: str = "now",
    ) -> None:
        link = {"url": "/roommate", "clickAction": "/roommate"}
        data = {"tag": f"roommate-{tag}", "group": "roommate", **link, **(extra or {})}
        self._post(
            {"title": title[:1].upper() + title[1:], "message": message, "data": data}, level
        )

    @callback
    def _post(self, data: dict[str, Any], level: str = "now") -> None:
        for phone in self.settings["phones"]:
            if self.hass.services.has_service("notify", phone):
                self.hass.async_create_task(self._call(phone, data, level), eager_start=False)

    async def _call(self, phone: str, data: dict[str, Any], level: str) -> None:
        try:
            await post.send(self.hass, phone, data, level)
        except (HomeAssistantError, vol.Invalid) as err:
            _LOGGER.warning("Beskeden til %s kunne ikke sendes: %s", phone, err)

    async def test(self) -> None:
        self._send("RoomMate", "👍", "test")
