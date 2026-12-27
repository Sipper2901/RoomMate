"""Opsætning: der er intet at udfylde, huset tegnes i panelet. Nøgler er valgfrie."""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers.selector import TextSelector, TextSelectorConfig, TextSelectorType

from .const import (
    CONF_ADDRESS_TOKEN,
    CONF_BBR_KEY,
    CONF_POLYPIZZA_KEY,
    CONF_SKETCHFAB_KEY,
    DOMAIN,
)

SECRET = TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD))


class RoomMateConfigFlow(ConfigFlow, domain=DOMAIN):
    """Tilføj RoomMate med ét tryk."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title="RoomMate", data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return RoomMateOptions()


class RoomMateOptions(OptionsFlow):
    """Egne nøgler til 3D-modeller, BBR og adresser."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            keys = {k: v.strip() for k, v in user_input.items() if v and v.strip()}
            return self.async_create_entry(data=keys)
        schema = vol.Schema(
            {
                vol.Optional(k): SECRET
                for k in (CONF_SKETCHFAB_KEY, CONF_POLYPIZZA_KEY, CONF_BBR_KEY, CONF_ADDRESS_TOKEN)
            }
        )
        return self.async_show_form(
            step_id="init",
            data_schema=self.add_suggested_values_to_schema(schema, self.config_entry.options),
        )
