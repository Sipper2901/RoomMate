"""Rum, der er fugtige dag efter dag. Det er dem, der får skimmel.

Et bad eller en gryde ses ikke her, for det er dagens gennemsnit fra Home Assistants statistik,
der tæller."""

from __future__ import annotations

from datetime import date, datetime, timedelta
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .house import House

DAYS = 3  # hele dage i træk
AGAIN = 7  # dage, før det samme rum bliver nævnt igen
HOUR = 10  # klokken, der bliver set efter


def clean(data: Any) -> dict[str, Any]:
    """{day: dagen, der sidst blev set efter, rooms: {føler: {avg, told}}}"""
    data = data if isinstance(data, dict) else {}
    rooms = {}
    for key, row in (data["rooms"] if isinstance(data.get("rooms"), dict) else {}).items():
        try:
            told = date.fromisoformat(row["told"]).isoformat()
            rooms[str(key)] = {"avg": float(row["avg"]), "told": told}
        except (KeyError, TypeError, ValueError):
            continue
    day = data.get("day")
    return {"day": day if isinstance(day, str) else "", "rooms": rooms}


class Damp:
    def __init__(self, hass: HomeAssistant, house: House) -> None:
        self.hass = hass
        self.house = house
        self.known = clean(None)
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.damp")

    async def load(self) -> None:
        self.known = clean(await self._store.async_load())

    def rooms(self, limit: float) -> list[tuple[str, str, float]]:
        """[(føler, rum, procent i snit)], de fugtigste først. Kun rum, der stadig er i huset."""
        seen = self.known["rooms"] if limit else {}
        rows = {}
        for name, here in self.house.rooms():
            if found := [e for e in here if e in seen and seen[e]["avg"] >= limit]:
                key = max(found, key=lambda e: (seen[e]["avg"], e))
                rows[key] = (key, name, seen[key]["avg"])
        return sorted(rows.values(), key=lambda r: -r[2])

    async def look(self, limit: float, now: datetime) -> list[tuple[str, str, float]]:
        """Se efter én gang om dagen. Svaret er de rum, der skal siges noget om i dag."""
        today = now.date()
        if not limit or now.hour < HOUR or self.known["day"] == today.isoformat():
            return []
        self.known["day"] = today.isoformat()  # svarer databasen ikke, så vent til i morgen
        old = self.known["rooms"]
        ids = {e for _, here in self.house.rooms() for e in here if self.house.humid(e)}
        found = await self._means(ids, today)
        self.known = {
            "day": today.isoformat(),
            "rooms": {
                key: {"avg": avg, "told": old[key]["told"] if key in old else ""}
                for key, avg in found.items()
                if avg >= limit
            },
        }
        fresh = []
        for row in self.rooms(limit):
            told = self.known["rooms"][row[0]]["told"]
            if not told or (today - date.fromisoformat(told)).days >= AGAIN:
                fresh.append(row)
        for key, row in self.known["rooms"].items():
            if key in {r[0] for r in fresh} or not row["told"]:
                row["told"] = today.isoformat()
        await self._store.async_save(self.known)
        return fresh

    async def _means(self, ids: set[str], today: date) -> dict[str, float]:
        """Den laveste af de seneste hele dages gennemsnit, så alle dagene skal være fugtige."""
        if not ids or "recorder" not in self.hass.config.components:
            return {}
        from homeassistant.components.recorder import get_instance  # noqa: PLC0415
        from homeassistant.components.recorder.statistics import (  # noqa: PLC0415
            statistics_during_period,
        )

        start = dt_util.start_of_local_day(today - timedelta(days=DAYS))
        found = await get_instance(self.hass).async_add_executor_job(
            statistics_during_period,
            self.hass,
            dt_util.as_utc(start),
            dt_util.as_utc(dt_util.start_of_local_day(today)),
            ids,
            "day",
            None,
            {"mean"},
        )
        out = {}
        for key, rows in found.items():
            means = [r["mean"] for r in rows if r.get("mean") is not None]
            if len(means) == DAYS:
                out[key] = round(min(means), 1)
        return out
