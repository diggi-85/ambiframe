"""Seitenstatistik: zählt Wechsel und Zeit je Display, zwei Geräte zählen nicht doppelt, Altes fällt heraus."""

from __future__ import annotations

from datetime import timedelta
from typing import Any
from unittest.mock import patch

from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.ambiframe.const import DOMAIN
from custom_components.ambiframe.stats import PageStats

from .test_integration import setup_ambiframe  # noqa: F401
from .test_pin import _ask

CONFIG = {"pages": [{"id": "a"}, {"id": "b"}]}


async def test_counts_changes_and_time(hass: HomeAssistant) -> None:
    stats = PageStats(hass, lambda: CONFIG)
    with patch("custom_components.ambiframe.stats.time.monotonic") as clock:

        def seen(at: float, page: str | None, client: str = "c1", hidden: bool = False) -> None:
            clock.return_value = at
            stats.seen("kueche", client, page, hidden)

        seen(0, "a")
        seen(5, "a", "c2")  # zweites Gerät desselben Displays
        seen(30, "a")  # nur Lebenszeichen
        seen(40, "b")
        seen(41, "b", hidden=True)  # Bildschirm aus: zählt nicht weiter
        seen(500, "b", hidden=True)
        seen(510, "b")
        seen(1510, "a")  # lange nichts gehört (Standby) – höchstens 90 s gutschreiben
        seen(1520, "__nacht")  # keine eigene Seite
        assert stats.listing(7)["displays"] == {"kueche": {"a": [2, 50], "b": [2, 91]}}
        # Das erste Gerät ist weg – das zweite übernimmt
        seen(1530, "a", "c2")
        assert stats.listing(7)["displays"]["kueche"]["a"] == [3, 50]


async def test_keeps_a_month_and_survives_reload(hass: HomeAssistant, hass_storage: dict[str, Any]) -> None:
    today = dt_util.now().date()
    day = lambda n: (today - timedelta(days=n)).isoformat()  # noqa: E731
    stats = PageStats(hass, lambda: CONFIG)
    stats.days = {day(n): {"kueche": {"a": [1, 10.4]}} for n in (0, 6, 7, 40)}
    assert stats.listing(7) == {"since": day(6), "displays": {"kueche": {"a": [2, 20]}}}
    await stats.async_save_now()
    again = PageStats(hass, lambda: CONFIG)
    await again.async_load()
    assert sorted(again.days) == sorted([day(0), day(6), day(7)])


async def test_save_is_not_put_off_by_new_reports(hass: HomeAssistant) -> None:
    stats = PageStats(hass, lambda: CONFIG)
    with patch.object(stats._store, "async_delay_save") as save:
        for page in "abab":
            stats.seen("kueche", "c1", page, False)
        assert save.call_count == 1
        save.call_args.args[0]()
        stats.seen("kueche", "c1", "a", False)
        assert save.call_count == 2


async def test_display_reports_are_counted(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    store = hass.data[DOMAIN]
    display, page = store.config["displays"][0]["id"], store.config["pages"][0]["id"]
    store.hub.report(display, "fremd", page, False, "v")  # nicht angemeldet
    disconnect = store.hub.connect(display, "c1", "Tablet", "v", lambda _msg: None)
    store.hub.report(display, "c1", page, False, "v")
    # Neu geladen: neue Kennung, zählt sofort und nicht erst nach 90 s
    disconnect()
    store.hub.connect(display, "c2", "Tablet", "v", lambda _msg: None)
    store.hub.report(display, "c2", page, False, "v")
    result = (await _ask(client, type="ambiframe/stats"))["result"]
    assert result == {"since": dt_util.now().date().isoformat(), "displays": {display: {page: [2, 0]}}}
