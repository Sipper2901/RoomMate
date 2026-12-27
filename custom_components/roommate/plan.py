"""Kontrol af planen, før den gemmes. Uden Home Assistant, så den kan testes for sig."""

from __future__ import annotations

import json
import math
from typing import Any

from .const import MAX_PLAN_BYTES

EMPTY: dict[str, Any] = {"v": 1, "name": "", "season": "auto", "floors": []}


class PlanError(ValueError):
    """Planen kan ikke bruges."""


def _numbers(obj: dict, keys: tuple[str, ...]) -> None:
    for key in keys:
        value = obj.get(key)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise PlanError(f"{key} must be a number")
        if not math.isfinite(value) or abs(value) > 1000:
            raise PlanError(f"{key} is out of range")


def check_plan(plan: Any) -> dict[str, Any]:
    """Returnér planen, hvis den er i orden, ellers PlanError."""
    if not isinstance(plan, dict) or plan.get("v") != 1:
        raise PlanError("not a RoomMate plan")
    floors = plan.get("floors")
    if not isinstance(floors, list) or len(floors) > 20:
        raise PlanError("floors must be a list")
    for floor in floors:
        if not isinstance(floor, dict) or not isinstance(floor.get("name"), str):
            raise PlanError("floor needs a name")
        for key, numbers in (
            ("rooms", ("x", "y", "w", "d")),
            ("openings", ("x", "y", "w")),
            ("items", ("x", "y")),
        ):
            entries = floor.get(key)
            if not isinstance(entries, list) or len(entries) > 1000:
                raise PlanError(f"{key} must be a list")
            for entry in entries:
                if not isinstance(entry, dict) or not isinstance(entry.get("id"), str):
                    raise PlanError(f"{key} entry needs an id")
                _numbers(entry, numbers)
        for room in floor["rooms"]:
            if not isinstance(room.get("name"), str) or room["w"] <= 0 or room["d"] <= 0:
                raise PlanError("room needs a name and a size")
        photo = floor.get("photo")
        if photo is not None:
            if not isinstance(photo, dict) or not str(photo.get("src", "")).startswith(
                "data:image/"
            ):
                raise PlanError("photo must be an embedded picture")
            _numbers(photo, ("x", "y", "w", "ratio"))
    if len(json.dumps(plan)) > MAX_PLAN_BYTES:
        raise PlanError("plan is too large")
    return plan
