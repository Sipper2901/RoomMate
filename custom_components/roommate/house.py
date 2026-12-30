"""Hvilke enheder hører til i husene, og hvad er tændt, åbent eller ulåst lige nu?"""

from __future__ import annotations

import re
from collections.abc import Callable, Iterable
from contextlib import suppress
from typing import Any

import voluptuous as vol
from homeassistant.const import UnitOfTemperature
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util.unit_conversion import TemperatureConverter

OPENING = ("door", "window", "garage_door", "opening")
DANGER = ("smoke", "moisture", "gas", "carbon_monoxide", "heat", "safety")
LAMPS = ("lamp", "pendant", "floorlamp", "tablelamp")
OPEN = ("on", "open", "opening", "unlocked")
COSY = ("living", "kitchen", "hall")  # de rum, gæster bruger

COLD = re.compile(r"frys|køle|fridge|freez|refrig", re.I)  # en dør, der skal være lukket
FREEZER = re.compile(r"frys|freez", re.I)
# Hele skabet, så navnet ikke siger, hvad der bliver målt i
BOTH = re.compile(r"(køle|fridge|refrigerator)(\s*[-/&]+\s*)?(frys|freez)", re.I)
WARM_FREEZER = -12  # grader. Så er maden ved at tø op
FRIDGE_MIN, FREEZER_MIN, HEAT_MIN = 3, 30, 10  # minutter, før det er værd at sige
DAMP_MIN = 180  # et bad eller en gryde på komfuret er væk igen efter et par timer
AIR_MIN = 20
# Det, luften bliver målt på: føleren, hvor langt under grænsen den skal, før det er ovre, så den
# ikke hopper frem og tilbage, og det højeste, der kan være rigtigt
AIR = {"damp": ("humidity", 3, 100), "air": ("carbon_dioxide", 100, 40_000)}
FROST_MIN = 30  # et vindue, der luftes ud med, må ikke tælle
FROST_EDGE = 1  # grader over grænsen, før det er ovre
# Målt i et rør, ude eller regnet ud, så det siger ikke noget om, hvor koldt rummet er
NOT_AIR = re.compile(
    r"dug|dew|brine|evap|fordamp|kølemid|suction|discharge|liquid|indløb|udløb|inlet|outlet|"
    r"supply|return|fremløb|retur|\bflow\b|target|setpoint|ønsket|føles|feels|\bwind\b|\bmin\b|"
    r"lowest|laveste|forecast|prognose|jord|soil|pool",
    re.I,
)
SHUTOFFS = {"moisture": "watervalve", "gas": "gasvalve"}  # faren, og det, der hjælper mod den
PLANTS = ("plant", "palm", "cactus")  # deres enhed måler fugt i jorden og ikke i rummet
CLOSE = {"valve": "close_valve", "switch": "turn_off"}  # sådan lukkes en ventil
RAIN = re.compile(r"regn|rain|\bude\b|udend|outdoor|outside", re.I)
ELSEWHERE = re.compile(rf"{COLD.pattern}|\bude\b|udend|outdoor|outside", re.I)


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
        return {e: room for e, room in self.drawn().items() if self._shown(e)}

    @callback
    def drawn(self) -> dict[str, str]:
        """Som places, men også dem, der er væk lige nu."""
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
        return found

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
    def lamp_plugs(self, kinds: tuple[str, ...] | None = None) -> set[str]:
        """Stikkontakter, der er sat ind på tegningen som en lampe."""
        return {
            i["entity"]
            for floor in self.floors()
            for i in floor["items"]
            if i.get("kind") in LAMPS
            and str(i.get("entity", "")).startswith("switch.")
            and (
                kinds is None
                or any(_inside(r, i) for r in floor["rooms"] if r.get("kind") in kinds)
            )
        }

    @callback
    def lamps(self, kinds: tuple[str, ...] | None = None) -> list[str]:
        """Lamperne og de stikkontakter, der tænder en lampe."""
        plugs = {e for e in self.lamp_plugs(kinds) if self.hass.states.get(e)}
        return sorted({*self.lights(kinds), *plugs})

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

    @callback
    def odd(
        self, damp: float = 0, known: Iterable[str] = (), air: float = 0, frost: float = 0
    ) -> dict[str, tuple[str, str, float]]:
        """Det, der er anderledes end det plejer: {id: (slags, navn, minutter før vi siger til)}

        En køleskabsdør, der står åben, en fryser, der er for varm, varme, der er tændt i et rum
        med åbent vindue, og rum med mere fugt end damp procent eller mere CO₂ end air.
        Med frost også rum, der er koldere end det antal grader, så vand i rørene kan fryse.
        known er det, der også var anderledes sidst."""
        out: dict[str, tuple[str, str, float]] = {}
        for entity_id, room in self.places().items():
            state = self.hass.states.get(entity_id)
            kind = state.attributes.get("device_class")
            text = f"{state.name} {entity_id}"
            if state.domain == "binary_sensor" and kind in OPENING:
                if state.state == "on" and COLD.search(text):
                    out[entity_id] = ("cold", str(state.name), FRIDGE_MIN)
            elif state.domain == "sensor" and kind == "temperature" and _freezer(state):
                if (warm := self._celsius(state)) is not None and warm > WARM_FREEZER:
                    out[entity_id] = ("thaw", str(state.name), FREEZER_MIN)
            elif state.domain == "climate" and _heats(state) and self._windows(entity_id, room):
                out[entity_id] = ("window", room or str(state.name), HEAT_MIN)
        for kind, limit, minutes in (("damp", damp, DAMP_MIN), ("air", air, AIR_MIN)):
            for entity_id, name in self._air(kind, limit, set(known)) if limit else ():
                out[entity_id] = (kind, name, minutes)
        for entity_id, name in self._cold(frost, set(known)) if frost else ():
            out[entity_id] = ("frost", name, FROST_MIN)
        return out

    def rooms(
        self, floors: Iterable[dict[str, Any]] | None = None
    ) -> Iterable[tuple[str, set[str]]]:
        """Rummene inde i huset og enhederne i dem."""
        for floor in self.floors() if floors is None else floors:
            soil = {i.get("entity") for i in floor["items"] if i["kind"] in PLANTS}
            for room in floor["rooms"]:
                if room.get("outdoor") or room.get("kind") == "outdoor":
                    continue
                here = {i["entity"] for i in floor["items"] if i.get("entity") and _inside(room, i)}
                if area := room.get("area"):
                    here |= self.in_area(area) - set(room.get("hide") or [])
                yield room["name"], here - soil

    def _cold(self, limit: float, known: set[str]) -> Iterable[tuple[str, str]]:
        """Den koldeste føler i hvert rum, hvor det er ved at blive frost."""
        for name, here in self.rooms():
            cold = {}
            for entity_id in sorted(here):
                value = self.degrees(entity_id)
                if value is not None and value < limit + FROST_EDGE * (entity_id in known):
                    cold[entity_id] = value
            if cold:
                yield min(cold, key=lambda e: (e not in known, cold[e])), name

    def degrees(self, entity_id: str) -> float | None:
        """Hvor varmt der er i rummet i °C. None = det er ikke det, føleren måler."""
        state = self.hass.states.get(entity_id)
        if state is None or not self._shown(entity_id):
            return None
        text = f"{state.name} {entity_id}".replace("_", " ")
        if ELSEWHERE.search(text) or NOT_AIR.search(text):
            return None
        if state.domain == "climate":
            value, unit = state.attributes.get("current_temperature"), None
        elif state.domain == "sensor" and state.attributes.get("device_class") == "temperature":
            value, unit = state.state, state.attributes.get("unit_of_measurement")
        else:
            return None
        try:
            found = TemperatureConverter.convert(
                float(value),
                unit or self.hass.config.units.temperature_unit,
                UnitOfTemperature.CELSIUS,
            )
        except (HomeAssistantError, TypeError, ValueError):
            return None
        return found if -40 <= found <= 60 else None

    def _air(self, kind: str, limit: float, known: set[str]) -> Iterable[tuple[str, str]]:
        """Én føler for hvert rum med dårlig luft. Det er den samme, så længe det varer."""
        for name, here in self.rooms():
            bad = {}
            for entity_id in sorted(here):
                value = self.reading(entity_id, kind)
                if value is not None and value > limit - AIR[kind][1] * (entity_id in known):
                    bad[entity_id] = value
            if bad:
                yield max(bad, key=lambda e: (e in known, bad[e])), name

    def humid(self, entity_id: str) -> bool:
        """Måler den fugten i rummet? Den må gerne være væk lige nu."""
        state = self.hass.states.get(entity_id)
        return (
            state is not None
            and state.domain == "sensor"
            and state.attributes.get("device_class") == AIR["damp"][0]
            and self._shown(entity_id)
            and not ELSEWHERE.search(f"{state.name} {entity_id}".replace("_", " "))
        )

    def reading(self, entity_id: str, kind: str) -> float | None:
        """Fugten i procent eller CO₂ i ppm. None = det er ikke det, føleren måler."""
        state = self.hass.states.get(entity_id)
        if state is None or state.domain != "sensor" or not self._shown(entity_id):
            return None
        device_class, _, most = AIR[kind]
        if state.attributes.get("device_class") != device_class:
            return None
        if ELSEWHERE.search(f"{state.name} {entity_id}".replace("_", " ")):
            return None
        try:
            value = float(state.state)
        except ValueError:
            return None
        return value if 0 <= value <= most else None

    @callback
    def shutoffs(self, danger: str) -> list[str]:
        """Hvor der skal lukkes for det, der er galt: "Bryggers (bag lågen)"."""
        out = []
        for floor in self.floors():
            for item in floor["items"]:
                if danger in SHUTOFFS and item["kind"] == SHUTOFFS[danger]:
                    room = next((r["name"] for r in floor["rooms"] if _inside(r, item)), "")
                    note = item.get("name") or ""
                    if text := f"{room} ({note})" if room and note else room or note:
                        out.append(text)
        return out

    @callback
    def valves(self, sensor: str) -> list[str]:
        """Ventilerne, der lukker for vandet i det hus, hvor føleren sidder inde i et rum.

        En regnføler ude melder også vand, og den skal ikke lukke for noget."""
        state = self.hass.states.get(sensor)
        if state and RAIN.search(f"{state.name} {sensor}".replace("_", " ")):
            return []
        out = []
        for home in self.homes():
            floors = home["plan"]["floors"]
            if not any(sensor in here for _, here in self.rooms(floors)):
                continue
            for item in (i for f in floors for i in f["items"]):
                entity_id = item.get("entity") or ""
                if item["kind"] == "watervalve" and entity_id.split(".")[0] in CLOSE:
                    out.append(entity_id)
        return sorted(set(out))

    def closed(self, entity_id: str) -> bool:
        state = self.hass.states.get(entity_id)
        return state is not None and state.state in ("closed", "closing", "off")

    async def close(self, valves: Iterable[str]) -> None:
        """Luk ventilerne. Den ene må ikke stå i vejen for den anden."""
        for entity_id in valves:
            domain = entity_id.split(".")[0]
            with suppress(HomeAssistantError, vol.Invalid):  # det bliver set efter bagefter
                await self.hass.services.async_call(
                    domain, CLOSE[domain], {"entity_id": entity_id}, blocking=True
                )

    def _celsius(self, state: Any) -> float | None:
        unit = state.attributes.get("unit_of_measurement")
        try:
            value = float(state.state)
            return TemperatureConverter.convert(value, unit, UnitOfTemperature.CELSIUS)
        except (HomeAssistantError, TypeError, ValueError):
            return None

    def _windows(self, entity_id: str, name: str) -> list[str]:
        """Åbne vinduer i det rum, varmen er i."""
        found: set[str] = set()
        for floor in self.floors():
            for room in floor["rooms"]:
                area = self.in_area(room["area"]) if room.get("area") else set()
                here = {i.get("entity") for i in floor["items"] if _inside(room, i)}
                if room["name"] != name or entity_id not in area | here:
                    continue
                for other in area - set(room.get("hide") or []):
                    state = self.hass.states.get(other)
                    if state and state.attributes.get("device_class") == "window":
                        found.add(other)
                for o in floor["openings"]:
                    if o.get("entity") and o.get("type") == "window" and _inside(room, o):
                        found.add(o["entity"])
        states = ((e, self.hass.states.get(e)) for e in found)
        return sorted(e for e, s in states if s and s.state in OPEN)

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
        return str(state.name) if state else entity_id

    def find_all(self) -> list[dict[str, Any]]:
        """Ting, der er lagt på plads i huset, rum og det, der er tegnet ind, til søgningen."""
        rows = []
        for home in self.homes():
            plan = home["plan"]
            rooms = {r["id"]: r["name"] for f in plan["floors"] for r in f["rooms"]}
            rows += [{"icon": "🏠", "text": name, "note": home["name"]} for name in rooms.values()]
            for thing in plan.get("things", []):
                place = (rooms.get(thing.get("room")), thing.get("spot"), thing.get("note"))
                note = ", ".join(p for p in place if p)
                rows.append({"icon": "📍", "text": thing["name"], "note": note})
        return [{**row, "url": "/roommate"} for row in rows if row["text"]]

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


def _freezer(state: Any) -> bool:
    """Måler føleren i en fryser? "Køle-/fryseskab Køleskab" gør ikke, så det sidste ord vinder."""
    name = str(state.name)
    words = COLD.findall(BOTH.sub("", name) if COLD.search(name) else state.entity_id)
    return bool(words) and FREEZER.match(words[-1]) is not None


def _heats(state: Any) -> bool:
    """Er varmen tændt lige nu? Kan termostaten ikke selv sige det, så ud fra graderne."""
    if action := state.attributes.get("hvac_action"):
        return action == "heating"
    now, want = (state.attributes.get(k) for k in ("current_temperature", "temperature"))
    good = isinstance(now, int | float) and isinstance(want, int | float)
    return state.state in ("heat", "auto", "heat_cool") and good and now < want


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
