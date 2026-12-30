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
    assert item["published"] == "2026-10-22T04:00:00+00:00"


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
    assert NewsService.resolve(" https://www.example.com/feed.xml") == ("example.com", "https://www.example.com/feed.xml")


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
        await service._add_icon(items, "example.org")
    assert items[0]["icon"] == "https://example.org/favicon.ico"
    assert "https://example.org/" not in service._icons
    fresh = [{"link": "https://example.org/b", "title": "y"}]
    with patch.object(NewsService, "_fetch", return_value=b'<link rel="icon" href="/i.png">'):
        await service._add_icon(fresh, "example.org")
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


def test_long_text_only_if_feed_has_more() -> None:
    long = "Wort " * 100
    rss = f"""<rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
      <item><title>Lang</title><description>Kurz</description><content:encoded>&lt;p&gt;{long}&lt;/p&gt;</content:encoded></item>
      <item><title>Kurz</title><description>Nur der Anreißer</description></item></channel></rss>"""
    full, short = parse_feed(rss.encode(), "Beispiel")
    assert full["summary"] == "Kurz"
    assert full["text"] == long.strip()
    assert "text" not in short


def test_long_text_without_read_more_link() -> None:
    rss = """<rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
      <item><title>A</title><description>Nur der Anreißer.</description>
      <content:encoded>&lt;p&gt;Nur der Anreißer.[&lt;a href="x"&gt;mehr&lt;/a&gt;]&lt;/p&gt;</content:encoded></item></channel></rss>"""
    [item] = parse_feed(rss.encode(), "Beispiel")
    assert "text" not in item


async def test_mixed_feeds_sort_by_time_not_by_text(hass):
    """Quellen mit verschiedenen Zeitzonen: die wirklich neueste Meldung zuerst; „-0000“ heißt UTC."""
    from unittest.mock import patch

    def rss(title: str, date: str) -> bytes:
        return f"<rss><channel><item><title>{title}</title><pubDate>{date}</pubDate></item></channel></rss>".encode()

    feeds = {
        "https://a.example/": rss("Berlin 06:00 UTC", "Thu, 22 Oct 2026 08:00:00 +0200"),
        "https://b.example/": rss("New York 06:30 UTC", "Thu, 22 Oct 2026 02:30:00 -0400"),
        "https://c.example/": rss("Ohne Zone 06:15 UTC", "Thu, 22 Oct 2026 06:15:00 -0000"),
    }
    with patch.object(NewsService, "_get", side_effect=lambda url, own=None: feeds[url]), patch.object(NewsService, "_add_icon"):
        items = await NewsService(hass).async_items(list(feeds))
    assert [i["title"] for i in items] == ["New York 06:30 UTC", "Ohne Zone 06:15 UTC", "Berlin 06:00 UTC"]


def _names(hass, **known: str):
    """Namensauflösung ohne Netz: Name → Adresse, alles andere ist unbekannt."""
    from unittest.mock import patch

    async def lookup(host: str, _port: None) -> list:
        address = known.get(host.replace(".", "_"), host if host[:1].isdigit() else None)
        if address is None:
            raise OSError("unbekannt")
        return [(None, None, None, "", (address, 0))]

    return patch.object(hass.loop, "getaddrinfo", lookup)


async def test_feed_addresses_never_reach_the_home_network(hass):
    """Artikel, Bild und Logo eines Feeds: nur Internet oder der Rechner des Feeds selbst."""
    service = NewsService(hass)
    with _names(hass, news_example="93.184.216.34", router_example="10.0.0.1", v6_example="fd00::5"):
        assert await service._outside("https://news.example/a.jpg", "feed.example")
        assert await service._outside("http://10.0.0.5/a.jpg", "10.0.0.5")  # eigener Feed-Server zu Hause
        for bad in ("http://10.0.0.1/x", "http://127.0.0.1/", "http://0.0.0.0/", "http://router.example/", "http://v6.example/", "http://weg.example/", "http://[kaputt", "/bild.jpg", ""):
            assert not await service._outside(bad, "feed.example"), bad


async def test_feed_keeps_only_safe_pictures_and_logos(hass):
    from unittest.mock import patch

    entry = "<item><title>{0}</title><link>{1}</link><enclosure type='image/jpeg' url='{2}'/></item>"
    rss = "<rss><channel>" + entry.format("Gut", "https://news.example/1", "https://news.example/1.jpg") + entry.format("Böse", "http://10.0.0.1/aus", "http://10.0.0.1/aus.jpg") + "</channel></rss>"
    pages = {"https://feed.example/": rss.encode(), "https://news.example/": b'<link rel="icon" href="http://10.0.0.1/logo">'}
    with _names(hass, news_example="93.184.216.34"), patch.object(NewsService, "_get", side_effect=lambda url, own=None: pages[url]):
        items = await NewsService(hass).async_items(["https://feed.example/"])
    assert {i["title"]: i["image"] for i in items} == {"Gut": "https://news.example/1.jpg", "Böse": ""}
    assert {i["icon"] for i in items} == {""}


async def test_redirect_into_the_home_network_is_stopped(hass, socket_enabled):
    """Der Artikel liegt im Internet, leitet aber auf ein Gerät zu Hause weiter – dort kommt nichts an."""
    from aiohttp import web
    from aiohttp.test_utils import TestServer

    seen = []

    async def page(request: web.Request) -> web.Response:
        seen.append(request.path)
        if request.path == "/artikel":
            raise web.HTTPFound(f"http://localhost:{request.url.port}/geheim")
        return web.Response(text="ok")

    app = web.Application()
    app.router.add_get("/{name}", page)
    async with TestServer(app, host="127.0.0.1") as server:
        service = NewsService(hass)
        assert await service.async_items([f"http://127.0.0.1:{server.port}/artikel"]) == []  # schon der Feed selbst leitet um
        assert seen == ["/artikel"]
        seen.clear()
        assert await service._fetch(f"http://127.0.0.1:{server.port}/artikel", "127.0.0.1") is None
        assert seen == ["/artikel"]
        assert await service._fetch(f"http://127.0.0.1:{server.port}/geheim", "127.0.0.1") == b"ok"  # der Feed selbst darf


PODCAST = b"""<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel><title>Abendschau</title>
<item><title>Montag</title><pubDate>Mon, 07 Dec 2026 20:00:00 +0100</pubDate><enclosure url="https://cdn.example/mo.mp4" type="video/mp4"/><itunes:duration>00:15:08</itunes:duration></item>
<item><title>Dienstag</title><pubDate>Tue, 08 Dec 2026 20:00:00 +0100</pubDate><itunes:image href="https://img.example/di.jpg?a=1&amp;width=3000"/><itunes:duration>909</itunes:duration><enclosure url="https://cdn.example/di.mp4" type="video/mp4"/></item>
<item><title>nur Ton</title><pubDate>Wed, 09 Dec 2026 20:00:00 +0100</pubDate><enclosure url="https://cdn.example/mi.mp3" type="audio/mpeg"/></item>
</channel></rss>"""
YOUTUBE = b"""<feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015"><title>Kanal</title>
<entry><yt:videoId>aaaaaaaaaaa</yt:videoId><title>alt</title><link rel="alternate" href="https://www.youtube.com/watch?v=aaaaaaaaaaa"/><published>2026-12-07T10:00:00+00:00</published></entry>
<entry><yt:videoId>sssssssssss</yt:videoId><title>kurz</title><link rel="alternate" href="https://www.youtube.com/shorts/sssssssssss"/><published>2026-12-09T10:00:00+00:00</published></entry>
<entry><yt:videoId>bbbbbbbbbbb</yt:videoId><title>neu</title><link rel="alternate" href="https://www.youtube.com/watch?v=bbbbbbbbbbb"/><published>2026-12-08T10:00:00+00:00</published></entry>
</feed>"""


def test_parse_video_feed_takes_the_newest_episode_with_video() -> None:
    from custom_components.ambiframe.news import parse_video_feed

    video = parse_video_feed(PODCAST)
    assert video is not None
    assert (video["title"], video["url"], video["duration"], video["name"]) == ("Dienstag", "https://cdn.example/di.mp4", 909, "Abendschau")
    assert video["poster"] == "https://img.example/di.jpg?a=1&width=1280"
    assert video["edition"].startswith("2026-12-08T")
    assert parse_video_feed(ATOM) is None


def test_parse_youtube_feed_sorts_and_skips_shorts() -> None:
    from custom_components.ambiframe.news import parse_youtube_feed

    assert parse_youtube_feed(YOUTUBE) == {"title": "neu", "name": "Kanal", "ids": ["bbbbbbbbbbb", "aaaaaaaaaaa"]}


async def test_own_video_addresses(hass):
    """Podcast, Livestream und jede Schreibweise von YouTube führen zum richtigen Abruf; anderes nennt den Grund."""
    from unittest.mock import patch

    cid = "UC" + "x" * 22
    pages = {
        "https://pod.example/feed": PODCAST,
        "https://live.example/a.m3u8?x=1": b"#EXTM3U",
        "https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=ccccccccccc": b'{"title": "Film", "author_name": "Kanal"}',
        "https://www.youtube.com/@kanal?ucbcb=1": f'<link href="https://www.youtube.com/feeds/videos.xml?channel_id={cid}">'.encode(),
        f"https://www.youtube.com/feeds/videos.xml?channel_id={cid}": YOUTUBE,
        "https://www.youtube.com/feeds/videos.xml?playlist_id=PLabcdefghij": YOUTUBE,
        "https://www.youtube.com/@kanal/live?ucbcb=1": b'<link rel="canonical" href="https://www.youtube.com/watch?v=ccccccccccc">',
        "https://www.youtube.com/@still/live?ucbcb=1": f'<link rel="canonical" href="https://www.youtube.com/channel/{cid}">'.encode(),
    }

    async def fake_get(self, url, own=None, limit=0):
        return pages[url]

    async def outside(self, url, own):
        return "192." not in url

    service = NewsService(hass)
    with patch.object(NewsService, "_get", fake_get), patch.object(NewsService, "_outside", outside):
        for address, kind, ids in (
            ("https://pod.example/feed", "file", None),
            ("https://live.example/a.m3u8?x=1", "live", None),
            ("https://youtu.be/ccccccccccc?si=1", "youtube", ["ccccccccccc"]),
            ("https://www.youtube.com/watch?app=desktop&v=ccccccccccc", "youtube", ["ccccccccccc"]),
            ("https://www.youtube.com/@kanal", "youtube", ["bbbbbbbbbbb", "aaaaaaaaaaa"]),
            (f"https://www.youtube.com/channel/{cid}/videos", "youtube", ["bbbbbbbbbbb", "aaaaaaaaaaa"]),
            ("https://www.youtube.com/playlist?list=PLabcdefghij", "youtube", ["bbbbbbbbbbb", "aaaaaaaaaaa"]),
            ("https://www.youtube.com/@kanal/live", "youtube", ["ccccccccccc"]),
        ):
            video = await service.async_video(address)
            assert video is not None, address
            assert (video["kind"], video.get("ids")) == (kind, ids), address
        assert (await service.async_check_video("https://www.youtube.com/@still/live"))["error"] == "not_live"
        assert (await service.async_check_video("kein link"))["error"] == "address"
        assert await service.async_check_video("https://pod.example/feed") == {"ok": True, "kind": "file", "name": "Abendschau", "latest": "Dienstag"}
        # Ein Podcast darf Displays nicht zu Geräten im Heimnetz schicken
        pages["https://pod.example/feed"] = PODCAST.replace(b"https://cdn.example/di.mp4", b"http://192.0.2.1/di.mp4")
        assert (await service.async_check_video("https://pod.example/feed"))["error"] == "no_video"


def test_only_configured_video_addresses_are_allowed() -> None:
    from custom_components.ambiframe.websocket import _configured_videos

    tile = lambda **o: {"type": "newsvideo", "options": o}  # noqa: E731
    config = {"pages": [{"widgets": [tile(source="own", address=" https://a.example/x "), tile(source="nos", address="https://b.example/alt"), {"type": "camera", "options": {"address": "https://c.example"}}]}]}
    assert _configured_videos(config) == {"https://a.example/x"}
