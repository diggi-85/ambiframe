"""Änderungsverlauf: die letzten MAX_VERSIONS gespeicherten Fassungen der Konfiguration, mit Zeit, Person und was sich änderte.

Jedes Speichern legt eine Fassung an; speichert dieselbe Person innerhalb von MERGE_SECONDS erneut (Studio speichert oft),
ersetzt das die letzte Fassung, statt den Verlauf zu fluten. Zurückholen läuft über den Editor: er lädt eine Fassung in
den Entwurf, gespeichert wird wie immer – so entsteht dabei selbst wieder eine Fassung.
"""

from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import STORAGE_KEY

MAX_VERSIONS = 15
MERGE_SECONDS = 300
# Listen mit IDs: was kam dazu, fiel weg, wurde geändert (Name zum Anzeigen)
_LISTS = ("pages", "displays", "events")


def _name(x: dict[str, Any]) -> str:
    return str(x.get("name") or x.get("title") or x.get("id") or "")


def changes(old: dict[str, Any] | None, new: dict[str, Any]) -> list[list[str]]:
    """Was zwischen zwei Fassungen anders ist – [Bereich, Art, Name], z. B. ["pages", "changed", "Wetter"]."""
    if not old:
        return []
    out: list[list[str]] = []
    for key in _LISTS:
        before = {x.get("id"): x for x in old.get(key) or [] if isinstance(x, dict)}
        after = {x.get("id"): x for x in new.get(key) or [] if isinstance(x, dict)}
        out += [[key, "added", _name(x)] for i, x in after.items() if i not in before]
        out += [[key, "removed", _name(x)] for i, x in before.items() if i not in after]
        out += [[key, "changed", _name(x)] for i, x in after.items() if i in before and before[i] != x]
    rest = sorted(k for k in set(old) | set(new) if k not in _LISTS and old.get(k) != new.get(k))
    out += [[k, "changed", ""] for k in rest]
    return out


class Versions:
    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[list[dict[str, Any]]] = Store(hass, 1, f"{STORAGE_KEY}.versions")
        self.items: list[dict[str, Any]] = []

    async def async_load(self, current: dict[str, Any], previous: dict[str, Any] | None) -> None:
        self.items = await self._store.async_load() or []
        if not self.items and current:
            # Erster Start mit Verlauf: was es schon gibt, als Ausgangspunkt (Zeit unbekannt)
            self.items = [{"n": 2, "at": None, "user": None, "changes": changes(previous, current), "config": current}]
            if previous:
                self.items.append({"n": 1, "at": None, "user": None, "changes": [], "config": previous})
            await self._store.async_save(self.items)

    async def async_add(self, config: dict[str, Any], user: str | None) -> None:
        now = dt_util.utcnow()
        last = self.items[0] if self.items else None
        last_at = dt_util.parse_datetime(last["at"]) if last and last.get("at") else None
        merge = last is not None and last_at is not None and last.get("user") == user and (now - last_at).total_seconds() < MERGE_SECONDS
        base = (self.items[1] if len(self.items) > 1 else None) if merge else last
        entry = {
            "n": (last or {}).get("n", 0) + (0 if merge else 1),
            "at": now.isoformat(),
            "user": user,
            "changes": changes(base["config"] if base else None, config),
            "config": config,
        }
        self.items = [entry, *self.items[1 if merge else 0 :]][:MAX_VERSIONS]
        await self._store.async_save(self.items)

    def listing(self) -> list[dict[str, Any]]:
        return [{k: v for k, v in x.items() if k != "config"} for x in self.items]

    def get(self, n: int) -> dict[str, Any] | None:
        return next((x["config"] for x in self.items if x.get("n") == n), None)
