"""„Zeig mir das Wetter“: Sätze für Home Assistant, richtige Seite, richtiges Display, Antwort in der Sprache des Hauses."""

from __future__ import annotations

from collections.abc import Callable
import re
from typing import Any
from unittest.mock import AsyncMock, patch

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, device_registry as dr

from custom_components.ambiframe import voice
from custom_components.ambiframe.const import DOMAIN

from .conftest import minimal_config
from .test_integration import setup_ambiframe  # noqa: F401
from .test_pin import _ask

NAMES = {
    "wetter": "Wetter & Regen",
    "regen": "Regen",
    "kueche": "Küche",
    "klima": "Klima in der Küche",
    "muell": "Müll",
    "raetsel": "Foto-Rätsel (neu) [1]",
    "kameras": "Kameras",
    "auto": "Auto",
}


def _config(**extra: Any) -> dict[str, Any]:
    base = minimal_config(voice_pages=True, **extra)
    page = base["pages"][0]
    base["pages"] = [{**page, "id": i, "name": n} for i, n in NAMES.items()]
    base["pages"][-1]["say"] = "Wagen, E-Auto"
    base["pages"][-2]["private"] = True
    base["displays"] = [
        {"id": "tablet", "name": "Küche", "playlist": [{"page": "wetter"}]},
        {"id": "ipad", "name": "Tablet-Büro", "playlist": [{"page": "regen"}]},
    ]
    return base


def _regex(template: str) -> re.Pattern[str]:
    """Satzvorlage als regulärer Ausdruck: [ ] = kann fehlen, ( ) = eines davon; Leerzeichen darum herum sind egal."""
    text = re.escape(template).replace(r"\[", "(?:").replace(r"\]", ")?").replace(r"\(", "(?:").replace(r"\)", ")").replace(r"\|", "|")
    return re.compile(text.replace(r"\ ", " *"), re.IGNORECASE)


Say = Callable[..., Any]


@pytest.fixture
async def say(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> Any:  # noqa: F811
    """Satz sagen → (Display, Seite) und Antwort; None, wenn Home Assistant ihn nicht an Ambiframe gibt."""
    store = hass.data[DOMAIN]
    hass.config.language = "de"
    with (
        patch.object(voice, "async_validate_trigger_config", AsyncMock(side_effect=lambda _hass, conf: conf)),
        patch.object(voice, "async_initialize_triggers", AsyncMock(return_value=lambda: None)) as init,
    ):
        hass.config.components.add("conversation")
        store.voice.async_stop()
        store.voice.async_start()
        client = await hass_ws_client(hass)
        assert (await _ask(client, type="ambiframe/config/save", config=_config()))["success"]
        await hass.async_block_till_done()
        shown: list[tuple[str, str]] = []
        for display in ("tablet", "ipad"):
            store.hub.connect(display, display, display, None, lambda msg, d=display: shown.append((d, msg["page"])) if msg.get("voice") else None)

        async def ask(sentence: str, **trigger: Any) -> tuple[tuple[str, str] | None, str] | None:
            if not any(_regex(s).fullmatch(sentence) for s in store.voice.sentences()):
                return None
            shown.clear()
            result = await init.call_args.args[2]({"trigger": {"sentence": sentence, "device_id": None, **trigger}})
            return (shown[0] if shown else None), result.conversation_response

        ask.init, ask.client = init, client  # type: ignore[attr-defined]
        yield ask


async def test_right_page_on_the_right_display(hass: HomeAssistant, say: Say) -> None:
    for sentence, target in {
        # ganzer Name, Teil des Namens, ein eigener Name geht vor
        "Zeig mir Wetter und Regen in der Küche": ("tablet", "wetter"),
        "Zeig mir das Wetter in der Küche": ("tablet", "wetter"),
        "Zeige uns bitte den Regen auf dem Display Tablet-Büro an": ("ipad", "regen"),
        "zeig in der Küche den Müll": ("tablet", "muell"),
        # Seite und Display heißen gleich
        "zeig mir die Küche auf Tablet Büro": ("ipad", "kueche"),
        "zeig mir das Klima in der Küche in der Küche": ("tablet", "klima"),
        # Bindestrich, wie auch immer es verstanden wurde; weitere Namen
        "Zeig mir das Foto-Rätsel neu 1 in der Küche": ("tablet", "raetsel"),
        "Zeig mir das Fotorätsel neu 1 in der Küche": ("tablet", "raetsel"),
        "öffne die Seite E-Auto in der Küche": ("tablet", "auto"),
        "Zeig mir den Wagen in der Küche": ("tablet", "auto"),
    }.items():
        got = await say(sentence)
        assert got is not None and got[0] == target, (sentence, got)
    assert (await say("Zeig mir den Müll in der Küche"))[1] == "Müll ist da."
    # nichts für Ambiframe: Das beantwortet der Sprachassistent
    for other in ("Öffne die Küche", "Öffne den Rollladen in der Küche", "Zeig mir das Badezimmer", "Wie wird das Wetter"):
        assert await say(other) is None, other


async def test_which_display(hass: HomeAssistant, say: Say) -> None:
    store = hass.data[DOMAIN]
    # nicht zu erraten: nachfragen, statt irgendwo umzuschalten
    assert await say("Zeig mir das Wetter") == (None, "Auf welchem Display? Sag zum Beispiel: Zeig mir Wetter & Regen auf Küche.")
    # der Lautsprecher im selben Raum wie das Display
    area = ar.async_get(hass).async_create("Arbeitszimmer")
    devices = dr.async_get(hass)
    speaker = MockConfigEntry(domain="test")
    speaker.add_to_hass(hass)
    device = devices.async_get_or_create(config_entry_id=speaker.entry_id, identifiers={("test", "box")})
    devices.async_update_device(device.id, area_id=area.id)
    own = dr.async_entries_for_config_entry(devices, hass.config_entries.async_entries(DOMAIN)[0].entry_id)
    devices.async_update_device(next(d.id for d in own if (DOMAIN, "ipad") in d.identifiers), area_id=area.id)
    # „Regen“ allein: hier läuft die Seite „Regen“
    assert (await say("Zeig mir den Regen", device_id=device.id))[0] == ("ipad", "regen")
    assert (await say("Zeig mir den Müll im Arbeitszimmer"))[0] == ("ipad", "muell")
    # am Display selbst gesprochen geht vor
    assert (await _ask(say.client, type="ambiframe/display/listening", display_id="tablet"))["success"]
    assert (await say("Zeig mir den Müll", device_id=device.id))[0] == ("tablet", "muell")
    store.voice.listening("")
    # nur noch eines verbunden: dann das
    store.hub.displays["ipad"].clients.clear()
    assert (await say("Zeig mir den Müll"))[0] == ("tablet", "muell")
    assert await say("Zeig mir den Müll auf Tablet-Büro") == (None, "Tablet-Büro ist gerade nicht verbunden.")


async def test_guests_and_children(hass: HomeAssistant, say: Say) -> None:
    hub = hass.data[DOMAIN].hub
    private = "Zeig mir die Kameras in der Küche"
    assert (await say(private))[0] == ("tablet", "kameras")
    for mode in ("guest", "kids"):
        setattr(hub, mode, True)
        assert await say(private) == (None, "Diese Seite ist gerade ausgeblendet.")
        assert (await say("Zeig mir den Müll in der Küche"))[0] == ("tablet", "muell")
        setattr(hub, mode, False)
    hub.store.config["pages"][0]["kids"] = True
    hub.kids = True
    assert (await say("Zeig mir den Müll in der Küche"))[0] is None
    assert (await say("Zeig mir das Wetter in der Küche"))[0] == ("tablet", "wetter")


async def test_registered_only_when_wanted(hass: HomeAssistant, say: Say) -> None:
    gone: list[str] = []
    say.init.return_value = lambda: gone.append("weg")
    count = say.init.await_count
    save = {"type": "ambiframe/config/save"}
    # andere Änderung: die Sätze bleiben angemeldet
    config = _config()
    config["pages"][0]["duration"] = 45
    await _ask(say.client, **save, config=config)
    await hass.async_block_till_done()
    assert say.init.await_count == count
    config["pages"][0]["name"] = "Vorhersage"
    await _ask(say.client, **save, config=config)
    await hass.async_block_till_done()
    assert say.init.await_count == count + 1
    await _ask(say.client, **save, config={**config, "voice_pages": False})
    await hass.async_block_till_done()
    assert gone == ["weg"] and say.init.await_count == count + 1
    # Home Assistant lehnt die Sätze ab: Ambiframe läuft weiter
    say.init.side_effect = ValueError("kaputt")
    assert (await _ask(say.client, **save, config=config))["success"]
    await hass.async_block_till_done()


@pytest.mark.parametrize(
    ("lang", "sentence", "answer"),
    [
        ("en", "Show me the weather in the kitchen", "Here is Weather & Rain."),
        ("en", "Open the weather page on kitchen", "Here is Weather & Rain."),
        ("fr", "Montre-moi l'agenda dans la cuisine", "Voici Agenda."),
        ("fr", "affiche la météo sur l'écran de la cuisine", "Voici Météo."),
        ("nl", "Laat me het weer zien in de keuken", "Hier is Weer."),
        ("nl", "Toon het weer op het display keuken", "Hier is Weer."),
    ],
)
async def test_other_languages(hass: HomeAssistant, say: Say, lang: str, sentence: str, answer: str) -> None:
    names = {"en": ("Kitchen", "Weather & Rain", "Bins"), "fr": ("Cuisine", "Météo", "Agenda"), "nl": ("Keuken", "Weer", "Afval")}[lang]
    config = _config()
    config["design"] = {"language": lang}
    config["displays"] = [{**config["displays"][0], "name": names[0]}]
    config["pages"] = [{**config["pages"][i], "name": n} for i, n in enumerate(names[1:])]
    assert (await _ask(say.client, type="ambiframe/config/save", config=config))["success"]
    await hass.async_block_till_done()
    got = await say(sentence)
    assert got is not None and got[1] == answer


@pytest.mark.parametrize(
    ("lang", "sentence", "other"),
    [
        ("de", "Zeig mir bitte das Wetter in der Küche.", "Zeig mir das Bad."),
        ("de", "Öffne die Seite Foto-Rätsel!", "Öffne das Wetter."),
        ("en", "Show me the Wetter on Küche", "Show me the bathroom"),
        ("fr", "Montre-moi l'agenda dans la Küche", "Montre-moi le salon"),
        ("nl", "Laat me het Wetter zien in de Küche", "Laat me de badkamer zien"),
    ],
)
async def test_home_assistant_understands_the_templates(hass: HomeAssistant, say: Say, lang: str, sentence: str, other: str) -> None:
    """Mit dem echten Satzerkenner von Home Assistant – wo er installiert ist, also auf GitHub."""
    recognize = pytest.importorskip("hassil.recognize")
    config = _config()
    config["design"] = {"language": lang}
    config["pages"] = [{**config["pages"][i], "name": n} for i, n in enumerate(("Wetter & Regen", "Foto-Rätsel", "Agenda"))]
    assert (await _ask(say.client, type="ambiframe/config/save", config=config))["success"]
    sentences = hass.data[DOMAIN].voice.sentences()
    intents = recognize.Intents.from_dict({"language": lang, "intents": {"0": {"data": [{"sentences": sentences}]}}})
    assert list(recognize.recognize_all(sentence, intents))
    assert not list(recognize.recognize_all(other, intents))
