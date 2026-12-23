"""KI-Zusammenfassung: Eingaben für die KI."""

from types import SimpleNamespace

from custom_components.ambiframe.summary import SummaryService


def test_car_on_two_pages_counts_once():
    car = {"type": "car", "options": {"name": "Auto", "battery": "sensor.auto_akku"}}
    store = SimpleNamespace(config={"pages": [{"widgets": [car]}, {"widgets": [car]}]})
    hass = SimpleNamespace(states=SimpleNamespace(get=lambda _id: SimpleNamespace(state="75")))
    service = SummaryService.__new__(SummaryService)
    service.hass, service.store = hass, store
    assert service._car() == [{"name": "Auto", "akku_prozent": "75"}]


def test_evening_review_lists_today_only():
    from datetime import timedelta

    from homeassistant.util import dt as dt_util

    now = dt_util.now().replace(hour=19, minute=0)
    yesterday = now - timedelta(days=1)
    doorlog = SimpleNamespace(
        entries=[
            {"at": now.replace(hour=14, minute=5).isoformat(), "title": "Klingel", "where": "Haustür"},
            {"at": yesterday.isoformat(), "title": "Klingel", "where": "Haustür"},
        ]
    )
    events = [
        {"id": "w", "kind": "info", "entity": "sensor.wama", "to": "fertig", "title": "Wäsche fertig"},
        {"id": "x", "kind": "info", "entity": "sensor.alt", "to": "fertig", "title": "Alt"},
    ]
    states = {
        "sensor.wama": SimpleNamespace(state="fertig", last_changed=now.replace(hour=16, minute=30)),
        "sensor.alt": SimpleNamespace(state="fertig", last_changed=yesterday),
    }
    service = SummaryService.__new__(SummaryService)
    service.hass = SimpleNamespace(states=SimpleNamespace(get=states.get))
    service.store = SimpleNamespace(config={"events": events}, doorlog=doorlog)
    assert service._review(now) == {
        "an_der_tuer": [{"um": "14:05", "was": "Klingel", "wo": "Haustür"}],
        "erledigt": [{"um": "16:30", "was": "Wäsche fertig"}],
    }


def test_evening_review_names_daily_values():
    from homeassistant.util import dt as dt_util

    states = {
        "sensor.strom_heute": SimpleNamespace(state="7.4", attributes={"unit_of_measurement": "kWh", "friendly_name": "Strom heute"}),
        "sensor.schritte": SimpleNamespace(state="8120", attributes={"friendly_name": "Schritte"}),
        "sensor.weg": SimpleNamespace(state="unavailable", attributes={}),
    }
    service = SummaryService.__new__(SummaryService)
    service.hass = SimpleNamespace(states=SimpleNamespace(get=states.get))
    service.store = SimpleNamespace(
        config={"events": [], "summary": {"review_entities": ["sensor.strom_heute", "sensor.schritte", "sensor.weg", "sensor.fehlt"]}},
        doorlog=SimpleNamespace(entries=[]),
    )
    assert service._review(dt_util.now()) == {
        "werte_heute": [{"was": "Strom heute", "wert": "7.4 kWh"}, {"was": "Schritte", "wert": "8120"}],
    }
