"""Gemeinsame Mitteilungszentrale: mehrere Displays, Wiederholungen, Klingel bleibt."""

from unittest.mock import patch

from custom_components.ambiframe.history import History


async def test_shared_history_merges_displays_and_repeats(hass):
    h = History(hass, lambda: {"displays": [{"id": "a"}]})
    await h.async_load()
    t = [1_000_000.0]
    with patch("custom_components.ambiframe.history.time.time", side_effect=lambda: t[0]):
        h.add({"id": "klingel", "kind": "alarm", "title": "Es klingelt"})
        h.add({"id": "klingel", "kind": "alarm", "title": "Es klingelt"})  # zweites Display, derselbe Moment
        assert len(h.entries) == 1 and "count" not in h.entries[0]
        t[0] += 120
        h.add({"id": "bew1", "kind": "live", "title": "Bewegung", "where": "Haustür"})
        t[0] += 120
        h.add({"id": "bew2", "kind": "live", "title": "Bewegung", "where": "Garten"})
        assert h.entries[-1]["count"] == 2 and h.entries[-1]["where"] == "Haustür, Garten"
        for i in range(150):
            h.add({"id": f"x{i}", "kind": "info", "title": f"M{i}"})
        assert any(e["id"] == "klingel" for e in h.entries)
        assert len([e for e in h.entries if e["kind"] != "alarm"]) == 100
        h.mark_seen()
        assert h.state()["seen"] == 1_000_240_000
        h.clear()
        assert h.state()["entries"] == []


async def test_last_fired_survives_clearing(hass):
    h = History(hass, lambda: {"displays": [], "events": [{"id": "klingel"}]})
    await h.async_load()
    with patch("custom_components.ambiframe.history.time.time", return_value=1000.0):
        h.add({"id": "klingel", "kind": "alarm", "title": "Es klingelt"})
        h.add({"id": "notify-1", "kind": "info", "title": "Nachricht"})  # kein Moment der Konfiguration
        h.clear()
    assert h.state()["last"] == {"klingel": 1_000_000}
