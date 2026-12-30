"""Kontrol af planen, før den gemmes. Uden Home Assistant, så den kan testes for sig."""

from __future__ import annotations

import json
import math
import re
from typing import Any

from .const import MAX_PLAN_BYTES
from .library import MODEL_ID

EMPTY: dict[str, Any] = {"v": 1, "name": "", "season": "auto", "floors": []}


PHOTO_REF = "#kept"

# Dage mellem vand, fugt i jorden, dage mellem gødning og måneder mellem to potter
PLANT_CARE = (("water", 365), ("dry", 90), ("feed", 365), ("pot", 120))


class PlanError(ValueError):
    """Planen kan ikke bruges."""


def _optional(obj: dict, numbers: tuple[str, ...], strings: tuple[str, ...]) -> None:
    _numbers({k: v for k, v in obj.items() if k in numbers}, tuple(k for k in numbers if k in obj))
    for key in strings:
        if key in obj and not (isinstance(obj[key], str) and len(obj[key]) <= 255):
            raise PlanError(f"{key} must be a text")


def _numbers(obj: dict, keys: tuple[str, ...], most: float = 1000) -> None:
    for key in keys:
        value = obj.get(key)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise PlanError(f"{key} must be a number")
        if not math.isfinite(value) or abs(value) > most:
            raise PlanError(f"{key} is out of range")


def _check_cut(cut: Any) -> None:
    """Et rum med et hjørne skåret af: som et L eller med en skrå væg."""
    if cut is None:
        return
    if not isinstance(cut, dict) or cut.get("at") not in ("nw", "ne", "se", "sw"):
        raise PlanError("cut needs a corner")
    _numbers(cut, ("w", "d"))
    if cut["w"] <= 0 or cut["d"] <= 0 or not isinstance(cut.get("slant", False), bool):
        raise PlanError("cut needs a size")


def _check_things(things: Any) -> None:
    """Hvor tingene ligger."""
    if not isinstance(things, list) or len(things) > 1000:
        raise PlanError("things must be a list")
    for thing in things:
        if not isinstance(thing, dict) or not isinstance(thing.get("id"), str):
            raise PlanError("thing needs an id")
        name = thing.get("name")
        if not isinstance(name, str) or not 0 < len(name) <= 80:
            raise PlanError("thing needs a name")
        _optional(thing, (), ("id", "at", "room", "spot", "note"))
        value = thing.get("value", 0)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            raise PlanError("value must be a number")
        if not 0 <= value <= 10_000_000:
            raise PlanError("value is out of range")


def check_plan(plan: Any) -> dict[str, Any]:
    """Returnér planen, hvis den er i orden, ellers PlanError."""
    if not isinstance(plan, dict) or plan.get("v") != 1:
        raise PlanError("not a RoomMate plan")
    floors = plan.get("floors")
    if not isinstance(floors, list) or len(floors) > 20:
        raise PlanError("floors must be a list")
    for floor in floors:
        if not isinstance(floor, dict) or not all(
            isinstance(floor.get(k), str) and len(floor[k]) <= 255 for k in ("id", "name")
        ):
            raise PlanError("floor needs an id and a name")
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
                _optional(
                    entry,
                    ("w", "d", "z", "rot", "fov", "range", "turn"),
                    ("name", "kind", "type", "area", "entity", "floor", "c", "model"),
                )
                if key != "rooms" and any(entry.get(k, 1) <= 0 for k in ("w", "d", "fov", "range")):
                    raise PlanError("size must be above zero")
        for item in floor["items"]:
            if not isinstance(item.get("kind"), str):
                raise PlanError("item needs a kind")
            if "c" in item and not re.match(r"^#[0-9a-fA-F]{6}$", item["c"]):
                raise PlanError("colour must be like #aabbcc")
            if "model" in item and not MODEL_ID.match(item["model"]):
                raise PlanError("unknown model")
            for key, top in PLANT_CARE:
                value = item.get(key, 1)
                if isinstance(value, bool) or not isinstance(value, int) or not 1 <= value <= top:
                    raise PlanError(f"{key} must be a whole number")
            if not isinstance(item.get("planned", False), bool):
                raise PlanError("planned must be true or false")
        for opening in floor["openings"]:
            if opening.get("type") not in ("door", "window", "opening"):
                raise PlanError("unknown opening")
            if opening.get("dir") not in ("h", "v"):
                raise PlanError("opening needs a direction")
        for room in floor["rooms"]:
            if not isinstance(room.get("name"), str) or room["w"] <= 0 or room["d"] <= 0:
                raise PlanError("room needs a name and a size")
            _check_cut(room.get("cut"))
        photo = floor.get("photo")
        if photo is not None:
            src = photo.get("src") if isinstance(photo, dict) else None
            if not isinstance(src, str) or not src.startswith("data:image/"):
                raise PlanError("photo must be an embedded picture")
            _numbers(photo, ("x", "y", "w", "ratio"))
    _optional(plan, ("north",), ("season", "weather", "name"))
    if "openMin" in plan:
        _numbers(plan, ("openMin",), 1440)  # et helt døgn
    if not isinstance(plan.get("people", True), bool):
        raise PlanError("people must be true or false")
    buttons = plan.get("buttons", [])
    if not isinstance(buttons, list) or len(buttons) > 12:
        raise PlanError("too many buttons")
    if not all(
        isinstance(b, str) and re.match(r"^(scene|script)\.[a-z0-9_]+$", b) for b in buttons
    ):
        raise PlanError("buttons must be scenes or scripts")
    quiet = plan.get("quiet", [])
    if not isinstance(quiet, list) or len(quiet) > 300:
        raise PlanError("quiet must be a list")
    if not all(isinstance(q, str) and re.match(r"^[a-z_]+\.[a-z0-9_]+$", q) for q in quiet):
        raise PlanError("quiet must be entities")
    _check_things(plan.get("things", []))
    site = plan.get("site")
    if site is not None:
        if not isinstance(site, dict) or not isinstance(site.get("poly"), list):
            raise PlanError("site needs an outline")
        _numbers(site, ("w", "d"))
        for key in ("year", "living"):
            if key in site:
                value = site[key]
                if isinstance(value, bool) or not isinstance(value, int) or not 0 < value < 100000:
                    raise PlanError(f"{key} must be a whole number")
        for point in site["poly"]:
            if not isinstance(point, list) or len(point) != 2:
                raise PlanError("outline needs points")
            _numbers({"x": point[0], "y": point[1]}, ("x", "y"))
    if len(json.dumps(plan)) > MAX_PLAN_BYTES:
        raise PlanError("plan is too large")
    return plan


def without_photos(plan: dict[str, Any]) -> dict[str, Any]:
    """Fotos er store og ikke for alle, så de sendes kun til den, der redigerer."""
    floors = [
        {**f, "photo": {**f["photo"], "src": PHOTO_REF}} if f.get("photo") else f
        for f in plan["floors"]
    ]
    return {**plan, "floors": floors}
