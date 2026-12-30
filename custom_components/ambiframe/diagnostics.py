"""Diagnose-Download (HA → Geräte & Dienste → Ambiframe → ⋮): Aufbau und Gerätezustand, ohne Privates.

Die Datei landet in öffentlichen Fehlerberichten. Deshalb wird nach zwei Regeln geschwärzt: bekannte Felder ganz, und
aus jedem übrigen Text alles, was nach Adresse aussieht. Lieber zu viel als zu wenig.
"""

from __future__ import annotations

from collections import Counter
import json
import re
from typing import TYPE_CHECKING, Any

from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN, all_tiles

if TYPE_CHECKING:
    from . import AmbiframeConfigEntry

REDACTED = "**REDACTED**"
# Zugänge, Orte und frei geschriebene Texte (auch Vorlagen und eingebettete Karten können Persönliches enthalten)
_KEYS = {
    "password", "ssid", "image", "icloud", "google", "folder", "token", "key", "pin", "code", "username",
    "latitude", "longitude", "address", "origin", "home", "work", "destination",
    "name", "label", "text", "subtitle", "message", "title", "where", "chip", "caption", "credit", "prompt", "instructions", "card", "data",
    "value_template", "template", "css",
}  # fmt: skip
# Links, E-Mail- und IP-Adressen, data:-Bilder mitten im Text
_PRIVATE = re.compile(r"[a-z][a-z0-9+.-]*://[^\s\"'<>]+|data:[^\s\"'<>]+|[\w.+-]+@[\w-]+\.[\w.-]+|\b\d{1,3}(?:\.\d{1,3}){3}\b", re.IGNORECASE)
_ENTITY = re.compile(r"[a-z_]+\.[a-z0-9_]+")


def scrub(value: Any, keys: set[str] = _KEYS, key: str = "") -> Any:
    """Kopie ohne Zugänge, Adressen und eigene Texte – der Aufbau bleibt erkennbar."""
    if key.lower() in keys and value not in (None, "", True, False):
        # Entitäten sind für die Fehlersuche wichtig und stehen in manchen dieser Felder (z. B. „text“ eines Moments)
        return value if isinstance(value, str) and _ENTITY.fullmatch(value) else REDACTED
    if isinstance(value, dict):
        return {k: scrub(v, keys, str(k)) for k, v in value.items()}
    if isinstance(value, list):
        return [scrub(v, keys) for v in value]
    return _PRIVATE.sub(REDACTED, value) if isinstance(value, str) else value


def missing_entities(hass: HomeAssistant, config: dict[str, Any]) -> dict[str, str]:
    """Entitäten der Konfiguration, die es nicht gibt oder die nichts melden."""
    domains = {s.domain for s in hass.states.async_all()}
    found = {m for m in re.findall(r'"([a-z_]+\.[a-z0-9_]+)"', json.dumps(config)) if m.split(".")[0] in domains}
    out: dict[str, str] = {}
    for entity_id in sorted(found):
        state = hass.states.get(entity_id)
        if state is None or state.state in ("unavailable", "unknown"):
            out[entity_id] = state.state if state else "missing"
    return out


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: AmbiframeConfigEntry) -> dict[str, Any]:
    store = entry.runtime_data
    config = store.config
    return {
        "version": str((await async_get_integration(hass, DOMAIN)).version),
        "frontend": await store.hub.async_frontend_version(),
        "widgets": dict(Counter(w["type"] for w in all_tiles(config))),
        "unavailable_entities": missing_entities(hass, config),
        # Das Protokoll der Geräte bleibt lesbar (Fehlermeldungen, Neustart-Gründe), nur Adressen fallen heraus
        "displays": scrub(store.hub.status(), {"why"}),
        "config": scrub(config),
    }
