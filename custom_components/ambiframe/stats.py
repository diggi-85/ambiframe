"""Seitenstatistik: wie oft und wie lange jede Seite auf welchem Display lief – fürs Studio, bleibt in Home Assistant.

Gezählt wird, was die Displays ohnehin melden (jeder Seitenwechsel und alle 30 s). Zeigen mehrere Geräte dasselbe Display,
zählt nur eines davon.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import timedelta
import time
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

KEEP_DAYS = 30
# So lange nach der letzten Meldung gehört das Display noch demselben Gerät; länger zählt eine Lücke auch nicht als Laufzeit
_LEAD_SECONDS = 90
# Jeder Seitenwechsel ändert die Zahlen – auf die Platte reicht viertelstündlich (HA schreibt beim Beenden ohnehin)
_SAVE_SECONDS = 900

Days = dict[str, dict[str, dict[str, list[float]]]]


class PageStats:
    def __init__(self, hass: HomeAssistant, config: Callable[[], dict[str, Any]]) -> None:
        self._config = config
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.stats")
        # Tag → Display → Seite → [wie oft, wie viele Sekunden]
        self.days: Days = {}
        # Display → (Gerät, Seite, Zeitpunkt der letzten Meldung)
        self._now: dict[str, tuple[str, str, float]] = {}
        self._waiting = False

    async def async_load(self) -> None:
        self.days = (await self._store.async_load() or {}).get("days", {})

    async def async_save_now(self) -> None:
        await self._store.async_save(self._dump())

    @callback
    def seen(self, display_id: str, client_id: str, page: str | None, hidden: bool) -> None:
        """Meldung eines Displays: Zeit der bisherigen Seite gutschreiben, eine neue Seite zählen."""
        now = time.monotonic()
        last = self._now.get(display_id)
        mine = last is not None and last[0] == client_id
        if last and not mine and now - last[2] < _LEAD_SECONDS:
            return
        if last and mine:
            self._add(display_id, last[1], 0, min(now - last[2], _LEAD_SECONDS))
        if hidden or not any(p["id"] == page for p in self._config().get("pages", [])):
            self._now.pop(display_id, None)
            return
        assert page is not None
        if not last or not mine or last[1] != page:
            self._add(display_id, page, 1, 0)
        self._now[display_id] = (client_id, page, now)

    @callback
    def gone(self, display_id: str, client_id: str) -> None:
        """Gerät getrennt (z. B. neu geladen) – das nächste zählt sofort weiter."""
        if self._now.get(display_id, ("",))[0] == client_id:
            del self._now[display_id]

    def listing(self, days: int) -> dict[str, Any]:
        """Summen der letzten Tage (heute mitgezählt) und ab wann es Zahlen gibt."""
        first = (dt_util.now().date() - timedelta(days=days - 1)).isoformat()
        found = {d: v for d, v in self.days.items() if d >= first}
        out: dict[str, dict[str, list[int]]] = {}
        for shown in found.values():
            for display_id, pages in shown.items():
                for page, (count, seconds) in pages.items():
                    row = out.setdefault(display_id, {}).setdefault(page, [0, 0])
                    row[0] += int(count)
                    row[1] += round(seconds)
        return {"since": min(found, default=None), "displays": out}

    @callback
    def _add(self, display_id: str, page: str, count: int, seconds: float) -> None:
        row = self.days.setdefault(dt_util.now().date().isoformat(), {}).setdefault(display_id, {}).setdefault(page, [0, 0])
        row[0] += count
        row[1] += seconds
        # Ein neuer Auftrag schöbe das Schreiben immer weiter hinaus
        if not self._waiting:
            self._waiting = True
            self._store.async_delay_save(self._dump, _SAVE_SECONDS)

    @callback
    def _dump(self) -> dict[str, Any]:
        self._waiting = False
        oldest = (dt_util.now().date() - timedelta(days=KEEP_DAYS - 1)).isoformat()
        self.days = {d: v for d, v in self.days.items() if d >= oldest}
        return {"days": self.days}
