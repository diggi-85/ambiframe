"""WebSocket-API: Konfiguration lesen, abonnieren, speichern; Bing-Bilder, Strompreise; Displays an- und abmelden."""

from __future__ import annotations

from base64 import b64encode
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, TemplateError
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.event import TrackTemplate, TrackTemplateResult, async_track_template_result
from homeassistant.helpers.template import Template

from .history import SIGNAL_HISTORY
from .const import DATA_WS_REGISTERED, DOMAIN, LANGUAGES, PLACEHOLDERS, SIGNAL_CONFIG_UPDATED
from .daily import ARTICLE_LANGUAGES, QUOTE_SOURCES
from .defaults import build_default_config
from .doorlog import camera_moments
from .lang import resolve_lang
from .news import PRESETS, VIDEO_SOURCES
from .summary import SIGNAL_SUMMARY_UPDATED
from .look import async_suggest
from .store import AmbiframeStore


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    if hass.data.get(DATA_WS_REGISTERED):
        return
    hass.data[DATA_WS_REGISTERED] = True
    for command in (
        ws_get_config,
        ws_subscribe_config,
        ws_save_config,
        ws_default_config,
        ws_bing_photos,
        ws_tibber_prices,
        ws_display_connect,
        ws_display_report,
        ws_display_pause,
        ws_guest,
        ws_kids,
        ws_displays_status,
        ws_news,
        ws_news_check,
        ws_news_video,
        ws_daily,
        ws_icloud_photos,
        ws_placeholder_photos,
        ws_google_photos,
        ws_route,
        ws_doorlog,
        ws_still,
        ws_summary_subscribe,
        ws_summary_generate,
        ws_look_suggest,
        ws_template_subscribe,
        ws_config_previous,
        ws_config_versions,
        ws_config_version,
        ws_history_subscribe,
        ws_history_add,
        ws_history_seen,
        ws_history_clear,
        ws_display_test,
        ws_pair_wait,
        ws_pair_assign,
        ws_airplay_status,
        ws_airplay_pair,
    ):
        websocket_api.async_register_command(hass, command)


def _store(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> AmbiframeStore | None:
    store: AmbiframeStore | None = hass.data.get(DOMAIN)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Ambiframe ist nicht eingerichtet")
    return store


def _display_store(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> AmbiframeStore | None:
    """Store nur für eingetragene Displays – sonst könnte jedes Konto beliebig viele Einträge und Pause-Timer anlegen."""
    store = _store(hass, connection, msg)
    if store is not None and not any(d.get("id") == msg["display_id"] for d in store.config.get("displays", [])):
        connection.send_error(msg["id"], "unknown_display", "Dieses Display ist nicht eingetragen")
        return None
    return store


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config"})
@callback
def ws_get_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.config)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config/subscribe"})
@callback
def ws_subscribe_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Schickt die Konfiguration sofort und nach jeder Änderung – so aktualisieren sich Displays live."""
    if (store := _store(hass, connection, msg)) is None:
        return

    @callback
    def forward(config: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {"config": config}))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_CONFIG_UPDATED, forward)
    connection.send_result(msg["id"])
    forward(store.config)


@websocket_api.websocket_command(
    {vol.Required("type"): "ambiframe/config/save", vol.Required("config"): dict, vol.Optional("language", default="de"): vol.In(LANGUAGES)}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        config = await store.async_save(msg["config"], msg["language"], connection.user.name if connection.user else None)
    except vol.Invalid as err:
        connection.send_error(msg["id"], "invalid_config", str(err))
        return
    connection.send_result(msg["id"], config)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config/default"})
@websocket_api.require_admin
@callback
def ws_default_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], build_default_config(hass))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/bing"})
@websocket_api.async_response
async def ws_bing_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], await store.async_bing_photos())


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/placeholder", vol.Required("source"): vol.In(PLACEHOLDERS)})
@websocket_api.async_response
async def ws_placeholder_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Platzhalter-Bilder (Beispielfotos, Wikimedia, Kunst, NASA, Picsum, Bing)."""
    if (store := _store(hass, connection, msg)) is not None:
        source = msg["source"]
        if source == "bing":
            photos = await store.async_bing_photos()
        else:
            photos = await store.photo_sources.async_photos(source, (hass.config.language or "en").split("-")[0])
        connection.send_result(msg["id"], photos)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/tibber/prices"})
@websocket_api.async_response
async def ws_tibber_prices(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Preisverlauf für das Strompreis-Widget – serverseitig geholt, damit Displays keine Admin-Rechte brauchen."""
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], {"homes": await store.async_tibber_prices()})
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "unavailable", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/display/connect",
        vol.Required("display_id"): str,
        vol.Required("client_id"): str,
        vol.Optional("name", default=""): str,
        vol.Optional("version"): str,
        # Aus Fully: Geräte-ID und Adresse von HA – für den Bedienmodus „Bildschirmschoner“
        vol.Optional("fully"): vol.Any(str, None),
        vol.Optional("origin"): vol.Any(str, None),
        # Aus Fully gelesen (JavaScript-Schnittstelle): Start-URL und Bildschirmschoner-Hintergrund vor jeder Änderung
        vol.Optional("fully_settings"): vol.Any(
            None,
            {
                vol.Optional("startURL"): vol.All(str, vol.Length(max=2048)),
                vol.Optional("screensaverWallpaperURL"): vol.All(str, vol.Length(max=2048)),
            },
        ),
    }
)
@websocket_api.async_response
async def ws_display_connect(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Ein Display meldet sich an und bekommt über dieses Abo Befehle (Seite, weiter, Pause, neu laden)."""
    if (store := _display_store(hass, connection, msg)) is None:
        return
    display_id = msg["display_id"]

    @callback
    def send(data: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], data))

    connection.subscriptions[msg["id"]] = store.hub.connect(display_id, msg["client_id"], msg["name"], msg.get("version"), send)
    connection.send_result(msg["id"])
    send({**store.hub.hello(display_id), "version": await store.hub.async_frontend_version()})
    store.fully.seen(display_id, msg.get("fully"), msg.get("origin"), msg.get("fully_settings"))
    # Für ein Ereignis aus dem Dashboard geholt → das Ereignis gleich zeigen
    if event_id := store.fully.take_pending(display_id):
        send({"command": "event", "id": event_id})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/display/report",
        vol.Required("display_id"): str,
        vol.Required("client_id"): str,
        vol.Optional("page"): vol.Any(str, None),
        vol.Optional("hidden", default=False): bool,
        vol.Optional("version"): str,
        vol.Optional("safe"): vol.Any(str, None),
        # Gerätezustand für die Zustand-Seite (Akku, Speicher, Protokoll …)
        vol.Optional("health"): dict,
    }
)
@websocket_api.async_response
async def ws_display_report(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Herzschlag eines Displays: aktuelle Seite, Bildschirm an/aus; Antwort enthält die installierte Version."""
    if (store := _display_store(hass, connection, msg)) is None:
        return
    known = store.hub.report(msg["display_id"], msg["client_id"], msg.get("page"), msg["hidden"], msg.get("version"), msg.get("safe"), msg.get("health"))
    connection.send_result(msg["id"], {"version": await store.hub.async_frontend_version(), "known": known})


@websocket_api.websocket_command(
    {vol.Required("type"): "ambiframe/display/pause", vol.Required("display_id"): str, vol.Required("paused"): bool}
)
@callback
def ws_display_pause(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Pause vom Display selbst (Antippen) – wie der Schalter in HA, damit beide denselben Stand haben."""
    if (store := _display_store(hass, connection, msg)) is None:
        return
    if msg["paused"]:
        store.hub.pause(msg["display_id"])
    else:
        store.hub.resume(msg["display_id"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): "ambiframe/display/test", vol.Required("display_id"): str, vol.Required("event"): dict}
)
@websocket_api.require_admin
@callback
def ws_display_test(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Studio: einen Moment jetzt auf einem echten Display zeigen – aus dem Entwurf, also auch vor dem Speichern."""
    if (store := _display_store(hass, connection, msg)) is None:
        return
    if not store.hub.runtime(msg["display_id"]).clients:
        connection.send_error(msg["id"], "offline", "Display ist nicht verbunden")
        return
    store.hub.command(msg["display_id"], "test", event=msg["event"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/guest", vol.Required("on"): bool})
@callback
def ws_guest(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Gäste-Modus vom Display aus (Schnellmenü) – wie der Schalter in HA, gilt für alle Displays."""
    if (store := _store(hass, connection, msg)) is None:
        return
    store.hub.set_guest(msg["on"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/kids", vol.Required("on"): bool})
@callback
def ws_kids(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Kinder-Modus vom Display aus (Schnellmenü) – wie der Schalter in HA, gilt für alle Displays."""
    if (store := _store(hass, connection, msg)) is None:
        return
    store.hub.set_kids(msg["on"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/displays/status"})
@callback
def ws_displays_status(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Welche Geräte gerade welches Display zeigen – für den Editor."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.hub.status())


def _configured_feeds(config: dict[str, Any]) -> set[str]:
    """Feeds, die in News-Widgets eingetragen sind – nur diese (und die fertigen Quellen) werden abgerufen."""
    feeds: set[str] = set()
    for page in config.get("pages", []):
        for widget in page.get("widgets", []):
            if widget.get("type") in ("news", "newsvideo"):
                for feed in (widget.get("options") or {}).get("feeds") or []:
                    # Text oder aus dem Editor-Listenfeld {"value": …}
                    value = feed.get("value") if isinstance(feed, dict) else feed
                    if isinstance(value, str):
                        feeds.add(value)
    # Nachrichten-Laufband über allen Seiten (design.news_band) – eigene Adressen dort sind ebenso erlaubt
    for feed in ((config.get("design") or {}).get("news_band") or {}).get("feeds") or []:
        value = feed.get("value") if isinstance(feed, dict) else feed
        if isinstance(value, str):
            feeds.add(value)
    return feeds


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/news",
        vol.Required("feeds"): [str],
        vol.Optional("limit", default=30): vol.All(int, vol.Range(min=1, max=100)),
    }
)
@websocket_api.async_response
async def ws_news(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Meldungen der gewünschten Feeds, neueste zuerst."""
    if (store := _store(hass, connection, msg)) is None:
        return
    allowed = set(PRESETS) | _configured_feeds(store.config)
    feeds = [f for f in msg["feeds"] if f in allowed]
    connection.send_result(msg["id"], {"items": await store.news.async_items(feeds, msg["limit"])})


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/news_check", vol.Required("feed"): vol.All(str, vol.Length(min=1, max=500))})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_news_check(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Editor: eine Quelle probeweise abrufen, bevor sie gespeichert wird (nur Admins – ruft beliebige Adressen ab)."""
    if (store := _store(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], await store.news.async_check(msg["feed"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/news_video", vol.Required("source"): vol.In(list(VIDEO_SOURCES))})
@websocket_api.async_response
async def ws_news_video(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Neueste Ausgabe einer Video-Nachrichtenquelle (tagesschau in 100 Sekunden)."""
    if (store := _store(hass, connection, msg)) is None:
        return
    connection.send_result(msg["id"], {"video": await store.news.async_video(msg["source"])})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/daily",
        vol.Required("kind"): vol.In(["article", "quote"]),
        # Optional aus dem Widget: Wikipedia-Sprache bzw. Zitat-Quelle (sonst nach der Sprache der Anzeige)
        vol.Optional("language"): vol.In(ARTICLE_LANGUAGES),
        vol.Optional("source"): vol.In(QUOTE_SOURCES),
    }
)
@websocket_api.async_response
async def ws_daily(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Wikipedia-Artikel des Tages oder Zitat (None, wenn nicht abrufbar)."""
    if (store := _store(hass, connection, msg)) is not None:
        lang = msg.get("language") or resolve_lang(hass, store.config)
        connection.send_result(msg["id"], await store.daily.async_get(msg["kind"], lang, msg.get("source")))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/icloud", vol.Optional("url"): str})
@websocket_api.async_response
async def ws_icloud_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Fotos eines iCloud-Albums – nur Alben, die im Design oder bei einem Display eingetragen sind."""
    if (store := _store(hass, connection, msg)) is not None:
        config = store.config
        known = {(config.get("photos") or {}).get("icloud")} | {
            (d.get("photos") or {}).get("icloud") for d in config.get("displays", [])
        }
        known.discard(None)
        url = msg.get("url") or (config.get("photos") or {}).get("icloud", "")
        if url and url not in known:
            connection.send_error(msg["id"], "unknown_album", "Dieses Album ist nicht eingetragen")
            return
        connection.send_result(msg["id"], await store.icloud.async_photos(url) if url else [])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/google", vol.Required("url"): str})
@websocket_api.async_response
async def ws_google_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Fotos eines geteilten Google-Fotos-Albums – nur Alben, die in der Konfiguration eingetragen sind."""
    if (store := _store(hass, connection, msg)) is not None:
        config = store.config
        known = {(config.get("photos") or {}).get("google")} | {(d.get("photos") or {}).get("google") for d in config.get("displays", [])}
        if msg["url"] not in known - {None}:
            connection.send_error(msg["id"], "unknown_album", "Dieses Album ist nicht eingetragen")
            return
        connection.send_result(msg["id"], await store.photo_sources.async_google(msg["url"]))


def _route_sensors(config: dict[str, Any]) -> set[str]:
    """Reisezeit-Sensoren aus Karten (routes) und Pendelzeit-Widgets – nur für diese wird ein Verlauf geholt."""
    found: set[str] = set()
    for page in config.get("pages", []):
        for widget in page.get("widgets", []):
            for item in (widget.get("options") or {}).get("routes") or []:
                entity = item.get("entity") if isinstance(item, dict) else item
                if isinstance(entity, str):
                    found.add(entity)
    return found


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/route", vol.Required("entity"): str})
@websocket_api.async_response
async def ws_route(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Streckenverlauf zum Reisezeit-Sensor für die Karte (None, wenn nicht ermittelbar)."""
    if (store := _store(hass, connection, msg)) is not None:
        if msg["entity"] not in _route_sensors(store.config):
            connection.send_error(msg["id"], "unknown_route", "Dieser Sensor ist in keiner Karte und keiner Pendelzeit eingetragen")
            return
        connection.send_result(msg["id"], await store.routes.async_route(msg["entity"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/doorlog"})
@callback
def ws_doorlog(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """„Wer war an der Tür?“ – letzte Klingel- und Kamera-Momente mit Bild (Links signiert, 2 h gültig)."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.doorlog.listing())


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/still", vol.Required("entity"): str})
@websocket_api.async_response
async def ws_still(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Aktuelles Standbild einer Moment-Kamera, solange das Livebild noch lädt – ein Abruf für alle Displays."""
    if (store := _store(hass, connection, msg)) is None:
        return
    if msg["entity"] not in {e["camera"] for e in camera_moments(store.config)}:
        connection.send_error(msg["id"], "unknown_camera", "Diese Kamera ist in keinem Moment eingetragen")
        return
    try:
        image = await store.doorlog.async_shot(msg["entity"], 0.8)
    except HomeAssistantError as err:
        connection.send_error(msg["id"], "no_image", str(err))
        return
    connection.send_result(msg["id"], {"image": f"data:{image.content_type};base64,{b64encode(image.content).decode()}"})


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/summary/subscribe"})
@callback
def ws_summary_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Aktuelle KI-Zusammenfassung und jede neue."""
    if (store := _store(hass, connection, msg)) is None:
        return

    @callback
    def forward(summary: dict[str, Any] | None) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], {"summary": summary}))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_SUMMARY_UPDATED, forward)
    connection.send_result(msg["id"])
    forward(store.summarizer.summary)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/look/suggest",
        vol.Required("colors"): vol.All([vol.Match(r"^#[0-9a-fA-F]{6}$")], vol.Length(min=1, max=6)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_look_suggest(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Look zum Foto: Gemini schlägt Stil, Akzent und Atmosphäre zu den Fotofarben vor (Studio → Aussehen)."""
    if (store := _store(hass, connection, msg)) is None:
        return
    result = await async_suggest(hass, store.summarizer._ai_task(), msg["colors"], resolve_lang(hass, store.config))
    if result is None:
        connection.send_error(msg["id"], "failed", "Kein Vorschlag – Gemini (ai_task) einrichten, Details im HA-Log")
    else:
        connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/summary/generate"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_summary_generate(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Jetzt neu erstellen (Editor-Knopf)."""
    if (store := _store(hass, connection, msg)) is None:
        return
    result = await store.summarizer.async_generate()
    if result is None:
        connection.send_error(msg["id"], "failed", "Zusammenfassung konnte nicht erstellt werden – Details im HA-Log")
    else:
        connection.send_result(msg["id"], result)


def _saved_templates(obj: Any, found: set[str]) -> set[str]:
    """Alle Jinja-Vorlagen der gespeicherten Konfiguration (Texte mit {{ … }} oder {% … %})."""
    if isinstance(obj, str):
        if "{{" in obj or "{%" in obj:
            found.add(obj)
    elif isinstance(obj, dict):
        for value in obj.values():
            _saved_templates(value, found)
    elif isinstance(obj, list):
        for value in obj:
            _saved_templates(value, found)
    return found


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/template/subscribe", vol.Required("template"): str})
@callback
def ws_template_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Jinja-Vorlage live auswerten – auch für Displays ohne Admin-Benutzer, dann aber nur gespeicherte Vorlagen.

    HAs eigenes render_template ist Admins vorbehalten. Ambiframe rechnet deshalb selbst; ein normaler Benutzer kann
    so nur Vorlagen auswerten, die ein Admin in die Konfiguration geschrieben hat – im Editor (Admin) geht alles.
    """
    if (store := _store(hass, connection, msg)) is None:
        return
    source: str = msg["template"]
    if not connection.user.is_admin and source not in _saved_templates(store.config, set()):
        connection.send_error(msg["id"], "unauthorized", "Nur gespeicherte Vorlagen")
        return

    @callback
    def listener(event: Any, updates: list[TrackTemplateResult]) -> None:
        result = updates.pop().result
        if isinstance(result, TemplateError):
            connection.send_message(websocket_api.event_message(msg["id"], {"error": str(result)}))
        else:
            connection.send_message(websocket_api.event_message(msg["id"], {"result": result}))

    try:
        info = async_track_template_result(hass, [TrackTemplate(Template(source, hass), None)], listener)
    except TemplateError as err:
        connection.send_error(msg["id"], "template_error", str(err))
        return
    connection.subscriptions[msg["id"]] = info.async_remove
    connection.send_result(msg["id"])
    hass.loop.call_soon_threadsafe(info.async_refresh)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config/previous"})
@websocket_api.require_admin
@callback
def ws_config_previous(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Die Fassung vor dem letzten Speichern – zum Zurückholen im Editor."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.previous)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config/versions"})
@websocket_api.require_admin
@callback
def ws_config_versions(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Änderungsverlauf ohne die Fassungen selbst: Nummer, Zeit, Person, was sich änderte."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.versions.listing())


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config/version", vol.Required("n"): int})
@websocket_api.require_admin
@callback
def ws_config_version(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Eine Fassung aus dem Verlauf – der Editor lädt sie in den Entwurf."""
    if (store := _store(hass, connection, msg)) is None:
        return
    if (config := store.versions.get(msg["n"])) is None:
        connection.send_error(msg["id"], "not_found", "Fassung nicht mehr im Verlauf")
        return
    connection.send_result(msg["id"], config)


# ───────── Mitteilungszentrale (gemeinsam für alle Displays) ─────────

@websocket_api.websocket_command({vol.Required("type"): "ambiframe/history/subscribe"})
@callback
def ws_history_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Liste und „gelesen bis“ sofort und nach jeder Änderung – alle Displays zeigen denselben Stand."""
    if (store := _store(hass, connection, msg)) is None:
        return

    @callback
    def forward(state: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], state))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_HISTORY, forward)
    connection.send_result(msg["id"])
    forward(store.history.state())


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/history/add",
        vol.Required("display_id"): str,
        vol.Required("entry"): vol.Schema(
            {
                vol.Required("id"): vol.All(str, vol.Length(max=100)),
                vol.Required("kind"): vol.All(str, vol.Length(max=20)),
                vol.Required("title"): vol.All(str, vol.Length(max=200)),
                vol.Optional("icon"): vol.Any(None, vol.All(str, vol.Length(max=100))),
                vol.Optional("where"): vol.Any(None, vol.All(str, vol.Length(max=200))),
            }
        ),
    }
)
@callback
def ws_history_add(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _display_store(hass, connection, msg)) is not None:
        store.history.add(msg["entry"])
        connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/history/seen"})
@callback
def ws_history_seen(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        store.history.mark_seen()
        connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/history/clear"})
@callback
def ws_history_clear(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        store.history.clear()
        connection.send_result(msg["id"])


# ───────── Kopplung: Gerät ohne Display zeigt einen Code, das Studio weist ihm ein Display zu ─────────

SIGNAL_PAIR = f"{DOMAIN}_pair"


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/pair/wait", vol.Required("code"): vol.Match(r"^\d{4}$")})
@callback
def ws_pair_wait(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    code = msg["code"]

    @callback
    def forward(got: str, display_id: str) -> None:
        if got == code:
            connection.send_message(websocket_api.event_message(msg["id"], {"display_id": display_id}))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_PAIR, forward)
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {vol.Required("type"): "ambiframe/pair/assign", vol.Required("code"): vol.Match(r"^\d{4}$"), vol.Required("display_id"): str}
)
@websocket_api.require_admin
@callback
def ws_pair_assign(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if _display_store(hass, connection, msg) is not None:
        async_dispatcher_send(hass, SIGNAL_PAIR, msg["code"], msg["display_id"])
        connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/airplay/status", vol.Required("entity_id"): str})
@callback
def ws_airplay_status(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Ist der Fernseher ein Apple TV, und ist Ambiframe mit ihm gekoppelt? (Für den Koppeln-Knopf im Studio)"""
    from homeassistant.exceptions import ServiceValidationError  # noqa: PLC0415

    from .airplay import stored_pairing  # noqa: PLC0415

    try:
        paired = stored_pairing(hass, msg["entity_id"]) is not None
    except ServiceValidationError:
        connection.send_result(msg["id"], {"apple_tv": False, "paired": False})
        return
    connection.send_result(msg["id"], {"apple_tv": True, "paired": paired})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/airplay/pair",
        vol.Optional("entity_id"): str,
        vol.Optional("flow_id"): str,
        vol.Optional("pin"): str,
        vol.Optional("abort"): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_airplay_pair(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Studio koppelt über denselben Ablauf wie „Konfigurieren“: mit entity_id beginnen (PIN erscheint am
    Fernseher), dann flow_id + pin schicken. Antwort: step „pin“ (mit errors), „done“ oder „abort“."""
    from homeassistant.data_entry_flow import FlowResultType, UnknownFlow  # noqa: PLC0415

    entries = hass.config_entries.async_entries(DOMAIN)
    if not entries:
        connection.send_error(msg["id"], "not_loaded", "Ambiframe ist nicht eingerichtet")
        return
    flows = hass.config_entries.options
    try:
        if "flow_id" in msg and msg.get("abort"):
            # Im Studio abgebrochen – offene Verbindung zum Apple TV schließen
            flows.async_abort(msg["flow_id"])
            connection.send_result(msg["id"], {"step": "abort", "reason": "cancelled"})
            return
        if "flow_id" in msg:
            result = await flows.async_configure(msg["flow_id"], {"pin": msg.get("pin", "")})
        else:
            if "entity_id" not in msg:
                connection.send_error(msg["id"], "invalid_format", "entity_id fehlt")
                return
            result = await flows.async_init(entries[0].entry_id)
            result = await flows.async_configure(result["flow_id"], {"apple_tv": msg["entity_id"]})
    except UnknownFlow:
        connection.send_result(msg["id"], {"step": "abort", "reason": "expired"})
        return
    if result["type"] is FlowResultType.CREATE_ENTRY:
        connection.send_result(msg["id"], {"step": "done"})
    elif result["type"] is FlowResultType.ABORT:
        connection.send_result(msg["id"], {"step": "abort", "reason": result.get("reason")})
    else:
        if result.get("step_id") != "pin":  # Apple TV nicht gefunden o. Ä. – Ablauf beenden, Fehler melden
            flows.async_abort(result["flow_id"])
        connection.send_result(
            msg["id"],
            {"step": result.get("step_id"), "flow_id": result["flow_id"], "errors": result.get("errors") or {}},
        )
