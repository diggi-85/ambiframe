"""„Nie wieder zeigen“: gilt auf allen Displays, übersteht einen Neustart und verrät nichts über das Album."""

from __future__ import annotations

import json
from typing import Any

from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.ambiframe import hidden
from custom_components.ambiframe.const import DOMAIN

from .test_integration import setup_ambiframe  # noqa: F401
from .test_pin import _ask


async def test_hide_and_show_again(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_storage: dict[str, Any], hass_read_only_access_token: str, monkeypatch: Any  # noqa: F811
) -> None:
    store = hass.data[DOMAIN]
    store.hub.runtime("kueche")
    store.hub.runtime("flur")
    told: list[tuple] = []
    monkeypatch.setattr(store.hub, "command", lambda display, cmd, **data: told.append((display, cmd, data)))
    # ein Tablet ohne Admin-Rechte darf das
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    hide = {"type": "ambiframe/photos/hide", "photo": "foto-1"}
    for _ in range(2):  # zwei Displays zugleich: einmal gemerkt, einmal gemeldet
        assert (await _ask(tablet, **hide, on=True))["success"]
    assert (await _ask(tablet, type="ambiframe/photos/hidden"))["result"] == ["foto-1"]
    assert told == [(d, "photo", {"id": "foto-1", "hidden": True}) for d in ("display", "kueche", "flur")]
    assert hass_storage["ambiframe_hidden_photos"]["data"] == {"ids": ["foto-1"]}
    assert "foto-1" not in json.dumps(store.config)

    again = hidden.HiddenPhotos(hass)
    await again.async_load()
    assert again.ids == ["foto-1"]

    assert (await _ask(tablet, **hide, on=False))["success"]
    assert store.hidden.ids == []
    assert not (await _ask(tablet, type="ambiframe/photos/hide", photo="", on=True))["success"]


async def test_oldest_drop_out(hass: HomeAssistant, monkeypatch: Any) -> None:
    monkeypatch.setattr(hidden, "MAX_HIDDEN", 2)
    photos = hidden.HiddenPhotos(hass)
    for x in "abc":
        await photos.async_set(x, True)
    assert photos.ids == ["b", "c"]
