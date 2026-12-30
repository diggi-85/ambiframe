"""Benachrichtigungen: notify.ambiframe_<display> und eines für alle Displays – erscheinen als Hinweis-Moment."""

from __future__ import annotations

from typing import Any

from homeassistant.components.notify import NotifyEntity, NotifyEntityFeature
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from . import AmbiframeConfigEntry
from .entity import AmbiframeEntity, async_setup_display_entities, hub_device
from .hub import DisplayHub


async def async_setup_entry(hass: HomeAssistant, entry: AmbiframeConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    async_setup_display_entities(hass, entry, async_add_entities, lambda hub, display: [DisplayNotify(hub, display, "notify")])
    async_add_entities([AllDisplaysNotify(entry.runtime_data.hub)])


class DisplayNotify(AmbiframeEntity, NotifyEntity):
    """Nachricht an ein Display."""

    _attr_supported_features = NotifyEntityFeature.TITLE

    async def async_send_message(self, message: str, title: str | None = None, **_: Any) -> None:
        self.hub.message([self.display_id], message, title)


class AllDisplaysNotify(NotifyEntity):
    """Nachricht an alle Displays (die Einstellung „Wo?“ unter Benachrichtigungen entscheidet, ob überall)."""

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "notify_all"
    _attr_unique_id = "ambiframe_notify_all"
    _attr_supported_features = NotifyEntityFeature.TITLE

    def __init__(self, hub: DisplayHub) -> None:
        self.hub = hub
        self._attr_device_info = hub_device()

    async def async_send_message(self, message: str, title: str | None = None, **_: Any) -> None:
        self.hub.message(None, message, title)
