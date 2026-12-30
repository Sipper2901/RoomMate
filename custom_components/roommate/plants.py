"""Planterne på tegningen: hvornår skal de have vand, og hvornår fik de det sidst?

Hvor tit står på planten i tegningen. Dagen, den sidst fik vand, ligger for sig, så et tryk på
"vandet" ikke ændrer tegningen, mens en anden er ved at redigere den."""

from __future__ import annotations

import math
from collections.abc import Iterable
from datetime import date
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .house import PLANTS, House, _inside

DRY = 25  # procent fugt i jorden, hvis man ikke selv har valgt en grænse
MAX = 2000  # planter, der huskes


def clean(data: Any) -> dict[str, dict[str, str | None]]:
    """Kun det, der kan bruges. En dag, der ikke er kommet endnu, er skrevet af et forkert ur."""
    today, out = dt_util.now().date(), {}
    for key, row in data.items() if isinstance(data, dict) else ():
        if not isinstance(row, dict) or not 0 < len(str(key)) <= 255:
            continue
        days: dict[str, str | None] = {}
        for name in ("start", "day", "was"):
            try:
                days[name] = min(date.fromisoformat(str(row.get(name))), today).isoformat()
            except ValueError:
                days[name] = None
        out[str(key)] = {**days, "start": days["start"] or today.isoformat()}
    return dict(list(out.items())[-MAX:])


class Plants:
    """Slår op i tegningen, hver gang der spørges, så en flyttet plante også er med."""

    def __init__(self, hass: HomeAssistant, house: House) -> None:
        self.hass = hass
        self.house = house
        self.known: dict[str, dict[str, str | None]] = {}
        self.dry: list[str] = []  # dem, der trænger lige nu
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
                if item["kind"] in PLANTS and (item.get("water") or item.get("entity")):
                    room = next((r for r in floor["rooms"] if _inside(r, item)), None)
                    yield item, room["name"] if room else ""

    def _moisture(self, entity_id: str | None) -> float | None:
        state = self.hass.states.get(entity_id) if entity_id else None
        try:
            value = float(state.state) if state else math.nan
        except ValueError:
            return None
        return value if 0 <= value <= 100 else None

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
                }
            )
        return sorted(out, key=lambda r: (not r["due"], r["left"] if r["left"] is not None else 99))

    async def look(self) -> bool:
        """Er der nye planter, eller er der andre end før, der trænger?"""
        today = dt_util.now().date().isoformat()
        rows = self.rows()
        if new := [r["id"] for r in rows if r["id"] not in self.known]:
            for key in new:  # tæl fra i dag, til man selv siger, at den har fået vand
                self.known[key] = {"start": today, "day": None, "was": None}
            self.known = dict(list(self.known.items())[-MAX:])
            await self._store.async_save(self.known)
        dry = [r["id"] for r in rows if r["due"]]
        changed, self.dry = set(dry) != set(self.dry), dry
        return changed

    async def water(self, ids: Iterable[str], undo: bool = False) -> None:
        """De har fået vand i dag, eller det var et forkert tryk."""
        today = dt_util.now().date().isoformat()
        here = {item["id"] for item, _ in self._drawn()}
        for key in set(ids) & here:
            row = self.known.setdefault(key, {"start": today, "day": None, "was": None})
            if undo and row["day"] == today:
                row["day"], row["was"] = row["was"], None
            elif not undo and row["day"] != today:
                row["day"], row["was"] = today, row["day"]
        await self._store.async_save(self.known)
