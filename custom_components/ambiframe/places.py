"""Aufnahmeort und -datum der Fotos. Ortsnamen kommen aus einer mitgelieferten Liste – Koordinaten verlassen das Haus nie."""

from __future__ import annotations

import base64
import gzip
import logging
import math
import plistlib
from collections.abc import Iterable
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)

PLACES = Path(__file__).parent / "places.tsv.gz"
# So weit außerhalb eines Ortes darf ein Foto liegen – sonst lieber kein Name als ein falscher
MAX_KM = 6
# Rund ums Zuhause bleibt der Ortsname weg: Besucher sollen ihn nicht vom Display ablesen
HOME_KM = 5
MAX_FILES = 2000

type Spot = tuple[float, float]

# GeoNames führt manche Städte englisch oder in Landessprache – hier die geläufigen Namen. Mit Land, denn Venice liegt auch in Florida
_NAMES: dict[str, dict[str, str]] = {
    "de": {
        "DE Munich": "München", "DE Nuremberg": "Nürnberg", "AT Vienna": "Wien", "CH Geneva": "Genf",
        "IT Rome": "Rom", "IT Milan": "Mailand", "IT Venice": "Venedig", "IT Florence": "Florenz", "IT Naples": "Neapel",
        "IT Genoa": "Genua", "IT Trento": "Trient", "IT Bolzano": "Bozen", "IT Merano": "Meran",
        "CZ Prague": "Prag", "PL Warsaw": "Warschau", "PL Kraków": "Krakau", "PL Gdańsk": "Danzig", "PL Wrocław": "Breslau",
        "DK Copenhagen": "Kopenhagen", "SE Gothenburg": "Göteborg", "BE Brussels": "Brüssel",
        "BE Brugge": "Brügge", "BE Antwerp": "Antwerpen", "BE Liège": "Lüttich", "BE Ostend": "Ostende",
        "NL The Hague": "Den Haag", "FR Nice": "Nizza", "FR Strasbourg": "Straßburg", "PT Lisbon": "Lissabon",
        "GR Athens": "Athen", "RO Bucharest": "Bukarest", "RS Belgrade": "Belgrad",
        "RU Moscow": "Moskau", "EG Cairo": "Kairo", "JP Tokyo": "Tokio", "CN Beijing": "Peking", "SG Singapore": "Singapur",
        "MX Mexico City": "Mexiko-Stadt", "CU Havana": "Havanna", "ZA Cape Town": "Kapstadt", "MA Marrakesh": "Marrakesch",
        "US New York City": "New York",
    },
    "fr": {
        "DE Köln": "Cologne", "AT Vienna": "Vienne", "CH Geneva": "Genève", "IT Venice": "Venise", "IT Genoa": "Gênes",
        "PL Warsaw": "Varsovie", "PL Kraków": "Cracovie", "DK Copenhagen": "Copenhague", "BE Brussels": "Bruxelles",
        "BE Brugge": "Bruges", "BE Antwerp": "Anvers", "BE Gent": "Gand", "NL The Hague": "La Haye", "GB London": "Londres",
        "GB Edinburgh": "Édimbourg", "PT Lisbon": "Lisbonne", "ES Barcelona": "Barcelone", "ES Sevilla": "Séville",
        "GR Athens": "Athènes", "RU Moscow": "Moscou", "EG Cairo": "Le Caire", "CN Beijing": "Pékin",
        "SG Singapore": "Singapour", "ZA Cape Town": "Le Cap", "CU Havana": "La Havane", "MX Mexico City": "Mexico",
        "US New York City": "New York",
    },
    "nl": {
        "DE Munich": "München", "DE Köln": "Keulen", "DE Aachen": "Aken", "AT Vienna": "Wenen", "CH Geneva": "Genève",
        "IT Milan": "Milaan", "IT Venice": "Venetië", "IT Naples": "Napels", "IT Genoa": "Genua", "CZ Prague": "Praag",
        "PL Warsaw": "Warschau", "DK Copenhagen": "Kopenhagen", "BE Brussels": "Brussel", "BE Antwerp": "Antwerpen",
        "BE Liège": "Luik", "NL The Hague": "Den Haag", "FR Paris": "Parijs", "FR Lille": "Rijsel",
        "FR Strasbourg": "Straatsburg", "GB London": "Londen", "PT Lisbon": "Lissabon", "GR Athens": "Athene",
        "RU Moscow": "Moskou", "EG Cairo": "Caïro", "JP Tokyo": "Tokio", "ZA Cape Town": "Kaapstad",
        "MX Mexico City": "Mexico-Stad", "US New York City": "New York",
    },
}


def _km(a: Spot, b: Spot) -> float:
    """Abstand in km – für diese kurzen Strecken reicht die ebene Näherung."""
    dlon = (a[1] - b[1] + 180) % 360 - 180
    return 111.2 * math.hypot(a[0] - b[0], dlon * math.cos(math.radians((a[0] + b[0]) / 2)))


def find_places(spots: Iterable[Spot]) -> dict[Spot, str | None]:
    """Nächster Ort je Koordinate als „Land Name“ (z. B. „DE Norderney“). Die Liste wird nur durchgelesen, nie im Speicher gehalten."""
    best: dict[Spot, tuple[float, str | None]] = {s: (MAX_KM, None) for s in spots}
    bands: dict[int, list[Spot]] = {}
    for spot in best:
        for lat in {math.floor(spot[0] + d) for d in (-0.2, 0, 0.2)}:
            bands.setdefault(lat, []).append(spot)
    if not bands:
        return {}
    with gzip.open(PLACES, "rt", encoding="utf-8") as file:
        for line in file:
            lat_text, rest = line.split("\t", 1)
            lat = float(lat_text)
            near = bands.get(math.floor(lat))
            if not near:
                continue
            lon_text, people, country, name = rest.rstrip("\n").split("\t")
            lon = float(lon_text)
            for spot in near:
                if abs(spot[0] - lat) > 0.2:
                    continue
                # Große Städte reichen weiter als Dörfer: Abstand zum Rand statt zur Mitte
                gap = _km(spot, (lat, lon)) - min(15.0, math.sqrt(int(people)) / 100)
                if gap < best[spot][0]:
                    best[spot] = (gap, f"{country} {name}")
    return {spot: name for spot, (_gap, name) in best.items()}


class PlaceNames:
    """Merkt sich gefundene Ortsnamen, damit die Liste nur für neue Fotos gelesen wird."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._known: dict[Spot, str | None] = {}

    async def async_label(self, photos: list[dict[str, Any]]) -> list[dict[str, Any]]:
        """Ersetzt „spot“ (Koordinaten) in jedem Foto durch „place“ (Name) – die Koordinaten gehen nie an ein Display."""
        home = (self.hass.config.latitude, self.hass.config.longitude)
        spots = {id(p): (round(s[0], 3), round(s[1], 3)) for p in photos if (s := p.pop("spot", None)) and _km(s, home) > HOME_KM}
        if missing := set(spots.values()) - self._known.keys():
            try:
                self._known.update(await self.hass.async_add_executor_job(find_places, missing))
            except (OSError, ValueError) as err:
                _LOGGER.warning("Ambiframe: could not read the list of places: %s", err)
        names = _NAMES.get((self.hass.config.language or "en").split("-")[0], {})
        for photo in photos:
            spot = spots.get(id(photo))
            if spot and (name := self._known.get(spot)):
                photo["place"] = names.get(name, name[3:])
        return photos


def _spot(lat: Any, lon: Any) -> Spot | None:
    try:
        lat, lon = float(lat), float(lon)
    except (TypeError, ValueError, ZeroDivisionError):
        return None
    # 0/0 schreiben manche Kameras ohne GPS-Empfang
    return (lat, lon) if -90 <= lat <= 90 and -180 <= lon <= 180 and (lat or lon) else None


def icloud_info(fields: dict[str, Any]) -> dict[str, Any]:
    """Aufnahmetag (Ortszeit) und Koordinaten aus einem Album-Eintrag; was fehlt oder unlesbar ist, fehlt."""

    def value(key: str) -> Any:
        return (fields.get(key) or {}).get("value")

    info: dict[str, Any] = {}
    try:
        info["taken"] = datetime.fromtimestamp(value("assetDate") / 1000 + (value("timeZoneOffset") or 0), UTC).date().isoformat()
    except (TypeError, ValueError, OverflowError, OSError):
        pass
    try:
        place = plistlib.loads(base64.b64decode(value("locationEnc") or ""))
        if spot := _spot(place.get("lat"), place.get("lon")):
            info["spot"] = spot
    except Exception:  # noqa: BLE001 – undokumentiertes Format: ohne Ort weiter
        pass
    return info


def exif_info(path: Path) -> dict[str, Any]:
    """Größe, Aufnahmetag und Koordinaten einer Bilddatei."""
    from PIL import Image  # bringt Home Assistant mit

    info: dict[str, Any] = {}
    with Image.open(path) as image:
        width, height = image.size
        exif = image.getexif()
    # 5–8: Kamera war gedreht, der Browser stellt das Bild hochkant dar
    info["w"], info["h"] = (height, width) if exif.get(0x0112) in (5, 6, 7, 8) else (width, height)
    try:
        info["taken"] = datetime.strptime(str(exif.get_ifd(0x8769).get(0x9003, ""))[:10], "%Y:%m:%d").date().isoformat()
    except ValueError:
        pass
    gps = exif.get_ifd(0x8825)
    try:
        lat, lon = (sum(float(x) / 60**i for i, x in enumerate(gps[key])) for key in (2, 4))
        if spot := _spot(-lat if gps.get(1) == "S" else lat, -lon if gps.get(3) == "W" else lon):
            info["spot"] = spot
    except (KeyError, TypeError, ValueError, ZeroDivisionError):
        pass
    return info


class FolderInfo:
    """Aufnahmedaten eines Medienordners von Home Assistant, je Datei nur einmal gelesen."""

    PREFIX = "media-source://media_source/"

    def __init__(self, hass: HomeAssistant, names: PlaceNames) -> None:
        self.hass = hass
        self.names = names
        self._files: dict[tuple[str, float], dict[str, Any]] = {}

    def _read(self, folder: str) -> dict[str, dict[str, Any]]:
        source, _, sub = folder.removeprefix(self.PREFIX).partition("/")
        root = self.hass.config.media_dirs.get(source)
        if not folder.startswith(self.PREFIX) or not root:
            return {}  # Immich, Synology & Co. geben über HA keine Aufnahmedaten heraus
        base = Path(root).resolve()
        directory = (base / sub).resolve()
        if not directory.is_relative_to(base) or not directory.is_dir():
            return {}
        out: dict[str, dict[str, Any]] = {}
        files = {}
        for path in sorted(directory.iterdir())[:MAX_FILES]:
            if path.suffix.lower() not in (".jpg", ".jpeg", ".png", ".webp", ".avif"):
                continue
            try:
                key = (str(path), path.stat().st_mtime)
                files[key] = self._files.get(key) or exif_info(path)
            except Exception:  # noqa: BLE001 – defekte Datei: Foto läuft ohne Angaben weiter
                continue
            out[path.name] = dict(files[key])
        self._files = {**{k: v for k, v in self._files.items() if Path(k[0]).parent != directory}, **files}
        return out

    async def async_get(self, folder: str) -> dict[str, dict[str, Any]]:
        """Dateiname → {w, h, taken, place}"""
        info = await self.hass.async_add_executor_job(self._read, folder)
        await self.names.async_label(list(info.values()))
        return info
