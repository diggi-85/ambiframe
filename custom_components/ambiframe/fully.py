"""Fully Kiosk: Bedienmodus „Bildschirmschoner“ einrichten und Ambiframe bei wichtigen Ereignissen wecken.

Zwei Bedienmodi pro Display (`control.mode`):
- `embedded`: Ambiframe ist die Start-Seite von Fully, Tippen blendet das Dashboard darüber ein (wie bisher).
- `screensaver`: Fully zeigt das HA-Dashboard als Start-Seite und Ambiframe als Bildschirmschoner nach `control.idle`
  Sekunden ohne Berührung. Klingel, Kamera und Ereignis-Seiten starten den Bildschirmschoner sofort, damit sie
  auch erscheinen, während jemand das Dashboard benutzt.

Ambiframe meldet beim Verbinden die Fully-Geräte-ID, die Adresse, unter der es HA erreicht, und – über die
JavaScript-Schnittstelle von Fully – Start-URL und Bildschirmschoner-Hintergrund. Timer und Helligkeit des
Bildschirmschoners liest die Integration aus den Entitäten der Fully-Integration. Vor der ersten Änderung merkt sie
sich alle vier Werte und stellt beim Wechsel zurück genau diese wieder her. Lässt sich ein nötiger Wert nicht lesen,
ändert sie nichts.
"""

from __future__ import annotations

import logging
import time
from typing import TYPE_CHECKING, Any
from urllib.parse import urljoin

from homeassistant.core import CALLBACK_TYPE, Event, EventStateChangedData, HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.helpers.storage import Store

from .const import DOMAIN

if TYPE_CHECKING:
    from .store import AmbiframeStore

_LOGGER = logging.getLogger(__name__)

FULLY = "fully_kiosk"
# Diese Ereignisse holen Ambiframe nach vorn; Hinweise und Musik warten, bis der Bildschirmschoner von selbst kommt
WAKE_KINDS = {"alarm", "live", "page"}
# So lange nach dem Wecken bekommt ein frisch gestartetes Ambiframe das auslösende Ereignis nachgereicht
PENDING_SECONDS = 90
_UNSET = {"unavailable", "unknown"}
# Fully-Einstellungen, die der Bildschirmschoner-Modus ändert; Helligkeit nur, wenn sie sich lesen lässt
SCREENSAVER_KEYS = ("startURL", "screensaverWallpaperURL", "timeToScreensaverV2")
BRIGHTNESS_KEY = "screensaverBrightness"
# Werte, die nur das Display über die JavaScript-Schnittstelle von Fully lesen kann
REPORTED_KEYS = ("startURL", "screensaverWallpaperURL")


def control_mode(display: dict[str, Any]) -> str:
    control = display.get("control") or {}
    return control.get("mode", "embedded") if control.get("enabled", True) else "embedded"


def triggered(ev: dict[str, Any], old: State | None, new: State | None) -> bool:
    """Wie `triggered()` im Frontend: passt die Änderung zum Auslöser des Ereignisses?"""
    if old is None or new is None or old.state == new.state:
        return False
    if ev.get("from") and old.state != ev["from"]:
        return False
    if ev.get("to") != "*":
        return new.state == ev.get("to")
    if new.state in _UNSET or old.state == "unavailable":
        return False
    types = ev.get("event_types")
    return not (new.entity_id.startswith("event.") and types and new.attributes.get("event_type") not in types)


def _triggers(ev: dict[str, Any]) -> list[str]:
    return list(dict.fromkeys(([ev["entity"]] if ev.get("entity") else []) + ev.get("entities", [])))


class FullyLink:
    """Verknüpft Displays mit ihrem Fully-Gerät in HA."""

    def __init__(self, hass: HomeAssistant, store: AmbiframeStore | None) -> None:
        self.hass = hass
        self.store = store
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.devices")
        # display_id → {"fully": Geräte-ID, "origin": Adresse von HA, "reported": von Fully gelesene Werte,
        #               "original": Werte vor der ersten Änderung, "applied": zuletzt eingestellt}
        self.devices: dict[str, dict[str, Any]] = {}
        self._pending: dict[str, tuple[str, float]] = {}
        self._unsub: CALLBACK_TYPE | None = None

    async def async_load(self) -> None:
        self.devices = await self._store.async_load() or {}

    @callback
    def async_stop(self) -> None:
        if self._unsub:
            self._unsub()
            self._unsub = None

    def _save(self) -> None:
        self._store.async_delay_save(lambda: self.devices, 2)

    async def async_save_now(self) -> None:
        """Beim Entladen sofort schreiben – sonst fehlt beim Entfernen von Ambiframe der letzte Stand."""
        await self._store.async_save(self.devices)

    # ───────── Gerät finden ─────────

    @callback
    def seen(
        self, display_id: str, fully_id: str | None, origin: str | None, settings: dict[str, str] | None = None
    ) -> None:
        """Ein Display hat sich aus Fully gemeldet – Gerät und gelesene Werte merken.

        Eingestellt wird nur, was im Studio gewählt und noch nicht umgesetzt ist (z. B. Bildschirmschoner-Modus
        gewählt, bevor sich das Tablet gemeldet hat). Eine neue Adresse allein ändert in Fully nichts.
        """
        if not fully_id or not origin:
            return
        info = self.devices.setdefault(display_id, {})
        new = {"fully": fully_id, "origin": origin.rstrip("/"), "reported": {k: v for k, v in (settings or {}).items() if k in REPORTED_KEYS}}
        if all(info.get(k) == v for k, v in new.items()):
            return
        first = info.get("fully") != fully_id or not info.get("origin")
        info.update(new)
        self._save()
        if first or not info.get("applied"):
            self.hass.async_create_task(self.async_apply(display_id))

    def _device(self, display_id: str) -> dr.DeviceEntry | None:
        fully_id = (self.devices.get(display_id) or {}).get("fully")
        if not fully_id:
            return None
        # Über die Fully-Einträge suchen: async_get_device und registry.devices als Mapping sind ab HA 2027.8/9 weg
        registry = dr.async_get(self.hass)
        return next(
            (
                d
                for entry in self.hass.config_entries.async_entries(FULLY)
                for d in dr.async_entries_for_config_entry(registry, entry.entry_id)
                if (FULLY, fully_id) in d.identifiers
            ),
            None,
        )

    def _entity(self, display_id: str, domain: str, key: str) -> str | None:
        """Entität des Fully-Geräts, z. B. switch …-screensaver (unique_id „<Geräte-ID>-<key>“)."""
        device = self._device(display_id)
        if device is None:
            return None
        return next(
            (
                e.entity_id
                for e in er.async_entries_for_device(er.async_get(self.hass), device.id)
                if e.domain == domain and e.unique_id.endswith(f"-{key}")
            ),
            None,
        )

    def screensaver_switch(self, display_id: str) -> str | None:
        return self._entity(display_id, "switch", "screensaver")

    def dashboard_in_use(self, display_id: str) -> bool:
        """Bildschirmschoner-Modus und gerade das Dashboard im Vordergrund – dann fehlt Ambiframe absichtlich."""
        if control_mode(self.store.hub.display_config(display_id)) != "screensaver":
            return False
        switch = self.screensaver_switch(display_id)
        state = self.hass.states.get(switch) if switch else None
        return state is None or state.state != "on"

    # ───────── Bedienmodus in Fully einstellen ─────────

    async def async_apply_all(self) -> None:
        displays = self.store.config.get("displays", [])
        # Gelöschte Displays: ihr Fully zurückstellen und vergessen
        for display_id in set(self.devices) - {d["id"] for d in displays}:
            await self._async_restore(display_id)
            self.devices.pop(display_id, None)
            self._save()
        for display in displays:
            await self.async_apply(display["id"])

    def _current(self, display_id: str) -> dict[str, str] | None:
        """Aktuelle Fully-Werte, die der Bildschirmschoner-Modus ändert – None, wenn ein nötiger fehlt."""
        info = self.devices.get(display_id) or {}
        values: dict[str, str] = dict(info.get("reported") or {})
        for key in ("timeToScreensaverV2", BRIGHTNESS_KEY):
            entity = self._entity(display_id, "number", key)
            state = self.hass.states.get(entity) if entity else None
            if state is not None and state.state not in _UNSET:
                values[key] = str(int(float(state.state)))
        return values if all(k in values for k in SCREENSAVER_KEYS) else None

    async def async_apply(self, display_id: str) -> None:
        display = self.store.hub.display_config(display_id)
        info = self.devices.get(display_id)
        if not display or not info or not info.get("origin"):
            return
        control = display.get("control") or {}
        mode = control_mode(display)
        origin = info["origin"]
        own = f"{origin}/ambiframe-display?display={display_id}"
        dashboard = urljoin(f"{origin}/", control.get("dashboard") or "/")
        # Nur was im Studio gewählt ist – eine neue Adresse von HA allein ist kein Grund, Fully umzustellen
        want = {"mode": mode, "dashboard": control.get("dashboard") or "/", "idle": control.get("idle", 60)}
        applied = info.get("applied")
        if applied and "own" in applied and applied.get("mode") == mode:
            # Von Ambiframe 1.1 gemerkt (mit Adressen) – gilt als unverändert, damit das Update nichts umstellt
            info["applied"] = want
            self._save()
            return
        if applied == want:
            return
        name = display.get("name", display_id)
        if mode == "embedded":
            original = info.get("original")
            if not original:
                # Nie umgestellt (Fully ist von Hand eingerichtet) – oder umgestellt von einer Version, die sich die
                # Werte noch nicht gemerkt hat: dann bleibt das Zurückstellen bei dir (siehe README)
                if info.get("applied", {}).get("mode") == "screensaver":
                    _LOGGER.warning(
                        "Ambiframe: Die früheren Fully-Einstellungen für „%s“ sind unbekannt – bitte Start-URL und "
                        "Bildschirmschoner in Fully von Hand zurückstellen",
                        name,
                    )
                info["applied"] = want
                self._save()
                return
            settings, load = dict(original), original.get("startURL", own)
        else:
            if "original" not in info:
                current = self._current(display_id)
                if current is None:
                    _LOGGER.warning(
                        "Ambiframe: Fully für „%s“ bleibt unverändert – die aktuellen Einstellungen lassen sich nicht "
                        "lesen (in Fully „JavaScript-Schnittstelle aktivieren“ einschalten, siehe README)",
                        name,
                    )
                    return
                if current.get("startURL") == dashboard and current.get("screensaverWallpaperURL") == own:
                    # Schon von einer älteren Version umgestellt – das sind Ambiframes Werte, nicht deine
                    current = {}
                info["original"] = current
                self._save()
            settings = {"startURL": dashboard, "screensaverWallpaperURL": own, "timeToScreensaverV2": str(want["idle"])}
            # Gedimmter Bildschirmschoner wäre zu dunkel für Ambiframe – Helligkeit wie im Betrieb, wenn das Original bekannt ist
            bright = self._entity(display_id, "number", "screenBrightness")
            state = self.hass.states.get(bright) if bright else None
            if BRIGHTNESS_KEY in info["original"] and state is not None and state.state not in _UNSET:
                settings[BRIGHTNESS_KEY] = str(int(float(state.state)))
            load = dashboard
        device = self._device(display_id)
        if device is None:
            return
        try:
            for key, value in settings.items():
                await self.hass.services.async_call(
                    FULLY, "set_config", {"device_id": device.id, "key": key, "value": value}, blocking=True
                )
            await self.hass.services.async_call(FULLY, "load_url", {"device_id": device.id, "url": load}, blocking=True)
            # Ein laufender Bildschirmschoner würde Ambiframe sonst bis zur nächsten Berührung verdecken
            if mode == "embedded" and (switch := self.screensaver_switch(display_id)):
                await self.hass.services.async_call("switch", "turn_off", {"entity_id": switch}, blocking=True)
        except (HomeAssistantError, ValueError) as err:
            _LOGGER.warning("Ambiframe: Fully für „%s“ ließ sich nicht umstellen: %s", name, err)
            return
        _LOGGER.info("Ambiframe: Fully für „%s“ auf Bedienmodus „%s“ gestellt", name, mode)
        if mode == "embedded":
            info.pop("original", None)  # zurückgestellt – beim nächsten Wechsel neu merken
        info["applied"] = want
        self._save()

    async def _async_restore(self, display_id: str) -> None:
        """Fully genau so zurückstellen, wie es vor Ambiframes erster Änderung war (falls bekannt)."""
        original = (self.devices.get(display_id) or {}).get("original")
        device = self._device(display_id)
        if not original or device is None:
            return
        try:
            for key, value in original.items():
                await self.hass.services.async_call(
                    FULLY, "set_config", {"device_id": device.id, "key": key, "value": value}, blocking=True
                )
            if url := original.get("startURL"):
                await self.hass.services.async_call(FULLY, "load_url", {"device_id": device.id, "url": url}, blocking=True)
        except (HomeAssistantError, ValueError) as err:
            _LOGGER.warning("Ambiframe: Fully für „%s“ ließ sich nicht zurückstellen: %s", display_id, err)

    async def async_restore_all(self) -> None:
        """Ambiframe wird entfernt: jedes Fully, das noch im Bildschirmschoner-Modus steht, genau zurückstellen."""
        for display_id in list(self.devices):
            await self._async_restore(display_id)
        await self._store.async_remove()

    # ───────── Wecken bei Ereignissen ─────────

    def _wake_events(self) -> list[tuple[str, dict[str, Any]]]:
        """(Display, Ereignis) für alle Displays im Bildschirmschoner-Modus."""
        config = self.store.config
        out: list[tuple[str, dict[str, Any]]] = []
        for display in config.get("displays", []):
            if control_mode(display) != "screensaver":
                continue
            allowed = display.get("events", "all")
            for ev in config.get("events", []):
                if (
                    ev.get("enabled", True)
                    and ev.get("kind") in WAKE_KINDS
                    and (allowed == "all" or ev["id"] in allowed)
                    and (not ev.get("displays") or display["id"] in ev["displays"])
                ):
                    out.append((display["id"], ev))
        return out

    @callback
    def async_listen(self) -> None:
        """Auslöser neu abonnieren (beim Start und nach jedem Speichern)."""
        self.async_stop()
        entities = sorted({e for _, ev in self._wake_events() for e in _triggers(ev)})
        if entities:
            self._unsub = async_track_state_change_event(self.hass, entities, self._state_changed)

    @callback
    def _state_changed(self, event: Event[EventStateChangedData]) -> None:
        old, new = event.data["old_state"], event.data["new_state"]
        for display_id, ev in self._wake_events():
            if new is not None and new.entity_id in _triggers(ev) and triggered(ev, old, new):
                self.wake(display_id, ev["id"])

    @callback
    def wake(self, display_id: str, event_id: str) -> None:
        """Bildschirmschoner starten, falls gerade das Dashboard offen ist; das Ereignis folgt beim Verbinden."""
        if not self.dashboard_in_use(display_id) and self.store.hub.online(display_id):
            return  # Ambiframe läuft schon und reagiert selbst
        switch = self.screensaver_switch(display_id)
        if switch is None:
            return
        self._pending[display_id] = (event_id, time.monotonic())
        self.hass.async_create_task(
            self.hass.services.async_call("switch", "turn_on", {"entity_id": switch}, blocking=False)
        )

    def take_pending(self, display_id: str) -> str | None:
        """Ereignis, wegen dem dieses Display gerade geweckt wurde (einmalig)."""
        event_id, at = self._pending.pop(display_id, ("", 0.0))
        return event_id if event_id and time.monotonic() - at < PENDING_SECONDS else None
