"""RoomMate: dit hjem i 3D, bygget ud fra områderne i Home Assistant."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from pathlib import Path
from typing import Any

import aiohttp
import voluptuous as vol
from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.loader import async_get_integration

from . import building
from .const import (
    DOMAIN,
    OVERPASS_URL,
    PANEL_URL,
    STATIC_URL,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .homes import ConflictError, Homes, migrate
from .plan import PlanError

SIGNAL = f"{DOMAIN}_homes"
FRONTEND = Path(__file__).parent / "frontend"


class HomeStore(Store[dict[str, Any]]):
    """Filen i .storage. Den kommer med i sikkerhedskopien."""

    async def _async_migrate_func(
        self, old_major_version: int, old_minor_version: int, old_data: dict[str, Any]
    ) -> dict[str, Any]:
        return migrate(old_data) if old_major_version == 1 else old_data


class RoomMate:
    """Husene og deres punkter i sidemenuen."""

    def __init__(self, hass: HomeAssistant, url: str) -> None:
        self.hass = hass
        self.url = url
        self.homes = Homes(None)
        self._store = HomeStore(hass, STORAGE_VERSION, STORAGE_KEY)
        self._panels: dict[str, str] = {}
        self.site_lock = asyncio.Lock()
        self.site_cache: dict[str, list[dict[str, Any]]] = {}

    async def load(self) -> None:
        self.homes = Homes(await self._store.async_load())
        await self.update_panels()

    async def changed(self) -> None:
        await self._store.async_save(self.homes.as_dict())
        await self.update_panels()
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
        websocket_api.async_register_command(hass, ws_site)
        for command in COMMANDS:
            websocket_api.async_register_command(hass, command)
    frontend.add_extra_js_url(hass, url)

    room_mate = entry.runtime_data = RoomMate(hass, url)
    await room_mate.load()
    hass.data[DOMAIN]["current"] = room_mate
    async_dispatcher_send(hass, SIGNAL)  # kort, der allerede er åbne, får husene nu

    entry.async_on_unload(room_mate.remove_panels)
    entry.async_on_unload(lambda: frontend.remove_extra_js_url(hass, url))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: RoomMateEntry) -> bool:
    """Fjern panelerne igen. Husene bliver liggende, så de er der ved en ny installation."""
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
            message = websocket_api.event_message(msg["id"], room_mate.homes.public())
            connection.send_message(message)

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL, _send)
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
    {vol.Required("type"): "roommate/homes/site", vol.Optional("zone", default="zone.home"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_site(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Slå bygningerne ved en zone op. Sker kun, når en administrator beder om det."""
    room_mate = _loaded(hass)
    zone = hass.states.get(msg["zone"]) if msg["zone"].startswith("zone.") else None
    lat = zone.attributes.get("latitude") if zone else hass.config.latitude
    lon = zone.attributes.get("longitude") if zone else hass.config.longitude
    if room_mate is None or lat is None or lon is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "place not found")
        return
    question = building.query(lat, lon)
    async with room_mate.site_lock:  # højst ét opslag ad gangen, og aldrig det samme to gange
        if question not in room_mate.site_cache:
            version = (await async_get_integration(hass, DOMAIN)).version
            agent = f"RoomMate/{version} (+https://github.com/Sipper2901/RoomMate)"
            try:
                async with async_get_clientsession(hass).post(
                    OVERPASS_URL,
                    data={"data": question},
                    headers={"User-Agent": agent},
                    timeout=aiohttp.ClientTimeout(total=30),
                ) as response:
                    response.raise_for_status()
                    data = await response.json(content_type=None)
                room_mate.site_cache[question] = building.buildings(data, lat, lon)
            except (aiohttp.ClientError, TimeoutError, ValueError) as err:
                connection.send_error(msg["id"], websocket_api.ERR_UNKNOWN_ERROR, str(err)[:200])
                return
    connection.send_result(msg["id"], {"buildings": room_mate.site_cache[question]})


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
        try:
            result = action(room_mate.homes, msg)
        except ConflictError as err:
            connection.send_error(msg["id"], "conflict", str(err))
            return
        except PlanError as err:
            connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
            return
        await room_mate.changed()
        connection.send_result(msg["id"], {"home": result})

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
