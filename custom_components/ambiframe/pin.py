"""PIN für die Displays – nur als Prüfwert gespeichert, getrennt von der Konfiguration.

Die Konfiguration lesen alle Displays, und sie steht in Versionen und Exporten: dort hätte die PIN nichts verloren.
Sie hält Kinder und Gäste auf, ersetzt aber keine Benutzerrechte in Home Assistant.
"""

from __future__ import annotations

import asyncio
import hashlib
import hmac
import math
import secrets
import time
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_ROUNDS = 200_000
# So oft darf man sich vertippen; danach wartet jeder weitere Fehlversuch doppelt so lange (höchstens 5 Minuten)
MAX_TRIES = 5
_WAIT_SECONDS = 30
_WAIT_MAX = 300


def _hash(pin: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", pin.encode(), bytes.fromhex(salt), _ROUNDS).hex()


class Pin:
    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}_pin", private=True)
        self._data: dict[str, Any] = {}
        self._fails = 0
        self._until = 0.0
        # Nacheinander prüfen – sonst kämen viele Versuche zugleich an der Sperre vorbei
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        self._data = await self._store.async_load() or {}

    @property
    def length(self) -> int:
        """Stellen der PIN (0 = keine) – so viele Punkte zeigt das Tastenfeld."""
        return int(self._data.get("length", 0))

    async def async_set(self, pin: str | None) -> None:
        self._fails, self._until = 0, 0.0
        if pin is None:
            self._data = {}
        else:
            salt = secrets.token_hex(16)
            self._data = {"salt": salt, "hash": await self.hass.async_add_executor_job(_hash, pin, salt), "length": len(pin)}
        await self._store.async_save(self._data)

    async def async_check(self, pin: str | None) -> dict[str, Any]:
        """{"ok": …, "wait": Sekunden bis zum nächsten Versuch} – ohne gesetzte PIN ist alles richtig."""
        async with self._lock:
            if not self._data:
                return {"ok": True, "wait": 0}
            if pin is None:  # keine geschickt: ablehnen, aber nicht als falschen Versuch zählen
                return {"ok": False, "wait": 0}
            if (left := self._until - time.monotonic()) > 0:
                return {"ok": False, "wait": math.ceil(left)}
            if hmac.compare_digest(await self.hass.async_add_executor_job(_hash, pin, self._data["salt"]), self._data["hash"]):
                self._fails = 0
                return {"ok": True, "wait": 0}
            self._fails += 1
            wait = min(_WAIT_MAX, _WAIT_SECONDS * 2 ** (self._fails - MAX_TRIES)) if self._fails >= MAX_TRIES else 0
            self._until = time.monotonic() + wait
            return {"ok": False, "wait": wait}
