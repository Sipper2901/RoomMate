"""Hvilke enheder hører til i husene, og hvad er tændt, åbent eller ulåst lige nu?"""

from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

OPENING = ("door", "window", "garage_door", "opening")
DANGER = ("smoke", "moisture", "gas", "carbon_monoxide", "heat", "safety")
LAMPS = ("lamp", "pendant", "floorlamp", "tablelamp")
OPEN = ("on", "open", "opening", "unlocked")
COSY = ("living", "kitchen", "hall")  # de rum, gæster bruger


class House:
    """Slår op i husenes planer, hver gang der spørges, så den altid passer til tegningen."""

    def __init__(self, hass: HomeAssistant, homes: Callable[[], list[dict[str, Any]]]) -> None:
        self.hass = hass
        self.homes = homes

    def floors(self) -> Iterable[dict[str, Any]]:
        for home in self.homes():
            yield from home["plan"]["floors"]

    @callback
    def in_area(self, area: str) -> set[str]:
        entities, devices = er.async_get(self.hass), dr.async_get(self.hass)
        found = {e.entity_id for e in er.async_entries_for_area(entities, area)}
        for device in dr.async_entries_for_area(devices, area):
            found.update(
                e.entity_id
                for e in er.async_entries_for_device(entities, device.id)
                if not e.area_id
            )
        return found

    def _shown(self, entity_id: str) -> bool:
        entry = er.async_get(self.hass).async_get(entity_id)
        return self.hass.states.get(entity_id) is not None and not (entry and entry.hidden_by)

    @callback
    def places(self) -> dict[str, str]:
        """Alle enheder i husene og det rum, de er i."""
        found: dict[str, str] = {}
        for floor in self.floors():
            for room in floor["rooms"]:
                if area := room.get("area"):
                    for entity_id in self.in_area(area) - set(room.get("hide") or []):
                        found.setdefault(entity_id, room["name"])
            for thing in [*floor["items"], *floor["openings"]]:
                if entity_id := thing.get("entity"):
                    room = next((r for r in floor["rooms"] if _inside(r, thing)), None)
                    found.setdefault(entity_id, room["name"] if room else "")
        return {e: room for e, room in found.items() if self._shown(e)}

    @callback
    def lights(self, kinds: tuple[str, ...] | None = None) -> list[str]:
        """Rigtige lamper, uden grupper oven i. Med kinds kun i den slags rum."""
        found: set[str] = set()
        for floor in self.floors():
            rooms = [r for r in floor["rooms"] if kinds is None or r.get("kind") in kinds]
            for item in floor["items"]:
                if item.get("entity") and (
                    kinds is None or any(_inside(room, item) for room in rooms)
                ):
                    found.add(item["entity"])
            for room in rooms:
                if area := room.get("area"):
                    found |= self.in_area(area) - set(room.get("hide") or [])
        out = []
        for entity_id in found:
            state = self.hass.states.get(entity_id)
            if state is None or state.domain != "light" or not self._shown(entity_id):
                continue
            if state.attributes.get("is_hue_group") or state.attributes.get("entity_id"):
                continue  # en gruppe. Lamperne i den er med hver for sig
            out.append(entity_id)
        return sorted(out)

    @callback
    def lamp_plugs(self) -> set[str]:
        """Stikkontakter, der er sat ind på tegningen som en lampe."""
        return {
            i["entity"]
            for floor in self.floors()
            for i in floor["items"]
            if i.get("kind") in LAMPS and str(i.get("entity", "")).startswith("switch.")
        }

    @callback
    def left(self) -> dict[str, list[str]]:
        """Det, der ikke er klar til natten."""
        lights = {*self.lights(), *self.lamp_plugs()}
        out: dict[str, list[str]] = {"lights": [], "tv": [], "locks": [], "open": []}
        for entity_id in sorted({*self.places(), *lights}):
            if (state := self.hass.states.get(entity_id)) is None:
                continue
            kind = state.attributes.get("device_class")
            if entity_id in lights:
                if state.state == "on":
                    out["lights"].append(entity_id)
            elif state.domain == "lock":
                if state.state in ("unlocked", "open"):
                    out["locks"].append(entity_id)
            elif state.domain == "media_player":
                if kind == "tv" and state.state in ("on", "playing", "paused", "idle"):
                    out["tv"].append(entity_id)
            elif (state.domain == "binary_sensor" and kind in OPENING and state.state == "on") or (
                state.domain == "cover"
                and kind in ("garage", "gate", "door")
                and state.state in ("open", "opening")
            ):
                out["open"].append(entity_id)
        return out

    async def shut_down(self) -> dict[str, list[str]]:
        """Sluk og lås. Porte, døre og vinduer lukkes aldrig af sig selv, de bliver kun nævnt."""
        left = self.left()
        by: dict[tuple[str, str], list[str]] = {}
        for entity_id in [*left["lights"], *left["tv"]]:
            by.setdefault((entity_id.split(".")[0], "turn_off"), []).append(entity_id)
        if left["locks"]:
            by[("lock", "lock")] = left["locks"]
        for (domain, service), found in by.items():
            await self.hass.services.async_call(
                domain, service, {"entity_id": found}, blocking=False
            )
        return left

    async def cosy(self) -> list[str]:
        """Varmt, dæmpet lys i stue, køkken og entré. Kun det, hver lampe kan."""
        lights = self.lights(COSY)
        for entity_id in lights:
            modes = self.hass.states.get(entity_id).attributes.get("supported_color_modes") or []
            data: dict[str, Any] = {"entity_id": entity_id, "transition": 3}
            if set(modes) - {"onoff", "unknown"}:
                data["brightness_pct"] = 45
            else:
                data.pop("transition")
            if "color_temp" in modes:
                data["color_temp_kelvin"] = 2400
            await self.hass.services.async_call("light", "turn_on", data, blocking=False)
        return lights

    def name(self, entity_id: str) -> str:
        state = self.hass.states.get(entity_id)
        return state.name if state else entity_id

    def find(self, text: str) -> tuple[str, str, str] | None:
        """Hvor ligger en ting? Giver navn, sted og rum."""
        wanted = " ".join(text.lower().split())
        hits = []
        for home in self.homes():
            plan = home["plan"]
            for thing in plan.get("things", []):
                score = _match(wanted, thing["name"].lower())
                if score:
                    hits.append((-score, len(thing["name"]), thing, plan))
        if not hits:
            return None
        _, _, thing, plan = min(hits, key=lambda h: h[:2])
        room = next(
            (r["name"] for f in plan["floors"] for r in f["rooms"] if r["id"] == thing.get("room")),
            "",
        )
        place = ", ".join(p for p in (thing.get("spot"), thing.get("note")) if p)
        return thing["name"], place, room


def _match(wanted: str, name: str) -> int:
    """boremaskinen finder boremaskine, og omvendt."""
    if not wanted:
        return 0
    if wanted == name:
        return 3
    short = min(wanted, name, key=len)
    long = wanted if short is name else name
    if len(short) >= 3 and long.startswith(short) and len(long) - len(short) <= 3:
        return 2  # bestemt form eller flertal
    return 1 if len(wanted) >= 3 and wanted in name else 0


def _inside(room: dict[str, Any], thing: dict[str, Any]) -> bool:
    pad = 0.1
    x, y = thing["x"] - room["x"], thing["y"] - room["y"]
    if not (-pad <= x <= room["w"] + pad and -pad <= y <= room["d"] + pad):
        return False
    if (cut := room.get("cut")) is None:
        return True
    # afstanden fra det hjørne, der er skåret af
    across = (room["w"] - x if cut["at"][1] == "e" else x) + pad
    down = (room["d"] - y if cut["at"][0] == "s" else y) + pad
    if cut.get("slant"):
        return across / cut["w"] + down / cut["d"] >= 1
    return across >= cut["w"] or down >= cut["d"]
