"""Bericht für „Fehler melden“: brauchbar, aber ohne Namen, Entitäten, Adressen oder eigene Texte."""

from __future__ import annotations

from typing import Any

from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.ambiframe.const import DOMAIN

from .conftest import minimal_config
from .test_integration import setup_ambiframe  # noqa: F401
from .test_pin import _ask


async def test_report_says_enough_but_nothing_private(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    store = hass.data[DOMAIN]
    hass.states.async_set("sensor.geheim_handy", "unavailable", {"friendly_name": "GEHEIM Handy"})
    config = minimal_config()
    config["pages"][0] |= {"id": "geheim-seite", "name": "GEHEIM Seite"}
    config["pages"][0]["widgets"] += [
        {"id": "w", "type": "value", "x": 4, "y": 2, "w": 4, "h": 4, "options": {"entity": "sensor.geheim_handy", "label": "Mia"}},
    ]
    config["displays"] = [{"id": "geheim-display", "name": "GEHEIM Display", "touch": "control", "playlist": [{"page": "geheim-seite"}]}]
    await store.async_save(config)
    store.hub.connect("geheim-display", "c1", "Fully Kiosk · GEHEIM Tablet", "alt", lambda _msg: None)
    store.family.data["stars"] = {"Leni": 3}
    log = [
        {"at": 1766845800000, "kind": "error", "text": "Cannot read properties of undefined (reading 'options')"},
        {"at": 1766845800000, "kind": "error", "text": "Cannot read properties of undefined (reading 'Leni')"},
        {"at": 1766845800000, "kind": "error", "text": "Cannot read properties of undefined (reading 'entries')"},
        {"at": 1766845800000, "kind": "error", "text": "Cannot read properties of undefined (reading 'Mia')"},
        {"at": 1766845800000, "kind": "error", "text": "mia.x is not a function"},
        {"at": 1766845800000, "kind": "error", "text": "Failed to fetch http://10.1.2.3:8123/geheim"},
        {"at": 1766845800000, "kind": "error", "text": "GEHEIM eigener Text"},
        {"at": 1766845800000, "kind": "start", "text": "GEHEIM Grund", "cause": "crash"},
        {"at": "GEHEIM", "kind": "GEHEIM"},
        "GEHEIM",
    ]
    health = {"log": log, "why": ["GEHEIM ist dran"], "screen": "1280×800@1.5", "uptime": 7200, "memory": 0.34, "stalls": "GEHEIM", "fps": 24, "saver": True}
    store.hub.report("geheim-display", "c1", "geheim-seite", False, "GEHEIM alt", "GEHEIM Notfall", health)

    result = (await _ask(await hass_ws_client(hass), type="ambiframe/bugreport"))["result"]
    text = result["text"]
    for private in ("geheim", "mia", "leni", "10.1.2.3", "8123"):
        assert private not in text.lower()
    assert result["version"] in text and result["ha"] in text
    assert "Tiles: clock 1, value 1" in text
    assert "Entities without a value: sensor 1" in text
    assert "Display 1: 1 pages, touch control, connected" in text
    assert "- Fully Kiosk, 1280×800@1.5, other version (?), running for 2.0 h, memory 34%, 24 frames per second (saving graphics), in emergency mode" in text
    assert "error: Cannot read properties of undefined (reading 'entries')" in text
    assert "error: Cannot read properties of undefined (reading …)" in text
    assert "error: Cannot read properties of undefined (reading 'options')" in text
    assert "error: … is not a function" in text
    assert "error: Failed to fetch\n" in text
    assert "error: (text left out)" in text
    assert "started (crash)" in text
