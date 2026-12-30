"""Aufnahmeort und -datum der Fotos: Ortsliste, iCloud-Einträge, Dateien aus HA-Ordnern."""

import base64
import plistlib
from pathlib import Path

from PIL import Image

from custom_components.ambiframe.icloud import ICloudAlbum
from custom_components.ambiframe.places import FolderInfo, PlaceNames, exif_info, find_places, icloud_info
from homeassistant.core import HomeAssistant

NORDERNEY = (53.708, 7.15)


def _entry(master: str, lat: float | None, when: int = 1691877600000) -> dict:
    fields = {"masterRef": {"value": {"recordName": master}}, "assetDate": {"value": when}, "timeZoneOffset": {"value": 7200}}
    if lat is not None:
        fields["locationEnc"] = {"value": base64.b64encode(plistlib.dumps({"lat": lat, "lon": 7.15})).decode()}
    return {"recordType": "CPLAsset", "recordName": f"a-{master}", "fields": fields}


def _file(name: str) -> dict:
    value = {"downloadURL": f"https://bild.example/{name}/${{f}}"}
    return {"recordType": "CPLMaster", "recordName": name, "fields": {
        "itemType": {"value": "public.jpeg"}, "resJPEGMedRes": {"value": value}, "resJPEGMedWidth": {"value": 1500}, "resJPEGMedHeight": {"value": 2000}}}


def _photo(path: Path, exif: dict | None = None) -> None:
    image = Image.new("RGB", (40, 30))
    data = Image.Exif()
    if exif:
        data[0x0112] = 6
        data.get_ifd(0x8769)[0x9003] = "2024:05:09 10:00:00"
        data.get_ifd(0x8825).update({1: "N", 2: (53.0, 42.0, 28.8), 3: "E", 4: (7.0, 9.0, 0.0)})
    image.save(path, exif=data)


def test_find_places() -> None:
    munich, sea, suburb = (48.165, 11.586), (54.5, 6.0), (48.226, 11.672)
    found = find_places([NORDERNEY, munich, sea, suburb])
    assert found == {NORDERNEY: "DE Norderney", munich: "DE Munich", sea: None, suburb: "DE Ismaning"}
    assert find_places([]) == {}


async def test_label_language_home_and_no_coordinates(hass: HomeAssistant) -> None:
    hass.config.language = "de"
    hass.config.latitude, hass.config.longitude = 53.71, 7.16
    photos = [{"spot": NORDERNEY}, {"spot": (45.434, 12.339)}, {"spot": (27.099, -82.454)}, {}]
    await PlaceNames(hass).async_label(photos)
    # zu Hause kein Ort; Venedig übersetzt, Venice in Florida nicht; Koordinaten nie dabei
    assert photos == [{}, {"place": "Venedig"}, {"place": "Venice"}, {}]


def test_icloud_info_tolerates_garbage() -> None:
    assert icloud_info(_entry("m", 53.708)["fields"]) == {"taken": "2023-08-13", "spot": NORDERNEY}
    assert icloud_info({"locationEnc": {"value": "kaputt"}, "assetDate": {"value": None}}) == {}
    assert icloud_info({}) == {}


async def test_icloud_album_joins_entry_and_file(hass: HomeAssistant, monkeypatch) -> None:
    hass.config.latitude, hass.config.longitude = 48.0, 9.0
    share = {"zoneID": {}, "anonymousPublicAccess": {"databasePartition": "https://x.example", "token": "t"}}
    answers = iter([
        {"results": [share]},
        {"records": [_file("eins"), _file("zwei")], "continuationMarker": "m"},
        {"records": [_entry("eins", 53.708), _entry("zwei", None)]},
    ])

    async def post(self, url, payload):
        return next(answers)

    monkeypatch.setattr(ICloudAlbum, "_ck_post", post)
    photos = await ICloudAlbum(hass).async_photos("https://photos.icloud.com/shared/album/0abcDEF-xyz_9")
    base = {"credit": "", "w": 1500, "h": 2000, "taken": "2023-08-13"}
    assert photos == [
        {"url": "https://bild.example/eins/photo.jpg", "id": "eins", **base, "place": "Norderney"},
        {"url": "https://bild.example/zwei/photo.jpg", "id": "zwei", **base},
    ]


async def test_folder_info(hass: HomeAssistant, tmp_path: Path) -> None:
    hass.config.latitude, hass.config.longitude = 48.0, 9.0
    media = tmp_path / "media"
    (media / "urlaub").mkdir(parents=True)
    _photo(media / "urlaub" / "a.jpg", {"gps": True})
    _photo(media / "urlaub" / "b.jpg")
    (media / "urlaub" / "kaputt.jpg").write_bytes(b"nix")
    _photo(tmp_path / "geheim.jpg", {"gps": True})
    hass.config.media_dirs = {"local": str(media)}
    info = FolderInfo(hass, PlaceNames(hass))
    assert await info.async_get("media-source://media_source/local/urlaub") == {
        "a.jpg": {"w": 30, "h": 40, "taken": "2024-05-09", "place": "Norderney"},
        "b.jpg": {"w": 40, "h": 30},
    }
    # nie aus dem Medienordner heraus, andere Quellen haben keine Angaben
    assert await info.async_get("media-source://media_source/local/..") == {}
    assert await info.async_get("media-source://media_source/weg/x") == {}
    assert await info.async_get("media-source://immich/album") == {}
    assert exif_info(media / "urlaub" / "a.jpg")["taken"] == "2024-05-09"
