"""WebSocket-API: Konfiguration lesen, abonnieren, speichern; Bing-Bilder, Strompreise; Displays an- und abmelden."""

from __future__ import annotations

from base64 import b64encode
from datetime import timedelta
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError, TemplateError
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.event import TrackTemplate, TrackTemplateResult, async_track_template_result
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.template import Template
from homeassistant.util import dt as dt_util

from .history import SIGNAL_HISTORY
from .bugreport import async_bug_report
from .const import DATA_WS_REGISTERED, DOMAIN, LANGUAGES, PLACEHOLDERS, SIGNAL_CONFIG_UPDATED, all_tiles
from .daily import ARTICLE_LANGUAGES, QUOTE_SOURCES
from .defaults import build_default_config
from .doorlog import camera_moments
from .family import MAX_STARS, SIGNAL_FAMILY
from .lang import resolve_lang
from .news import PRESETS, VIDEO_SOURCES
from .panel import async_add_card_loader
from .validation import HOLIDAY_PLACE
from .stats import KEEP_DAYS
from .summary import SIGNAL_SUMMARY_UPDATED
from .look import async_suggest
from .store import AmbiframeStore

_PIN_TRY = vol.All(str, vol.Length(max=8))
_NAME = vol.All(str, vol.Strip, vol.Length(min=1, max=80))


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
        ws_tibber_prices,
        ws_insights,
        ws_display_connect,
        ws_display_report,
        ws_display_pause,
        ws_guest,
        ws_kids,
        ws_pin,
        ws_pin_check,
        ws_pin_set,
        ws_family,
        ws_family_meal,
        ws_family_tick,
        ws_family_stars,
        ws_displays_status,
        ws_stats,
        ws_bug_report,
        ws_news,
        ws_news_check,
        ws_news_video,
        ws_daily,
        ws_holidays,
        ws_holiday_regions,
        ws_icloud_photos,
        ws_placeholder_photos,
        ws_google_photos,
        ws_folder_photos,
        ws_hidden_photos,
        ws_hide_photo,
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
        ws_display_done,
        ws_history_seen,
        ws_history_clear,
        ws_display_test,
        ws_display_listening,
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
    {
        vol.Required("type"): "ambiframe/config/save",
        vol.Required("config"): dict,
        vol.Optional("language", default="de"): vol.In(LANGUAGES),
        # Kinder mit neuem Namen: [[alt, neu], …]
        vol.Optional("renamed", default=list): [vol.ExactSequence([_NAME, _NAME])],
    }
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
    if msg["renamed"]:
        await store.family.async_rename(msg["renamed"])
    connection.send_result(msg["id"], config)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/config/default"})
@websocket_api.require_admin
@callback
def ws_default_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], build_default_config(hass))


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
        vol.Required("type"): "ambiframe/insights",
        vol.Required("what"): vol.In(["batteries", "unusual", "runs"]),
        vol.Optional("entities", default=list): vol.All([str], vol.Length(max=12)),
    }
)
@websocket_api.async_response
async def ws_insights(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Was der Verlauf verrät: Akku-Vorhersage, was heute anders ist, übliche Läufe – gerechnet wird einmal für alle Displays."""
    if (store := _store(hass, connection, msg)) is None:
        return
    if msg["what"] == "runs":
        result = await store.insights.async_runs(msg["entities"])
    elif msg["what"] == "batteries":
        result = await store.insights.async_batteries()
    else:
        result = await store.insights.async_unusual()
    connection.send_result(msg["id"], result)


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

    disconnect = store.hub.connect(display_id, msg["client_id"], msg["name"], msg.get("version"), send)

    @callback
    def unsubscribe() -> None:
        # Beendet das Gerät das Abo selbst, hat HA es schon ausgetragen; bricht die Verbindung ab, steht es noch in der Liste
        disconnect(left=msg["id"] not in connection.subscriptions)

    connection.subscriptions[msg["id"]] = unsubscribe
    connection.send_result(msg["id"])
    send({**store.hub.hello(display_id), "version": await store.hub.async_display_version()})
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
    connection.send_result(msg["id"], {"version": await store.hub.async_display_version(), "known": known})
    if (msg.get("health") or {}).get("card"):
        await async_add_card_loader(hass)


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


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/display/listening", vol.Required("display_id"): str})
@callback
def ws_display_listening(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """„Sprechen“ ist offen – „zeig mir …“ meint in der nächsten Minute dieses Display."""
    if (store := _store(hass, connection, msg)) is not None:
        store.voice.listening(msg["display_id"])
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


async def _pin_ok(store: AmbiframeStore, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> bool:
    """Gäste- und Kinder-Modus beenden: nur mit PIN, wenn eine gesetzt ist (einschalten darf jeder)."""
    if msg["on"] or (store.config.get("pin") or {}).get("leave") is False:
        return True
    return await _pin_given(store, connection, msg)


async def _pin_given(store: AmbiframeStore, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> bool:
    if (await store.pin.async_check(msg.get("pin")))["ok"]:  # ohne gesetzte PIN ist alles richtig
        return True
    connection.send_error(msg["id"], "pin", "Die PIN fehlt oder stimmt nicht")
    return False


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/guest", vol.Required("on"): bool, vol.Optional("pin"): _PIN_TRY})
@websocket_api.async_response
async def ws_guest(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Gäste-Modus vom Display aus (Schnellmenü) – wie der Schalter in HA, gilt für alle Displays."""
    if (store := _store(hass, connection, msg)) is None or not await _pin_ok(store, connection, msg):
        return
    store.hub.set_guest(msg["on"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/kids", vol.Required("on"): bool, vol.Optional("pin"): _PIN_TRY})
@websocket_api.async_response
async def ws_kids(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Kinder-Modus vom Display aus (Schnellmenü) – wie der Schalter in HA, gilt für alle Displays."""
    if (store := _store(hass, connection, msg)) is None or not await _pin_ok(store, connection, msg):
        return
    store.hub.set_kids(msg["on"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/pin"})
@callback
def ws_pin(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Gibt es eine PIN, und wie viele Stellen hat sie? – für das Studio."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], {"length": store.pin.length})


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/pin/check", vol.Required("pin"): _PIN_TRY})
@websocket_api.async_response
async def ws_pin_check(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], await store.pin.async_check(msg["pin"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/pin/set", vol.Required("pin"): vol.Any(None, vol.All(str, vol.Match(r"^[0-9]{4,8}\Z")))})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_pin_set(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """PIN setzen oder entfernen (None) – nur im Studio, gilt sofort auf allen Displays."""
    if (store := _store(hass, connection, msg)) is None:
        return
    await store.pin.async_set(msg["pin"])
    store.hub.pin_changed()
    connection.send_result(msg["id"], {"length": store.pin.length})


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/family/subscribe"})
@callback
def ws_family(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Essensplan, Häkchen und Sterne – sofort und nach jeder Änderung, damit alle Displays dasselbe zeigen."""
    if (store := _store(hass, connection, msg)) is None:
        return

    @callback
    def forward() -> None:
        connection.send_message(websocket_api.event_message(msg["id"], store.family.data))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL_FAMILY, forward)
    connection.send_result(msg["id"])
    forward()


@websocket_api.websocket_command(
    {vol.Required("type"): "ambiframe/family/meal", vol.Required("day"): cv.date, vol.Required("text"): vol.All(str, vol.Strip, vol.Length(max=120))}
)
@websocket_api.async_response
async def ws_family_meal(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Gericht für einen Tag eintragen; leer = löschen."""
    if (store := _store(hass, connection, msg)) is None:
        return
    if abs(msg["day"] - dt_util.now().date()) > timedelta(days=366):
        connection.send_error(msg["id"], "invalid_format", "Der Tag liegt zu weit weg")
        return
    await store.family.async_set_meal(msg["day"], msg["text"])
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/family/tick",
        vol.Required("day"): cv.date,
        vol.Required("kid"): _NAME,
        vol.Required("task"): _NAME,
        vol.Required("on"): bool,
        vol.Optional("stars", default=0): vol.All(int, vol.Range(min=0, max=20)),
        vol.Optional("pin"): _PIN_TRY,
    }
)
@websocket_api.async_response
async def ws_family_tick(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Aufgabe abhaken. Heute darf das jedes Kind selbst; für frühere Tage braucht es die PIN, morgen gibt es noch nichts."""
    if (store := _store(hass, connection, msg)) is None:
        return
    today = dt_util.now().date()
    if not today - timedelta(days=7) <= msg["day"] <= today:
        connection.send_error(msg["id"], "invalid_format", "An diesem Tag lässt sich nichts abhaken")
        return
    if msg["day"] != today and not await _pin_given(store, connection, msg):
        return
    if not await store.family.async_tick(msg["day"], msg["kid"], msg["task"], msg["on"], msg["stars"]):
        connection.send_error(msg["id"], "spent", "Diese Sterne sind schon eingelöst.")
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/family/stars",
        vol.Required("kid"): _NAME,
        vol.Required("stars"): vol.All(int, vol.Range(min=-MAX_STARS, max=MAX_STARS)),
        vol.Optional("text", default=""): vol.All(str, vol.Strip, vol.Length(max=80)),
        vol.Optional("pin"): _PIN_TRY,
    }
)
@websocket_api.async_response
async def ws_family_stars(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Sterne einlösen oder schenken – Sache der Eltern: mit PIN, wenn eine gesetzt ist."""
    if (store := _store(hass, connection, msg)) is None or not await _pin_given(store, connection, msg):
        return
    if not await store.family.async_change_stars(msg["kid"], msg["stars"], msg["text"]):
        connection.send_error(msg["id"], "too_few", "Dafür reichen die Sterne nicht")
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/displays/status"})
@callback
def ws_displays_status(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Welche Geräte gerade welches Display zeigen – für den Editor."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.hub.status())


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/stats", vol.Optional("days", default=7): vol.All(int, vol.Range(1, KEEP_DAYS))})
@websocket_api.require_admin
@callback
def ws_stats(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Wie oft und wie lange jede Seite je Display lief."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.stats.listing(msg["days"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/bugreport"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_bug_report(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Text für einen Fehlerbericht – verschickt wird nichts, das macht der Nutzer selbst."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], await async_bug_report(hass, store))


def _configured_videos(config: dict[str, Any]) -> set[str]:
    """Eigene Adressen aus Video-Kacheln – andere ruft HA für ein Display nicht ab."""
    options = [w.get("options") or {} for w in all_tiles(config) if w.get("type") == "newsvideo"]
    return {o["address"].strip() for o in options if o.get("source") == "own" and isinstance(o.get("address"), str)}


def _configured_feeds(config: dict[str, Any]) -> set[str]:
    """Feeds, die in News-Widgets eingetragen sind – nur diese (und die fertigen Quellen) werden abgerufen."""
    feeds: set[str] = set()
    for widget in all_tiles(config):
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


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/news_check", vol.Required("feed"): vol.All(str, vol.Length(min=1, max=500)), vol.Optional("video", default=False): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_news_check(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Editor: eine Quelle probeweise abrufen, bevor sie gespeichert wird (nur Admins – ruft beliebige Adressen ab)."""
    if (store := _store(hass, connection, msg)) is None:
        return
    check = store.news.async_check_video if msg["video"] else store.news.async_check
    connection.send_result(msg["id"], await check(msg["feed"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/news_video", vol.Required("source"): vol.All(str, vol.Length(min=1, max=500))})
@websocket_api.async_response
async def ws_news_video(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Neueste Ausgabe einer Video-Quelle. Eigene Adressen nur aus der Konfiguration – oder für Admins (Vorschau im Studio)."""
    if (store := _store(hass, connection, msg)) is None:
        return
    source = msg["source"]
    known = source in VIDEO_SOURCES or source.strip() in _configured_videos(store.config) or connection.user.is_admin
    connection.send_result(msg["id"], {"video": await store.news.async_video(source) if known else None})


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


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/holidays", vol.Optional("language"): vol.In(LANGUAGES), vol.Optional("place"): HOLIDAY_PLACE})
@websocket_api.async_response
async def ws_holidays(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Feiertage, Brückentage, Schulferien und Aktionstage für den eingestellten Ort (None = kein Land gewählt)."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], await store.holidays.async_get({"holidays": msg["place"]} if "place" in msg else store.config, msg.get("language") or resolve_lang(hass, store.config)))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/holiday_regions", vol.Optional("locate", default=False): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_holiday_regions(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Länder und Regionen für das Studio; mit locate stattdessen der Vorschlag zum Standort."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], await store.holidays.async_locate() if msg["locate"] else store.holidays.regions())


def _photo_sources(config: dict[str, Any], key: str) -> set[str]:
    """Eingetragene Alben bzw. Ordner – im Design und bei den Displays."""
    return {(c.get("photos") or {}).get(key) for c in (config, *config.get("displays", []))} - {None, ""}


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/icloud", vol.Optional("url"): str})
@websocket_api.async_response
async def ws_icloud_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Fotos eines iCloud-Albums – nur Alben, die im Design oder bei einem Display eingetragen sind."""
    if (store := _store(hass, connection, msg)) is not None:
        url = msg.get("url") or (store.config.get("photos") or {}).get("icloud", "")
        if url and url not in _photo_sources(store.config, "icloud"):
            connection.send_error(msg["id"], "unknown_album", "Dieses Album ist nicht eingetragen")
            return
        connection.send_result(msg["id"], await store.icloud.async_photos(url) if url else [])


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/google", vol.Required("url"): str})
@websocket_api.async_response
async def ws_google_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Fotos eines geteilten Google-Fotos-Albums – nur Alben, die in der Konfiguration eingetragen sind."""
    if (store := _store(hass, connection, msg)) is not None:
        if msg["url"] not in _photo_sources(store.config, "google"):
            connection.send_error(msg["id"], "unknown_album", "Dieses Album ist nicht eingetragen")
            return
        connection.send_result(msg["id"], await store.photo_sources.async_google(msg["url"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/folder", vol.Required("folder"): str})
@websocket_api.async_response
async def ws_folder_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Aufnahmetag, Ort und Größe der Fotos eines Medienordners – nur Ordner, die in der Konfiguration eingetragen sind."""
    if (store := _store(hass, connection, msg)) is not None:
        if msg["folder"] not in _photo_sources(store.config, "folder"):
            connection.send_error(msg["id"], "unknown_folder", "Dieser Ordner ist nicht eingetragen")
            return
        connection.send_result(msg["id"], await store.folder_info.async_get(msg["folder"]))


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/hidden"})
@callback
def ws_hidden_photos(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Kennungen der ausgeblendeten Fotos."""
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.hidden.ids)


@websocket_api.websocket_command({vol.Required("type"): "ambiframe/photos/hide", vol.Required("photo"): vol.All(str, vol.Length(min=1, max=1000)), vol.Required("on"): bool})
@websocket_api.async_response
async def ws_hide_photo(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Foto nie wieder zeigen – oder doch wieder. Gilt auf allen Displays."""
    if (store := _store(hass, connection, msg)) is None:
        return
    if await store.hidden.async_set(msg["photo"], msg["on"]):
        store.hub.photo_hidden(msg["photo"], msg["on"])
    connection.send_result(msg["id"])


def _route_sensors(config: dict[str, Any]) -> set[str]:
    """Reisezeit-Sensoren aus Karten (routes) und Pendelzeit-Widgets – nur für diese wird ein Verlauf geholt."""
    found: set[str] = set()
    for widget in all_tiles(config):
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
        connection.send_error(msg["id"], "not_found", "Diese Fassung ist nicht mehr im Verlauf.")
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


@websocket_api.websocket_command(
    {
        vol.Required("type"): "ambiframe/display/done",
        vol.Required("display_id"): str,
        vol.Required("client_id"): vol.All(str, vol.Length(max=100)),
        vol.Required("ids"): vol.All([vol.All(str, vol.Length(max=100))], vol.Length(min=1, max=50)),
    }
)
@callback
def ws_display_done(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """„Erledigt“ auf einem Display gilt für alle (abschaltbar: design.moments.done_everywhere)."""
    if (store := _display_store(hass, connection, msg)) is not None:
        store.hub.done(msg["ids"], msg["client_id"])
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
