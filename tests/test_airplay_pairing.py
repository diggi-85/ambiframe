"""Eigene AirPlay-Kopplung: Ambiframe liest nichts aus dem Eintrag der Apple-TV-Integration."""

from __future__ import annotations

from types import SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import device_registry as dr, entity_registry as er, issue_registry as ir

from custom_components.ambiframe.airplay import apple_tv_target
from custom_components.ambiframe.const import DOMAIN

from .conftest import minimal_config

# pyatv meldet oft eine andere Kennung als die, unter der HA das Gerät führt
CONF = SimpleNamespace(identifier="OTHER", name="Wohnzimmer", address="192.0.2.10")


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    # Apple-TV-Eintrag mit „fremder“ Kopplung – darf nie benutzt werden
    atv = MockConfigEntry(domain="apple_tv", unique_id="AA:BB", data={"address": "192.0.2.99", "credentials": {"3": "FREMD"}})
    atv.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(config_entry_id=atv.entry_id, identifiers={("apple_tv", "AA:BB")})
    er.async_get(hass).async_get_or_create(
        "media_player", "apple_tv", "AA:BB", device_id=device.id, config_entry=atv, suggested_object_id="wohnzimmer"
    )
    entry = MockConfigEntry(domain=DOMAIN, title="Ambiframe", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def _handler(paired_after: list[bool]) -> MagicMock:
    """Nachgebauter pyatv-PairingHandler; has_paired der Reihe nach aus paired_after."""
    handler = MagicMock()
    handler.begin = AsyncMock()
    handler.finish = AsyncMock()
    handler.close = AsyncMock()
    type(handler).has_paired = property(lambda _: paired_after.pop(0))
    handler.service = SimpleNamespace(credentials="EIGEN")
    return handler


async def test_pairing_stores_own_key_and_cast_uses_it(hass: HomeAssistant) -> None:
    entry = await _setup(hass)
    with pytest.raises(ServiceValidationError, match="not paired with Ambiframe"):
        await apple_tv_target(hass, "media_player.wohnzimmer")

    handler = _handler([False, True])  # erst falscher PIN, dann richtig
    with (
        patch("custom_components.ambiframe.airplay.async_find", AsyncMock(return_value=CONF)),
        patch("pyatv.pair", AsyncMock(return_value=handler)),
    ):
        result = await hass.config_entries.options.async_init(entry.entry_id)
        assert result["step_id"] == "init"
        result = await hass.config_entries.options.async_configure(result["flow_id"], {"apple_tv": "media_player.wohnzimmer"})
        assert result["step_id"] == "pin"
        result = await hass.config_entries.options.async_configure(result["flow_id"], {"pin": "0000"})
        assert result["step_id"] == "pin" and result["errors"] == {"pin": "wrong_pin"}
        result = await hass.config_entries.options.async_configure(result["flow_id"], {"pin": "1234"})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert entry.options["airplay"] == {"AA:BB": {"name": "Wohnzimmer", "address": "192.0.2.10", "credentials": "EIGEN"}}
    assert handler.close.await_count == 2  # nach dem falschen PIN und nach dem Erfolg

    # Apple TV nicht gefunden → gemerkte Adresse; immer der eigene Schlüssel, nie der der Apple-TV-Integration
    with patch("custom_components.ambiframe.airplay.async_find", AsyncMock(return_value=None)):
        assert await apple_tv_target(hass, "media_player.wohnzimmer") == ("192.0.2.10", "EIGEN")
    assert await hass.config_entries.async_unload(entry.entry_id)


async def test_repair_issue_until_paired(hass: HomeAssistant, hass_ws_client: Any) -> None:
    entry = await _setup(hass)
    client = await hass_ws_client(hass)
    config = minimal_config()
    config["displays"][0]["stream"] = {"enabled": True, "tv": "media_player.wohnzimmer"}
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    issue_id = "airplay_pairing_media_player.wohnzimmer"
    assert ir.async_get(hass).async_get_issue(DOMAIN, issue_id)
    # Ambiframe entfernen → eigene Hinweise verschwinden mit
    ir.async_create_issue(hass, DOMAIN, "rest", is_fixable=False, severity=ir.IssueSeverity.WARNING, translation_key="airplay_pairing")

    hass.config_entries.async_update_entry(
        entry, options={"airplay": {"AA:BB": {"name": "W", "address": "192.0.2.10", "credentials": "EIGEN"}}}
    )
    await hass.async_block_till_done()
    assert ir.async_get(hass).async_get_issue(DOMAIN, issue_id) is None
    assert await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert not [i for (d, i) in ir.async_get(hass).issues if d == DOMAIN]


async def test_chromecast_and_others_play_via_play_media(hass: HomeAssistant) -> None:
    """Alles außer Apple TV bekommt den Stream wie bei camera.play_stream – ohne Kopplung."""
    from pytest_homeassistant_custom_component.common import async_mock_service  # noqa: PLC0415

    from custom_components.ambiframe.airplay import HLS_TYPE  # noqa: PLC0415

    entry = await _setup(hass)
    play = async_mock_service(hass, "media_player", "play_media")
    stop = async_mock_service(hass, "media_player", "media_stop")
    er.async_get(hass).async_get_or_create("media_player", "cast", "cc1", suggested_object_id="kueche_cast")
    hass.states.async_set("media_player.kueche_cast", "idle", {"supported_features": 512})  # PLAY_MEDIA
    caster = hass.data[DOMAIN].airplay
    url = "http://ha:8123/api/hls/abc/master_playlist.m3u8"

    await caster.async_start("media_player.kueche_cast", url)
    assert play[-1].data == {"entity_id": "media_player.kueche_cast", "media_content_id": url, "media_content_type": HLS_TYPE}
    # Cast: Empfänger-App startet (idle), dann buffering, dann playing – der Stream bleibt die ganze Zeit „unserer“
    for state in ("idle", "buffering", "playing"):
        hass.states.async_set("media_player.kueche_cast", state, {"supported_features": 512, "app_name": "Default Media Receiver", "media_content_id": url if state != "idle" else None})
        await hass.async_block_till_done()
        assert "media_player.kueche_cast" in caster._media, state
    assert caster.playing("media_player.kueche_cast")
    # Am Gerät etwas anderes gestartet → nicht mehr unser Stream
    hass.states.async_set("media_player.kueche_cast", "playing", {"supported_features": 512, "media_content_id": "x"})
    await hass.async_block_till_done()
    assert not caster.playing("media_player.kueche_cast")

    await caster.async_start("media_player.kueche_cast", url)
    await caster.async_stop("media_player.kueche_cast")
    assert stop and not caster.playing("media_player.kueche_cast")

    hass.states.async_set("media_player.radio", "idle", {"supported_features": 0})
    with pytest.raises(ServiceValidationError, match="media_player.radio cannot play videos"):
        await caster.async_start("media_player.radio", url)
    assert await hass.config_entries.async_unload(entry.entry_id)


async def test_pairing_from_studio(hass: HomeAssistant, hass_ws_client: Any) -> None:
    """Das Studio koppelt über denselben Ablauf wie „Konfigurieren“."""
    entry = await _setup(hass)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/airplay/status", "entity_id": "media_player.wohnzimmer"})
    assert (await client.receive_json())["result"] == {"apple_tv": True, "paired": False}
    await client.send_json_auto_id({"type": "ambiframe/airplay/status", "entity_id": "media_player.gibtsnicht"})
    assert (await client.receive_json())["result"] == {"apple_tv": False, "paired": False}

    handler = _handler([False, True])
    with (
        patch("custom_components.ambiframe.airplay.async_find", AsyncMock(return_value=CONF)),
        patch("pyatv.pair", AsyncMock(return_value=handler)),
    ):
        await client.send_json_auto_id({"type": "ambiframe/airplay/pair", "entity_id": "media_player.wohnzimmer"})
        res = (await client.receive_json())["result"]
        assert res["step"] == "pin"
        await client.send_json_auto_id({"type": "ambiframe/airplay/pair", "flow_id": res["flow_id"], "pin": "0000"})
        res = (await client.receive_json())["result"]
        assert res["step"] == "pin" and res["errors"] == {"pin": "wrong_pin"}
        # Abbrechen und neu beginnen: der alte Ablauf ist danach weg
        await client.send_json_auto_id({"type": "ambiframe/airplay/pair", "flow_id": res["flow_id"], "abort": True})
        assert (await client.receive_json())["result"]["step"] == "abort"
        assert not hass.config_entries.options.async_progress()
        await client.send_json_auto_id({"type": "ambiframe/airplay/pair", "entity_id": "media_player.wohnzimmer"})
        res = (await client.receive_json())["result"]
        await client.send_json_auto_id({"type": "ambiframe/airplay/pair", "flow_id": res["flow_id"], "pin": "1234"})
        assert (await client.receive_json())["result"] == {"step": "done"}
    await hass.async_block_till_done()
    await client.send_json_auto_id({"type": "ambiframe/airplay/status", "entity_id": "media_player.wohnzimmer"})
    assert (await client.receive_json())["result"] == {"apple_tv": True, "paired": True}

    # Apple TV antwortet nicht → Fehler, kein offener Ablauf bleibt hängen
    with patch("custom_components.ambiframe.airplay.async_find", AsyncMock(return_value=None)):
        await client.send_json_auto_id({"type": "ambiframe/airplay/pair", "entity_id": "media_player.wohnzimmer"})
        res = (await client.receive_json())["result"]
    assert res["step"] == "init" and res["errors"]
    assert not hass.config_entries.options.async_progress()
    assert await hass.config_entries.async_unload(entry.entry_id)
