"""Bericht für „Fehler melden“ im Studio: kurz, lesbar und ohne Privates.

Anders als der Diagnose-Download (er schwärzt) steht hier nur, was ausdrücklich erlaubt ist: Fassungen, Anzahlen und
feste Bezeichnungen. Namen, Entitäten, Adressen und eigene Texte kommen gar nicht erst vor.
"""

from __future__ import annotations

from collections import Counter
import re
from typing import TYPE_CHECKING, Any

from homeassistant.const import __version__ as HA_VERSION
from homeassistant.core import HomeAssistant
from homeassistant.helpers.system_info import async_get_system_info
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from .const import DOMAIN, all_tiles
from .diagnostics import missing_entities

if TYPE_CHECKING:
    from .hub import Client
    from .store import AmbiframeStore

# Meldungen der Browser selbst; alles andere (eigene Texte, Adressen dahinter) bleibt draußen
_ENGINE = re.compile(
    r"Cannot (?:read|set) propert(?:y|ies) of (?:undefined|null)(?: \((?:reading|setting) '[\w$]{1,40}'\))?"
    r"|(?:undefined|null) is not an object(?: \(evaluating '[\w$.]{1,60}'\))?"
    r"|[\w$.]{1,60} is not (?:a function|defined|iterable|a constructor)"
    r"|Maximum call stack size exceeded|Load failed|Failed to fetch dynamically imported module|Failed to fetch"
    r"|Importing a module script failed|Out of memory|Script error"
)
_APPS = {"Fully Kiosk", "HA-App", "iPad", "iPhone", "Android", "Mac", "Windows", "Browser", "Edge", "Firefox", "Chrome", "Safari"}
# So heißen Dinge im Code von Ambiframe und Home Assistant – sie dürfen bleiben, auch wenn sie in der Konfiguration vorkommen
_KNOWN = frozenset(
    "attributes background callws catch children color conditions config connection data date design display displays duration "
    "entities entity events filter find forecast friendly hass height icon id image includes items join key language layout length "
    "look map mode motion name options page pages photos playlist push replace rows show slice sort source split start state "
    "states style text theme then this time title type url value values w widgets width x y h".split()
)
_CODE = re.compile(r"[a-z][a-z0-9_-]{0,30}")
_SCREEN = re.compile(r"\d{2,5}×\d{2,5}@\d(?:\.\d+)?")
_VERSION = re.compile(r"[\w.:+-]{1,40}")


def _words(value: Any) -> set[str]:
    """Alle Wörter aus Texten – was hier vorkommt (Namen, Kinder, Räume), darf auch in keiner Fehlermeldung stehen."""
    if isinstance(value, dict):
        value = [*value, *value.values()]
    if isinstance(value, list):
        return set().union(*map(_words, value))
    return set(re.findall(r"[^\W_]+", value.lower())) if isinstance(value, str) else set()


def _error(text: str, private: set[str]) -> str:
    if not (m := _ENGINE.search(text)):
        return "(text left out)"
    # Eigenschaften heißen im Code wie im Haus? Dann lieber weglassen
    return re.sub(r"'([^']*)'|^[\w$.]+(?= is not (?:a function|defined|iterable|a constructor))", lambda x: "…" if (_words(x.group(0)) - _KNOWN) & private else x.group(0), m.group(0))


def _match(pattern: re.Pattern[str], value: Any) -> str:
    return value if isinstance(value, str) and pattern.fullmatch(value) else "?"


def _number(value: Any) -> float:
    return value if isinstance(value, int | float) and not isinstance(value, bool) else 0


def _client(client: Client, frontend: str, private: set[str]) -> list[str]:
    health = client.health or {}
    app = " · ".join(part for part in client.name.split(" · ") if part in _APPS) or "?"
    facts = [
        app,
        _match(_SCREEN, health.get("screen")),
        "current version" if client.version == frontend else f"other version ({_match(_VERSION, client.version)})",
        f"running for {_number(health.get('uptime')) / 3600:.1f} h",
    ]
    if memory := _number(health.get("memory")):
        facts.append(f"memory {memory:.0%}")
    if fps := int(_number(health.get("fps"))):
        facts.append(f"{fps} frames per second{' (saving graphics)' if health.get('saver') is True else ''}")
    if stalls := int(_number(health.get("stalls"))):
        facts.append(f"{stalls} camera stalls")
    if client.hidden:
        facts.append("screen off")
    if client.safe:
        facts.append("in emergency mode")
    lines = ["- " + ", ".join(facts)]
    for entry in health.get("log") or []:
        if not isinstance(entry, dict) or entry.get("kind") not in ("error", "heal", "safe", "start"):
            continue
        at = dt_util.utc_from_timestamp(_number(entry.get("at")) / 1000).strftime("%m-%d %H:%M")
        text = {"error": "error", "heal": "repaired itself", "safe": "emergency mode", "start": "started"}[entry["kind"]]
        if entry["kind"] == "error":
            text += f": {_error(str(entry.get('text')), private)}"
        elif entry.get("cause") in ("outside", "mount", "crash"):
            text += f" ({entry['cause']})"
        lines.append(f"  - {at} UTC {text}")
    return lines


async def async_bug_report(hass: HomeAssistant, store: AmbiframeStore) -> dict[str, str]:
    config = store.config
    version = str((await async_get_integration(hass, DOMAIN)).version)
    frontend = await store.hub.async_frontend_version()
    design = config.get("design") or {}
    tiles = Counter(_match(_CODE, w["type"]) for w in all_tiles(config))
    gone = Counter(entity_id.split(".")[0] for entity_id in missing_entities(hass, config))
    private = _words([config, store.family.data, [[s.entity_id, s.name] for s in hass.states.async_all()]])
    lines = [
        f"Ambiframe {version}, display files {frontend}",
        f"Home Assistant {HA_VERSION} ({(await async_get_system_info(hass)).get('installation_type')}), language {hass.config.language}",
        f"Style {_match(_CODE, design.get('theme'))}, {_match(_CODE, design.get('mode'))}",
        f"{len(config['pages'])} pages, {len(config['displays'])} displays, {len(config.get('events') or [])} moments",
        "Tiles: " + (", ".join(f"{t} {n}" for t, n in tiles.most_common()) or "none"),
        "Entities without a value: " + (", ".join(f"{d} {n}" for d, n in gone.most_common()) or "none"),
    ]
    for i, display in enumerate(config["displays"], 1):
        runtime = store.hub.displays.get(display["id"])
        clients = list(runtime.clients.values()) if runtime else []
        lines += [
            "",
            f"Display {i}: {len(display.get('playlist') or [])} pages, touch {_match(_CODE, display.get('touch') or 'default')}, "
            f"{'connected' if store.hub.online(display['id']) else 'not connected'}",
        ]
        for client in clients:
            lines += _client(client, frontend, private)
    return {"text": "\n".join(lines), "version": version, "ha": HA_VERSION}
