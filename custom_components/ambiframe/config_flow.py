"""Einrichtung von Ambiframe – ein Eintrag, keine Eingaben nötig. Unter „Konfigurieren“: Apple TV für AirPlay koppeln."""

from __future__ import annotations

import logging
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import selector
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)


class AmbiframeConfigFlow(ConfigFlow, domain=DOMAIN):
    """Legt den einzigen Ambiframe-Eintrag an; alles Weitere passiert im Editor-Panel."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title="Ambiframe", data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> AmbiframeOptionsFlow:
        return AmbiframeOptionsFlow()


class AmbiframeOptionsFlow(OptionsFlow):
    """Apple TV mit Ambiframe koppeln: Gerät wählen, PIN vom Fernseher eingeben – der Schlüssel bleibt bei Ambiframe."""

    def __init__(self) -> None:
        self._pairing: Any = None
        self._conf: Any = None
        self._identifiers: set[str] = set()

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        from .airplay import async_find, tv_identifiers  # noqa: PLC0415

        errors: dict[str, str] = {}
        if user_input is not None:
            try:
                self._identifiers = tv_identifiers(self.hass, user_input["apple_tv"])
                self._conf = await async_find(self.hass, self._identifiers)
            except HomeAssistantError:
                errors["apple_tv"] = "not_apple_tv"
            else:
                if self._conf is None:
                    errors["apple_tv"] = "not_found"
                else:
                    return await self._async_begin()
        schema = vol.Schema(
            {
                vol.Required("apple_tv"): selector.EntitySelector(
                    selector.EntitySelectorConfig(integration="apple_tv", domain="media_player")
                )
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema, errors=errors)

    async def _async_begin(self, errors: dict[str, str] | None = None) -> ConfigFlowResult:
        """Kopplung starten – das Apple TV zeigt daraufhin einen PIN."""
        from pyatv import pair  # noqa: PLC0415
        from pyatv.const import Protocol  # noqa: PLC0415

        try:
            self._pairing = await pair(self._conf, Protocol.AirPlay, self.hass.loop, session=async_get_clientsession(self.hass))
            await self._pairing.begin()
        except Exception as err:  # noqa: BLE001 – pyatv wirft viele eigene Fehler
            _LOGGER.warning("Ambiframe: Kopplung mit %s ließ sich nicht starten: %s", self._conf.name, err)
            await self._async_close()
            return self.async_abort(reason="pairing_failed")
        return self._pin_form(errors)

    def _pin_form(self, errors: dict[str, str] | None = None) -> ConfigFlowResult:
        return self.async_show_form(
            step_id="pin",
            data_schema=vol.Schema({vol.Required("pin"): str}),
            description_placeholders={"name": self._conf.name},
            errors=errors or {},
        )

    async def async_step_pin(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is None:
            return self._pin_form()
        try:
            self._pairing.pin(user_input["pin"])
            await self._pairing.finish()
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Ambiframe: Kopplung fehlgeschlagen: %s", err)
        if not self._pairing.has_paired:
            # Falscher PIN: Das Apple TV braucht eine neue Runde und zeigt einen neuen PIN
            await self._async_close()
            return await self._async_begin({"pin": "wrong_pin"})
        credentials = self._pairing.service.credentials
        await self._async_close()
        # Unter den Kennungen ablegen, unter denen HA das Gerät führt – so findet das Abspielen sie wieder
        pairing = {"name": self._conf.name, "address": str(self._conf.address), "credentials": credentials}
        pairings = {**self.config_entry.options.get("airplay", {}), **dict.fromkeys(self._identifiers, pairing)}
        return self.async_create_entry(data={**self.config_entry.options, "airplay": pairings})

    async def _async_close(self) -> None:
        if self._pairing is not None:
            pairing, self._pairing = self._pairing, None
            try:
                await pairing.close()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("Ambiframe: Kopplung ließ sich nicht sauber schließen", exc_info=True)

    @callback
    def async_remove(self) -> None:
        """Dialog abgebrochen – offene Verbindung zum Apple TV schließen."""
        if self._pairing is not None:
            self.hass.async_create_task(self._async_close())
