"""Planterne på tegningen: hvornår skal de have vand, gødning og ny potte?

Hvor tit står på planten i tegningen. Dagen, den sidst fik vand, ligger for sig, så et tryk på
"vandet" ikke ændrer tegningen, mens en anden er ved at redigere den."""

from __future__ import annotations

import math
from calendar import monthrange
from collections.abc import Iterable
from datetime import date, timedelta
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .house import PLANTS, House, _inside

DRY = 25  # procent fugt i jorden, hvis man ikke selv har valgt en grænse
MAX = 2000  # planter, der huskes
# Det, der bliver husket for hver slags pasning: dagen, det sidst skete, og dagen før den
CARE = {"water": ("day", "was"), "feed": ("fed", "fed_was"), "pot": ("potted", "potted_was")}
DAYS = ("start", *(name for pair in CARE.values() for name in pair))


def months_on(day: date, months: int) -> date:
    """Samme dag nogle måneder senere, eller den sidste i måneden."""
    year, month = divmod(day.year * 12 + day.month - 1 + months, 12)
    return date(year, month + 1, min(day.day, monthrange(year, month + 1)[1]))


def clean(data: Any) -> dict[str, dict[str, str | None]]:
    """Kun det, der kan bruges. En dag, der ikke er kommet endnu, er skrevet af et forkert ur."""
    today, out = dt_util.now().date(), {}
    for key, row in data.items() if isinstance(data, dict) else ():
        if not isinstance(row, dict) or not 0 < len(str(key)) <= 255:
            continue
        days: dict[str, str | None] = {}
        for name in DAYS:
            try:
                days[name] = min(date.fromisoformat(str(row.get(name))), today).isoformat()
            except ValueError:
                days[name] = None
        out[str(key)] = {**days, "start": days["start"] or today.isoformat()}
    return dict(list(out.items())[-MAX:])


def _new(today: str) -> dict[str, str | None]:
    """Tæl fra i dag, til man selv siger, at den er passet."""
    return {**dict.fromkeys(DAYS), "start": today}


class Plants:
    """Slår op i tegningen, hver gang der spørges, så en flyttet plante også er med."""

    def __init__(self, hass: HomeAssistant, house: House) -> None:
        self.hass = hass
        self.house = house
        self.known: dict[str, dict[str, str | None]] = {}
        self.dry: list[str] = []  # dem, der trænger lige nu
        self._due: set[tuple[str, str]] = set()  # og dem, der skal have gødning eller ny potte
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.plants")

    async def load(self) -> None:
        self.known = clean(await self._store.async_load())
        await self.look()

    async def use(self, data: Any) -> None:
        """Fra en backup."""
        self.known = clean(data)
        await self._store.async_save(self.known)

    def _drawn(self) -> Iterable[tuple[dict[str, Any], str]]:
        for floor in self.house.floors():
            for item in floor["items"]:
                if item["kind"] in PLANTS and any(
                    item.get(k) for k in ("water", "entity", "feed", "pot")
                ):
                    room = next((r for r in floor["rooms"] if _inside(r, item)), None)
                    yield item, room["name"] if room else ""

    def _moisture(self, entity_id: str | None) -> float | None:
        state = self.hass.states.get(entity_id) if entity_id else None
        try:
            value = float(state.state) if state else math.nan
        except ValueError:
            return None
        return value if 0 <= value <= 100 else None

    def _grows(self, today: date) -> bool:
        """Planter skal kun have gødning, mens de gror: marts til september, modsat i syd."""
        return (3 <= today.month <= 9) == (self.hass.config.latitude >= 0)

    def _care(self, item: dict[str, Any], seen: dict[str, Any], today: date) -> dict[str, Any]:
        """Gødning og ny potte: {feed: {left, day, done, due}}. Kun det, man har bedt om."""
        out = {}
        for care in ("feed", "pot"):
            if not (often := item.get(care)):
                continue
            day = seen.get(CARE[care][0])
            last = date.fromisoformat(day or seen["start"] or today.isoformat())
            goal = last + timedelta(days=often) if care == "feed" else months_on(last, often)
            done = day is not None and day >= today.isoformat()
            left = (goal - today).days
            rest = care == "feed" and not self._grows(today)
            due = left <= 0 and not done and not rest
            out[care] = {"left": left, "day": day, "done": done, "due": due, "rest": rest}
        return out

    @callback
    def rows(self) -> list[dict[str, Any]]:
        """Alle planter, der bliver holdt øje med. Dem, der trænger, står først."""
        today, out = dt_util.now().date(), []
        for item, room in self._drawn():
            seen = self.known.get(item["id"]) or {"start": today.isoformat()}
            day, value = seen.get("day"), self._moisture(item.get("entity"))
            left = None
            if value is None and (often := item.get("water")):
                last = date.fromisoformat(day or seen["start"] or today.isoformat())
                left = int(often) - (today - last).days
            done = day is not None and day >= today.isoformat()
            low = left is not None and left <= 0
            if value is not None:
                low = value < item.get("dry", DRY)
            out.append(
                {
                    "id": item["id"],
                    "kind": item["kind"],
                    "name": item.get("name") or "",
                    "room": room,
                    "moisture": value,
                    "left": left,
                    "day": day,
                    "done": done,
                    # Føleren er lidt om at mærke vandet, så den har ikke ret samme dag
                    "due": low and not done,
                    "care": self._care(item, seen, today),
                }
            )
        return sorted(
            out,
            key=lambda r: (
                not r["due"],
                not any(c["due"] for c in r["care"].values()),
                r["left"] if r["left"] is not None else 99,
            ),
        )

    async def look(self) -> bool:
        """Er der nye planter, eller er der andre end før, der trænger?"""
        today = dt_util.now().date().isoformat()
        rows = self.rows()
        if new := [r["id"] for r in rows if r["id"] not in self.known]:
            for key in new:
                self.known[key] = _new(today)
            self.known = dict(list(self.known.items())[-MAX:])
            await self._store.async_save(self.known)
        dry = [r["id"] for r in rows if r["due"]]
        care = {(r["id"], k) for r in rows for k, c in r["care"].items() if c["due"]}
        changed = set(dry) != set(self.dry) or care != self._due
        self.dry, self._due = dry, care
        return changed

    async def water(self, ids: Iterable[str], undo: bool = False, care: str = "water") -> None:
        """De har fået vand, gødning eller ny potte i dag, eller det var et forkert tryk."""
        name, before = CARE[care]
        today = dt_util.now().date().isoformat()
        here = {item["id"] for item, _ in self._drawn()}
        for key in set(ids) & here:
            row = self.known.setdefault(key, _new(today))
            if undo and row[name] == today:
                row[name], row[before] = row[before], None
            elif not undo and row[name] != today:
                row[name], row[before] = today, row[name]
        await self._store.async_save(self.known)
