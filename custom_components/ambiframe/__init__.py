"""Ambiframe – ruhiges Ambient-Display für Home Assistant.

Die Integration speichert Displays, Seiten, Widgets und Ereignisse, stellt sie über
die WebSocket-API bereit und registriert zwei Panels: den Editor in der Seitenleiste
und die Vollbild-Anzeige für Tablets und TVs.
"""

from __future__ import annotations

from contextlib import suppress
from pathlib import Path
import shutil
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import config_validation as cv, device_registry as dr, issue_registry as ir
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType

from . import panel, services, websocket
from .airplay import async_check_pairings
from .const import DATA_STREAM_VIEW, DOMAIN, SIGNAL_CONFIG_UPDATED, STORAGE_KEYS
from .fully import FullyLink
from .store import AmbiframeStore
from .stream import StreamView
from .doorlog import SnapshotView
from .news import NewsVideoView

PLATFORMS = [Platform.BINARY_SENSOR, Platform.BUTTON, Platform.CAMERA, Platform.NOTIFY, Platform.SELECT, Platform.SENSOR, Platform.SWITCH]

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

type AmbiframeConfigEntry = ConfigEntry[AmbiframeStore]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Dienste einmalig registrieren – sie prüfen selbst, ob ein Eintrag geladen ist."""
    services.async_setup_services(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: AmbiframeConfigEntry) -> bool:
    """Speicher laden, WebSocket-Befehle und Panels registrieren."""
    store = AmbiframeStore(hass)
    await store.async_load()
    entry.runtime_data = store
    hass.data[DOMAIN] = store

    websocket.async_register_commands(hass)
    if not hass.data.get(DATA_STREAM_VIEW):
        hass.data[DATA_STREAM_VIEW] = True
        hass.http.register_view(StreamView(hass))
        hass.http.register_view(SnapshotView(hass))
        hass.http.register_view(NewsVideoView(hass))
    await panel.async_register_panels(hass)

    store.hub.async_start()
    entry.async_on_unload(store.hub.async_stop)
    await store.summarizer.async_start()
    entry.async_on_unload(store.summarizer.async_stop)
    await store.doorlog.async_start()
    entry.async_on_unload(store.doorlog.async_stop)
    _async_sync_devices(hass, entry, store.config)
    async_check_pairings(hass, store.config)
    store.fully.async_listen()
    entry.async_on_unload(store.fully.async_stop)
    store.voice.async_start()
    entry.async_on_unload(store.voice.async_stop)
    # Nach dem Start: Fully nachziehen, falls sich Adresse oder Bedienmodus geändert haben (z. B. nach Umbenennung)
    async def _sync_fully(_hass: HomeAssistant) -> None:
        await store.fully.async_apply_all()

    entry.async_on_unload(async_at_started(hass, _sync_fully))

    @callback
    def _config_updated(config: dict[str, Any]) -> None:
        _async_sync_devices(hass, entry, config)
        async_check_pairings(hass, config)
        # Bedienmodus geändert → Fully umstellen; Auslöser fürs Wecken neu abonnieren
        store.fully.async_listen()
        hass.async_create_task(store.fully.async_apply_all())

    # Nach dem Neuladen der Integration: offene Displays haben noch die alte Konfiguration
    async_dispatcher_send(hass, SIGNAL_CONFIG_UPDATED, store.config)
    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_CONFIG_UPDATED, _config_updated))

    async def _options_updated(_hass: HomeAssistant, _entry: AmbiframeConfigEntry) -> None:
        # Apple TV gekoppelt → Hinweis unter Reparaturen verschwindet
        async_check_pairings(hass, store.config)

    entry.async_on_unload(entry.add_update_listener(_options_updated))

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


@callback
def _async_sync_devices(hass: HomeAssistant, entry: AmbiframeConfigEntry, config: dict[str, Any]) -> None:
    """Geräte gelöschter Displays entfernen, umbenannte Displays nachziehen."""
    names = {d["id"]: f"Ambiframe {d['name']}" for d in config.get("displays", [])}
    registry = dr.async_get(hass)
    for device in dr.async_entries_for_config_entry(registry, entry.entry_id):
        display_id = next((ident for domain, ident in device.identifiers if domain == DOMAIN), None)
        if display_id == "ambiframe":
            continue  # Gerät der Integration selbst (Zusammenfassung)
        if display_id not in names:
            registry.async_remove_device(device.id)
        elif device.name != names[display_id]:
            registry.async_update_device(device.id, name=names[display_id])


async def async_unload_entry(hass: HomeAssistant, entry: AmbiframeConfigEntry) -> bool:
    """Statische Pfade und WebSocket-Befehle bleiben bis zum Neustart, die Panels bis zum Deaktivieren oder Entfernen."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    if entry.disabled_by:
        panel.async_unregister_panels(hass)
    if store := hass.data.pop(DOMAIN, None):
        await store.airplay.async_stop_all()
        await store.fully.async_save_now()
        await store.stats.async_save_now()
        await store.history.async_save_now()
    return True


async def async_remove_entry(hass: HomeAssistant, entry: AmbiframeConfigEntry) -> None:
    """Ambiframe entfernt: Fully-Tablets so zurückstellen, wie sie vorher waren, und alles Gespeicherte löschen."""
    panel.async_unregister_panels(hass)
    await panel.async_remove_card_loader(hass)
    fully = FullyLink(hass, None)  # zum Zurückstellen reicht die gemerkte Gerätezuordnung
    await fully.async_load()
    await fully.async_restore_all()
    registry = ir.async_get(hass)
    for domain, issue_id in list(registry.issues):
        if domain == DOMAIN:
            ir.async_delete_issue(hass, DOMAIN, issue_id)
    for key in STORAGE_KEYS:
        await Store(hass, 1, key).async_remove()
    folder = Path(hass.config.path(DOMAIN))

    def _delete_pictures() -> None:
        shutil.rmtree(folder / "snapshots", ignore_errors=True)
        with suppress(OSError):  # noch eigene Dateien darin, oder es gab nie ein Bild
            folder.rmdir()

    await hass.async_add_executor_job(_delete_pictures)
