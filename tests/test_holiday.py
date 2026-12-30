"""Feiertage: Kalender je Land und Region, Brückentage, Aktionstage, Ferien und Ausfälle der Online-Quellen."""

from datetime import date, datetime
from unittest.mock import AsyncMock, patch

import aiohttp
import pytest
import voluptuous as vol

from custom_components.ambiframe.holiday import (
    DAYS_FILE,
    HolidayService,
    action_days,
    bridge_days,
    calendar,
    known_region,
    parse_wiki,
    region_from_address,
    school_holidays,
    special_days,
)
from custom_components.ambiframe.holiday_data import BY_NAME, FESTIVALS, GEO, LANGS, REGIONS
from custom_components.ambiframe.validation import validate_config


def _on(data, day):
    return [d["name"] for d in data["days"] if d["date"] == day]


def test_every_region_in_every_language() -> None:
    """Jede wählbare Region gibt es in der Bibliothek, jede Sprache liefert Namen – auch über den Jahreswechsel."""
    for country, rows in REGIONS.items():
        for region in [None, *(r[0] for r in rows)]:
            data = calendar(country, region, "de", date(2026, 12, 24))
            assert any(d["public"] and d["date"] == "2027-01-01" for d in data["days"]), (country, region)
        for lang in LANGS:
            data = calendar(country, None, lang, date(2026, 12, 24))
            assert all(d["name"] and d["date"] >= "2026-12-24" for d in data["days"])


def test_region_decides() -> None:
    today = date(2027, 1, 2)
    assert "2027-05-27" in {d["date"] for d in calendar("DE", "NW", "de", today)["days"] if d["public"]}  # Fronleichnam
    assert "2027-05-27" not in {d["date"] for d in calendar("DE", "HH", "de", today)["days"] if d["public"]}
    # Mariä Himmelfahrt: nur in Bayern mit überwiegend katholischer Gemeinde
    assert "2027-08-15" in {d["date"] for d in calendar("DE", "BY", "de", today)["days"] if d["public"]}
    assert "2027-08-15" not in {d["date"] for d in calendar("DE", "BY-E", "de", today)["days"] if d["public"]}
    # Karfreitag ist in Frankreich nur im Elsass und an der Mosel frei, sonst ein besonderer Tag
    for region, free in (("AM", True), ("C", False)):
        assert [d["public"] for d in calendar("FR", region, "fr", today)["days"] if d["date"] == "2027-03-26"] == [free]


def test_special_days_cover_the_whole_next_year() -> None:
    """Ende Dezember reicht der Blick in drei Kalenderjahre – das mittlere darf nicht fehlen."""
    days = calendar("DE", "NW", "de", date(2026, 12, 24))["days"]
    assert {"2027-02-14", "2027-03-28", "2027-05-09", "2027-10-31"} <= {d["date"] for d in days if not d["public"]}


def test_names_follow_the_language() -> None:
    today = date(2027, 6, 1)
    assert _on(calendar("US", None, "de", today), "2027-07-04") == ["Unabhängigkeitstag der USA"]
    assert _on(calendar("US", None, "de", today), "2027-07-05") == ["Unabhängigkeitstag der USA (Ersatztag)"]
    assert _on(calendar("DE", None, "nl", today), "2027-10-03")[0] == "Dag van de Duitse eenheid"
    assert _on(calendar("CH", "GE", "fr", today), "2027-08-01") == ["Fête nationale"]


@pytest.mark.parametrize(
    ("country", "mother", "father"),
    [
        ("DE", (5, 9), (5, 6)), ("AT", (5, 9), (6, 13)), ("CH", (5, 9), (6, 6)), ("LU", (6, 13), (10, 3)), ("FR", (5, 30), (6, 20)),
        ("GB", (3, 7), (6, 20)), ("IE", (3, 7), (6, 20)), ("AU", (5, 9), (9, 5)), ("US", (5, 9), (6, 20)),
    ],
)
def test_mothers_and_fathers_day(country, mother, father) -> None:
    days = {key: day for day, key in special_days(country, None, 2027)}
    assert days["mothers_day"] == date(2027, *mother)
    assert days["fathers_day"] == date(2027, *father)


def test_mothers_day_france_moves_for_pentecost() -> None:
    days = {key: day for day, key in special_days("FR", None, 2023)}
    assert days["mothers_day"] == date(2023, 6, 4)


def test_advent() -> None:
    days = {key: day for day, key in special_days("DE", None, 2026)}
    assert (days["advent1"], days["advent4"]) == (date(2026, 11, 29), date(2026, 12, 20))
    assert {k: d for d, k in special_days("DE", None, 2028)}["advent4"] == date(2028, 12, 24)


def test_bridge_days() -> None:
    # Himmelfahrt (Do) → Freitag; Feiertag am Dienstag → Montag; Mittwoch bringt nichts
    assert bridge_days({date(2027, 5, 6)}, date(2027, 5, 1)) == [{"date": "2027-05-07", "start": "2027-05-06", "end": "2027-05-09", "days": 4}]
    assert [b["date"] for b in bridge_days({date(2027, 6, 1)}, date(2027, 5, 20))] == ["2027-05-31"]
    assert bridge_days({date(2027, 6, 2)}, date(2027, 5, 20)) == []


def test_action_days_file() -> None:
    text = DAYS_FILE.read_text(encoding="utf-8")
    for month in range(1, 13):
        for day in range(1, 32):
            try:
                when = date(2027, month, day)
            except ValueError:
                continue
            for item in action_days(when, text):
                assert len(item["names"]) == len(item["texts"]) == len(LANGS)
                assert all(len(name) <= 70 for name in item["names"])
    assert action_days(date(2027, 8, 13), text)[0]["names"][0] == "Tag der Linkshänder"
    assert action_days(date(2027, 5, 2), text)[0]["names"][0] == "Weltlachtag"
    assert action_days(date(2027, 7, 30), text)[0]["names"][0] == "Tag des Systemadministrators"
    assert action_days(date(2027, 7, 23), text) == []


def test_texts_complete() -> None:
    assert set(BY_NAME.values()) <= set(FESTIVALS)
    assert all(len(names) == len(texts) == len(LANGS) for _icon, names, texts in FESTIVALS.values())
    assert all(known_region(c, r) for c, table in GEO.items() for r in table.values())


def test_parse_wiki() -> None:
    de = [
        {"text": "Kirchliche Gedenktage\nHl. Elisabeth von Thüringen, ungarische Prinzessin"},
        {"text": "Staatliche Feier- und Gedenktage\nMonaco, Nationalfeiertag"},
        {"text": "Weitere Informationen zum Tag\nWelttoilettentag (WTO) (seit 2001)"},
        {"text": "Weitere Informationen zum Tag\nInternationaler Männertag (seit 1999)"},
    ]
    assert parse_wiki(de, "de") == ["Welttoilettentag", "Internationaler Männertag"]
    en = [{"text": "Christian feast day:\nObadiah (Eastern Catholic Church)"}, {"text": "World Toilet Day (International)"}, {"text": "Flag Day (Brazil)"}]
    assert parse_wiki(en, "en") == ["World Toilet Day"]
    fr = [{"text": "Nations unies\xa0:\njournée mondiale des toilettes décidée en 2013"}, {"text": "Monaco (Europe)\xa0: fête du prince."}]
    assert parse_wiki(fr, "fr") == ["Journée mondiale des toilettes"]


SCHOOL = [
    {"startDate": "2026-12-23", "endDate": "2027-01-06", "name": [{"text": "Weihnachtsferien"}], "subdivisions": [{"code": "DE-NW"}]},
    {"startDate": "2026-12-19", "endDate": "2027-01-02", "name": [{"text": "Weihnachtsferien"}], "subdivisions": [{"code": "DE-MV"}], "groups": [{"code": "DE-MV-BBS"}]},
    {"startDate": "2027-02-08", "endDate": "2027-02-08", "name": [{"text": "Beweglicher Ferientag"}], "subdivisions": [{"code": "DE-NW"}]},
    {"startDate": "2026-12-19", "endDate": "2027-01-03", "name": [{"text": "kerstvakantie"}], "subdivisions": [{"code": "NL-GR-PE"}], "groups": [{"code": "NL-NO"}]},
]


def test_school_holidays() -> None:
    today = date(2026, 12, 24)
    assert school_holidays(SCHOOL, "DE-NW", today) == [{"name": "Weihnachtsferien", "start": "2026-12-23", "end": "2027-01-06"}]
    assert school_holidays(SCHOOL, "DE-MV", today) == []  # nur Berufsschulen
    assert school_holidays(SCHOOL, "NL-NO", today)[0]["name"] == "Kerstvakantie"
    assert school_holidays(SCHOOL, None, today) == []  # ohne Region nichts Falsches zeigen


def test_region_from_address() -> None:
    assert region_from_address({"country_code": "de", "ISO3166-2-lvl4": "DE-NW"}) == {"country": "DE", "region": "NW"}
    assert region_from_address({"country_code": "fr", "ISO3166-2-lvl4": "FR-GES", "ISO3166-2-lvl6": "FR-67"}) == {"country": "FR", "region": "AM"}
    assert region_from_address({"country_code": "nl", "ISO3166-2-lvl4": "NL-LI"}) == {"country": "NL", "region": "Z"}
    assert region_from_address({"country_code": "ie", "ISO3166-2-lvl4": "IE-L"}) == {"country": "IE", "region": None}
    assert region_from_address({"country_code": "it"}) is None


async def test_service_offline_and_retry(hass) -> None:
    """Ohne Internet bleiben Feiertage und eigene Liste; ein Ausfall wird nicht bei jedem Aufruf neu versucht."""
    service = HolidayService(hass)
    config = {"holidays": {"country": "DE", "region": "NW"}}
    with patch.object(service, "_json", AsyncMock(side_effect=aiohttp.ClientError)) as get:
        data = await service.async_get(config, "de")
        calls = get.call_count
        await service.async_get(config, "de")
        assert get.call_count == calls
    assert data["school"] == [] and any(d["public"] for d in data["days"])


async def test_yesterdays_action_day_is_not_todays(hass) -> None:
    service = HolidayService(hass)
    config = {"holidays": {"country": "GB"}}
    feed = {"holidays": [{"text": "World Test Day"}]}
    first, second = datetime(2026, 12, 28, 23, 50), datetime(2026, 12, 29, 0, 5)
    assert not action_days(first.date(), DAYS_FILE.read_text()) and not action_days(second.date(), DAYS_FILE.read_text())
    with patch("custom_components.ambiframe.holiday.dt_util.now", return_value=first), patch.object(service, "_json", AsyncMock(return_value=feed)):
        assert [a["name"] for a in (await service.async_get(config, "en"))["today"]] == ["World Test Day"]
    with patch("custom_components.ambiframe.holiday.dt_util.now", return_value=second), patch.object(service, "_json", AsyncMock(side_effect=aiohttp.ClientError)):
        assert (await service.async_get(config, "en"))["today"] == []


async def test_service_place(hass) -> None:
    service = HolidayService(hass)
    hass.config.country = "AT"
    assert service.place({}) == ("AT", None)
    assert service.place({"holidays": {"country": "FR", "region": "C"}}) == ("FR", "C")
    hass.config.country = "IT"
    assert await service.async_get({}, "de") is None


async def test_locate_rounds_coordinates(hass) -> None:
    service = HolidayService(hass)
    hass.config.latitude, hass.config.longitude = 48.13743, 11.57549
    with patch.object(service, "_json", AsyncMock(return_value={"address": {"country_code": "de", "ISO3166-2-lvl4": "DE-BY"}})) as get:
        assert await service.async_locate() == {"country": "DE", "region": "BY"}
    assert (get.call_args.args[1]["lat"], get.call_args.args[1]["lon"]) == ("48.1", "11.6")


def test_config_place_is_checked() -> None:
    assert validate_config({"holidays": {"country": "DE", "region": "NW"}})["holidays"] == {"country": "DE", "region": "NW"}
    assert "holidays" not in validate_config({})
    for bad in ({"country": "XX"}, {"country": "DE", "region": "ZZ"}):
        with pytest.raises(vol.Invalid):
            validate_config({"holidays": bad})
