"""„Nie wieder zeigen“: Fotos, die jemand am Display ausgeblendet hat.

Gemerkt wird nur die Kennung aus der Quelle, nie das Bild oder seine Adresse – und nicht in der Konfiguration, denn die
steht in Versionen und Exporten. Im Album selbst ändert sich nichts.
"""

from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN

# Darüber fallen die ältesten heraus – so viele blendet niemand von Hand aus
MAX_HIDDEN = 2000


class HiddenPhotos:
    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, list[str]]] = Store(hass, 1, f"{DOMAIN}_hidden_photos", private=True)
        self.ids: list[str] = []

    async def async_load(self) -> None:
        self.ids = (await self._store.async_load() or {}).get("ids", [])

    async def async_set(self, photo_id: str, on: bool) -> bool:
        """Ausblenden (on) oder wieder zeigen; False = war schon so."""
        if on == (photo_id in self.ids):
            return False
        self.ids = [*self.ids, photo_id][-MAX_HIDDEN:] if on else [x for x in self.ids if x != photo_id]
        await self._store.async_save({"ids": self.ids})
        return True
