"""RoomMate: dit hjem i 3D, bygget ud fra områderne i Home Assistant."""

from __future__ import annotations

from pathlib import Path
from typing import Any

import voluptuous as vol
from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.loader import async_get_integration

from .const import DOMAIN, PANEL_URL, STATIC_URL, STORAGE_KEY, STORAGE_VERSION
from .plan import EMPTY, PlanError, check_plan

SIGNAL = f"{DOMAIN}_plan"
FRONTEND = Path(__file__).parent / "frontend"


class PlanStore:
    """Holder planen og gemmer den i .storage, så den kommer med i sikkerhedskopien."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.plan: dict[str, Any] = dict(EMPTY)

    async def load(self) -> None:
        self.plan = await self._store.async_load() or dict(EMPTY)

    async def save(self, plan: dict[str, Any]) -> None:
        await self._store.async_save(plan)
        self.plan = plan
        async_dispatcher_send(self.hass, SIGNAL)


type RoomMateEntry = ConfigEntry[PlanStore]


async def async_setup_entry(hass: HomeAssistant, entry: RoomMateEntry) -> bool:
    """Sæt sidepanelet, kortet og gemningen op."""
    store = PlanStore(hass)
    await store.load()
    entry.runtime_data = store

    version = (await async_get_integration(hass, DOMAIN)).version
    url = f"{STATIC_URL}/roommate-card.js?v={version}"
    # Stier, kort og kommandoer kan kun registreres én gang, også hvis integrationen genindlæses
    if not hass.data.get(DOMAIN):
        hass.data[DOMAIN] = True
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(FRONTEND), True)]
        )
        websocket_api.async_register_command(hass, ws_subscribe)
        websocket_api.async_register_command(hass, ws_save)
    frontend.add_extra_js_url(hass, url)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL,
        webcomponent_name="roommate-panel",
        sidebar_title="RoomMate",
        sidebar_icon="mdi:home-city-outline",
        module_url=url,
        embed_iframe=False,
        require_admin=False,
    )

    @callback
    def _cleanup() -> None:
        frontend.async_remove_panel(hass, PANEL_URL)
        frontend.remove_extra_js_url(hass, url)

    entry.async_on_unload(_cleanup)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: RoomMateEntry) -> bool:
    """Fjern panelet igen. Planen bliver liggende, så huset er der ved en ny installation."""
    return True


def _store(hass: HomeAssistant) -> PlanStore | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data if entries else None


@websocket_api.websocket_command({vol.Required("type"): "roommate/plan/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send planen nu, og hver gang den ændres."""

    @callback
    def _send() -> None:
        store = _store(hass)
        connection.send_message(
            websocket_api.event_message(msg["id"], {"plan": store.plan if store else EMPTY})
        )

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL, _send)
    connection.send_result(msg["id"])
    _send()


@websocket_api.websocket_command(
    {vol.Required("type"): "roommate/plan/save", vol.Required("plan"): dict}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Gem planen. Kun for administratorer."""
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "RoomMate is not set up")
        return
    try:
        plan = check_plan(msg["plan"])
    except PlanError as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    await store.save(plan)
    connection.send_result(msg["id"])
