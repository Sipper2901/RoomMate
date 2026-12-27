"""Kontakten til Feriehjem, så den også kan bruges i automatiseringer."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN


async def async_setup_entry(
    hass: HomeAssistant, entry: Any, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    async_add_entities([AwaySwitch(entry)])


class AwaySwitch(SwitchEntity):
    """Tændt: lyset følger en normal uge, når ingen er hjemme."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "away"

    def __init__(self, entry: Any) -> None:
        self.away = entry.runtime_data.away
        self._attr_unique_id = "away"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, "home")}, name="RoomMate", entry_type=DeviceEntryType.SERVICE
        )

    async def async_added_to_hass(self) -> None:
        self.away.changed = self.async_write_ha_state

    async def async_will_remove_from_hass(self) -> None:
        self.away.changed = lambda: None

    @property
    def is_on(self) -> bool:
        return self.away.on

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self.away.info

    async def async_turn_on(self, **kwargs: Any) -> None:
        await self.away.turn_on()

    async def async_turn_off(self, **kwargs: Any) -> None:
        await self.away.turn_off()
