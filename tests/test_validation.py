"""Prüfregeln der Konfiguration: Standardwerte, Migration, Querverweise und alle neueren Felder."""

from __future__ import annotations

import ast
import copy
from pathlib import Path
import re
from typing import Any

import pytest
import voluptuous as vol

from custom_components.ambiframe import validation
from custom_components.ambiframe.const import all_tiles
from custom_components.ambiframe.validation import localize_error, validate_config

from .conftest import minimal_config


def _invalid(config: dict[str, Any], *fragments: str) -> None:
    """Muss abgelehnt werden – und die Meldung soll die genannten Teile enthalten."""
    with pytest.raises(vol.Invalid) as err:
        validate_config(config)
    for fragment in fragments:
        assert fragment in str(err.value), f"„{fragment}“ fehlt in: {err.value}"


def test_example_config_is_valid(example_config: dict[str, Any]) -> None:
    config = validate_config(example_config)
    assert config["pages"] and config["displays"]


def test_minimal_config_gets_defaults() -> None:
    config = validate_config(minimal_config())
    assert config["design"]["theme"] == "signature"
    assert config["design"]["mode"] == "auto"
    assert config["pages"][0]["widgets"][0]["options"] == {}
    assert config["pages"][0]["show_if"] == []


def test_validation_does_not_mutate_input() -> None:
    raw = minimal_config()
    before = copy.deepcopy(raw)
    validate_config(raw)
    assert raw == before


# ───────── Migration ─────────


def test_migrate_weissgold_to_gold_light() -> None:
    config = validate_config(minimal_config(design={"theme": "weissgold"}))
    assert config["design"]["theme"] == "ruhig"
    assert config["design"]["mode"] == "light"


def test_weissgold_display_keeps_light_mode() -> None:
    raw = minimal_config()
    raw["displays"][0]["theme"] = "weissgold"
    display = validate_config(raw)["displays"][0]
    assert display["theme"] == "ruhig"
    assert display["mode"] == "light"


def test_removed_themes_fall_back_to_successor_or_default() -> None:
    raw = minimal_config(design={"theme": "glanz"})
    raw["displays"][0]["theme"] = "gibtsnicht"
    config = validate_config(raw)
    assert config["design"]["theme"] == "glass"
    assert config["displays"][0]["theme"] == "signature"  # Unbekanntes → Stil der Marke
    assert validate_config(minimal_config(design={"theme": "rgb"}))["design"]["theme"] == "arcade"


def test_migrate_strips_digit_keys_from_editor_bug() -> None:
    raw = minimal_config()
    raw["displays"][0].update({"0": "s", "1": "e"})
    config = validate_config(raw)
    assert "0" not in config["displays"][0] and "1" not in config["displays"][0]


def test_migrate_cleans_split_feed_entries() -> None:
    raw = minimal_config(design={"news_band": {"enabled": True, "feeds": [{"0": "a", "1": "b", "value": "ab"}]}})
    raw["pages"][0]["widgets"][0]["options"] = {"feeds": [{"0": "x", "value": "xy"}, "plain", {"value": "ok"}]}
    config = validate_config(raw)
    assert config["design"]["news_band"]["feeds"] == [{"value": "ab"}]
    assert config["pages"][0]["widgets"][0]["options"]["feeds"] == [{"value": "xy"}, "plain", {"value": "ok"}]


# ───────── Querverweise ─────────


def test_duplicate_page_is_rejected() -> None:
    raw = minimal_config()
    raw["pages"].append(copy.deepcopy(raw["pages"][0]))
    _invalid(raw, "Seite „start“ gibt es doppelt")


def test_widget_outside_grid_is_rejected() -> None:
    raw = minimal_config()
    raw["pages"][0]["widgets"][0].update(x=8, w=6)
    _invalid(raw, "ragt rechts aus dem Raster")


def test_portrait_outside_grid_is_rejected() -> None:
    raw = minimal_config()
    raw["pages"][0]["widgets"][0]["portrait"] = {"x": 4, "y": 0, "w": 6, "h": 2}
    _invalid(raw, "Hochformat")


def test_playlist_to_missing_page_is_rejected() -> None:
    raw = minimal_config()
    raw["displays"][0]["playlist"].append({"page": "gibtsnicht"})
    _invalid(raw, "„gibtsnicht“ gibt es nicht")


def test_empty_playlist_is_rejected() -> None:
    raw = minimal_config()
    raw["displays"][0]["playlist"] = []
    _invalid(raw, "mindestens eine Seite")


# ───────── Bedingungen ─────────


def test_nested_conditions_are_valid() -> None:
    raw = minimal_config()
    raw["pages"][0]["show_if"] = [
        {
            "condition": "or",
            "conditions": [
                {"condition": "state", "entity": "person.a", "state": "home"},
                {"condition": "not", "conditions": [{"condition": "time", "after": "22:00", "before": "06:00"}]},
            ],
        },
        {"condition": "template", "value_template": "{{ true }}"},
        {"condition": "changed", "entity": "binary_sensor.tuer", "minutes": 5},
        {"condition": "display", "displays": ["kueche"]},
        {"condition": "orientation", "orientation": "portrait"},
    ]
    config = validate_config(raw)
    assert config["pages"][0]["show_if"][2]["minutes"] == 5


@pytest.mark.parametrize(
    "condition",
    [
        {"condition": "gibtsnicht"},
        {"condition": "or", "conditions": [{"condition": "time", "after": "25:00"}]},
        {"condition": "template"},
        {"condition": "orientation", "orientation": "schraeg"},
        {"condition": "changed", "entity": "binary_sensor.tuer", "minutes": 0},
    ],
)
def test_bad_conditions_are_rejected(condition: dict[str, Any]) -> None:
    raw = minimal_config()
    raw["pages"][0]["widgets"][0]["show_if"] = [condition]
    with pytest.raises(vol.Invalid):
        validate_config(raw)


def test_playlist_entry_conditions() -> None:
    raw = minimal_config()
    raw["displays"][0]["playlist"][0]["show_if"] = [{"condition": "time", "after": "05:00", "before": "11:00"}]
    assert validate_config(raw)["displays"][0]["playlist"][0]["show_if"]


# ───────── Aktionen, Aussehen, Vorlagen ─────────


def test_actions_are_checked() -> None:
    raw = minimal_config()
    widget = raw["pages"][0]["widgets"][0]
    widget["tap_action"] = {"action": "page", "page": "start"}
    widget["hold_action"] = {"action": "perform", "perform": "script.turn_on", "entity": "script.x", "confirm": True}
    validate_config(raw)

    widget["tap_action"] = {"action": "page", "page": "fehlt"}
    _invalid(raw, "zeigt Seite „fehlt“")

    widget["tap_action"] = {"action": "toggle"}
    _invalid(raw, "braucht eine Entität")

    widget["tap_action"] = {"action": "popup", "card": {}}
    _invalid(raw, "Karte mit „type“")

    widget["tap_action"] = {"action": "perform", "perform": "kein-dienst"}
    _invalid(raw, "domain.dienst")


def test_look_colors_css_presets_templates() -> None:
    raw = minimal_config(
        design={
            "colors": {"dark": {"bg": "#000", "accent": "#fa0", "card_opacity": 80}, "light": {"ink": "#111"}},
            "radius": 24,
            "css": ":host { --wb-accent: red }",
            "presets": [{"name": "Herbst", "design": {"theme": "gold"}}],
        },
        templates={
            "widgets": [{"name": "Uhr", "widgets": [{"id": "u", "type": "clock"}]}],
            "pages": [{"name": "Leer", "page": {"widgets": []}}],
        },
    )
    raw["pages"][0]["css"] = ".cell { outline: 0 }"
    raw["pages"][0]["widgets"][0]["look"] = {"card": True, "size": 120, "opacity": 80, "padding": 8}
    config = validate_config(raw)
    assert config["design"]["colors"]["dark"]["card_opacity"] == 80

    raw["pages"][0]["widgets"][0]["look"]["size"] = 1000
    with pytest.raises(vol.Invalid):
        validate_config(raw)


# ───────── Ereignisse ─────────


def _event(**extra: Any) -> dict[str, Any]:
    return {"id": "sos", "kind": "alarm", "entity": "event.sos", "to": "*", "title": "SOS", **extra}


def test_event_any_change_sound_quiet() -> None:
    raw = minimal_config(
        events=[
            _event(
                sound="alarm",
                volume=80,
                quiet={"after": "22:00", "before": "07:00"},
                quiet_action="mute",
                only_home=True,
                event_types=["on"],
                show_if=[{"condition": "state", "entity": "person.a", "state": "home"}],
            )
        ]
    )
    assert validate_config(raw)["events"][0]["to"] == "*"


@pytest.mark.parametrize(
    ("extra", "fragment"),
    [
        ({"to": None}, "zu Zustand"),
        ({"title": ""}, "Titel fehlt"),
        ({"quiet": {"after": "abends"}}, ""),
        ({"quiet_action": "laut"}, ""),
        ({"volume": 150}, ""),
    ],
)
def test_bad_events_are_rejected(extra: dict[str, Any], fragment: str) -> None:
    event = _event(**extra)
    if event.get("to") is None:
        event.pop("to")
    _invalid(minimal_config(events=[event]), fragment)


def test_page_event_needs_existing_page() -> None:
    _invalid(minimal_config(events=[{"id": "e", "kind": "page", "entity": "binary_sensor.b", "to": "on", "page": "x"}]), "„x“ gibt es nicht")


def test_readability_settings() -> None:
    raw = minimal_config(design={"text_size": "large", "contrast": "high"})
    raw["displays"][0].update(text_size="xlarge", contrast="normal")
    config = validate_config(raw)
    assert config["displays"][0]["text_size"] == "xlarge"
    # „aus der Ferne“ und das Laufband für Zuhause (Zeilen im Design, Schalter pro Display)
    far = minimal_config(design={"text_size": "far", "home_ticker": [{"entity": "binary_sensor.fenster", "after": 20}]})
    far["displays"][0].update(text_size="far", home_ticker=False)
    checked = validate_config(far)
    assert checked["displays"][0]["home_ticker"] is False
    assert checked["design"]["home_ticker"][0]["after"] == 20
    raw["design"]["text_size"] = "riesig"
    with pytest.raises(vol.Invalid):
        validate_config(raw)


def test_errors_in_english() -> None:
    raw = minimal_config()
    raw["displays"][0]["playlist"].append({"page": "gibtsnicht"})
    with pytest.raises(vol.Invalid) as err:
        validate_config(raw, "en")
    assert str(err.value) == "Display “kueche”: Page “gibtsnicht” does not exist"
    raw = minimal_config()
    raw["displays"][0]["presence"] = {"idle": "page", "wake_page": "gibtsnicht"}
    raw["displays"][0]["night"] = {"page": "gibtsnicht"}
    with pytest.raises(vol.Invalid) as err:
        validate_config(raw, "en")
    assert str(err.value) == (
        "Display “kueche”: night page “gibtsnicht” does not exist; Display “kueche”: page on waking “gibtsnicht” does not exist; "
        "Display “kueche”: “Show page” while resting needs a resting page"
    )


def test_every_error_has_an_english_text() -> None:
    assert localize_error("Helligkeit: „hellste“ muss größer sein als „dunkelste“", "en") == "brightness: “brightest” must be higher than “darkest”"
    source = ast.parse(Path(validation.__file__).read_text(encoding="utf-8"))
    texts = [k.value for n in ast.walk(source) if isinstance(n, ast.Call) for k in n.keywords if k.arg == "msg"]
    texts += [a for n in ast.walk(source) if isinstance(n, ast.Call) and getattr(n.func, "attr", "") == "Invalid" for a in n.args]
    texts += [n.args[2] for n in ast.walk(source) if isinstance(n, ast.Call) and getattr(n.func, "id", "") == "_ordered"]
    checks = [n for n in source.body if isinstance(n, ast.FunctionDef) and n.name in ("_validate", "_event_errors")]
    texts += [n for f in checks for n in ast.walk(f) if isinstance(n, ast.JoinedStr)]
    german = re.compile(r"[äöüß„]|\b(aus|beim|braucht|das|der|die|eine[mnrs]?|es|fehlt|gibt|ist|mit|nicht|nur|oder|Seite|Uhrzeit|wie|z\. B\.)\b")
    checked = 0
    for text in texts:
        plain = "".join(p.value if isinstance(p, ast.Constant) else "x" for p in getattr(text, "values", [text]) if not isinstance(p, ast.Name | ast.Call))
        checked += len(plain) > 3
        assert not german.search(localize_error(plain, "en")), localize_error(plain, "en")
    assert checked > 25


def test_language_setting() -> None:
    for language in ("en", "nl", "fr"):
        assert validate_config(minimal_config(design={"language": language}))["design"]["language"] == language
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"language": "xx"}))


def test_display_own_design_sound_and_photos() -> None:
    config = minimal_config()
    config["displays"][0].update(
        design={"accent": "#88aacc", "fonts": {"display": "fraunces"}, "ambient": {"type": "mist"}, "language": "en"},
        sound={"mute": False, "volume": 40, "quiet": {"after": "22:00", "before": "07:00"}},
        photos={"folder": "media-source://media_source/local/kueche", "bing": False},
        profile="kitchen",
    )
    display = validate_config(config)["displays"][0]
    assert display["sound"]["volume"] == 40
    # „bing: false“ (bis 0.6) wird zur Platzhalter-Wahl „keine“
    assert display["photos"]["placeholder"] == "none" and "bing" not in display["photos"]
    assert display["design"]["ambient"]["type"] == "mist"
    bad = minimal_config()
    bad["displays"][0]["sound"] = {"quiet": {"after": "25:00"}}
    _invalid(bad, "HH:MM")
    bad = minimal_config()
    bad["displays"][0]["photos"] = {"icloud": "https://example.com/album"}
    _invalid(bad, "iCloud")


def test_wizard_result_is_valid() -> None:
    """So sieht ein vom Einrichtungsassistenten angelegtes Display mit Ereignissen aus."""
    config = minimal_config(setup_complete=True)
    config["displays"].append(
        {
            "id": "fernseher",
            "name": "Fernseher",
            "profile": "tv",
            "playlist": [{"page": "start"}],
            "night": {},
            "control": {"enabled": False, "dashboard": "/lovelace/0", "idle": 60},
            "events": ["klingel"],
            "orientation": "landscape",
            "mode": "dark",
            "text_size": "large",
            "sound": {"mute": True},
            "design": {"ambient": {"type": "none"}},
        }
    )
    config["displays"][0].update(
        profile="kitchen",
        control={"enabled": True, "mode": "embedded", "dashboard": "/lovelace/0", "idle": 60},
        sound={"volume": 80, "quiet": {"after": "22:00", "before": "07:00"}},
    )
    config["events"] = [
        {
            "id": "klingel",
            "name": "Klingel",
            "enabled": True,
            "entity": "binary_sensor.klingel",
            "to": "on",
            "kind": "alarm",
            "title": "Es klingelt",
            "where": "Haustür",
            "max": 120,
            "hold_after": 30,
            "sound": "klangschale",
            "volume": 80,
        },
        {
            "id": "bewegung",
            "name": "Bewegung",
            "enabled": True,
            "entity": "binary_sensor.tuer_bewegung",
            "to": "on",
            "kind": "live",
            "camera": "camera.tuer",
            "title": "Bewegung",
            "where": "",
            "duration": 30,
            "cooldown": 120,
            "sound": "hinweis",
            "volume": 30,
            "quiet": {"after": "22:00", "before": "07:00"},
            "quiet_action": "mute",
        },
    ]
    result = validate_config(config)
    assert result["setup_complete"] is True
    assert [d["id"] for d in result["displays"]] == ["kueche", "fernseher"]


def test_icloud_links_old_and_new_format() -> None:
    from custom_components.ambiframe.icloud import album_key, album_token

    new = "https://photos.icloud.com/shared/album/0abcDEF-xyz_9"
    old = "https://www.icloud.com/sharedalbum/#B0aBcDeF"
    assert album_key(new) == "0abcDEF-xyz_9" and album_token(new) is None
    assert album_token(old) == "B0aBcDeF" and album_key(old) is None
    for url in (new, old):
        assert validate_config(minimal_config(photos={"icloud": url}))["photos"]["icloud"] == url


def test_media_mini_card() -> None:
    config = minimal_config(
        events=[{"id": "musik", "kind": "media", "entities": ["media_player.kueche"], "style": "mini", "title": "", "where": "Sonos"}]
    )
    assert validate_config(config)["events"][0]["style"] == "mini"


def test_display_nav_arrows() -> None:
    config = minimal_config()
    config["displays"][0]["nav"] = False
    assert validate_config(config)["displays"][0]["nav"] is False


def test_icloud_list_expires_before_links() -> None:
    """iCloud-Adressen gelten ~15 min – die zwischengespeicherte Liste muss vorher verfallen."""
    import time

    from custom_components.ambiframe.icloud import CACHE_SECONDS, EXPIRY_MARGIN, _valid_until

    now = time.time()
    photos = [{"url": f"https://cvws.icloud-content.com/B/x/photo.jpg?o=a&v=1&e={int(now) + 900}&fl="}]
    left = _valid_until(photos) - time.monotonic()
    assert 900 - EXPIRY_MARGIN - 5 < left <= 900 - EXPIRY_MARGIN + 1
    # Ohne Ablaufdatum: normale Zwischenspeicherzeit; schon abgelaufen: nur kurz
    assert _valid_until([{"url": "https://example.com/a.jpg"}]) - time.monotonic() == pytest.approx(CACHE_SECONDS, abs=2)
    assert _valid_until([{"url": f"https://x/p.jpg?e={int(now) - 60}"}]) - time.monotonic() == pytest.approx(30, abs=2)


def test_summary_ignores_empty_values() -> None:
    """Ein geleertes Feld darf das Einschalten der Zusammenfassung nicht verhindern (Issue #1)."""
    raw = minimal_config()
    raw["summary"] = {"enabled": True, "ai_task": "", "times": None, "style": None}
    assert validate_config(raw)["summary"] == {"enabled": True, "style": "facts"}


def test_display_ticker_and_bing_market() -> None:
    """Laufband pro Display schaltbar; Bing-Region nur aus der Liste."""
    raw = minimal_config()
    raw["displays"][0]["ticker"] = False
    raw["photos"] = {"bing_market": "en-GB"}
    config = validate_config(raw)
    assert config["displays"][0]["ticker"] is False
    assert config["photos"]["bing_market"] == "en-GB"
    raw["photos"] = {"bing_market": "xx-XX"}
    with pytest.raises(vol.Invalid):
        validate_config(raw)


def test_sounds_reminders_and_mini_options() -> None:
    """Eigene Töne, Wiederholen, Erinnerungen und Mini-Karte sind einstellbar; Unsinn wird abgelehnt."""
    raw = minimal_config()
    raw["sounds"] = [{"id": "ton", "name": "Gong", "url": "media-source://media_source/local/gong.mp3"}, {"id": "neu", "name": "Leer"}]
    raw["events"] = [
        {"id": "fertig", "kind": "info", "entity": "sensor.waschmaschine", "to": "finished", "title": "Fertig",
         "sound": "ton", "sound_repeat": 3, "sound_interval": 1.5, "reminder": 60, "reminder_clear": False},
        {"id": "musik", "kind": "media", "entities": ["media_player.x"], "style": "mini", "mini_duration": 30, "mini_paused": 0,
         "mini_position": "top-left", "mini_size": "large", "mini_cover": False, "mini_progress": False, "mini_background": "none"},
    ]
    raw["displays"][0].update(reminders=True, reminders_stack=4)
    config = validate_config(raw)
    assert config["sounds"][1]["url"] == ""
    assert config["events"][0]["reminder"] == 60
    assert config["events"][1]["mini_position"] == "top-left"
    for bad in ({"reminder": "nie"}, {"sound_repeat": 20}, {"mini_position": "mitte"}):
        broken = copy.deepcopy(raw)
        broken["events"][0].update(bad)
        with pytest.raises(vol.Invalid):
            validate_config(broken)


def test_widget_grid_half_steps() -> None:
    """Feineres Raster: halbe Zellen erlaubt, ganze bleiben ganze Zahlen, krumme Werte nicht."""
    raw = minimal_config()
    raw["pages"][0]["widgets"][0].update(x=1.5, y=0, w=2.5, h=1)
    widget = validate_config(raw)["pages"][0]["widgets"][0]
    assert (widget["x"], widget["y"], widget["w"], widget["h"]) == (1.5, 0, 2.5, 1)
    assert isinstance(widget["y"], int)
    raw["pages"][0]["widgets"][0].update(x=1.3)
    with pytest.raises(vol.Invalid):
        validate_config(raw)


def test_new_styles_backgrounds_and_cover_colors() -> None:
    """Neue Stile und Hintergründe, Cover-Farben global und pro Display."""
    for theme in ("pixel", "arcade", "cockpit", "wohnapp", "daheim", "klartext", "fallblatt"):
        assert validate_config(minimal_config(design={"theme": theme}))["design"]["theme"] == theme
    for ambient in ("snow", "stars", "glitter", "hue", "aurora", "scene", "cutout", "gauge"):
        validate_config(minimal_config(design={"ambient": {"type": ambient}}))
    # bewegte Bilder gibt es auch je Seite, aber nicht als Effekt eines Moments
    paged = minimal_config()
    paged["pages"][0]["background"] = {"type": "none", "ambient": "enso"}
    assert validate_config(paged)["pages"][0]["background"]["ambient"] == "enso"
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(events=[{"id": "a", "name": "A", "kind": "info", "effect": "enso"}]))
    config = minimal_config(design={"cover_colors": True, "cover_players": ["media_player.kueche"]})
    config["displays"][0]["design"] = {"cover_colors": False}
    out = validate_config(config)
    assert out["design"]["cover_colors"] is True
    assert out["displays"][0]["design"]["cover_colors"] is False
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"cover_players": ["kein_player"]}))
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"ambient": {"type": "feuerwerk"}}))


def test_palettes_effects_and_transitions() -> None:
    """Farbpaletten, Anlass-Ereignisse und neue Seitenübergänge."""
    out = validate_config(minimal_config(design={"palette": "tagesverlauf", "transition": {"type": "cube"}, "ambient": {"type": "weather", "weather": "weather.home"}}))
    assert out["design"]["palette"] == "tagesverlauf"
    event = {"id": "geburtstag", "kind": "effect", "effect": "confetti", "entity": "calendar.geburtstage", "to": "on", "title": "Alles Gute!", "enabled": True}
    assert validate_config(minimal_config(events=[event]))["events"][0]["effect"] == "confetti"
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"palette": "regenbogen"}))
    own = {"palette": "eigen", "tone": "#3f7d8c", "motif": "none", "colors": {"dark": {"art": "#223344", "art_2": "#556677"}}}
    displays = [{**minimal_config()["displays"][0], "design": {"palette": "stil", "motif": "dye"}}]
    out = validate_config(minimal_config(design=own, displays=displays))
    assert out["design"]["tone"] == "#3f7d8c" and out["design"]["colors"]["dark"]["art_2"] == "#556677"
    assert out["displays"][0]["design"] == {"palette": "stil", "motif": "dye"}
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"motif": "bunt"}))


def test_placeholder_sources_and_migration() -> None:
    """Platzhalter-Quelle statt Bing an/aus; ältere Konfigurationen behalten Bing, Google-Album nur als Freigabe-Link."""
    old = validate_config(minimal_config(photos={"folder": "media-source://media_source/local/x", "bing": True, "bing_mix": True}))
    assert old["photos"]["placeholder"] == "bing" and old["photos"]["placeholder_mix"] is True
    assert validate_config(minimal_config(photos={"folder": "x"}))["photos"]["placeholder"] == "bing"
    assert validate_config(minimal_config(photos={"folder": "x", "bing": False}))["photos"]["placeholder"] == "none"
    for source in ("samples", "wikimedia", "art", "nasa", "picsum"):
        assert validate_config(minimal_config(photos={"placeholder": source}))["photos"]["placeholder"] == source
    out = validate_config(minimal_config(photos={"google": "https://photos.app.goo.gl/AbCdEf123"}))
    assert out["photos"]["google"].startswith("https://photos.app.goo.gl/")
    # Display ohne Angabe bleibt „wie alle Displays“
    assert "placeholder" not in validate_config(minimal_config())["displays"][0].get("photos", {})
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(photos={"placeholder": "flickr"}))
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(photos={"google": "https://example.com/album"}))


def test_tile_look_card_style_and_gap() -> None:
    """Kachel-Stil pro Widget, Kartenstil und Abstand global und pro Display."""
    config = minimal_config(design={"card_style": "glass", "gap": 24})
    config["displays"][0]["design"] = {"card_style": "outline", "gap": 8}
    look = {"card": True, "bg": "#112233", "bg_opacity": 60, "radius": 0, "border": "accent", "glass": False, "shadow": "strong", "label": False}
    config["pages"][0]["widgets"] = [{"id": "w", "type": "text", "x": 0, "y": 0, "w": 2, "h": 1, "options": {}, "look": look}]
    out = validate_config(config)
    assert out["design"]["card_style"] == "glass" and out["displays"][0]["design"]["gap"] == 8
    assert out["pages"][0]["widgets"][0]["look"]["border"] == "accent"
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"card_style": "bubbles"}))
    bad = minimal_config()
    bad["pages"][0]["widgets"] = [{"id": "w", "type": "text", "x": 0, "y": 0, "w": 2, "h": 1, "options": {}, "look": {"shadow": "riesig"}}]
    with pytest.raises(vol.Invalid):
        validate_config(bad)


def test_screen_off_when_everyone_is_away() -> None:
    config = minimal_config()
    config["displays"][0]["screen_off"] = {"away": ["person.anna", "person.ben"]}
    assert validate_config(config)["displays"][0]["screen_off"]["away"] == ["person.anna", "person.ben"]
    config["displays"][0]["screen_off"] = {"away": ["keine entität"]}
    with pytest.raises(vol.Invalid):
        validate_config(config)


def test_dashboard_defaults_to_users_own_default_dashboard() -> None:
    """Ohne Angabe „/“ – HA leitet dann auf das Standard-Dashboard des Benutzers weiter; Eigenes bleibt."""
    config = minimal_config()
    config["displays"][0]["control"] = {"enabled": True}
    assert validate_config(config)["displays"][0]["control"]["dashboard"] == "/"
    config["displays"][0]["control"] = {"enabled": True, "dashboard": "/dashboard-kueche"}
    assert validate_config(config)["displays"][0]["control"]["dashboard"] == "/dashboard-kueche"


def test_merged_styles_keep_working() -> None:
    """Gold und Minimal gibt es nicht mehr – alte Einstellungen laufen als Ruhig bzw. Klar weiter (auch pro Display, in eigenen Stilen)."""
    config = minimal_config()
    config["design"] = {"theme": "gold", "presets": [{"name": "Alt", "design": {"theme": "minimal"}}]}
    config["displays"][0]["theme"] = "minimal"
    out = validate_config(config)
    assert out["design"]["theme"] == "ruhig"
    assert out["displays"][0]["theme"] == "klar"
    assert out["design"]["presets"][0]["design"]["theme"] == "klar"


def test_page_can_hide_tickers() -> None:
    raw = minimal_config()
    raw["pages"][0]["tickers"] = "none"
    assert validate_config(raw)["pages"][0]["tickers"] == "none"
    raw["pages"][0]["tickers"] = "manchmal"
    with pytest.raises(vol.Invalid):
        validate_config(raw)


def test_page_topic_and_icon_for_the_page_chooser() -> None:
    raw = minimal_config()
    raw["pages"][0] |= {"topic": "energy", "icon": "mdi:flash"}
    page = validate_config(raw)["pages"][0]
    assert (page["topic"], page["icon"]) == ("energy", "mdi:flash")
    raw["pages"][0]["topic"] = "quatsch"
    with pytest.raises(vol.Invalid):
        validate_config(raw)


def test_ticker_look_global_and_per_display() -> None:
    raw = minimal_config(design={"ticker_look": "float"})
    raw["displays"][0]["design"] = {"ticker_look": "line"}
    out = validate_config(raw)
    assert out["design"]["ticker_look"] == "float"
    assert out["displays"][0]["design"]["ticker_look"] == "line"
    with pytest.raises(vol.Invalid):
        validate_config(minimal_config(design={"ticker_look": "wolke"}))


def test_button_event_private_page_and_review() -> None:
    """Taste (control), private Seiten und der Abendrückblick der Zusammenfassung."""
    config = minimal_config(events=[{"id": "t", "kind": "control", "entity": "event.rad", "to": "*", "action": "prev"}])
    config["pages"][0]["private"] = True
    config["summary"] = {"enabled": True, "review": False}
    result = validate_config(config)
    assert result["events"][0]["action"] == "prev" and result["pages"][0]["private"] is True and result["summary"]["review"] is False
    _invalid(minimal_config(events=[{"id": "t", "kind": "control", "entity": "event.rad", "to": "*", "action": "page"}]), "welche Seite")
    _invalid(minimal_config(events=[{"id": "t", "kind": "control", "entity": "event.rad", "to": "*", "action": "jump"}]), "action")


def test_card_reload_is_a_display_switch() -> None:
    """„iPad/HA-App: selbst neu laden“ – nur ja/nein, fehlt ab Werk."""
    config = minimal_config()
    assert "card_reload" not in validate_config(copy.deepcopy(config))["displays"][0]
    config["displays"][0]["card_reload"] = True
    assert validate_config(copy.deepcopy(config))["displays"][0]["card_reload"] is True
    config["displays"][0]["card_reload"] = "vielleicht"
    with pytest.raises(vol.Invalid):
        validate_config(config)


def test_moments_enter_and_durations() -> None:
    """Momente: ohne Schlüssel wie bisher, neue Werte im Design und pro Ereignis."""
    event = {"id": "fertig", "kind": "info", "entity": "sensor.waschmaschine", "to": "finished", "title": "Fertig"}
    config = validate_config(minimal_config(events=[dict(event)]))
    assert "moments" not in config["design"]
    assert "enter" not in config["events"][0]
    config = validate_config(
        minimal_config(design={"moments": {"enter": "soft", "duration": "1.5", "exit": 3}}, events=[{**event, "enter": "rise", "enter_duration": 0.2, "exit_duration": 8}])
    )
    assert config["design"]["moments"] == {"enter": "soft", "duration": 1.5, "exit": 3.0}
    assert config["events"][0]["enter"] == "rise"
    _invalid(minimal_config(design={"moments": {"enter": "wobble"}}))
    _invalid(minimal_config(design={"moments": {"exit": 9}}))
    _invalid(minimal_config(events=[{**event, "enter_duration": 0.1}]))


def test_tile_motion_kinds() -> None:
    raw = minimal_config()
    raw["pages"][0]["widgets"][0]["look"] = {"motion": "spring"}
    assert validate_config(raw)["pages"][0]["widgets"][0]["look"]["motion"] == "spring"
    raw["pages"][0]["widgets"][0]["look"] = {"motion": "bogus"}
    _invalid(raw)


def test_motion_stage_react_idle() -> None:
    raw = minimal_config()
    raw.setdefault("design", {})["motion"] = {"strength": "stage", "react": "pulse", "idle": "breathe"}
    assert validate_config(raw)["design"]["motion"]["react"] == "pulse"
    for bad in ({"strength": "huge"}, {"react": "shake"}, {"idle": "sleep"}):
        raw["design"]["motion"] = bad
        _invalid(raw)


def test_display_thinks_along() -> None:
    raw = minimal_config()
    raw.setdefault("design", {}).update(
        {"evening": "flow", "photo_colors": True, "data_color": {"entity": "sensor.preis", "low": "0.2", "high": 0.4}}
    )
    raw["pages"][0]["boost_if"] = [{"condition": "state", "entity": "sensor.wama", "state": "run"}]
    out = validate_config(raw)
    assert out["design"]["data_color"]["low"] == 0.2
    assert out["pages"][0]["boost_if"][0]["entity"] == "sensor.wama"
    for bad in ({"evening": "dawn"}, {"data_color": {"entity": "sensor.preis", "scale": "rainbow"}}):
        raw2 = minimal_config()
        raw2.setdefault("design", {}).update(bad)
        _invalid(raw2)


def test_liquid_glass_and_analog() -> None:
    raw = minimal_config()
    raw["design"] = {"theme": "analog", "glass": "liquid"}
    raw["displays"][0]["design"] = {"glass": "classic"}
    out = validate_config(raw)
    assert out["design"]["theme"] == "analog" and out["design"]["glass"] == "liquid"
    assert out["displays"][0]["design"]["glass"] == "classic"
    assert "glass" not in validate_config(minimal_config())["design"]  # fehlt = klassisch wie bisher
    raw["design"]["glass"] = "frosted"
    _invalid(raw)
    raw2 = minimal_config()
    raw2["displays"][0]["design"] = {"glass": True}
    _invalid(raw2)


def test_photo_tint_and_smart_place() -> None:
    raw = minimal_config()
    assert "photo_tint" not in validate_config(raw)["design"]
    raw.setdefault("design", {})["photo_tint"] = "duotone"
    raw["displays"][0]["design"] = {"photo_tint": "accent"}
    raw["pages"][0]["background"] = {"type": "photo", "smart_place": True}
    out = validate_config(raw)
    assert out["design"]["photo_tint"] == "duotone"
    assert out["displays"][0]["design"]["photo_tint"] == "accent"
    assert out["pages"][0]["background"]["smart_place"] is True
    for where in ("design", "display"):
        bad = minimal_config()
        (bad.setdefault("design", {}) if where == "design" else bad["displays"][0].setdefault("design", {}))["photo_tint"] = "sepia"
        _invalid(bad)


def test_photo_layout() -> None:
    raw = minimal_config()
    raw["pages"][0]["background"] = {"type": "photo", "layout": "collage", "place_date": True, "photo_mood": True}
    out = validate_config(raw)["pages"][0]["background"]
    assert (out["layout"], out["place_date"], out["photo_mood"]) == ("collage", True, True)
    raw["pages"][0]["background"] = {"type": "photo"}
    assert "layout" not in validate_config(raw)["pages"][0]["background"]
    raw["pages"][0]["background"] = {"type": "photo", "layout": "mix", "mix": ["live", "mat"], "pace": "calm"}
    assert validate_config(raw)["pages"][0]["background"]["mix"] == ["live", "mat"]
    raw["pages"][0]["background"] = {"type": "photo", "layout": "wild"}
    _invalid(raw)


def test_look_clean() -> None:
    from custom_components.ambiframe.look import clean

    colors = ["#5a6b3c", "#c8c876"]
    assert clean({"theme": "ruhig", "accent": "#aabbcc", "ambient": "aurora", "reason": "x"}, colors)["accent"] == "#aabbcc"
    # fremde Werte fallen auf sichere zurück, unbekannter Stil = kein Vorschlag
    assert clean({"theme": "ruhig", "accent": "rot", "ambient": "warp"}, colors) | {} == {"theme": "ruhig", "accent": "#5a6b3c", "ambient": "none", "reason": ""}
    assert clean({"theme": "eink", "accent": "#aabbcc"}, colors) is None
    assert clean("nur Text", colors) is None


def test_headline_typography() -> None:
    """Hinweis als Schlagzeile und „Schrift atmet mit dem Tag“: optional, auch je Display."""
    event = {"id": "fertig", "kind": "info", "entity": "sensor.waschmaschine", "to": "finished", "title": "Fertig"}
    config = validate_config(minimal_config(events=[dict(event)]))
    assert "info_layout" not in config["events"][0]
    assert "type_breathe" not in config["design"]
    config = validate_config(minimal_config(design={"type_breathe": True}, events=[{**event, "info_layout": "headline"}]))
    assert config["events"][0]["info_layout"] == "headline"
    assert config["design"]["type_breathe"] is True
    raw = minimal_config()
    raw["displays"][0]["design"] = {"type_breathe": False}
    assert validate_config(raw)["displays"][0]["design"]["type_breathe"] is False
    _invalid(minimal_config(events=[{**event, "info_layout": "poster"}]))
    _invalid(minimal_config(design={"type_breathe": "sometimes"}))


def test_photo_original_and_fx() -> None:
    raw = minimal_config()
    raw["pages"][0]["background"] = {"type": "photo", "original": True, "fx": "light"}
    out = validate_config(raw)
    assert out["pages"][0]["background"]["original"] is True and out["pages"][0]["background"]["fx"] == "light"
    raw["pages"][0]["background"]["fx"] = "sparkle"
    _invalid(raw)


def test_data_color_can_be_cleared() -> None:
    raw = minimal_config()
    raw.setdefault("design", {})["data_color"] = {"low": 0.3, "high": 0.45}
    assert "entity" not in validate_config(raw)["design"]["data_color"]


def test_playlist_every_and_at() -> None:
    raw = minimal_config()
    raw["displays"][0]["playlist"][0].update(every=4, at=["*:00", "07:30"])
    item = validate_config(raw)["displays"][0]["playlist"][0]
    assert item["every"] == 4 and item["at"] == ["*:00", "07:30"]
    for bad in ({"every": 0}, {"at": ["25:00"]}, {"at": ["7:30"]}):
        raw2 = minimal_config()
        raw2["displays"][0]["playlist"][0].update(bad)
        _invalid(raw2)


def test_playlist_rules() -> None:
    raw = minimal_config()
    page = raw["displays"][0]["playlist"][0]["page"]
    raw["displays"][0]["playlist"][0].update(gap=30, per_day=1, weekdays=["mon", "fri"], new_if="sensor.tagesschau", follows=page)
    item = validate_config(raw)["displays"][0]["playlist"][0]
    assert item["gap"] == 30 and item["weekdays"] == ["mon", "fri"] and item["follows"] == page
    for bad in ({"gap": 0}, {"per_day": 0}, {"weekdays": ["monday"]}, {"new_if": "kein id"}):
        raw2 = minimal_config()
        raw2["displays"][0]["playlist"][0].update(bad)
        _invalid(raw2)
    raw3 = minimal_config()
    raw3["displays"][0]["playlist"][0]["follows"] = "gibtsnicht"
    _invalid(raw3, "gibtsnicht")


def test_moment_stack() -> None:
    raw = minimal_config()
    raw.setdefault("design", {})["moments"] = {"stack": False}
    assert validate_config(raw)["design"]["moments"]["stack"] is False


def test_remind_later_options() -> None:
    """„Später erinnern“: an Momenten und Nachrichten abschaltbar, Abend/Morgen als Uhrzeit."""
    raw = minimal_config()
    raw.setdefault("design", {})["moments"] = {"evening": "19:30", "morning": "6:45"}
    raw["notify"] = {"later": False}
    raw["events"] = [{"id": "fertig", "kind": "info", "entity": "sensor.a", "to": "fertig", "title": "Fertig", "later": False}]
    out = validate_config(raw)
    assert out["design"]["moments"]["evening"] == "19:30" and out["notify"]["later"] is False and out["events"][0]["later"] is False
    raw["design"]["moments"]["evening"] = "abends"
    _invalid(raw)


def test_weather_art_background() -> None:
    raw = minimal_config()
    raw["pages"][0]["background"] = {"type": "none", "weather_art": "full"}
    assert validate_config(raw)["pages"][0]["background"]["weather_art"] == "full"
    raw["pages"][0]["background"]["weather_art"] = "riesig"
    _invalid(raw)


def test_new_styles_night_tone_and_quick_moments() -> None:
    raw = minimal_config()
    for theme in ("roehre", "japandi", "liquid", "nachtwache", "farbfeld", "papierschnitt", "sternkarte"):
        raw.setdefault("design", {})["theme"] = theme
        assert validate_config(raw)["design"]["theme"] == theme
    raw["design"]["moments"] = {"enter": "quick"}
    assert validate_config(raw)["design"]["moments"]["enter"] == "quick"
    raw["displays"][0]["night"] = {"tone": "red"}
    assert validate_config(raw)["displays"][0]["night"]["tone"] == "red"
    raw["displays"][0]["night"] = {"tone": "blau"}
    _invalid(raw)


def test_presence_brightness_offline_notify_target() -> None:
    raw = minimal_config()
    page = raw["pages"][0]["id"]
    d = raw["displays"][0]
    d["presence"] = {"entities": ["binary_sensor.kueche_praesenz"], "idle_after": 10, "idle": "page", "idle_page": page, "wake_page": page, "wake_seconds": 30, "wake_touch": True}
    d["brightness"] = {"entity": "sensor.kueche_lux", "min": 15, "max": 90, "dark_lux": 3, "bright_lux": 250, "hardware": True}
    d["offline"] = {"look": "calm", "after": 20, "keep": 30}
    raw["notify"] = {"duration": 30, "layout": "headline", "target": "present", "reminder": "off"}
    out = validate_config(raw)
    assert out["displays"][0]["presence"]["idle"] == "page"
    assert out["notify"]["target"] == "present"
    # Ruheseite fehlt bzw. gibt es nicht
    d["presence"] = {"idle": "page"}
    _invalid(raw)
    d["presence"] = {"idle": "page", "idle_page": "gibtsnicht"}
    _invalid(raw)
    d["presence"] = {}
    # vertauschte Grenzen
    d["brightness"] = {"min": 80, "max": 20}
    _invalid(raw)
    d["brightness"] = {"dark_lux": 500, "bright_lux": 10}
    _invalid(raw)
    d["brightness"] = {}
    d["offline"] = {"look": "laut"}
    _invalid(raw)


def test_event_target_wave() -> None:
    raw = minimal_config()
    raw.setdefault("events", []).append({"id": "w", "kind": "info", "entity": "binary_sensor.x", "to": "on", "title": "X", "target": "wave", "wave_delay": 8})
    assert validate_config(raw)["events"][-1]["target"] == "wave"
    raw["events"][-1]["target"] = "irgendwo"
    _invalid(raw)


def test_pages_by_voice() -> None:
    raw = minimal_config()
    assert "voice_pages" not in validate_config(raw)
    raw["voice_pages"] = True
    raw["pages"][0]["say"] = "Vorhersage, Regen"
    checked = validate_config(raw)
    assert (checked["voice_pages"], checked["pages"][0]["say"]) == (True, "Vorhersage, Regen")


def test_touch_level() -> None:
    raw = minimal_config()
    assert "touch" not in validate_config(raw)["displays"][0]
    raw["displays"][0].update({"touch": "control", "touch_idle": 45})
    assert validate_config(raw)["displays"][0]["touch"] == "control"
    raw["displays"][0]["touch_ground"] = "plain"
    assert validate_config(raw)["displays"][0]["touch_ground"] == "plain"
    raw["displays"][0].update({"touch_order": "used", "intro": False})
    checked = validate_config(raw)["displays"][0]
    assert (checked["touch_order"], checked["intro"]) == ("used", False)
    raw["displays"][0]["travel_hours"] = 0
    assert validate_config(raw)["displays"][0]["travel_hours"] == 0
    voice = {"enabled": True, "pipeline": "abc", "speak": True, "button": False}
    raw["displays"][0]["voice"] = voice
    assert validate_config(raw)["displays"][0]["voice"] == voice
    raw["displays"][0]["touch_ground"] = "bunt"
    _invalid(raw)
    del raw["displays"][0]["touch_ground"]
    raw["displays"][0]["touch"] = "alles"
    _invalid(raw)


def test_rooms() -> None:
    raw = minimal_config()
    assert "rooms" not in validate_config(raw)
    raw["displays"][0].update({"touch": "view", "room": "kueche"})
    raw["rooms"] = [{"id": "kueche", "name": "Küche", "entities": ["light.kueche"], "skip": ["cover.tor"]}]
    config = validate_config(raw)
    assert config["rooms"] == raw["rooms"]
    assert (config["displays"][0]["touch"], config["displays"][0]["room"]) == ("view", "kueche")
    raw["rooms"][0]["entities"] = ["kein gerät"]
    _invalid(raw)


def test_news_band_keeps_tips() -> None:
    config = validate_config(minimal_config(design={"news_band": {"enabled": True, "tips": True, "tips_every": 10}}))
    assert config["design"]["news_band"] == {"enabled": True, "tips": True, "tips_every": 10}


@pytest.mark.parametrize("kind", ["morph", "depth", "light", "cascade"])
def test_signature_background_and_new_transitions(kind: str) -> None:
    """Signatur des Stils (überall wählbar, je Seite abschaltbar) und die neuen Seitenwechsel."""
    config = minimal_config(design={"transition": {"type": kind}, "ambient": {"type": "signature"}})
    config["pages"][0]["background"] = {"ambient": "none"}
    out = validate_config(config)
    assert out["design"]["transition"]["type"] == kind
    assert out["design"]["ambient"]["type"] == "signature"
    assert out["pages"][0]["background"]["ambient"] == "none"


def test_moment_looks() -> None:
    """Auftritt und Zeichnung der Momente – alte Konfigurationen bleiben, wie sie sind."""
    for look in ("edge", "stage", "urgent", "card", "headline"):
        config = validate_config(minimal_config(events=[_event(info_layout=look, art="washer")], notify={"layout": look}))
        assert config["events"][0]["info_layout"] == look
        assert config["events"][0]["art"] == "washer"
        assert config["notify"]["layout"] == look
    config = validate_config(minimal_config(design={"moments": {"look": "classic"}}, events=[_event()]))
    assert config["design"]["moments"] == {"look": "classic"}
    assert "info_layout" not in config["events"][0] and "art" not in config["events"][0]
    _invalid(minimal_config(design={"moments": {"look": "neu"}}))
    _invalid(minimal_config(events=[_event(art="../x")]))


def test_fixed_tiles() -> None:
    """Feste Kacheln: dieselben Regeln wie auf einer Seite, dazu Displays und „nicht für Gäste“."""
    config = minimal_config()
    tile = {"id": "fest_uhr", "type": "clock", "x": 9, "y": 0, "w": 3, "h": 1.5}
    config["fixed"] = [{**tile, "displays": ["kueche"], "private": True}]
    config["pages"][0]["no_fixed"] = True
    result = validate_config(config)
    assert result["fixed"][0]["options"] == {} and result["fixed"][0]["displays"] == ["kueche"]
    assert "fest_uhr" in [w["id"] for w in all_tiles(result)]
    assert "fixed" not in validate_config(minimal_config())
    config["fixed"] = [tile, tile]
    _invalid(config, "Feste Kacheln: Widget „fest_uhr“ gibt es doppelt")
    config["fixed"] = [{**tile, "x": 10}]
    _invalid(config, "Feste Kacheln, Widget „fest_uhr“: ragt rechts aus dem Raster")
