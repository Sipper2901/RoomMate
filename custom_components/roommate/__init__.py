"""RoomMate: dit hjem i 3D, bygget ud fra områderne i Home Assistant."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from pathlib import Path
from secrets import token_hex
from typing import Any

import aiohttp
import homeassistant.helpers.config_validation as cv
import voluptuous as vol
from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import (
    HomeAssistant,
    ServiceCall,
    ServiceResponse,
    SupportsResponse,
    callback,
)
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.storage import Store
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from . import address, ai, building, copies, hub, mates, problems
from .away import Away
from .const import (
    ADDRESS_TOKEN,
    ADDRESS_URL,
    BACKUP,
    BBR_URL,
    CONF_ADDRESS_TOKEN,
    CONF_BBR_KEY,
    DOMAIN,
    OVERPASS_URL,
    PANEL_URL,
    STATIC_URL,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .guard import Guard
from .homes import ConflictError, Homes, migrate
from .house import House
from .library import ModelError
from .models import Models, ModelView, UploadView, clean_items
from .plan import PlanError
from .voice import Voice

BUSY = 11
SIGNAL = f"{DOMAIN}_homes"
PLATFORMS = ["switch"]
FRONTEND = Path(__file__).parent / "frontend"


class HomeStore(Store[dict[str, Any]]):
    """Filen i .storage. Den kommer med i sikkerhedskopien."""

    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: dict[str, Any]
    ) -> dict[str, Any]:
        return migrate(old_data) if old_major_version == 1 else old_data


class RoomMate:
    """Husene og deres punkter i sidemenuen."""

    def __init__(self, hass: HomeAssistant, url: str, entry: ConfigEntry, version: str) -> None:
        self.hass = hass
        self.entry = entry
        self.agent = f"RoomMate/{version} (+https://github.com/Sipper2901/RoomMate)"
        self.url = url
        self.homes = Homes(None)
        self.models = Models(hass, entry, self.agent)
        self._store = HomeStore(hass, STORAGE_VERSION, STORAGE_KEY)
        self._panels: dict[str, str] = {}
        self.undo_key = ""  # hører til det, der sidst blev slettet
        self.house = House(hass, lambda: self.homes.homes)
        self.away = Away(hass, self.house)
        self.guard = Guard(hass, self.house)
        self.voice = Voice(hass, self.house)
        self.site_lock = asyncio.Lock()
        self.site_cache: dict[str, list[dict[str, Any]]] = {}

    async def load(self) -> None:
        self.homes = Homes(await self._store.async_load())
        await self.models.load()
        await self.away.load()
        self.guard.tell = lambda: async_dispatcher_send(self.hass, SIGNAL)
        await self.guard.load()
        self.voice.listen()
        problems.Problems(
            self.hass, self.entry, lambda: problems.phones(self.hass, self.guard.settings["phones"])
        )
        await self.update_panels()

    @property
    def danish(self) -> bool:
        return (self.hass.config.language or "en").startswith("da")

    async def trip(self, on: bool, back: Any = None) -> list[str]:
        """Feriehjem, og hvad der mangler at blive lukket, før man går."""
        danish = self.danish
        if not on:
            if not self.away.trip:
                return []  # det var ikke rejsen, der slog det til
            await self.away.turn_off()
            return ["Feriehjem er slået fra" if danish else "Holiday home is off"]
        lines = []
        if not self.away.on:
            try:
                await self.away.turn_on()
                self.away.trip = True
                await self.away.save()
                lines.append(
                    "Feriehjem er slået til: lyset tændes, som når I er hjemme"
                    if danish
                    else "Holiday home is on: the lights turn on as if you were home"
                )
            except HomeAssistantError:
                lines.append(
                    "Feriehjem kunne ikke starte, for der er for lidt historik for lyset"
                    if danish
                    else "Holiday home couldn't start, there is too little light history"
                )
        first = "Husk" if danish else "Remember"
        left = self.house.left()
        if left["open"] or left["locks"]:
            count = len(left["open"]) + len(left["locks"])
            lines.append(f"{first}: {', '.join(self.guard.summary()[:count])}")
        return lines

    def setup(self) -> list[dict[str, Any]]:
        settings = self.guard.settings
        if not self.homes.homes or not self.house.places():
            return []  # uden en tegning er der intet at holde øje med
        text = (
            "Sig til kl. 22.30, hvis noget er åbent eller tændt"
            if self.danish
            else "Tell me at 10:30 pm if something is open or on"
        )
        night = {"id": "night", "icon": "🌙", "text": text, "done": bool(settings["night"])}
        return [*hub.setup_rows(self.hass, self.danish, {"phones": settings["phones"]}), night]

    async def use_setup(self, ids: list[str]) -> None:
        new = dict(self.guard.settings)
        for row in self.setup():
            if row["id"] in ids and not row["done"]:
                new[row["id"]] = row.get("value") or "22:30"
        await self.guard.change(new)

    def insurance(self, home_id: str) -> dict[str, Any]:
        """Alt af værdi rum for rum: FixMates ting og dem, der er lagt ind på tegningen."""
        plan = self.homes.get(home_id)["plan"]
        names = {r["id"]: r["name"] for f in plan["floors"] for r in f["rooms"]}
        areas = ar.async_get(self.hass)
        rows = []
        for app, found in mates.ask(self.hass, "insurance", DOMAIN).items():
            for row in found:
                area = areas.async_get_area(row.get("area") or "")
                rows.append({**row, "app": app, "room": area.name if area else ""})
        have = {str(r["name"]).casefold() for r in rows}
        for thing in plan.get("things", []):
            if thing["name"].casefold() not in have and thing.get("value"):
                row = {"id": thing["id"], "name": thing["name"], "price": thing["value"]}
                rows.append({**row, "room": names.get(thing.get("room"), ""), "files": []})
        rows.sort(key=lambda r: (not r["room"], r["room"].casefold(), r["name"].casefold()))
        return {
            "rows": rows,
            "currency": self.hass.config.currency,
            "fixmate": "fixmate" in mates.apps(self.hass, DOMAIN),
        }

    # --- den samlede backup ---------------------------------------------------------------

    async def save_backup(self) -> Path:
        """Husene, beskederne og 3D-modellerne. Nøglerne til bibliotekerne er ikke med."""
        data = {**self.homes.as_dict(), "guard": self.guard.settings, "models": self.models.items}
        data["plants"] = self.guard.plants.known
        return await copies.save(self.hass, DOMAIN, BACKUP, data, self.models.files())

    async def _open_backup(self, path: Path) -> tuple[Homes, dict[str, Any]]:
        data = await copies.load(self.hass, path, DOMAIN, BACKUP)
        rev = max((h.get("rev", 0) for h in self.homes.homes), default=0) + 1
        try:
            return Homes.from_backup(data, rev), data
        except PlanError as err:
            raise copies.CopyError("backup") from err

    async def look_backup(self, path: Path) -> str:
        homes, data = await self._open_backup(path)
        names = ", ".join(h["name"] for h in homes.homes)
        count = len(clean_items(data.get("models")))
        return f"{names} · {count} {'3D-modeller' if self.danish else '3D models'}"

    async def use_backup(self, path: Path) -> bool:
        homes, data = await self._open_backup(path)
        await self.models.use_backup(path, data.get("models"))
        self.homes = homes
        self.undo_key = ""
        await self.guard.change(data.get("guard"))
        await self.guard.plants.use(data.get("plants"))
        await self.changed()
        return True

    async def changed(self) -> None:
        await self._store.async_save(self.homes.as_dict())
        await self.update_panels()
        self.guard.watch()
        await self.guard.plants.look()
        async_dispatcher_send(self.hass, SIGNAL)

    async def update_panels(self) -> None:
        """RoomMate ligger altid i menuen, og de huse, der er valgt til, får deres eget punkt."""
        wanted = {PANEL_URL: "RoomMate"}
        for home in self.homes.homes:
            if home["sidebar"]:
                wanted[f"{PANEL_URL}-{home['id']}"] = home["name"]
        for path in [p for p, title in self._panels.items() if wanted.get(p) != title]:
            frontend.async_remove_panel(self.hass, path)
            del self._panels[path]
        for path, title in wanted.items():
            if path in self._panels:
                continue
            home_id = path.removeprefix(PANEL_URL).removeprefix("-")
            await panel_custom.async_register_panel(
                self.hass,
                frontend_url_path=path,
                webcomponent_name="roommate-panel",
                sidebar_title=title,
                sidebar_icon="mdi:home-outline" if home_id else "mdi:home-city-outline",
                module_url=self.url,
                embed_iframe=False,
                require_admin=False,
                config={"home": home_id} if home_id else {},
            )
            self._panels[path] = title

    async def fetch(self, method: str, url: str, **kwargs: Any) -> Any:
        """Hent JSON. Fejl bliver til ValueError uden adressen, for den kan indeholde en nøgle."""
        try:
            async with async_get_clientsession(self.hass).request(
                method,
                url,
                headers={"User-Agent": self.agent},
                timeout=aiohttp.ClientTimeout(total=30),
                **kwargs,
            ) as response:
                if response.status in (401, 403):
                    raise ValueError("key")
                if response.status != 200:
                    raise ValueError(f"status {response.status}")
                return await response.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError) as err:
            raise ValueError(type(err).__name__) from err

    @property
    def address_token(self) -> str:
        return self.entry.options.get(CONF_ADDRESS_TOKEN) or ADDRESS_TOKEN

    async def buildings(self, lat: float, lon: float) -> list[dict[str, Any]]:
        """Højst ét opslag ad gangen, og aldrig det samme to gange."""
        question = building.query(lat, lon)
        async with self.site_lock:
            if question not in self.site_cache:
                data = await self._ask_map(question)
                if len(self.site_cache) >= 50:
                    self.site_cache.pop(next(iter(self.site_cache)))
                self.site_cache[question] = building.buildings(data, lat, lon)
        return self.site_cache[question]

    async def _ask_map(self, question: str) -> Any:
        """Kortserveren kan have travlt. Den beder selv om, at man prøver igen efter 10 sekunder."""
        try:
            return await self.fetch("POST", OVERPASS_URL, data={"data": question})
        except ValueError:
            await asyncio.sleep(BUSY)
            return await self.fetch("POST", OVERPASS_URL, data={"data": question})

    async def bbr(self, number_id: str) -> dict[str, Any] | None:
        now = dt_util.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
        data = await self.fetch(
            "POST",
            BBR_URL,
            params={"apiKey": self.entry.options[CONF_BBR_KEY]},
            json={"query": address.BBR_QUERY, "variables": {"id": number_id, "t": now}},
        )
        if not isinstance(data, dict) or data.get("errors"):
            raise ValueError("BBR refused the question")
        return address.facts(data)

    async def undo(self, key: Any) -> bool:
        """Hent de huse tilbage, der lige blev slettet."""
        if not key or key != self.undo_key:
            return False
        self.undo_key = ""
        self.homes.undelete()
        await self.changed()
        return True

    @callback
    def remove_panels(self) -> None:
        for path in self._panels:
            frontend.async_remove_panel(self.hass, path)
        self._panels = {}


type RoomMateEntry = ConfigEntry[RoomMate]


async def async_setup_entry(hass: HomeAssistant, entry: RoomMateEntry) -> bool:
    """Sæt sidepanelet, kortet og gemningen op."""
    version = (await async_get_integration(hass, DOMAIN)).version
    url = f"{STATIC_URL}/roommate-card.js?v={version}"
    # Stier og kommandoer kan kun registreres én gang, også hvis integrationen genindlæses
    if DOMAIN not in hass.data:
        hass.data[DOMAIN] = {}
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND), True)]
        )
        websocket_api.async_register_command(hass, ws_subscribe)
        websocket_api.async_register_command(hass, ws_get)
        websocket_api.async_register_command(hass, ws_mates)
        websocket_api.async_register_command(hass, ws_site)
        websocket_api.async_register_command(hass, ws_address)
        websocket_api.async_register_command(hass, ws_models)
        websocket_api.async_register_command(hass, ws_ai)
        websocket_api.async_register_command(hass, ws_alerts)
        websocket_api.async_register_command(hass, ws_insurance)
        websocket_api.async_register_command(hass, ws_plants)
        _register_services(hass)
        hass.http.register_view(ModelView())
        hass.http.register_view(UploadView())
        for command in COMMANDS:
            websocket_api.async_register_command(hass, command)
    frontend.add_extra_js_url(hass, url)

    room_mate = entry.runtime_data = RoomMate(hass, url, entry, str(version))
    await room_mate.load()
    await hub.attach(hass, entry)
    hass.data[DOMAIN]["current"] = room_mate
    entry.async_on_unload(
        mates.join(
            hass,
            DOMAIN,
            "RoomMate",
            f"/{PANEL_URL}",
            **room_mate.guard.join(),
            trip=room_mate.trip,
            setup=room_mate.setup,
            use_setup=room_mate.use_setup,
            backup=room_mate.save_backup,
            look_backup=room_mate.look_backup,
            use_backup=room_mate.use_backup,
            find=room_mate.house.find_all,
            undo=room_mate.undo,
        )
    )
    async_dispatcher_send(hass, SIGNAL)  # kort, der allerede er åbne, får husene nu

    entry.async_on_unload(room_mate.away.stop)
    entry.async_on_unload(room_mate.guard.stop)
    entry.async_on_unload(room_mate.voice.stop)
    entry.async_on_unload(room_mate.remove_panels)
    entry.async_on_unload(lambda: frontend.remove_extra_js_url(hass, url))
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: RoomMateEntry) -> bool:
    """Fjern panelerne igen. Husene bliver liggende, så de er der ved en ny installation."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    hass.data[DOMAIN].pop("current", None)
    return True


async def async_remove_entry(hass: HomeAssistant, entry: RoomMateEntry) -> None:
    """Husene slettes ikke her. Det gøres i RoomMates menu, så ingen mister sit hus ved et uheld."""


def _loaded(hass: HomeAssistant) -> RoomMate | None:
    return hass.data.get(DOMAIN, {}).get("current")


@websocket_api.websocket_command({vol.Required("type"): "roommate/homes/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send husene nu, og hver gang de ændres."""

    @callback
    def _send() -> None:
        if room_mate := _loaded(hass):  # ellers kommer de, når RoomMate er klar
            found = {**room_mate.homes.public(), "dry": room_mate.guard.plants.dry}
            connection.send_message(websocket_api.event_message(msg["id"], found))

    mates.watch(connection, msg["id"], async_dispatcher_connect(hass, SIGNAL, _send))
    connection.send_result(msg["id"])
    _send()


@websocket_api.websocket_command({vol.Required("type"): "roommate/mates/subscribe"})
@callback
def ws_mates(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Det, de andre Mate-apps har til i dag, så det kan vises på tingene i huset."""
    waiting: Callable[[], None] | None = None

    @callback
    def _send(_now: Any = None) -> None:
        nonlocal waiting
        waiting = None
        rows = [
            {**row, "id": f"{app}:{row.get('id')}", "app": app}
            for app, found in mates.ask(hass, "today", DOMAIN).items()
            for row in found
            if row.get("text")
        ]
        connection.send_message(websocket_api.event_message(msg["id"], {"rows": rows[:60]}))

    @callback
    def _news(_app: str = "") -> None:
        """Flere nyheder lige efter hinanden bliver til én."""
        nonlocal waiting
        if waiting is None:
            waiting = async_call_later(hass, 1, _send)

    leave = [async_dispatcher_connect(hass, s, _news) for s in (mates.APPS, mates.NEWS)]

    @callback
    def _stop() -> None:
        for stop in (*leave, waiting):
            if stop:
                stop()

    mates.watch(connection, msg["id"], _stop)
    connection.send_result(msg["id"])
    _send()


@websocket_api.websocket_command(
    {vol.Required("type"): "roommate/homes/get", vol.Required("home"): str}
)
@websocket_api.require_admin
@callback
def ws_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Hele planen med fotos, til tegneværktøjet og til at hente som fil."""
    try:
        if (room_mate := _loaded(hass)) is None:
            raise PlanError("RoomMate is not set up")
        plan = room_mate.homes.get(msg["home"])["plan"]
    except PlanError as err:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, str(err))
        return
    connection.send_result(msg["id"], {"plan": plan})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "roommate/homes/address",
        vol.Required("text"): vol.All(str, vol.Length(3, 120)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_address(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Søg en dansk adresse. Den gemmes ikke."""
    if (room_mate := _loaded(hass)) is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "RoomMate is not set up")
        return
    params = {"tekst": msg["text"], "maksimum": "10", "token": room_mate.address_token}
    try:
        data = await room_mate.fetch("GET", f"{ADDRESS_URL}/soeg", params=params)
    except ValueError as err:
        connection.send_error(msg["id"], websocket_api.ERR_UNKNOWN_ERROR, str(err))
        return
    connection.send_result(msg["id"], {"addresses": address.suggestions(data)})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "roommate/homes/site",
        vol.Optional("zone"): str,
        vol.Optional("address"): vol.Match(address.UUID),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_site(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Slå bygningerne op ved en zone eller en adresse, når en administrator beder om det."""
    room_mate = _loaded(hass)
    result: dict[str, Any] = {"bbr": None, "bbr_error": None}
    try:
        if room_mate is None:
            raise ValueError("RoomMate is not set up")
        if number_id := msg.get("address"):
            params = {"token": room_mate.address_token}
            found = await room_mate.fetch("GET", f"{ADDRESS_URL}/{number_id}", params=params)
            lat, lon = address.point(found)
        else:
            number_id = None
            zone = hass.states.get(msg.get("zone", "zone.home"))
            if zone is not None and zone.domain == "zone":
                lat, lon = zone.attributes["latitude"], zone.attributes["longitude"]
            elif msg.get("zone", "zone.home") == "zone.home":
                lat, lon = hass.config.latitude, hass.config.longitude
            else:
                raise ValueError("place not found")
        result["buildings"] = await room_mate.buildings(lat, lon)
    except (KeyError, ValueError) as err:
        connection.send_error(msg["id"], websocket_api.ERR_UNKNOWN_ERROR, str(err))
        return
    if number_id and room_mate.entry.options.get(CONF_BBR_KEY):
        try:
            result["bbr"] = await room_mate.bbr(number_id)
        except ValueError as err:  # målene skal med, selv om BBR ikke svarer
            result["bbr_error"] = "key" if str(err) == "key" else "failed"
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "roommate/homes/models",
        vol.Required("do"): vol.In(["list", "search", "fetch", "delete"]),
        vol.Optional("text", default=""): vol.All(str, vol.Length(max=100)),
        vol.Optional("model", default=""): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_models(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """3D-modeller: se dem, der er hentet, søg i bibliotekerne, hent og slet."""
    if (room_mate := _loaded(hass)) is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "RoomMate is not set up")
        return
    models = room_mate.models
    try:
        if msg["do"] == "search":
            result = await models.search(msg["text"].strip())
        elif msg["do"] == "fetch":
            result = {"model": await models.fetch(msg["model"])}
        else:
            if msg["do"] == "delete":
                await models.delete(msg["model"])
            result = {"models": models.listed(), "keys": models.keys}
    except ModelError as err:
        connection.send_error(msg["id"], "model", str(err))
        return
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "roommate/homes/ai",
        vol.Required("entity"): vol.Match(r"^ai_task\.[a-z0-9_]+$"),
        vol.Required("images"): vol.All([str], vol.Length(min=1, max=8)),
        vol.Optional("notes"): vol.All([str], vol.Length(max=8)),
        vol.Required("kinds"): vol.All([str], vol.Length(max=200)),
        vol.Optional("language", default="en"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_ai(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Lad den AI, brugeren har valgt, læse billedet af plantegningen."""
    try:
        plan = await ai.read(
            hass, msg["entity"], msg["images"], msg["kinds"], msg["language"], msg.get("notes")
        )
    except ai.AIError as err:
        connection.send_error(msg["id"], "ai", str(err))
        return
    connection.send_result(msg["id"], {"plan": plan})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "roommate/homes/alerts",
        vol.Optional("settings"): dict,
        vol.Optional("test", default=False): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_alerts(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Hvem får besked, og om hvad?"""
    if (room_mate := _loaded(hass)) is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "RoomMate is not set up")
        return
    guard = room_mate.guard
    if "settings" in msg:
        await guard.change(msg["settings"])
    if msg["test"]:
        await guard.test()
    connection.send_result(msg["id"], {"settings": guard.settings, "phones": guard.phones()})


@websocket_api.websocket_command(
    {vol.Required("type"): "roommate/homes/insurance", vol.Required("home"): str}
)
@websocket_api.require_admin
@callback
def ws_insurance(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Listen til forsikringen."""
    try:
        if (room_mate := _loaded(hass)) is None:
            raise PlanError("RoomMate is not set up")
        found = room_mate.insurance(msg["home"])
    except PlanError as err:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, str(err))
        return
    connection.send_result(msg["id"], found)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "roommate/homes/plants",
        vol.Optional("watered"): vol.All([str], vol.Length(max=200)),
        vol.Optional("undo", default=False): bool,
        vol.Optional("care", default="water"): vol.In(("water", "feed", "pot")),
    }
)
@websocket_api.async_response
async def ws_plants(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Hvilke planter skal passes? Alle i huset må sige, at de har gjort det."""
    if (room_mate := _loaded(hass)) is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "RoomMate is not set up")
        return
    if "watered" in msg:
        await room_mate.guard.water(msg["watered"], msg["undo"], msg["care"])
    connection.send_result(msg["id"], {"rows": room_mate.guard.plants.rows()})


def _register_services(hass: HomeAssistant) -> None:
    def house() -> House:
        if (room_mate := _loaded(hass)) is None:
            raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")
        return room_mate.house

    async def good_night(call: ServiceCall) -> ServiceResponse:
        found = house()
        left = await found.shut_down() if call.data["shut_down"] else found.left()
        return {key: [found.name(e) for e in ids] for key, ids in left.items()}

    async def cosy_lights(call: ServiceCall) -> ServiceResponse:
        found = house()
        return {"lights": [found.name(e) for e in await found.cosy()]}

    async def find_thing(call: ServiceCall) -> ServiceResponse:
        hit = house().find(call.data["name"])
        return dict(zip(("name", "place", "room"), hit, strict=True)) if hit else {"name": None}

    optional, only = SupportsResponse.OPTIONAL, SupportsResponse.ONLY
    hass.services.async_register(
        DOMAIN,
        "good_night",
        good_night,
        vol.Schema({vol.Optional("shut_down", default=True): cv.boolean}),
        supports_response=optional,
    )
    hass.services.async_register(
        DOMAIN, "cosy_lights", cosy_lights, vol.Schema({}), supports_response=optional
    )
    hass.services.async_register(
        DOMAIN,
        "find_thing",
        find_thing,
        vol.Schema({vol.Required("name"): cv.string}),
        supports_response=only,
    )


def _command(name: str, schema: dict[Any, Any], action: Callable[[Homes, dict[str, Any]], Any]):
    """Lav en kommando, der ændrer husene. Kun for administratorer."""

    @websocket_api.websocket_command({vol.Required("type"): f"roommate/homes/{name}", **schema})
    @websocket_api.require_admin
    @websocket_api.async_response
    async def handler(
        hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
    ) -> None:
        room_mate = _loaded(hass)
        if room_mate is None:
            connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "RoomMate is not set up")
            return
        before = room_mate.homes.trash
        try:
            result = action(room_mate.homes, msg)
        except ConflictError as err:
            connection.send_error(msg["id"], "conflict", str(err))
            return
        except PlanError as err:
            connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
            return
        room_mate.undo_key = ""
        answer = {"home": result}
        if name in ("delete", "reset") and room_mate.homes.trash is not before:
            answer["undo"] = room_mate.undo_key = token_hex(8)
        await room_mate.changed()
        connection.send_result(msg["id"], answer)

    return handler


HOME = {vol.Required("home"): str}
COMMANDS = [
    _command(
        "save",
        {
            **HOME,
            vol.Required("plan"): dict,
            vol.Optional("backup", default=False): bool,
            vol.Optional("rev"): int,
        },
        lambda homes, m: homes.save(m["home"], m["plan"], m["backup"], m.get("rev")),
    ),
    _command(
        "create",
        {vol.Required("name"): str, vol.Optional("plan"): dict},
        lambda homes, m: homes.create(m["name"], m.get("plan")),
    ),
    _command(
        "update",
        {**HOME, vol.Optional("name"): str, vol.Optional("sidebar"): bool},
        lambda homes, m: homes.update(m["home"], m.get("name"), m.get("sidebar")),
    ),
    _command("delete", HOME, lambda homes, m: homes.delete(m["home"])),
    _command("restore", HOME, lambda homes, m: homes.restore(m["home"])),
    _command("reset", {}, lambda homes, m: homes.reset()),
    _command("undelete", {}, lambda homes, m: homes.undelete()),
]
