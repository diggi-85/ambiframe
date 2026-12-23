"""Diagnose-Download: hilfreich für Fehlerberichte, aber nichts Privates darin."""

from __future__ import annotations

import json

from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.ambiframe.const import DOMAIN
from custom_components.ambiframe.diagnostics import async_get_config_entry_diagnostics, scrub

from .conftest import minimal_config


async def test_diagnostics_contains_no_secrets(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, title="Ambiframe", data={}, options={"airplay": {"abc": {"credentials": "GEHEIM-airplay"}}})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    hass.states.async_set("sensor.kaputt", "unavailable")
    config = minimal_config()
    page = config["pages"][0]
    page["background"] = {"type": "camera", "url": "http://nutzer:GEHEIM-kamera@10.1.2.3/bild.jpg?token=GEHEIM-token"}
    page["widgets"] += [
        {"id": "wlan", "type": "wifi", "x": 0, "y": 2, "w": 4, "h": 4, "options": {"ssid": "GEHEIM-netz", "password": "GEHEIM-wlan"}},
        {"id": "wert", "type": "value", "x": 4, "y": 2, "w": 4, "h": 4, "options": {"entity": "sensor.kaputt"}},
        {"id": "text", "type": "text", "x": 0, "y": 6, "w": 4, "h": 1, "options": {"text": "GEHEIM-notiz von anna@example.org"}},
        {"id": "tage", "type": "countdown", "x": 4, "y": 6, "w": 4, "h": 1, "options": {"items": [{"name": "GEHEIM-geburtstag", "date": "2027-01-01"}]}},
    ]
    config["photos"] = {"icloud": "https://photos.icloud.com/shared/album/GEHEIM", "google": "https://photos.app.goo.gl/GEHEIM"}
    store = entry.runtime_data
    await store.async_save(config)
    # Das Protokoll kommt vom Gerät – Fehlertexte enthalten gern Adressen
    store.hub.connect("kueche", "c1", "Tablet", "v", lambda _msg: None)
    log = [{"at": 1, "kind": "error", "text": "Load http://10.1.2.3:8123/GEHEIM failed"}]
    store.hub.report("kueche", "c1", "start", False, "v", None, {"log": log, "why": ["GEHEIM-seite ist dran"]})

    result = await async_get_config_entry_diagnostics(hass, entry)
    text = json.dumps(result)
    assert "GEHEIM" not in text
    assert "10.1.2.3" not in text
    assert "anna@example.org" not in text
    # Trotzdem brauchbar: Aufbau, Kacheln, kaputte Entitäten, Gerät mit lesbarem Protokoll
    assert result["unavailable_entities"] == {"sensor.kaputt": "unavailable"}
    assert result["widgets"]["wifi"] == 1
    assert result["config"]["pages"][0]["widgets"][2]["options"]["entity"] == "sensor.kaputt"
    client = result["displays"]["kueche"]["clients"][0]
    assert client["name"] == "Tablet"
    assert client["health"]["log"][0]["text"] == "Load **REDACTED** failed"

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


def test_scrub_keeps_entities_and_switches() -> None:
    kept = {"text": "sensor.ki", "title": "", "image": None, "card": True}
    assert scrub(kept) == kept
    assert scrub({"rows": [{"url": "rtsp://a:b@cam/1"}]}) == {"rows": [{"url": "**REDACTED**"}]}
    assert scrub({"card": {"type": "x", "name": "privat"}}) == {"card": "**REDACTED**"}
