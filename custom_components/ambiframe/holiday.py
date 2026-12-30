"""Feiertage, besondere Tage, Brückentage, Schulferien und Aktionstage für Land und Region.

- Gesetzliche Feiertage: Bibliothek „holidays“ (ohne Internet), dieselbe wie in der HA-Integration „Feiertage“.
- Besondere Tage ohne frei, Erklärungen und Aktionstage: eigene Listen (holiday_data.py, holiday_days.txt).
- Lücken bei den Aktionstagen füllt der Wikimedia-Feed „holidays“ (nicht auf Niederländisch verfügbar).
- Schulferien: OpenHolidays API (ODbL). Abgefragt wird das ganze Land, die Region bleibt im Haus.
"""

from __future__ import annotations

import asyncio
import logging
import re
import time
from collections.abc import Awaitable, Callable, Iterable
from datetime import date, timedelta
from pathlib import Path
from typing import Any

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.util import dt as dt_util

from .daily import HEADERS
from .holiday_data import BY_NAME, FESTIVALS, GEO, LANGS, REGIONS

_LOGGER = logging.getLogger(__name__)

DAYS_FILE = Path(__file__).parent / "holiday_days.txt"
TIMEOUT = aiohttp.ClientTimeout(total=8)
RETRY_SECONDS = 30 * 60
AHEAD = 400  # Tage, die vorausgeschaut wird
BRIDGE_AHEAD = 180
MAX_TODAY = 3
# Schulformen mit eigenen Ferien – gezeigt werden die der allgemeinbildenden Schulen
_OTHER_SCHOOLS = ("-BBS", "-BS", "-MS")
_OBSERVED = {"de": "{} (Ersatztag)", "en": "{} (observed)", "fr": "{} (jour de remplacement)", "nl": "{} (vervangende dag)"}
SCHOOL_COUNTRIES = ("DE", "AT", "CH", "LI", "LU", "BE", "NL", "FR")

type Day = dict[str, Any]


def _easter(year: int) -> date:
    from dateutil.easter import easter  # bringt „holidays“ mit

    return easter(year)


def _nth(year: int, month: int, weekday: int, n: int) -> date:
    """n-ter Wochentag im Monat (0 = Montag); n = -1: der letzte."""
    if n > 0:
        first = date(year, month, 1)
        return first + timedelta((weekday - first.weekday()) % 7 + 7 * (n - 1))
    last = date(year + month // 12, month % 12 + 1, 1) - timedelta(1)
    return last - timedelta((last.weekday() - weekday) % 7)


def _mothers_day(country: str, year: int, easter: date) -> date:
    if country in ("GB", "IE"):
        return easter - timedelta(21)
    if country == "FR":
        last = _nth(year, 5, 6, -1)
        return last if last != easter + timedelta(49) else _nth(year, 6, 6, 1)
    return _nth(year, 6, 6, 2) if country == "LU" else _nth(year, 5, 6, 2)


def _fathers_day(country: str, year: int, easter: date) -> date | None:
    if country == "DE":
        return easter + timedelta(39)
    if country in ("AT", "BE"):
        return _nth(year, 6, 6, 2)
    if country == "CH":
        return _nth(year, 6, 6, 1)
    if country == "LU":
        return _nth(year, 10, 6, 1)
    if country in ("AU", "NZ"):
        return _nth(year, 9, 6, 1)
    return _nth(year, 6, 6, 3) if country in ("NL", "FR", "GB", "IE", "US", "CA") else None


def special_days(country: str, region: str | None, year: int) -> list[tuple[date, str]]:
    """Besondere Tage ohne frei: (Datum, Kürzel aus FESTIVALS)."""
    e = _easter(year)
    german = country in ("DE", "AT", "CH", "LI")
    continental = german or country in ("LU", "BE", "NL")
    english = country in ("GB", "IE", "US", "CA", "AU", "NZ")
    out: list[tuple[date | None, str]] = [
        (date(year, 2, 14), "valentine"),
        (date(year, 4, 1), "april_fools"),
        (e - timedelta(2), "good_friday"),
        (e, "easter"),
        (_mothers_day(country, year, e), "mothers_day"),
        (_fathers_day(country, year, e), "fathers_day"),
        (date(year, 10, 31), "halloween"),
        (date(year, 12, 24), "christmas_eve"),
        (date(year, 12, 31), "new_years_eve"),
        (e - timedelta(46), "ash_wednesday"),
        (e - timedelta(47), "shrove_tuesday"),
    ]
    if not english:
        out.append((e + timedelta(49), "whit_sunday"))
    if country in ("DE", "AT", "CH", "LI", "LU", "BE", "NL", "FR"):
        out.append((date(year, 1, 6), "epiphany"))
    if country in ("DE", "LI", "LU", "BE", "NL"):
        out.append((e - timedelta(48), "carnival_monday"))
    if country == "DE":
        out.append((e - timedelta(52), "carnival_thursday"))
        out.append((_nth(year, 10, 6, 1), "harvest_de"))
    if country in ("DE", "AT"):
        out.append((date(year, 9, 20), "childrens_day_de"))
    if country in ("FR", "BE"):
        out.append((date(year, 2, 2), "candlemas_fr"))
    if continental or country == "FR":
        out.append((date(year, 6, 21), "music_day"))
    if country in ("DE", "AT", "CH", "LI", "NL", "BE"):
        out.append((date(year, 11, 11), "st_martin"))
    if continental:
        out.append((date(year, 12, 5), "sinterklaas") if country == "NL" else (date(year, 12, 6), "st_nicholas"))
    if german or country in ("LU", "NL", "BE"):
        fourth = date(year, 12, 24) - timedelta((date(year, 12, 24).weekday() + 1) % 7)
        out += [(fourth - timedelta(7 * (4 - n)), f"advent{n}") for n in range(1, 5)]
    if country == "NL":
        out += [(date(year, 5, 4), "remembrance_nl"), (date(year, 5, 5), "liberation_nl"), (_nth(year, 9, 1, 3), "budget_day_nl")]
    if english:
        out.append((date(year, 3, 17), "st_patrick"))
    if country == "GB":
        out += [(date(year, 11, 5), "bonfire_night"), (date(year, 11, 11), "armistice")]
    if country in ("US", "CA"):
        out.append((date(year, 2, 2), "groundhog"))
    if country in ("CA", "AU"):
        out.append((date(year, 11, 11), "remembrance"))
    return [(d, key) for d, key in out if d]


def action_days(today: date, text: str) -> list[dict[str, Any]]:
    """Aktionstage dieses Datums aus holiday_days.txt; Texte noch in allen Sprachen."""
    lines = [line for line in text.splitlines() if line and not line.startswith("#")]
    out = []
    for head, info in zip(lines[::2], lines[1::2], strict=True):
        when, icon, *names = head.split("|")
        # „MM-TT“ oder „MM-Wochentag-n“
        month, day, *nth = when.split("-", 2)
        if int(month) != today.month:
            continue
        if (_nth(today.year, int(month), int(day), int(nth[0])) if nth else date(today.year, int(month), int(day))) == today:
            out.append({"icon": icon, "names": names, "texts": info.split("|")})
    return out


def bridge_days(free: set[date], start: date) -> list[dict[str, Any]]:
    """Ein Tag Urlaub, der mindestens vier freie Tage am Stück ergibt – Wochenende und Feiertage zusammen."""

    def off(day: date) -> bool:
        return day.weekday() >= 5 or day in free

    out = []
    for i in range(BRIDGE_AHEAD):
        day = start + timedelta(i)
        if off(day) or not off(day - timedelta(1)) or not off(day + timedelta(1)):
            continue
        first, last = day, day
        while off(first - timedelta(1)):
            first -= timedelta(1)
        while off(last + timedelta(1)):
            last += timedelta(1)
        if (length := (last - first).days + 1) >= 4:
            out.append({"date": day.isoformat(), "start": first.isoformat(), "end": last.isoformat(), "days": length})
    return out


def parse_wiki(items: Iterable[dict[str, Any]], lang: str) -> list[str]:
    """Aktionstage aus dem Wikimedia-Feed – nur was eindeutig einer ist, keine Heiligen, Namenstage und Staatsfeiertage."""
    out: list[str] = []
    for item in items:
        # davor stehen Rubriken und Veranstalter: „Gedenktage …\nVereinte Nationen: Internationaler Tag …“
        text = re.split(r"\n|:\s", str(item.get("text", "")).strip())[-1]
        name = re.split(r"\s*[(\[;:–]|,\s|\.\s|\.$|\sdepuis\s|\sdécidée?\s|\sseit\s", text.strip(), maxsplit=1)[0].strip()
        fits = {
            "de": r"(Welt\w*tag\b|(Internationaler|Europäischer) .*[Tt]ag\b).*",
            "en": r"(International|World|Global)\b.*\bDay\b.*",
            "fr": r"Journée (internationale|mondiale|européenne)\b.*",
        }.get(lang)
        if fits and 8 <= len(name) <= 70 and re.fullmatch(fits, name, re.I):
            out.append(name[0].upper() + name[1:])
    return list(dict.fromkeys(out))


def school_holidays(items: list[dict[str, Any]], region_code: str | None, today: date) -> list[dict[str, str]]:
    """Laufende und kommende Ferien der Region aus der Antwort für das ganze Land."""
    out = []
    for item in items:
        areas = {x.get("code") for x in item.get("subdivisions") or []}
        groups = {x.get("code") for x in item.get("groups") or []}
        regional = bool(areas or groups)
        if regional and region_code not in areas | groups:
            continue
        # Nur Berufs- oder Mittelschulen
        if groups and region_code not in groups and all(str(g).endswith(_OTHER_SCHOOLS) for g in groups):
            continue
        # einzelne schulfreie Tage sind keine Ferien
        if item["endDate"] < today.isoformat() or (date.fromisoformat(item["endDate"]) - date.fromisoformat(item["startDate"])).days < 2:
            continue
        name = (item.get("name") or [{}])[0].get("text", "")
        row = {"name": name[:1].upper() + name[1:], "start": item["startDate"], "end": item["endDate"]}
        if row not in out:
            out.append(row)
    return sorted(out, key=lambda x: x["start"])[:8]


def _library_language(cls: Any, lang: str) -> str | None:
    """Passende Sprache der Bibliothek; None = sie kann die Sprache für dieses Land nicht."""
    supported = getattr(cls, "supported_languages", ()) or ()
    return next((x for x in supported if x.split("_")[0] == lang), None)


def calendar(country: str, region: str | None, lang: str, today: date) -> dict[str, Any]:
    """Alles, was ohne Internet geht (läuft im Executor – „holidays“ lädt Länder erst beim Zugriff)."""
    import holidays

    row = next((r for r in REGIONS[country] if r[0] == region), None)
    cls = getattr(holidays, country)
    # Ab gestern: der Brückentag direkt nach einem Feiertag soll nicht verschwinden
    options: dict[str, Any] = {"years": range(today.year - 1, today.year + 3), "subdiv": row[2] if row else None}
    if country == "DE" and region == "BY":
        options["categories"] = ("public", "catholic")
    english = _library_language(cls, "en") and ("en_US" if "en_US" in cls.supported_languages else _library_language(cls, "en"))
    keys = cls(**options, language=english)
    own_lang = _library_language(cls, lang)
    # Englische Namen je nach Land („Boxing Day“, „Saint Stephen's Day“) kommen aus der Landesfassung
    shown = cls(**options, language=own_lang) if own_lang else None
    index = LANGS.index(lang)

    def festival(key: str) -> dict[str, str]:
        icon, names, texts = FESTIVALS[key]
        return {"id": key, "icon": icon, "name": names[index], "text": texts[index]}

    days: list[Day] = []
    until = today + timedelta(AHEAD)
    for day in sorted(d for d in keys if today <= d <= until):
        local = shown.get_list(day) if shown else []
        listed = keys.get_list(day)
        for i, full in enumerate(listed):
            name = re.sub(r"\s*\((observed|estimated)\)", "", full)
            key = BY_NAME.get(f"{name}/{country}") or BY_NAME.get(name)
            entry: Day = festival(key) if key else {"id": name, "icon": "calendar", "name": name, "text": ""}
            # Reihenfolge ist in beiden Fassungen dieselbe; „Erster Mai“ heißt hier Tag der Arbeit
            if len(local) == len(listed) and key != "labour_day":
                entry["name"] = re.sub(r"\s*\([^)]*\)$", "", local[i]) if "(observed)" in full else local[i]
            if "(observed)" in full:
                entry["name"] = _OBSERVED[lang].format(entry["name"])
            days.append({**entry, "date": day.isoformat(), "public": True})
    taken = {(d["date"], d["id"]) for d in days}
    for year in range(today.year, until.year + 1):
        for day, key in special_days(country, region, year):
            if today <= day <= until and (day.isoformat(), key) not in taken:
                days.append({**festival(key), "date": day.isoformat(), "public": False})
    # Vatertag und Himmelfahrt am selben Tag: der Feiertag steht vorn
    days.sort(key=lambda d: (d["date"], not d["public"]))

    todays = {d["id"] for d in days if d["date"] == today.isoformat()} | {d["name"] for d in days if d["date"] == today.isoformat()}
    action = [
        {"icon": a["icon"], "name": a["names"][index], "text": a["texts"][index]}
        for a in action_days(today, DAYS_FILE.read_text(encoding="utf-8"))
        if a["names"][index] not in todays
    ]
    return {"days": days, "bridges": bridge_days(set(keys), today), "today": action[:MAX_TODAY]}


def known_region(country: str, region: str | None) -> bool:
    return country in REGIONS and (region is None or any(r[0] == region for r in REGIONS[country]))


def region_from_address(address: dict[str, str]) -> dict[str, str | None] | None:
    """Land und Region aus der Antwort von OpenStreetMap; Region None, wenn sie nicht sicher erkennbar ist."""
    country = str(address.get("country_code", "")).upper()
    if country not in REGIONS:
        return None
    table = GEO.get(country, {})
    # Feinere Ebene zuerst: das Elsass liegt innerhalb von Grand Est
    for level in ("ISO3166-2-lvl6", "ISO3166-2-lvl5", "ISO3166-2-lvl4", "ISO3166-2-lvl3"):
        code = str(address.get(level, "")).removeprefix(f"{country}-")
        code = table.get(code, code)
        if code and known_region(country, code):
            return {"country": country, "region": code}
    return {"country": country, "region": None}


class HolidayService:
    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        # Online-Quellen je Tag: Schlüssel → (Tag, geholt um, Ergebnis)
        self._remote: dict[tuple[str, ...], tuple[str, float, Any]] = {}
        self._calendars: dict[tuple[str | None, ...], dict[str, Any]] = {}
        self._lock = asyncio.Lock()

    def place(self, config: dict[str, Any]) -> tuple[str | None, str | None]:
        """Gewähltes Land und Region; ohne Wahl das Land aus Home Assistant."""
        chosen = config.get("holidays") or {}
        country = chosen.get("country") or self.hass.config.country
        return (country, chosen.get("region")) if country in REGIONS else (None, None)

    async def _json(self, url: str, params: dict[str, str] | None = None) -> Any:
        async with async_get_clientsession(self.hass).get(url, params=params, headers=HEADERS, timeout=TIMEOUT) as resp:
            resp.raise_for_status()
            return await resp.json(content_type=None)

    async def _fetch(self, key: tuple[str, ...], day: str, load: Callable[[], Awaitable[Any]]) -> Any:
        """Einmal am Tag holen; bei Fehler gilt der letzte Stand, und frühestens nach einer halben Stunde ein neuer Versuch."""
        known = self._remote.get(key)
        if known and known[0] == day:
            return known[2]
        if known and time.monotonic() - known[1] < RETRY_SECONDS:
            return known[2]
        try:
            result = await load()
        except (aiohttp.ClientError, TimeoutError, ValueError, KeyError, TypeError, AttributeError) as err:
            _LOGGER.debug("Ambiframe: could not fetch %s: %s", key[0], err)
            self._remote[key] = ("", time.monotonic(), known[2] if known else None)
            return self._remote[key][2]
        self._remote[key] = (day, time.monotonic(), result)
        return result

    async def async_get(self, config: dict[str, Any], lang: str) -> dict[str, Any] | None:
        """Tagesaktuelle Übersicht in der Sprache der Anzeige; None, solange kein unterstütztes Land feststeht."""
        country, region = self.place(config)
        if not country:
            return None
        today = dt_util.now().date()
        day = today.isoformat()
        async with self._lock:
            key = (country, region, lang, day)
            if key not in self._calendars:
                self._calendars = {k: v for k, v in self._calendars.items() if k[3] == day}
                # Aktionstage von gestern dürfen bei einem Ausfall nicht als heutige gelten
                self._remote = {k: v for k, v in self._remote.items() if k[0] != "Aktionstage" or k[2] == day}
                self._calendars[key] = await self.hass.async_add_executor_job(calendar, country, region, lang, today)
            base = self._calendars[key]

            async def nothing() -> None:
                return None

            async def wiki() -> list[str]:
                url = f"https://api.wikimedia.org/feed/v1/wikipedia/{lang}/onthisday/holidays/{today:%m/%d}"
                return parse_wiki((await self._json(url)).get("holidays") or [], lang)

            async def school() -> Any:
                params = {
                    "countryIsoCode": country,
                    "languageIsoCode": lang.upper(),
                    "validFrom": (today - timedelta(60)).isoformat(),
                    "validTo": (today + timedelta(365)).isoformat(),
                }
                items = await self._json("https://openholidaysapi.org/SchoolHolidays", params)
                school_holidays(items, None, today)  # prüft den Aufbau, bevor die Antwort als gut gilt
                return items

            # Die eigene Liste geht vor; Wikipedia füllt nur Tage ohne Eintrag
            names, items = await asyncio.gather(
                nothing() if base["today"] or lang == "nl" else self._fetch(("Aktionstage", lang, day), day, wiki),
                self._fetch(("Schulferien", country, lang), day, school) if country in SCHOOL_COUNTRIES else nothing(),
            )
        code = next((r[3] for r in REGIONS[country] if r[0] == region), None)
        # Ohne gewählte Region nur, was landesweit gilt
        return {
            **base,
            "day": day,
            "country": country,
            "region": region,
            "today": base["today"] or [{"icon": "globe", "name": n, "text": "", "source": "Wikipedia"} for n in (names or [])[:MAX_TODAY]],
            "school": school_holidays(items or [], code, today),
        }

    def regions(self) -> dict[str, Any]:
        """Auswahl für das Studio."""
        home = self.hass.config.country
        return {
            "home": home if home in REGIONS else None,
            "school": SCHOOL_COUNTRIES,
            "countries": {c: sorted(([r[0], r[1]] for r in rows), key=lambda x: x[1]) for c, rows in REGIONS.items()},
        }

    async def async_locate(self) -> dict[str, str | None] | None:
        """Region zum Zuhause – nur auf Knopfdruck im Studio, mit auf rund 10 km gerundeten Koordinaten."""
        params = {
            "format": "jsonv2",
            "zoom": "8",
            "lat": str(round(self.hass.config.latitude, 1)),
            "lon": str(round(self.hass.config.longitude, 1)),
        }
        try:
            data = await self._json("https://nominatim.openstreetmap.org/reverse", params)
            return region_from_address(data["address"])
        except (aiohttp.ClientError, TimeoutError, ValueError, KeyError, TypeError) as err:
            _LOGGER.debug("Ambiframe: region not found: %s", err)
            return None
