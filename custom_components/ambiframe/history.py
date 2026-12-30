"""Mitteilungszentrale für alle Displays: HA führt die Liste, jedes Display zeigt denselben Stand.

Displays melden, was bei ihnen erschienen ist (`add`). Melden mehrere Displays denselben Moment, bleibt es ein
Eintrag; Wiederholungen innerhalb von 15 Minuten zählen hoch. „Gelesen“ gilt für alle Displays.
"""

from __future__ import annotations

from collections.abc import Callable
import time
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from .const import DOMAIN

SIGNAL_HISTORY = f"{DOMAIN}_history"
SAME_MOMENT_MS = 60_000  # derselbe Moment von mehreren Displays
REPEAT_MS = 15 * 60_000  # Wiederholung = eine Zeile mit Zähler
MINOR_MAX = 100  # Alarme (Klingel) bleiben immer, von allem anderen die neuesten 100
TOTAL_MAX = 300


def _places(*values: str | None) -> str | None:
    seen: list[str] = []
    for v in values:
        for p in (v or "").split(", "):
            if p and p not in seen:
                seen.append(p)
    return ", ".join(seen) or None


class History:
    def __init__(self, hass: HomeAssistant, config: Callable[[], dict[str, Any]]) -> None:
        self.hass = hass
        self._config = config
        self.entries: list[dict[str, Any]] = []
        self.seen = 0
        # Wann jeder Moment zuletzt kam (id → ms) – überlebt das Aufräumen der Liste, fürs Studio
        self.last: dict[str, int] = {}
        # Gerade gezählte Meldungen (id → ms): dieselbe von einem anderen Display zählt nicht noch einmal
        self._counted: dict[str, int] = {}
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.history")

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        self.entries = data.get("entries", [])
        self.seen = data.get("seen", 0)
        self.last = data.get("last", {})

    def state(self) -> dict[str, Any]:
        self._prune()
        return {"entries": self.entries, "seen": self.seen, "last": self.last}

    def _hours(self) -> int:
        """Längste eingestellte Verlaufsdauer aller Displays (Standard 24 h)."""
        return max([int(d.get("history_hours") or 24) for d in self._config().get("displays", [])] or [24])

    def _prune(self) -> None:
        since = time.time() * 1000 - self._hours() * 3600_000
        recent = [e for e in self.entries if e["at"] >= since]
        minor = [e for e in recent if e["kind"] != "alarm"][-MINOR_MAX:]
        self.entries = [e for e in recent if e["kind"] == "alarm" or e in minor][-TOTAL_MAX:]

    @callback
    def add(self, entry: dict[str, Any]) -> None:
        now = int(time.time() * 1000)
        if any(e["id"] == entry["id"] for e in self._config().get("events", [])):
            self.last[entry["id"]] = now
        self._counted = {k: at for k, at in self._counted.items() if now - at < SAME_MOMENT_MS}
        if entry["id"] in self._counted:
            return
        self._counted[entry["id"]] = now
        prev = next(
            (i for i in range(len(self.entries) - 1, -1, -1) if self.entries[i]["id"] == entry["id"] or (self.entries[i]["title"] == entry["title"] and self.entries[i]["kind"] == entry["kind"])),
            None,
        )
        p = self.entries[prev] if prev is not None else None
        if p and now - p["at"] < REPEAT_MS:
            merged = {**p, "title": entry["title"], "where": _places(p.get("where"), entry.get("where")), "count": p.get("count", 1) + 1, "first": p.get("first", p["at"]), "at": now}
            self.entries = [e for i, e in enumerate(self.entries) if i != prev] + [{k: v for k, v in merged.items() if v is not None}]
        else:
            self.entries.append({k: v for k, v in {**entry, "at": now}.items() if v not in (None, "")})
        self._changed()

    @callback
    def mark_seen(self) -> None:
        self.seen = int(time.time() * 1000)
        self._changed()

    @callback
    def clear(self) -> None:
        self.entries = []
        self._counted = {}
        self._changed()

    @callback
    def _changed(self) -> None:
        ids = {e["id"] for e in self._config().get("events", [])}
        self.last = {k: v for k, v in self.last.items() if k in ids}
        self._prune()
        self._store.async_delay_save(self._dump, 5)
        async_dispatcher_send(self.hass, SIGNAL_HISTORY, self.state())

    def _dump(self) -> dict[str, Any]:
        return {"entries": self.entries, "seen": self.seen, "last": self.last}

    async def async_save_now(self) -> None:
        """Beim Entladen sofort schreiben – sonst fehlen nach dem Neuladen die letzten Sekunden."""
        await self._store.async_save(self._dump())
