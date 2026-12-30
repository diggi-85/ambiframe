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


async def test_two_displays_report_every_repeat_only_once(hass):
    h = History(hass, lambda: {"displays": []})
    await h.async_load()
    t = [1_000_000.0]
    with patch("custom_components.ambiframe.history.time.time", side_effect=lambda: t[0]):
        for _ in range(3):  # dreimal klingeln, zwei Displays melden es
            for _display in range(2):
                h.add({"id": "klingel", "kind": "alarm", "title": "Es klingelt"})
            t[0] += 120
        assert [e["count"] for e in h.entries] == [3]
        h.clear()
        # zwei Melder mit gleichem Titel werden eine Zeile – auch dort zählt das zweite Display nicht mit
        for sensor in ("bew1", "bew2"):
            for _display in range(2):
                h.add({"id": sensor, "kind": "live", "title": "Bewegung"})
        assert [e["count"] for e in h.entries] == [2]


async def test_history_is_written_before_a_reload(hass, hass_storage):
    h = History(hass, lambda: {"displays": []})
    await h.async_load()
    h.add({"id": "klingel", "kind": "alarm", "title": "Es klingelt"})
    await h.async_save_now()
    assert [e["title"] for e in hass_storage["ambiframe.history"]["data"]["entries"]] == ["Es klingelt"]
