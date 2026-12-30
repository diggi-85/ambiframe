"""KI-Zusammenfassung: Eingaben für die KI."""

from types import SimpleNamespace
from unittest.mock import patch

import pytest

from homeassistant.core import ServiceCall, SupportsResponse
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from custom_components.ambiframe.summary import SIGNAL_SUMMARY_UPDATED, SummaryService, _when, parse_answer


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


def test_answer_and_times():
    """Antwort der KI: Überschrift und Punkte ohne Markdown; Zeiten, wie ein Mensch sie sagt."""
    from homeassistant.util import dt as dt_util

    assert parse_answer("**Regen ab 18 Uhr.**\n\n- Tonnen raus\n2. `Zahnarzt` 14:30\n") == ("Regen ab 18 Uhr", ["Tonnen raus", "Zahnarzt 14:30"])
    assert parse_answer("Titel\nEin Satz.\nNoch einer") == ("Titel", ["Ein Satz."])
    assert parse_answer("") == ("", [])
    assert len(parse_answer("T\n" + "- p\n" * 9)[1]) == 5
    now = dt_util.now().replace(year=2026, month=10, day=22, hour=9, minute=0)  # ein Donnerstag
    assert [_when(d, now) for d in ("2026-10-22", "2026-10-23", "2026-10-25", None, "bald")] == ["heute ganztägig", "morgen ganztägig", "Sonntag ganztägig", None, "bald"]
    assert _when(now.replace(hour=18), now) == "heute 18:00"


@pytest.fixture
def ask(hass):
    """Dienst samt Aufrufliste; die Antwort der KI lässt sich setzen."""
    calls = []
    answer = {"data": "Ruhiger Tag\n- Kein Regen"}

    async def generate(call: ServiceCall) -> dict:
        calls.append(call.data)
        if isinstance(answer["data"], Exception):
            raise answer["data"]
        return dict(answer)

    hass.services.async_register("ai_task", "generate_data", generate, supports_response=SupportsResponse.ONLY)
    store = SimpleNamespace(config={"summary": {"enabled": True}}, doorlog=SimpleNamespace(entries=[]))
    return SummaryService(hass, store), calls, answer


async def test_only_gemini_is_asked(hass, ask):
    """Ohne Gemini lieber keine Zusammenfassung als stillschweigend eine teurere KI – außer sie ist eingestellt."""
    service, calls, _answer = ask
    hass.states.async_set("ai_task.andere_ki", "unknown")
    assert await service.async_generate() is None
    assert calls == []
    hass.states.async_set("ai_task.google_ai_task", "unknown")
    await service.async_generate()
    assert calls[-1]["entity_id"] == "ai_task.google_ai_task"
    service.store.config["summary"]["ai_task"] = "ai_task.andere_ki"
    await service.async_generate()
    assert calls[-1]["entity_id"] == "ai_task.andere_ki"


async def test_summary_is_shared_and_survives_errors(hass, hass_storage, ask):
    """Ergebnis geht an die Displays und wird gespeichert; bei Fehler oder leerer Antwort bleibt das letzte stehen."""
    service, calls, answer = ask
    hass.states.async_set("ai_task.google_ai_task", "unknown")
    hass.states.async_set("weather.home", "rainy", {"temperature": 7})
    sent = []
    async_dispatcher_connect(hass, SIGNAL_SUMMARY_UPDATED, sent.append)
    good = await service.async_generate()
    await hass.async_block_till_done()
    assert (good["headline"], good["points"]) == ("Ruhiger Tag", ["Kein Regen"])
    assert '"zustand": "rainy"' in calls[0]["instructions"]
    assert sent == [good]
    assert hass_storage["ambiframe.summary"]["data"] == good
    for bad in (HomeAssistantError("503 high demand"), "  "):
        answer["data"] = bad
        assert await service.async_generate() is None
        assert service.summary == good


async def test_no_retry_after_switching_off(hass, ask):
    """Wer die Zusammenfassung während der Wartezeit abschaltet, löst keine weitere Anfrage an die KI aus."""
    service, calls, answer = ask
    hass.states.async_set("ai_task.google_ai_task", "unknown")
    answer["data"] = HomeAssistantError("503 high demand")

    async def wait(_seconds: float) -> None:
        if len(calls) == 2:  # einmal darf es der erste neue Versuch noch probieren
            service.async_stop()

    service._unsub_times = [lambda: None]
    with patch("custom_components.ambiframe.summary.asyncio.sleep", wait):
        await service.async_generate_with_retry()
    assert len(calls) == 2
