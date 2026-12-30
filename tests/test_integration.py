"""Integration in einem echten HA-Kern: Einrichtung, Speichern, Startkonfiguration und WebSocket-Rechte."""

from __future__ import annotations

import asyncio
from pathlib import Path
import re
from typing import Any
from unittest.mock import patch
from urllib.parse import unquote

import pytest
import yaml
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from homeassistant import config_entries
from homeassistant.core import Context, HomeAssistant, callback
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import ServiceValidationError, Unauthorized

from custom_components.ambiframe.const import DOMAIN, STORAGE_KEYS
from custom_components.ambiframe.validation import validate_config
from custom_components.ambiframe.websocket import _saved_templates

from .conftest import minimal_config


@pytest.fixture
async def setup_ambiframe(hass: HomeAssistant) -> MockConfigEntry:
    """Ambiframe einrichten und nach dem Test sauber entladen (keine Timer bleiben liegen)."""
    entry = MockConfigEntry(domain=DOMAIN, title="Ambiframe", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    yield entry
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()


async def test_config_flow_creates_single_entry(hass: HomeAssistant) -> None:
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": config_entries.SOURCE_USER})
    assert result["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["title"] == "Ambiframe"


async def test_default_config_is_valid(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    hass.states.async_set("weather.home", "sunny", {"friendly_name": "Zuhause"})
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/default"})
    msg = await client.receive_json()
    assert msg["success"], msg
    validate_config(msg["result"])


async def test_save_and_read_config(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    msg = await client.receive_json()
    assert msg["success"], msg
    await client.send_json_auto_id({"type": "ambiframe/config"})
    msg = await client.receive_json()
    assert msg["result"]["displays"][0]["id"] == "kueche"


async def test_invalid_config_is_not_saved(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    client = await hass_ws_client(hass)
    bad = minimal_config()
    bad["displays"][0]["playlist"] = [{"page": "fehlt"}]
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": bad})
    msg = await client.receive_json()
    assert not msg["success"]
    assert "fehlt" in msg["error"]["message"]


async def test_non_admin_cannot_save(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_read_only_access_token: str
) -> None:
    client = await hass_ws_client(hass, hass_read_only_access_token)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    msg = await client.receive_json()
    assert not msg["success"]
    assert msg["error"]["code"] == "unauthorized"


async def test_admin_only_commands(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_read_only_access_token: str
) -> None:
    """Konten ohne Admin (Tablets) dürfen nichts ändern und keine KI-Abrufe auslösen."""
    client = await hass_ws_client(hass, hass_read_only_access_token)
    for cmd in ("ambiframe/config/default", "ambiframe/config/previous", "ambiframe/config/versions", "ambiframe/summary/generate"):
        await client.send_json_auto_id({"type": cmd})
        msg = await client.receive_json()
        assert not msg["success"] and msg["error"]["code"] == "unauthorized", cmd
    # ruft beliebige Adressen ab – nie für Tablets ohne Admin
    await client.send_json_auto_id({"type": "ambiframe/news_check", "feed": "http://router.local/"})
    msg = await client.receive_json()
    assert not msg["success"] and msg["error"]["code"] == "unauthorized"


async def test_news_only_fetches_known_feeds(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Displays können den Server keine beliebigen Adressen abrufen lassen – nur fertige oder eingetragene Feeds."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    with patch("custom_components.ambiframe.news.NewsService.async_items", return_value=[]) as items:
        await client.send_json_auto_id({"type": "ambiframe/news", "feeds": ["http://192.0.2.1/intern", "tagesschau"]})
        assert (await client.receive_json())["success"]
    assert "http://192.0.2.1/intern" not in items.call_args.args[0]


def test_saved_templates_are_collected() -> None:
    config = minimal_config()
    config["pages"][0]["widgets"][0]["options"] = {"text": "{{ states('sensor.a') }}", "plain": "kein Jinja"}
    config["pages"][0]["show_if"] = [{"condition": "template", "value_template": "{% if true %}1{% endif %}"}]
    found = _saved_templates(config, set())
    assert found == {"{{ states('sensor.a') }}", "{% if true %}1{% endif %}"}


async def test_template_rights(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_read_only_access_token: str
) -> None:
    """Admins dürfen jede Vorlage auswerten, andere Benutzer nur gespeicherte."""
    hass.states.async_set("sensor.aussen", "11.4")
    saved = "{{ states('sensor.aussen') }} °C"
    config = minimal_config()
    config["pages"][0]["widgets"][0]["options"] = {"text": saved}
    admin = await hass_ws_client(hass)
    await admin.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await admin.receive_json())["success"]

    # Admin: beliebige Vorlage
    await admin.send_json_auto_id({"type": "ambiframe/template/subscribe", "template": "{{ 1 + 1 }}"})
    assert (await admin.receive_json())["success"]
    event = await admin.receive_json()
    assert event["event"] == {"result": 2}

    reader = await hass_ws_client(hass, hass_read_only_access_token)
    # Nicht gespeichert → abgelehnt
    await reader.send_json_auto_id({"type": "ambiframe/template/subscribe", "template": "{{ states.person | list }}"})
    msg = await reader.receive_json()
    assert not msg["success"] and msg["error"]["code"] == "unauthorized"
    # Gespeichert → erlaubt und live
    await reader.send_json_auto_id({"type": "ambiframe/template/subscribe", "template": saved})
    assert (await reader.receive_json())["success"]
    event = await reader.receive_json()
    assert event["event"] == {"result": "11.4 °C"}


async def test_display_pause_from_tablet(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/display/pause", "display_id": "kueche", "paused": True})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/displays/status"})
    status = (await client.receive_json())["result"]
    assert status["kueche"]["paused"] is True
    await client.send_json_auto_id({"type": "ambiframe/display/pause", "display_id": "kueche", "paused": False})
    assert (await client.receive_json())["success"]


async def test_unknown_display_ids_are_rejected(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Erfundene Display-IDs legen weder Einträge noch Pause-Timer an (jedes Konto darf diese Befehle schicken)."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    for cmd in (
        {"type": "ambiframe/display/connect", "display_id": "erfunden", "client_id": "x"},
        {"type": "ambiframe/display/report", "display_id": "erfunden", "client_id": "x"},
        {"type": "ambiframe/display/pause", "display_id": "erfunden", "paused": True},
    ):
        await client.send_json_auto_id(cmd)
        msg = await client.receive_json()
        assert not msg["success"] and msg["error"]["code"] == "unknown_display"
    await client.send_json_auto_id({"type": "ambiframe/displays/status"})
    assert "erfunden" not in (await client.receive_json())["result"]


async def test_safe_mode_switch_and_reason(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Schalter „Notfallmodus“ erzwingt ihn; ein Gerät meldet seinen eigenen Grund im Herzschlag."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()

    # Gerät meldet sich an und bekommt „hello“ mit safe=False
    await client.send_json_auto_id({"type": "ambiframe/display/connect", "display_id": "kueche", "client_id": "tab", "name": "Tablet"})
    assert (await client.receive_json())["success"]
    hello = (await client.receive_json())["event"]
    assert hello["command"] == "hello" and hello["safe"] is False

    switch = "switch.ambiframe_kuche_safe_mode"
    assert hass.states.get(switch).state == "off"
    await hass.services.async_call("switch", "turn_on", {"entity_id": switch}, blocking=True)
    assert (await client.receive_json())["event"] == {"command": "safe", "on": True}
    assert hass.states.get(switch).state == "on"

    await client.send_json_auto_id(
        {"type": "ambiframe/display/report", "display_id": "kueche", "client_id": "tab", "page": None, "safe": "Anzeigefehler"}
    )
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.states.get(switch).attributes["grund"] == "Anzeigefehler"


async def test_heartbeat_tells_whether_the_display_is_registered(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Nach einem Neustart kann die Anmeldung verloren sein – die Antwort auf den Herzschlag sagt es dem Gerät."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    report = {"type": "ambiframe/display/report", "display_id": "kueche", "client_id": "tab"}
    await client.send_json_auto_id(report)
    assert (await client.receive_json())["result"]["known"] is False
    await client.send_json_auto_id({"type": "ambiframe/display/connect", "display_id": "kueche", "client_id": "tab"})
    assert (await client.receive_json())["success"]
    assert (await client.receive_json())["event"]["command"] == "hello"
    await client.send_json_auto_id(report)
    assert (await client.receive_json())["result"]["known"] is True


async def test_reload_keeps_panels_and_updates_open_displays(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_storage: dict[str, Any]) -> None:
    """Fehlt die Seite beim Neuladen auch nur kurz, springt HA auf den Tablets zur Übersicht."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/config/subscribe"})
    assert (await client.receive_json())["success"]
    assert (await client.receive_json())["event"]["config"]["displays"][0]["name"] == "Küche"

    hass_storage[DOMAIN]["data"]["displays"][0]["name"] = "Bad"
    seen: list[bool] = []

    @callback
    def ask(_: Any) -> None:
        # Offene Displays fragen erst, wenn sie die Nachricht haben – frühestens im nächsten Durchlauf der Schleife
        hass.loop.call_soon(lambda: seen.append("ambiframe-display" in hass.data["frontend_panels"]))

    hass.bus.async_listen("panels_updated", ask)
    assert await hass.config_entries.async_reload(setup_ambiframe.entry_id)
    await hass.async_block_till_done()
    assert seen and all(seen)
    assert (await client.receive_json())["event"]["config"]["displays"][0]["name"] == "Bad"


async def test_panels_leave_when_disabled(hass: HomeAssistant) -> None:
    entry = MockConfigEntry(domain=DOMAIN, title="Ambiframe", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.config_entries.async_set_disabled_by(entry.entry_id, config_entries.ConfigEntryDisabler.USER)
    await hass.async_block_till_done()
    assert "ambiframe-display" not in hass.data["frontend_panels"]


async def test_card_loader_is_added_once_and_leaves_with_the_integration(hass: HomeAssistant, hass_ws_client: Any) -> None:
    """Nur wer Ambiframe als Dashboard-Karte zeigt, bekommt die Ressource, die nach einem HA-Neustart auf die Karte wartet."""
    entry = MockConfigEntry(domain=DOMAIN, title="Ambiframe", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    client = await hass_ws_client(hass)

    async def ask(**msg: Any) -> Any:
        await client.send_json_auto_id(msg)
        answer = await client.receive_json()
        assert answer["success"], answer
        return answer["result"]

    await ask(type="ambiframe/config/save", config=minimal_config())
    await ask(type="lovelace/resources/create", res_type="module", url="/local/andere.js")
    beat = {"type": "ambiframe/display/report", "display_id": "kueche", "client_id": "ipad"}
    await ask(**beat, health={"uptime": 1})
    assert [r["url"] for r in await ask(type="lovelace/resources")] == ["/local/andere.js"]
    for _ in range(2):
        await ask(**beat, health={"uptime": 1, "card": True})
    other, loader = await ask(type="lovelace/resources")
    assert loader["type"] == "module" and "ambiframe-card.js" in unquote(loader["url"]) and "/ambiframe_static/version.json" in unquote(loader["url"])

    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert await ask(type="lovelace/resources") == [other]
    assert "ambiframe-display" not in hass.data["frontend_panels"]


async def test_removing_deletes_everything_stored(hass: HomeAssistant, hass_ws_client: Any, hass_storage: dict[str, Any], tmp_path: Path) -> None:
    """Wer Ambiframe löscht, behält weder Seiten noch Standbilder von der Tür; fremde Dateien bleiben."""
    hass.config.config_dir = str(tmp_path)
    entry = MockConfigEntry(domain=DOMAIN, title="Ambiframe", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    client = await hass_ws_client(hass)
    for name in ("Küche", "Bad"):
        config = minimal_config()
        config["displays"][0]["name"] = name
        await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
        assert (await client.receive_json())["success"]
    await hass.async_add_executor_job(hass.data[DOMAIN].doorlog._write, "1-klingel.jpg", b"bild")
    (tmp_path / DOMAIN / "eigenes.txt").write_text("bleibt")
    for key in STORAGE_KEYS:
        hass_storage.setdefault(key, {"version": 1, "key": key, "data": {}})
    hass_storage["andere"] = {"version": 1, "key": "andere", "data": {}}

    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert [k for k in hass_storage if k.startswith(DOMAIN)] == []
    assert "andere" in hass_storage
    assert [p.name for p in (tmp_path / DOMAIN).iterdir()] == ["eigenes.txt"]


def test_every_store_is_known() -> None:
    """Neue Speicher-Dateien müssen in STORAGE_KEYS stehen, sonst bleiben sie beim Löschen liegen."""
    found = set()
    for file in Path("custom_components/ambiframe").glob("*.py"):
        for key in re.findall(r"= Store\(hass, \w+, ([^,)]+)", file.read_text()):
            found.add(DOMAIN + re.sub(r'f"\{\w+\}|"', "", key) if key.startswith("f") else DOMAIN)
    assert found == set(STORAGE_KEYS)


async def test_previous_config_is_kept(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    client = await hass_ws_client(hass)
    first = minimal_config()
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": first})
    assert (await client.receive_json())["success"]
    second = minimal_config()
    second["pages"][0]["name"] = "Geändert"
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": second})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/config/previous"})
    previous = (await client.receive_json())["result"]
    assert previous["pages"][0]["name"] == "Start"


async def test_versions_keep_history_and_merge_quick_saves(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Verlauf: jede Änderung eine Fassung mit „was“, schnelles Nachspeichern ersetzt die letzte; ältere sind abrufbar."""
    from datetime import timedelta

    from homeassistant.util import dt as dt_util

    client = await hass_ws_client(hass)

    async def save(name: str) -> None:
        cfg = minimal_config()
        cfg["pages"][0]["name"] = name
        await client.send_json_auto_id({"type": "ambiframe/config/save", "config": cfg})
        assert (await client.receive_json())["success"]

    async def listing() -> list[dict[str, Any]]:
        await client.send_json_auto_id({"type": "ambiframe/config/versions"})
        return (await client.receive_json())["result"]

    await save("Start")
    start = len(await listing())
    await save("Eins")
    await save("Zwei")  # gleich danach: ersetzt die letzte Fassung statt neue anzulegen
    items = await listing()
    assert len(items) == start
    assert any(c[0] == "pages" and c[2] == "Zwei" for c in items[0]["changes"])
    assert "config" not in items[0] and items[0]["user"]
    later = dt_util.utcnow() + timedelta(minutes=10)
    with patch("custom_components.ambiframe.versions.dt_util.utcnow", return_value=later):
        await save("Drei")
    items = await listing()
    assert len(items) == start + 1
    assert items[0]["changes"] == [["pages", "changed", "Drei"]]
    await client.send_json_auto_id({"type": "ambiframe/config/version", "n": items[1]["n"]})
    assert (await client.receive_json())["result"]["pages"][0]["name"] == "Zwei"
    await client.send_json_auto_id({"type": "ambiframe/config/version", "n": 999})
    assert (await client.receive_json())["error"]["code"] == "not_found"


async def test_fresh_install_starts_wizard(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Frisch angelegte Konfiguration: Assistent soll starten; nach dem Speichern nicht mehr."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config"})
    config = (await client.receive_json())["result"]
    assert config["setup_complete"] is False
    assert config["displays"][0]["id"] == "display"
    config["setup_complete"] = True
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    assert hass.data[DOMAIN].config["setup_complete"] is True


async def test_offline_notification(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Meldet sich ein Display „notify“ Minuten nicht, erscheint eine Benachrichtigung – und verschwindet, wenn es zurück ist."""
    from datetime import timedelta

    from homeassistant.components.persistent_notification import _async_get_or_create_notifications

    config = minimal_config()
    config["displays"][0]["watchdog"] = {"notify": 5}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()

    hub = setup_ambiframe.runtime_data.hub
    display = hub.display_config("kueche")
    rt = hub.runtime("kueche")
    notes = _async_get_or_create_notifications(hass)
    key = "ambiframe_offline_kueche"

    hub._check_offline(display, rt, hub.started + timedelta(minutes=4))
    assert key not in notes  # noch zu früh
    hub._check_offline(display, rt, hub.started + timedelta(minutes=6))
    assert key in notes and "Küche" in notes[key]["message"]

    # Display meldet sich wieder → Benachrichtigung weg
    await client.send_json_auto_id({"type": "ambiframe/display/connect", "display_id": "kueche", "client_id": "tab", "name": "Tablet"})
    assert (await client.receive_json())["success"]
    hub._check_offline(display, rt, hub.started + timedelta(minutes=7))
    assert key not in notes
    assert rt.offline_notified is False


async def test_watchdog_reloads_the_ha_app(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Meldet sich ein iPad nach dem Neustart nicht, bekommt die HA-App den Befehl zum Neuladen – einmal, nicht alle 30 s."""
    from datetime import timedelta

    config = minimal_config()
    config["displays"][0]["watchdog"] = {"app": "mobile_app_ipad", "after": 60}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    hub = setup_ambiframe.runtime_data.hub

    # Die App ist noch nicht geladen: nichts tun, aber beim nächsten Mal wieder versuchen
    await hub._async_watchdog(hub.started + timedelta(seconds=70))
    calls: list[Any] = []

    async def notify(call: Any) -> None:
        calls.append(call.data["message"])

    hass.services.async_register("notify", "mobile_app_ipad", notify)
    await hub._async_watchdog(hub.started + timedelta(seconds=50))
    await hass.async_block_till_done()
    assert calls == []
    for seconds in (100, 130):
        await hub._async_watchdog(hub.started + timedelta(seconds=seconds))
    await hass.async_block_till_done()
    assert calls == ["kiosk_reload"]

    # Nur Geräte mit der HA-App, keine beliebige notify-Aktion
    config["displays"][0]["watchdog"] = {"app": "persistent_notification"}
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert not (await client.receive_json())["success"]


async def test_watchdog_leaves_the_ha_app_alone_on_another_dashboard(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Karte verlassen (anderes Dashboard offen): nicht neu laden. Verbindung abgerissen: neu laden."""
    from datetime import timedelta

    from homeassistant.util import dt as dt_util

    config = minimal_config()
    config["displays"][0]["watchdog"] = {"app": "mobile_app_ipad", "after": 60}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    hub = setup_ambiframe.runtime_data.hub
    calls: list[Any] = []

    async def notify(call: Any) -> None:
        calls.append(call.data["message"])

    hass.services.async_register("notify", "mobile_app_ipad", notify)
    display_id = config["displays"][0]["id"]

    async def connect() -> int:
        await client.send_json_auto_id({"type": "ambiframe/display/connect", "display_id": display_id, "client_id": "ipad"})
        answer = await client.receive_json()
        assert answer["success"]
        await client.receive_json()  # hello
        return answer["id"]

    async def silence() -> None:
        await hub._async_watchdog(dt_util.utcnow() + timedelta(seconds=90))
        await hass.async_block_till_done()

    subscription = await connect()
    await client.send_json_auto_id({"type": "unsubscribe_events", "subscription": subscription})
    assert (await client.receive_json())["success"]
    await silence()
    assert calls == []

    await connect()  # zurück auf der Karte, dann reißt die Verbindung ab
    await client.close()
    await hass.async_block_till_done()
    assert not hub.runtime(display_id).clients
    await silence()
    assert calls == ["kiosk_reload"]


async def test_displays_wait_for_the_restart_after_an_update(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, monkeypatch: pytest.MonkeyPatch) -> None:
    """Neue Dateien, aber HA läuft noch mit den alten: Displays laden erst nach dem Neustart neu."""
    hub = setup_ambiframe.runtime_data.hub
    disk = {"version": "alt"}
    monkeypatch.setattr(hub, "_read_version", lambda: (1.0, disk["version"]))
    hub._running_version = ""
    assert await hub.async_display_version() == "alt"
    disk["version"] = "neu"
    assert await hub.async_display_version() == ""
    assert await hub.async_frontend_version() == "neu"
    hub._running_version = ""  # frischer Start
    assert await hub.async_display_version() == "neu"


async def test_offline_notification_off_or_sleeping(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Ohne „notify“ und bei ausgeschaltetem Bildschirm keine Benachrichtigung."""
    from datetime import timedelta

    from homeassistant.components.persistent_notification import _async_get_or_create_notifications

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    hub = setup_ambiframe.runtime_data.hub
    rt = hub.runtime("kueche")
    hub._check_offline(hub.display_config("kueche"), rt, hub.started + timedelta(hours=3))
    assert "ambiframe_offline_kueche" not in _async_get_or_create_notifications(hass)

    rt.asleep = True
    hub._check_offline({"id": "kueche", "name": "Küche", "watchdog": {"notify": 5}}, rt, hub.started + timedelta(hours=3))
    assert "ambiframe_offline_kueche" not in _async_get_or_create_notifications(hass)


async def test_google_album_only_when_configured(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, aioclient_mock: Any) -> None:
    """Sicherheitsgrenze: Displays dürfen nur eingetragene Alben abrufen lassen (kein beliebiger Abruf über HA)."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/photos/google", "url": "https://photos.app.goo.gl/Fremd"})
    msg = await client.receive_json()
    assert not msg["success"] and msg["error"]["code"] == "unknown_album"
    aioclient_mock.get("https://photos.app.goo.gl/Mein", text='["https://lh3.googleusercontent.com/pw/AbC",400,300')
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config(photos={"google": "https://photos.app.goo.gl/Mein"})})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/photos/google", "url": "https://photos.app.goo.gl/Mein"})
    msg = await client.receive_json()
    assert msg["success"] and msg["result"][0]["url"].endswith("=w2560-h1440")


async def test_placeholder_rejects_unknown_source(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/photos/placeholder", "source": "flickr"})
    assert not (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/photos/placeholder", "source": "samples"})
    msg = await client.receive_json()
    assert msg["success"] and len(msg["result"]) >= 6


async def test_older_config_loads_unchanged_after_update(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, example_config: dict) -> None:
    """Nach dem Update muss niemand neu anfangen: eine Konfiguration aus 0.6 lädt, Bing bleibt Bing."""
    old = {**example_config, "photos": {"folder": "media-source://media_source/local/ambiframe", "bing": True, "bing_mix": False, "credit": True}}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": old})
    msg = await client.receive_json()
    assert msg["success"], msg
    await client.send_json_auto_id({"type": "ambiframe/config"})
    cfg = (await client.receive_json())["result"]
    assert cfg["photos"]["placeholder"] == "bing" and cfg["photos"]["placeholder_mix"] is False
    assert [p["id"] for p in cfg["pages"]] == [p["id"] for p in example_config["pages"]]
    assert [e["id"] for e in cfg["events"]] == [e["id"] for e in example_config["events"]]


async def test_route_only_for_configured_sensors(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, aioclient_mock: AiohttpClientMocker) -> None:
    """Sicherheit: Displays lassen den Server nur Strecken zu eingetragenen Sensoren abfragen."""
    hass.states.async_set("sensor.weg", "28", {"origin": "51.5,7.0", "destination": "51.4,7.2"})
    aioclient_mock.get(re.compile(r"https://router\.project-osrm\.org/.*"), json={"routes": [{"geometry": {"coordinates": [[7.0, 51.5], [7.2, 51.4]]}}]})
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/route", "entity": "sensor.weg"})
    msg = await client.receive_json()
    assert not msg["success"] and msg["error"]["code"] == "unknown_route"
    config = minimal_config()
    config["pages"][0]["widgets"].append({"id": "p", "type": "commute", "x": 6, "y": 0, "w": 5, "h": 3, "options": {"routes": [{"entity": "sensor.weg"}]}})
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/route", "entity": "sensor.weg"})
    msg = await client.receive_json()
    assert msg["success"] and msg["result"]["end"] == [51.4, 7.2]


async def test_doorlog_records_snapshot_once_per_minute(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, tmp_path: Any) -> None:
    """„Wer war an der Tür?“: Klingel springt an → Standbild + Eintrag; gleich danach noch einmal → kein zweites Bild."""
    from homeassistant.components.camera import Image

    config = minimal_config()
    config["events"] = [{"id": "klingel", "kind": "alarm", "entity": "binary_sensor.klingel", "to": "on", "title": "Es klingelt", "where": "Haustür", "camera": "camera.tuer", "enabled": True}]
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    store = hass.data["ambiframe"]
    store.doorlog.dir = tmp_path
    hass.states.async_set("binary_sensor.klingel", "off")
    await hass.async_block_till_done()
    with patch("custom_components.ambiframe.doorlog.camera.async_get_image", return_value=Image("image/jpeg", b"\xff\xd8jpeg")) as grab:
        for state in ("on", "off", "on"):
            hass.states.async_set("binary_sensor.klingel", state)
            await hass.async_block_till_done()
    assert grab.call_count == 1  # zweites Klingeln binnen einer Minute: kein neues Bild
    await client.send_json_auto_id({"type": "ambiframe/doorlog"})
    entries = (await client.receive_json())["result"]
    assert len(entries) == 1 and entries[0]["title"] == "Es klingelt" and entries[0]["where"] == "Haustür"
    assert "authSig=" in entries[0]["url"]  # ohne Anmeldung kein Bild
    assert (tmp_path / entries[0]["file"]).read_bytes() == b"\xff\xd8jpeg"


async def test_doorlog_bell_and_motion_share_one_shot(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, tmp_path: Any) -> None:
    """Klingel und Bewegung zugleich: ein Abruf, zwei Einträge; nach einem Fehler wird neu abgerufen."""
    from homeassistant.components.camera import Image
    from homeassistant.exceptions import HomeAssistantError

    log = hass.data["ambiframe"].doorlog
    log.dir = tmp_path
    bell, motion = ({"id": i, "title": i, "camera": "camera.tuer"} for i in ("klingel", "bewegung"))
    with patch("custom_components.ambiframe.doorlog.camera.async_get_image", side_effect=[HomeAssistantError("weg"), Image("image/jpeg", b"\xff\xd8")]) as grab:
        await log.async_record(bell)
        assert log.entries == []
        await asyncio.gather(log.async_record(bell), log.async_record(motion))
    assert grab.call_count == 2
    assert {e["event"] for e in log.entries} == {"klingel", "bewegung"}


async def test_still_is_shared_and_limited_to_moment_cameras(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Fortlaufende Standbilder: ein Abruf für zwei Displays, fremde Kameras und Fehler werden gemeldet."""
    from homeassistant.components.camera import Image
    from homeassistant.exceptions import HomeAssistantError

    config = minimal_config()
    config["events"] = [{"id": "klingel", "kind": "alarm", "entity": "binary_sensor.klingel", "to": "on", "title": "Es klingelt", "camera": "camera.tuer", "enabled": True}]
    one, two = await hass_ws_client(hass), await hass_ws_client(hass)
    await one.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await one.receive_json())["success"]
    go = asyncio.Event()

    async def slow(*_: Any, **__: Any) -> Image:
        await go.wait()
        return Image("image/jpeg", b"jpg")

    with patch("custom_components.ambiframe.doorlog.camera.async_get_image", side_effect=slow) as grab:
        for client in (one, two):
            await client.send_json_auto_id({"type": "ambiframe/still", "entity": "camera.tuer"})
        await asyncio.sleep(0.05)
        go.set()
        for client in (one, two):
            assert (await client.receive_json())["result"] == {"image": "data:image/jpeg;base64,anBn"}
    assert grab.call_count == 1
    await one.send_json_auto_id({"type": "ambiframe/still", "entity": "camera.fremd"})
    assert (await one.receive_json())["error"]["code"] == "unknown_camera"
    hass.data["ambiframe"].doorlog._shots.clear()
    with patch("custom_components.ambiframe.doorlog.camera.async_get_image", side_effect=HomeAssistantError("weg")):
        await one.send_json_auto_id({"type": "ambiframe/still", "entity": "camera.tuer"})
        assert (await one.receive_json())["error"]["code"] == "no_image"


async def test_doorlog_ignores_restart_and_unavailable(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, tmp_path: Any) -> None:
    """Auslöser „jede Änderung“: erster Zustand nach dem Start und Rückkehr aus „nicht verfügbar“ sind kein Klingeln."""
    from homeassistant.components.camera import Image

    config = minimal_config()
    config["events"] = [{"id": "knopf", "kind": "live", "entity": "sensor.klingelknopf", "to": "*", "title": "Klingel", "camera": "camera.tuer", "enabled": True}]
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": config})
    assert (await client.receive_json())["success"]
    hass.data["ambiframe"].doorlog.dir = tmp_path
    with patch("custom_components.ambiframe.doorlog.camera.async_get_image", return_value=Image("image/jpeg", b"\xff\xd8")) as grab:
        for state in ("idle", "unavailable", "idle"):  # Start, WLAN weg, wieder da
            hass.states.async_set("sensor.klingelknopf", state)
            await hass.async_block_till_done()
        assert grab.call_count == 0
        hass.states.async_set("sensor.klingelknopf", "pressed")
        await hass.async_block_till_done()
    assert grab.call_count == 1


async def test_snapshot_view_rejects_foreign_names(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_client: Any) -> None:
    client = await hass_client()
    assert (await client.get("/api/ambiframe/snapshot/..%2F..%2Fsecrets.yaml")).status in (400, 404)
    assert (await client.get("/api/ambiframe/snapshot/123-fehlt.jpg")).status == 404


async def test_guest_mode_from_display_and_switch(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """Gäste-Modus gilt für alle Displays: vom Tablet (Schnellmenü) oder vom Schalter in HA, im „hello“ enthalten."""
    from homeassistant.helpers import entity_registry as er

    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    await client.send_json_auto_id({"type": "ambiframe/display/connect", "display_id": "kueche", "client_id": "tab"})
    assert (await client.receive_json())["success"]
    assert (await client.receive_json())["event"]["guest"] is False

    switch = er.async_get(hass).async_get_entity_id("switch", DOMAIN, "ambiframe_guest")
    assert switch and hass.states.get(switch).state == "off"
    await hass.services.async_call("switch", "turn_on", {"entity_id": switch}, blocking=True)
    assert (await client.receive_json())["event"] == {"command": "guest", "on": True}
    assert hass.states.get(switch).state == "on"

    await client.send_json_auto_id({"type": "ambiframe/guest", "on": False})
    assert (await client.receive_json())["event"] == {"command": "guest", "on": False}
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.states.get(switch).state == "off"


async def test_notify_reaches_display_and_history(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:
    """notify.* und ambiframe.notify schicken den Hinweis an das verbundene Display und in die Mitteilungszentrale."""
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": minimal_config()})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    await client.send_json_auto_id({"type": "ambiframe/display/connect", "display_id": "kueche", "client_id": "t", "name": "Test"})
    assert (await client.receive_json())["success"]
    assert (await client.receive_json())["event"]["command"] == "hello"

    ids = sorted(s.entity_id for s in hass.states.async_all("notify"))
    assert ids == ["notify.ambiframe_kuche_message", "notify.ambiframe_message_to_all_displays"]
    entity = "notify.ambiframe_kuche_message"
    await hass.services.async_call("notify", "send_message", {"entity_id": entity, "title": "Küche", "message": "Essen ist fertig"}, blocking=True)
    event = (await client.receive_json())["event"]
    assert event["command"] == "notify" and event["title"] == "Küche" and event["message"] == "Essen ist fertig"

    res = await hass.services.async_call(DOMAIN, "notify", {"message": "Paket", "image": "camera.tuer", "target": "present"}, blocking=True, return_response=True)
    event = (await client.receive_json())["event"]
    assert event["id"] == res["id"] and event["image"] == "camera.tuer" and event["target"] == "present"

    store = hass.data[DOMAIN]
    assert [e["title"] for e in store.history.entries][-2:] == ["Küche – Essen ist fertig", "Paket"]

    with pytest.raises(Exception):
        await hass.services.async_call(DOMAIN, "notify", {"message": "x", "displays": ["erfunden"]}, blocking=True)


async def test_done_reaches_every_other_device(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_read_only_access_token: str
) -> None:
    """„Erledigt“ auf einem Gerät geht an alle anderen – auch an ein zweites mit demselben Display, nicht an das eigene."""
    store = setup_ambiframe.runtime_data
    config = minimal_config()
    config["displays"].append({**config["displays"][0], "id": "buero", "name": "Büro"})
    config["design"] = {"moments": {"done_everywhere": False}}
    await store.async_save(config)
    assert store.config["design"]["moments"] == {"done_everywhere": False}
    sent: dict[str, list[dict[str, Any]]] = {"a": [], "b": [], "c": []}
    store.hub.connect("kueche", "a", "Tablet", None, sent["a"].append)
    store.hub.connect("kueche", "b", "Handy", None, sent["b"].append)
    store.hub.connect("buero", "c", "iPad", None, sent["c"].append)
    # auch das Konto eines Displays ohne Admin-Rechte
    client = await hass_ws_client(hass, hass_read_only_access_token)
    msg = {"type": "ambiframe/display/done", "display_id": "kueche", "client_id": "a", "ids": ["waesche"]}
    await client.send_json_auto_id(msg)
    assert (await client.receive_json())["success"]
    assert sent == {"a": [], "b": [{"command": "done", "ids": ["waesche"]}], "c": [{"command": "done", "ids": ["waesche"]}]}
    for bad in ({"display_id": "erfunden"}, {"ids": []}, {"ids": ["x" * 101]}):
        await client.send_json_auto_id({**msg, **bad})
        assert not (await client.receive_json())["success"]


async def test_moment_on_real_display(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_read_only_access_token: str
) -> None:
    store = setup_ambiframe.runtime_data
    await store.async_save(minimal_config())
    msg = {"type": "ambiframe/display/test", "display_id": "kueche", "event": {"id": "klingel", "kind": "alarm"}}
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(msg)
    assert (await client.receive_json())["error"]["code"] == "offline"
    sent: list[dict[str, Any]] = []
    store.hub.connect("kueche", "c1", "Tablet", None, sent.append)
    await client.send_json_auto_id(msg)
    assert (await client.receive_json())["success"]
    assert sent == [{"command": "test", "event": {"id": "klingel", "kind": "alarm"}}]
    guest = await hass_ws_client(hass, hass_read_only_access_token)
    await guest.send_json_auto_id(msg)
    assert (await guest.receive_json())["error"]["code"] == "unauthorized"


async def test_import_config_service(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_admin_user: Any, hass_read_only_user: Any, tmp_path: Any) -> None:
    """Dienst „import_config“: nur Admins und Automationen, nur Dateien im Konfigurationsordner, nie eine kaputte Konfiguration."""
    store = hass.data[DOMAIN]
    names = lambda: [p["name"] for p in store.config["pages"]]  # noqa: E731

    async def run(data: dict[str, Any], user: Any = None) -> None:
        await hass.services.async_call(DOMAIN, "import_config", data, blocking=True, context=Context(user_id=user.id if user else None))

    def named(name: str) -> dict[str, Any]:
        config = minimal_config()
        config["pages"][0]["name"] = name
        return config

    before = names()
    with pytest.raises(Unauthorized):
        await run({"config": named("Fremd")}, hass_read_only_user)
    with pytest.raises(ServiceValidationError, match="configuration is invalid"):
        await run({"config": {"pages": "kaputt"}})
    with pytest.raises(ServiceValidationError):
        await run({"yaml": "a: [1"})
    with pytest.raises(ServiceValidationError):
        await run({})

    folder = tmp_path / "config"
    folder.mkdir()
    (tmp_path / "geheim.yaml").write_text(yaml.safe_dump(named("Geheim")), "utf-8")
    (folder / "gut.yaml").write_text(yaml.safe_dump(named("Aus Datei")), "utf-8")
    (folder / "umweg.yaml").symlink_to(tmp_path / "geheim.yaml")
    with patch.object(hass.config, "config_dir", str(folder)):
        for path in ("../geheim.yaml", str(tmp_path / "geheim.yaml"), "umweg.yaml"):
            with pytest.raises(ServiceValidationError, match="configuration folder"):
                await run({"file": path})
        with pytest.raises(ServiceValidationError, match="cannot be read"):
            await run({"file": "fehlt.yaml"})
        assert names() == before  # bis hier hat nichts die Konfiguration verändert
        with patch.object(store._store, "async_save"), patch.object(store._previous, "async_save"):
            await run({"file": "gut.yaml"})
    assert names() == ["Aus Datei"]
    await run({"config": named("Aus Automation")})
    assert names() == ["Aus Automation"]
    await run({"yaml": yaml.safe_dump(named("Vom Admin"))}, hass_admin_user)
    assert names() == ["Vom Admin"]
