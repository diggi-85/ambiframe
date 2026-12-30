"""Familienseiten: Essensplan, abgehakte Aufgaben und gesammelte Sterne.

Das ist Alltag und keine Einstellung – deshalb ein eigener Speicher: Die Konfiguration bliebe sonst bei jedem Häkchen
nicht mehr dieselbe, samt Versionen und Neuladen aller Displays. Was es zu tun gibt, steht in den Optionen der Kachel.
"""

from __future__ import annotations

from datetime import date, timedelta
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN

SIGNAL_FAMILY = f"{DOMAIN}_family"

# Alte Gerichte bleiben ein Jahr – daraus macht das Display Vorschläge; Häkchen braucht nach zwei Monaten niemand mehr
_MEAL_DAYS = 365
_DONE_DAYS = 60
_MAX_LOG = 40
MAX_STARS = 9999


class Family:
    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}_family")
        # Sterne je Kind (Name), Häkchen je Tag → Kind → Aufgabe → Sterne, die es dafür gab
        self.data: dict[str, Any] = {"meals": {}, "done": {}, "stars": {}, "log": []}

    async def async_load(self) -> None:
        self.data |= await self._store.async_load() or {}

    async def async_set_meal(self, day: date, text: str) -> None:
        if text:
            self.data["meals"][day.isoformat()] = text
        else:
            self.data["meals"].pop(day.isoformat(), None)
        await self._changed()

    async def async_tick(self, day: date, kid: str, task: str, on: bool, stars: int) -> bool:
        """Abhaken und zurücknehmen; zweimal dasselbe (zwei Displays zugleich) zählt nur einmal.

        False: die Sterne dafür sind schon eingelöst – sonst brächte Weg- und wieder Abhaken sie ein zweites Mal.
        """
        done = self.data["done"].setdefault(day.isoformat(), {}).setdefault(kid, {})
        if on == (task in done):
            return True
        if not on and self.data["stars"].get(kid, 0) < done[task]:
            return False
        if on:
            done[task] = stars
            self._add(kid, stars)
        else:
            # so viele zurück, wie es gab – auch wenn die Aufgabe inzwischen mehr oder weniger wert ist
            self._add(kid, -done.pop(task))
        await self._changed()
        return True

    async def async_change_stars(self, kid: str, stars: int, text: str) -> bool:
        """Einlösen (minus) oder schenken (plus). Mehr ausgeben, als da ist, geht nicht."""
        if self.data["stars"].get(kid, 0) + stars < 0:
            return False
        self._add(kid, stars)
        self.data["log"] = [{"at": dt_util.utcnow().isoformat(), "kid": kid, "stars": stars, "text": text}, *self.data["log"]][:_MAX_LOG]
        await self._changed()
        return True

    async def async_rename(self, pairs: list[tuple[str, str]]) -> None:
        """Umbenannte Kinder behalten Sterne, Häkchen und Einlösungen; hat der neue Name schon welche, kommen sie dazu."""
        names = dict(pairs)  # alle zugleich – nacheinander würden zwei Kinder, die den Namen tauschen, zu einem
        stars, self.data["stars"] = self.data["stars"], {}
        for kid, count in stars.items():
            self._add(names.get(kid, kid), count)
        for day, kids in self.data["done"].items():
            moved: dict[str, dict[str, int]] = {}
            for kid, tasks in kids.items():
                moved.setdefault(names.get(kid, kid), {}).update(tasks)
            self.data["done"][day] = moved
        for entry in self.data["log"]:
            entry["kid"] = names.get(entry["kid"], entry["kid"])
        await self._changed()

    @callback
    def _add(self, kid: str, stars: int) -> None:
        self.data["stars"][kid] = max(0, min(MAX_STARS, self.data["stars"].get(kid, 0) + stars))

    async def _changed(self) -> None:
        today = dt_util.now().date()
        for key, days in (("meals", _MEAL_DAYS), ("done", _DONE_DAYS)):
            oldest = (today - timedelta(days=days)).isoformat()
            self.data[key] = {d: v for d, v in self.data[key].items() if d >= oldest}
        async_dispatcher_send(self.hass, SIGNAL_FAMILY)
        await self._store.async_save(self.data)
