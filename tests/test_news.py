"""Nachrichten: Feeds lesen (RSS 2.0, RSS 1.0/RDF, Atom) und fertige Quellen."""

import html
import json

from custom_components.ambiframe.news import DEFAULT_FEEDS, PRESETS, NewsService, parse_feed, parse_video_page

RDF = """<?xml version="1.0" encoding="UTF-8"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns="http://purl.org/rss/1.0/"
  xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel><title>Beispiel</title></channel>
  <item>
    <title>Erste Meldung</title>
    <link>https://example.org/1</link>
    <description>Kurz &lt;b&gt;erklärt&lt;/b&gt;</description>
    <dc:date>2026-10-22T06:00:00+02:00</dc:date>
  </item>
</rdf:RDF>""".encode()

ATOM = b"""<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <title>Atom-Meldung</title>
    <link href="https://example.org/a"/>
    <summary>Zusammenfassung</summary>
    <updated>2026-10-22T05:00:00Z</updated>
  </entry>
</feed>"""


def test_parse_rdf() -> None:
    [item] = parse_feed(RDF, "Beispiel")
    assert item["title"] == "Erste Meldung"
    assert item["link"] == "https://example.org/1"
    assert item["summary"] == "Kurz erklärt"
    assert item["published"].startswith("2026-10-22T06:00:00")


def test_parse_atom() -> None:
    [item] = parse_feed(ATOM, "Beispiel")
    assert (item["title"], item["link"]) == ("Atom-Meldung", "https://example.org/a")


def test_presets_cover_both_languages() -> None:
    languages = {lang for _name, _url, lang in PRESETS.values()}
    assert {"de", "en"} <= languages
    # Standardquellen je Sprache sind Vorschläge in genau dieser Sprache
    for lang, feeds in DEFAULT_FEEDS.items():
        assert all(PRESETS[f][2] == lang for f in feeds)


def test_resolve_preset_and_url() -> None:
    assert NewsService.resolve("bbc") == ("BBC News", "https://feeds.bbci.co.uk/news/rss.xml")
    assert NewsService.resolve("https://www.example.com/feed.xml") == ("example.com", "https://www.example.com/feed.xml")


def _player(title: str, files: list[tuple[str, int]], poster: str = "https://images.example/p.webp") -> str:
    """Player-Daten wie auf tagesschau.de: JSON im Attribut data-v, HTML-maskiert."""
    data = {
        "posterImage": poster,
        "mc": {
            "meta": {"title": title, "durationSeconds": 101},
            "streams": [{"media": [{"url": url, "mimeType": "video/mp4", "maxHResolutionPx": px} for url, px in files]}],
        },
    }
    return f'<div data-v="{html.escape(json.dumps(data))}"></div>'


def test_parse_video_page_takes_the_matching_edition_up_to_1280px() -> None:
    base = "https://cdn.example/video/2026/1121/TV-20261121-0455-5000"
    page = (
        _player("Schülerdemos", [("https://cdn.example/andere.webxl.h264.mp4", 1280)])
        + _player("tagesschau in 100 Sekunden", [(f"{base}.webs.h264.mp4", 480), (f"{base}.webxl.h264.mp4", 1280), (f"{base}.webxxl.h264.mp4", 1920)])
    )
    video = parse_video_page(page, "tagesschau in 100 Sekunden")
    assert video == {
        "title": "tagesschau in 100 Sekunden",
        "url": f"{base}.webxl.h264.mp4",
        "poster": "https://images.example/p.webp",
        "duration": 101,
        "edition": "2026-11-21T04:55",
    }


def test_parse_video_page_without_edition_or_video() -> None:
    assert parse_video_page("<html>kein Player</html>", "tagesschau in 100 Sekunden") is None
    assert parse_video_page(_player("Andere Sendung", [("https://cdn.example/x.mp4", 640)]), "tagesschau in 100 Sekunden") is None


def test_configured_feeds_include_news_band_and_video_widget() -> None:
    from custom_components.ambiframe.websocket import _configured_feeds

    config = {
        "design": {"news_band": {"enabled": True, "feeds": [{"value": "https://feeds.example/band.xml"}]}},
        "pages": [{"widgets": [{"type": "newsvideo", "options": {"feeds": ["https://feeds.example/video.xml"]}}]}],
    }
    assert _configured_feeds(config) == {"https://feeds.example/band.xml", "https://feeds.example/video.xml"}


def test_parse_video_page_picks_the_newest_edition_not_the_first() -> None:
    old = "https://cdn.example/video/2026/1120/TV-20261120-2155-1000"
    new = "https://cdn.example/video/2026/1121/TV-20261121-0455-5000"
    page = _player("tagesschau in 100 Sekunden", [(f"{old}.webxl.h264.mp4", 1280)]) + _player("tagesschau in 100 Sekunden", [(f"{new}.webxl.h264.mp4", 1280)])
    video = parse_video_page(page, "tagesschau in 100 Sekunden")
    assert video is not None
    assert video["edition"] == "2026-11-21T04:55"
    assert video["url"] == f"{new}.webxl.h264.mp4"


async def test_check_reports_feed_status(hass):
    """Probeabruf im Editor: gültiger Feed, kein Feed, Server-Fehler, keine Adresse."""
    from unittest.mock import patch

    import aiohttp

    service = NewsService(hass)
    with patch.object(NewsService, "_get", return_value=ATOM):
        assert await service.async_check("https://example.org/feed") == {"ok": True, "name": "example.org", "count": 1, "latest": "Atom-Meldung"}
    with patch.object(NewsService, "_get", return_value=b"<html><body>kein Feed"):
        assert (await service.async_check("https://example.org/"))["error"] == "not_feed"
    err = aiohttp.ClientResponseError(None, (), status=404)
    with patch.object(NewsService, "_get", side_effect=err):
        assert await service.async_check("https://example.org/x") == {"ok": False, "error": "http", "status": 404}
    assert (await service.async_check("example.org/feed"))["error"] == "address"


def test_parse_icon_prefers_large_logo():
    from custom_components.ambiframe.news import parse_icon

    page = '<link rel="icon" href="/f.png"><link rel="apple-touch-icon" sizes="180x180" href="/touch.png">'
    assert parse_icon(page, "https://example.org/") == "https://example.org/touch.png"
    assert parse_icon('<link href="//cdn.example.org/i.ico" rel="shortcut icon">', "https://example.org/") == "https://cdn.example.org/i.ico"
    assert parse_icon("<html></html>", "http://example.org/") == "http://example.org/favicon.ico"


async def test_icon_failure_not_cached_and_added_outside_lock(hass):
    """Startseite nicht erreichbar: Favicon als Ersatz, aber nicht gemerkt – der nächste Feed-Abruf versucht es neu."""
    from unittest.mock import patch

    service = NewsService(hass)
    items = [{"link": "https://example.org/a", "title": "x"}]
    with patch.object(NewsService, "_fetch", return_value=None):
        await service._add_icon(items)
    assert items[0]["icon"] == "https://example.org/favicon.ico"
    assert "https://example.org/" not in service._icons
    fresh = [{"link": "https://example.org/b", "title": "y"}]
    with patch.object(NewsService, "_fetch", return_value=b'<link rel="icon" href="/i.png">'):
        await service._add_icon(fresh)
    assert fresh[0]["icon"] == "https://example.org/i.png"


async def test_video_is_downloaded_once_per_edition_and_served_locally(hass, tmp_path):
    """Neue Ausgabe: einmal laden und von HA ausliefern; gleiche Ausgabe: nicht erneut; Ladefehler: direkt von der Quelle."""
    from unittest.mock import AsyncMock, patch

    import aiohttp

    service = NewsService(hass)
    service.video_dir = tmp_path
    v1 = {"title": "t", "url": "https://cdn.example.org/TV-20261209-1111.mp4", "poster": "", "duration": 110, "edition": "2026-12-09T11:11"}

    async def fake_download(url, target):
        target.write_bytes(url.encode())

    with patch.object(NewsService, "_download", side_effect=fake_download) as dl:
        local = await service._local_video("tagesschau100", v1)
        again = await service._local_video("tagesschau100", local)
    assert dl.call_count == 1
    assert local["url"] == again["url"] == f"/api/ambiframe/video/{service.video_token}/tagesschau100-202612091111.mp4"
    assert local["source_url"] == v1["url"]
    assert service.video_file("tagesschau100-202612091111.mp4") == tmp_path / "tagesschau100.mp4"
    # veraltete Ausgabe oder fremde Namen liefern nichts
    assert service.video_file("tagesschau100-202612081111.mp4") is None
    assert service.video_file("../x-202612091111.mp4") is None

    v2 = {**v1, "url": "https://cdn.example.org/TV-20261209-1300.mp4", "edition": "2026-12-09T13:00"}
    with patch.object(NewsService, "_download", AsyncMock(side_effect=aiohttp.ClientError())):
        fallback = await service._local_video("tagesschau100", v2)
    assert fallback["url"] == v2["url"]
    assert service.video_file("tagesschau100-202612091111.mp4") is None
