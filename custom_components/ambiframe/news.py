"""Nachrichten aus RSS-/Atom-Feeds: Schlagzeile, Bild, Quelle, Zeit – serverseitig geholt und zwischengespeichert."""

from __future__ import annotations

import asyncio
from email.utils import parsedate_to_datetime
import html
from ipaddress import ip_address
import json
import logging
import os
from pathlib import Path
import re
import secrets
import tempfile
import time
from typing import Any
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

import aiohttp
from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.util import dt as dt_util
from homeassistant.util.network import is_invalid, is_local

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)

# Fertige Quellen (ID → Name, Adresse, Sprache) – nur Vorschläge: jede RSS-, Atom- oder RDF-Adresse geht ebenso.
# Gleiche Liste im Frontend (widgets/news.ts, NEWS_PRESETS).
PRESETS: dict[str, tuple[str, str, str]] = {
    "tagesschau": ("tagesschau", "https://www.tagesschau.de/index~rss2.xml", "de"),
    "ntv": ("n-tv", "https://www.n-tv.de/rss", "de"),
    "spiegel": ("SPIEGEL", "https://www.spiegel.de/schlagzeilen/index.rss", "de"),
    "zdf": ("ZDFheute", "https://www.zdf.de/rss/zdf/nachrichten", "de"),
    "dlf": ("Deutschlandfunk", "https://www.deutschlandfunk.de/nachrichten-100.rss", "de"),
    "zeit": ("ZEIT ONLINE", "https://newsfeed.zeit.de/index", "de"),
    "faz": ("FAZ", "https://www.faz.net/rss/aktuell/", "de"),
    "sz": ("Süddeutsche Zeitung", "https://rss.sueddeutsche.de/rss/Topthemen", "de"),
    "heise": ("heise online", "https://www.heise.de/rss/heise-atom.xml", "de"),
    "orf": ("ORF", "https://rss.orf.at/news.xml", "de"),
    "srf": ("SRF News", "https://www.srf.ch/news/bnf/rss/1646", "de"),
    "bbc": ("BBC News", "https://feeds.bbci.co.uk/news/rss.xml", "en"),
    "bbc_world": ("BBC World", "https://feeds.bbci.co.uk/news/world/rss.xml", "en"),
    "guardian": ("The Guardian", "https://www.theguardian.com/world/rss", "en"),
    "npr": ("NPR", "https://feeds.npr.org/1001/rss.xml", "en"),
    "sky": ("Sky News", "https://feeds.skynews.com/feeds/rss/home.xml", "en"),
    "nyt": ("New York Times", "https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml", "en"),
    "abc_us": ("ABC News", "https://abcnews.go.com/abcnews/topstories", "en"),
    "cbc": ("CBC News", "https://www.cbc.ca/webfeed/rss/rss-topstories", "en"),
    "abc_au": ("ABC News Australia", "https://www.abc.net.au/news/feed/51120/rss.xml", "en"),
    "aljazeera": ("Al Jazeera", "https://www.aljazeera.com/xml/rss/all.xml", "en"),
    "dw_en": ("DW", "https://rss.dw.com/rdf/rss-en-all", "en"),
    "nos": ("NOS", "https://feeds.nos.nl/nosnieuwsalgemeen", "nl"),
    "nunl": ("NU.nl", "https://www.nu.nl/rss/Algemeen", "nl"),
    "vrtnws": ("VRT NWS", "https://www.vrt.be/vrtnws/nl.rss.articles.xml", "nl"),
    "lemonde": ("Le Monde", "https://www.lemonde.fr/rss/une.xml", "fr"),
    "franceinfo": ("franceinfo", "https://www.francetvinfo.fr/titres.rss", "fr"),
    "rfi": ("RFI", "https://www.rfi.fr/fr/rss", "fr"),
    "lefigaro": ("Le Figaro", "https://www.lefigaro.fr/rss/figaro_actualites.xml", "fr"),
}

# Ohne eigene Auswahl: Quellen in der Sprache der Anzeige
DEFAULT_FEEDS: dict[str, list[str]] = {
    "de": ["tagesschau", "ntv", "spiegel"],
    "en": ["bbc", "guardian", "npr"],
    "nl": ["nos", "nunl", "vrtnws"],
    "fr": ["lemonde", "franceinfo", "rfi"],
}

FEED_CACHE_SECONDS = 10 * 60
IMAGE_LOOKUPS_PER_FEED = 12
# ehrlich nennen: The Guardian lehnt Programme ab, die sich als Browser („Mozilla/5.0“) ausgeben
_HEADERS = {"User-Agent": "Ambiframe (Home Assistant)"}
_NS = {
    "content": "http://purl.org/rss/1.0/modules/content/",
    "media": "http://search.yahoo.com/mrss/",
    "dc": "http://purl.org/dc/elements/1.1/",
    "atom": "http://www.w3.org/2005/Atom",
    "rss1": "http://purl.org/rss/1.0/",
}
_IMG = re.compile(r"<img[^>]+src=[\"']([^\"']+)[\"']", re.I)
_TAGS = re.compile(r"<[^>]+>")
_OG_IMAGE = re.compile(r"<meta[^>]+property=[\"']og:image[\"'][^>]+content=[\"']([^\"']+)[\"']", re.I)


def _text(node: ET.Element | None) -> str:
    return (node.text or "").strip() if node is not None else ""


def _plain(value: str, limit: int = 260) -> str:
    text = html.unescape(_TAGS.sub(" ", value))
    text = re.sub(r"\s+", " ", text).strip()
    return text if len(text) <= limit else text[: limit - 1].rsplit(" ", 1)[0] + "…"


# Verweis auf den Artikel am Textende: „[ mehr ]“ (tagesschau), „Continue reading...“ (Guardian)
_MORE = re.compile(r"\s*(?:\[\s*(?:mehr|more)\s*\]|Continue reading\s*(?:\.{3}|…)?)$", re.I)


def _date(value: str) -> str | None:
    """Zeitpunkt immer in UTC – gemischte Quellen werden als Text sortiert."""
    if not value:
        return None
    try:
        parsed = parsedate_to_datetime(value)
    except (TypeError, ValueError):
        parsed = dt_util.parse_datetime(value)
    if parsed is None:
        return None
    try:
        # ohne Zeitzone („-0000“) ist UTC gemeint
        return (parsed if parsed.tzinfo else parsed.replace(tzinfo=dt_util.UTC)).astimezone(dt_util.UTC).isoformat()
    except OverflowError:  # Platzhalter-Datum aus dem Jahr 1
        return None


def _upgrade(url: str) -> str:
    """Kleine Vorschaubilder gegen große tauschen, wo die Adresse es verrät."""
    # n-tv: …/Img_4_3/250/… → 16:9 in 1280 px
    return re.sub(r"/Img_\d+_\d+/\d+/", "/Img_16_9/1280/", url)


def _small(url: str) -> bool:
    """Bild zu klein für eine große Darstellung? (z. B. SPIEGEL _w520_)"""
    match = re.search(r"_w(\d+)_", url)
    return bool(match and int(match.group(1)) < 800)


def _child(entry: ET.Element, tag: str) -> str:
    """Text eines Unterelements – ohne Namensraum (RSS 2.0) oder im RSS-1.0-Namensraum (RDF)."""
    return _text(entry.find(tag)) or _text(entry.find(f"rss1:{tag}", _NS))


def parse_feed(data: bytes, source: str) -> list[dict[str, Any]]:
    """RSS 2.0, RSS 1.0 (RDF) oder Atom → Liste von Meldungen."""
    root = ET.fromstring(data)
    items: list[dict[str, Any]] = []
    entries = root.findall(".//item") or root.findall(".//rss1:item", _NS) or root.findall(".//atom:entry", _NS)
    for entry in entries:
        title = _plain(_child(entry, "title") or _text(entry.find("atom:title", _NS)), 200)
        if not title:
            continue
        link = _child(entry, "link")
        if not link and (alt := entry.find("atom:link", _NS)) is not None:
            link = alt.get("href", "")
        content = _text(entry.find("content:encoded", _NS))
        description = _child(entry, "description") or _text(entry.find("atom:summary", _NS)) or content
        image = ""
        for enclosure in entry.findall("enclosure"):
            if enclosure.get("type", "image/").startswith("image/") and enclosure.get("url"):
                image = enclosure.get("url", "")
                break
        if not image:
            for tag in ("media:content", "media:thumbnail"):
                if (media := entry.find(tag, _NS)) is not None and media.get("url"):
                    image = media.get("url", "")
                    break
        if not image and (match := _IMG.search(content or description)):
            image = html.unescape(match.group(1))
        published = (
            _date(_text(entry.find("pubDate"))) or _date(_text(entry.find("dc:date", _NS))) or _date(_text(entry.find("atom:updated", _NS)))
        )
        summary = _plain(description)
        # Längster Text des Feeds für die Großansicht – viele Feeds liefern nur den Anreißer, dann entfällt das Feld
        text = _MORE.sub("", max(_plain(content, 1500), _plain(description, 1500), key=len))
        items.append(
            {
                "title": title,
                "summary": summary,
                **({"text": text} if len(text) > len(summary) else {}),
                "link": link.split("#ref=")[0],
                "image": _upgrade(image) if image else "",
                "source": source,
                "published": published,
            }
        )
    return items


# Videos „tagesschau in 100 Sekunden“: die Seite bettet die Player-Daten als JSON in data-v ein (Stand 11/2026)
MAX_BYTES = 5_000_000
# Alle anderen: Video-Podcast (RSS mit MP4), Livestream (.m3u8) oder YouTube – dieselben Wege wie bei einer eigenen Adresse.
# Gleiche Liste im Frontend (widgets/news.ts, VIDEO_PRESETS).
VIDEO_SOURCES: dict[str, tuple[str, str]] = {
    "tagesschau100": ("tagesschau in 100 Sekunden", "https://www.tagesschau.de/tagesschau_in_100_sekunden"),
    "tagesschau20": ("tagesschau", "https://www.tagesschau.de/export/video-podcast/webxl/tagesschau_https/"),
    "tagesthemen": ("tagesthemen", "https://www.tagesschau.de/export/video-podcast/webxl/tagesthemen_https/"),
    "tagesschau24": ("tagesschau24", "https://tagesschau.akamaized.net/hls/live/2020115/tagesschau/tagesschau_1/master.m3u8"),
    "heute": ("ZDF heute", "https://www.zdf.de/rss/podcast/video/zdf/nachrichten/heute-19-uhr"),
    "heutejournal": ("heute journal", "https://www.zdf.de/rss/podcast/video/zdf/nachrichten/heute-journal"),
    "logo": ("logo!", "https://www.zdf.de/rss/podcast/video/zdf/kinder/logo"),
    "srf": ("SRF Tagesschau", "https://www.srf.ch/feed/podcast/hd/ff969c14-c5a7-44ab-ab72-14d4c9e427a9.xml"),
    "dw": ("DW News", "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"),
    "france24_en": ("France 24 English", "https://live.france24.com/hls/live/2037218/F24_EN_HI_HLS/master_5000.m3u8"),
    "abc_world": ("ABC World News Tonight", "https://www.youtube.com/playlist?list=PLQOa26lW-uI9Ja7WDOHBJecZXTC9fm__C"),
    "bbc": ("BBC News", "https://www.youtube.com/channel/UC16niRr50-MSBwiO3YDb3RA"),
    "democracynow": ("Democracy Now!", "https://www.democracynow.org/podcast-video.xml"),
    "france24": ("France 24", "https://live.france24.com/hls/live/2037179/F24_FR_HI_HLS/master_5000.m3u8"),
    "franceinfo": ("franceinfo", "https://www.youtube.com/channel/UCO6K_kkdP-lnSCiO3tPx7WA"),
    "nos": ("NOS", "https://www.youtube.com/channel/UC5xziMuoFAOpX9mwUVhe2Jw"),
    "rtlnieuws": ("RTL Nieuws", "https://www.youtube.com/channel/UCv4NUJ5BGSpJz_leIfayDzQ"),
    "vrtnws": ("VRT NWS", "https://www.youtube.com/channel/UC59gT3bFTFNSqafRcluDIsQ"),
}
YOUTUBE_HOSTS = {"youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be", "www.youtube-nocookie.com"}
YOUTUBE_TRIES = 3  # neueste zuerst; angekündigte oder gesperrte Videos überspringt das Display
_YT_VIDEO = re.compile(r"(?:[?&]v=|/live/|/embed/|/shorts/|youtu\.be/)([\w-]{11})(?![\w-])")
_YT_LIST = re.compile(r"[?&]list=([\w-]{10,64})")
_YT_CHANNEL = re.compile(r"/channel/(UC[\w-]{22})")
_YT_PAGE_CHANNEL = re.compile(r"feeds/videos\.xml\?channel_id=(UC[\w-]{22})")
_YT_CANONICAL = re.compile(r'<link rel="canonical" href="([^"]+)"')
VIDEO_CACHE_SECONDS = 900  # neue Folgen erscheinen nur einige Male am Tag – 4 Abrufe pro Stunde reichen (erlaubt: 60)
MAX_VIDEO_BYTES = 100_000_000  # eine Folge hat ~20 MB – mehr ist kein Nachrichtenvideo
_VIDEO_NAME = re.compile(r"^([a-z0-9]+)-(\d{12})\.mp4$")
_DATA_V = re.compile(r'data-v="([^"]+)"')
_EDITION = re.compile(r"TV-(\d{8})-(\d{4})")


_LINK_TAG = re.compile(r"<link\b[^>]*>", re.I)


def _host(url: str) -> str:
    """Rechnername einer Adresse; leer, wenn sie keinen hat oder ungültig ist."""
    try:
        return urlsplit(url).hostname or ""
    except ValueError:
        return ""


def parse_icon(page: str, base: str) -> str:
    """Logo einer Webseite: großes apple-touch-icon vor icon, sonst /favicon.ico."""
    best, rank = "", 0
    for tag in _LINK_TAG.findall(page):
        rel = re.search(r"""rel=["']([^"']+)""", tag, re.I)
        href = re.search(r"""href=["']([^"']+)""", tag, re.I)
        if not rel or not href:
            continue
        rels = rel.group(1).lower().split()
        level = 2 if "apple-touch-icon" in rels else 1 if "icon" in rels else 0
        if level > rank:
            best, rank = html.unescape(href.group(1)), level
    return urljoin(base, best or "/favicon.ico")


def parse_video_page(page: str, title: str) -> dict[str, Any] | None:
    """Neueste Ausgabe aus den Player-Daten: MP4 bis 1280 px (Tablets), Vorschaubild, Dauer, Zeitpunkt der Ausgabe.

    Stehen mehrere Folgen auf der Seite, gewinnt die jüngste Sendezeit – nicht die erste, die zufällig oben steht.
    """
    found: list[dict[str, Any]] = []
    for raw in _DATA_V.findall(page):
        try:
            data = json.loads(html.unescape(raw))
        except ValueError:
            continue
        mc = data.get("mc") if isinstance(data, dict) else None
        meta = (mc or {}).get("meta") or {}
        if title not in f"{meta.get('title', '')} {meta.get('seriesTitle', '')}":
            continue
        media = [m for s in mc.get("streams") or [] for m in s.get("media") or [] if m.get("mimeType") == "video/mp4" and m.get("url")]
        if not media:
            continue
        # größte Fassung bis 1280 px – 1920 px lohnt auf Tablets nicht und kostet Datenvolumen
        media.sort(key=lambda m: int(m.get("maxHResolutionPx") or 0))
        best = ([m for m in media if int(m.get("maxHResolutionPx") or 0) <= 1280] or media)[-1]
        edition = _EDITION.search(best["url"])
        poster = data.get("posterImage")
        found.append({
            "title": meta.get("title") or title,
            "url": best["url"],
            "poster": poster if isinstance(poster, str) and poster.startswith("http") else "",
            "duration": meta.get("durationSeconds") or mc.get("durationSeconds"),
            # „20261121-0455“ → 2026-11-21T04:55 (Ortszeit der Sendung)
            "edition": f"{edition.group(1)[:4]}-{edition.group(1)[4:6]}-{edition.group(1)[6:]}T{edition.group(2)[:2]}:{edition.group(2)[2:]}" if edition else "",
        })
    # „2026-11-21T04:55“ lässt sich als Text vergleichen; ohne Zeitpunkt zählt die Reihenfolge auf der Seite
    return max(found, key=lambda v: v["edition"]) if found else None


def _seconds(value: str) -> int | None:
    """Dauer aus einem Podcast: „101“, „15:08“ oder „00:15:08“."""
    parts = value.strip().split(":")
    if not value or len(parts) > 3 or not all(p.isdecimal() for p in parts):
        return None
    return sum(int(p) * 60**i for i, p in enumerate(reversed(parts)))


def parse_video_feed(data: bytes) -> dict[str, Any] | None:
    """Video-Podcast (RSS): die neueste Folge mit Video; None, wenn der Feed keine Videos enthält."""
    root = ET.fromstring(data)
    itunes = "{http://www.itunes.com/dtds/podcast-1.0.dtd}"
    found: list[dict[str, Any]] = []
    for item in root.findall(".//item"):
        media = [*item.findall("enclosure"), *item.findall(".//media:content", _NS)]
        url = next((m.get("url", "") for m in media if m.get("type", "").startswith("video/") and m.get("url", "").startswith(("http://", "https://"))), "")
        if not url:
            continue
        cover = item.find(f"{itunes}image")
        found.append({
            "title": _plain(_text(item.find("title")), 200),
            "url": url,
            # die ARD liefert 3000 px breite Bilder – für ein Tablet reichen 1280
            "poster": re.sub(r"([?&]width=)\d+", r"\g<1>1280", cover.get("href", "")) if cover is not None else "",
            "duration": _seconds(_text(item.find(f"{itunes}duration"))),
            "published": _date(_text(item.find("pubDate"))) or "",
        })
    if not found:
        return None
    best = max(found, key=lambda v: v["published"])
    # Sendezeit mit Zeitzone – das Display zeigt sie in seiner eigenen
    edition = best.pop("published")
    return {**best, "name": _plain(_text(root.find("channel/title")), 80), "edition": edition}


def parse_youtube_feed(data: bytes) -> dict[str, Any] | None:
    """Feed eines Kanals oder einer Playlist: die neuesten Videos, ohne Kurzvideos (Shorts)."""
    root = ET.fromstring(data)
    yt = "{http://www.youtube.com/xml/schemas/2015}"
    found = []
    for entry in root.findall("atom:entry", _NS):
        link = entry.find("atom:link", _NS)
        video = _text(entry.find(f"{yt}videoId"))
        if re.fullmatch(r"[\w-]{11}", video) and "/shorts/" not in (link.get("href", "") if link is not None else ""):
            found.append((_date(_text(entry.find("atom:published", _NS))) or "", video, _plain(_text(entry.find("atom:title", _NS)), 200)))
    if not found:
        return None
    found.sort(key=lambda v: v[0], reverse=True)
    return {"title": found[0][2], "name": _plain(_text(root.find("atom:title", _NS)), 80), "ids": [v[1] for v in found[:YOUTUBE_TRIES]]}


class VideoError(Exception):
    """Warum eine Video-Adresse nicht geht – Kürzel für die Prüfung im Studio."""


class NewsService:
    """Holt Feeds, merkt sie sich 10 min und ersetzt zu kleine Bilder durch das Artikelbild (einmal je Artikel)."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._feeds: dict[str, tuple[float, list[dict[str, Any]]]] = {}
        self._og: dict[str, str] = {}
        self._icons: dict[str, str] = {}
        self._lock = asyncio.Lock()
        self._videos: dict[str, tuple[float, dict[str, Any] | None]] = {}
        self._yt_channels: dict[str, str] = {}
        # Nur die neueste Ausgabe je Quelle; im Temp-Ordner, damit sie nicht in jede HA-Sicherung wandert
        self.video_dir = Path(tempfile.gettempdir()) / DOMAIN
        self.video_token = secrets.token_urlsafe(16)
        self._local_editions: dict[str, str] = {}
        self._video_lock = asyncio.Lock()

    async def async_video(self, source: str) -> dict[str, Any] | None:
        """Neueste Ausgabe einer Video-Quelle (ID oder eigene Adresse), 15 min zwischengespeichert (bei Fehlern die letzte bekannte)."""
        cached = self._videos.get(source)
        if cached and time.monotonic() - cached[0] < VIDEO_CACHE_SECONDS:
            return cached[1]
        try:
            found = await self._find_video(source)
        except (VideoError, aiohttp.ClientError, TimeoutError, ET.ParseError, ValueError) as err:
            _LOGGER.debug("Ambiframe: no video from %s: %s", source, err)
            found = None
        result = found or (cached[1] if cached else None)
        # Nur die 100 Sekunden (~20 MB, in Dauerschleife) liegen in HA; ganze Sendungen haben bis zu 800 MB und laufen direkt
        if result and source == "tagesschau100":
            result = await self._local_video(source, result)
        if len(self._videos) > 50:
            self._videos.clear()
        self._videos[source] = (time.monotonic() if found else time.monotonic() - VIDEO_CACHE_SECONDS + 60, result)
        return result

    async def _find_video(self, source: str) -> dict[str, Any] | None:
        """Was läuft unter dieser Quelle? kind: file (MP4), live (.m3u8) oder youtube (ids: neueste zuerst)."""
        name, url = VIDEO_SOURCES.get(source, ("", source.strip()))
        if not url.startswith(("http://", "https://")) or not _host(url):
            raise VideoError("address")
        if source == "tagesschau100":
            found = parse_video_page((await self._get(url)).decode("utf-8", "replace"), name)
            return {**found, "kind": "file", "name": name} if found else None
        if _host(url) in YOUTUBE_HOSTS:
            video = await self._youtube(url)
        elif re.search(r"\.(m3u8|mp4|m4v|webm)$", urlsplit(url).path, re.I):
            # nur nachsehen, ob es die Adresse gibt – abspielen tut sie das Display selbst
            await self._get(url, limit=1024)
            video = {"title": "", "name": _host(url).removeprefix("www."), "url": url, "kind": "live" if urlsplit(url).path.lower().endswith(".m3u8") else "file"}
        else:
            data = await self._get(url)
            found = await self.hass.async_add_executor_job(parse_video_feed, data)
            if not found:
                raise VideoError("no_video")
            # Das Video lädt das Display – auch das soll kein Gerät im Heimnetz ansprechen
            if not await self._outside(found["url"], _host(url)):
                raise VideoError("no_video")
            if found["poster"] and not await self._outside(found["poster"], _host(url)):
                found["poster"] = ""
            video = {**found, "kind": "file"}
        return {**video, "name": name or video["name"]}

    async def _youtube_page(self, path: str) -> str:
        """Öffentliche Kanalseite. ucbcb=1: ohne Cookies – sonst käme in Europa nur die Einwilligungs-Seite."""
        return (await self._get(f"https://www.youtube.com{path}?ucbcb=1")).decode("utf-8", "replace")

    async def _youtube(self, url: str) -> dict[str, Any]:
        """YouTube-Adresse → Video-IDs für den offiziellen Player; geladen wird von YouTube nichts."""
        if match := _YT_VIDEO.search(url):
            watch = f"https://www.youtube.com/watch?v={match.group(1)}"
            info = json.loads(await self._get(f"https://www.youtube.com/oembed?format=json&url={watch}"))
            return {"kind": "youtube", "ids": [match.group(1)], "title": _plain(str(info.get("title", "")), 200), "name": _plain(str(info.get("author_name", "")), 80)}
        path = urlsplit(url).path.rstrip("/")
        if path.endswith("/live"):  # was der Kanal gerade sendet
            page = await self._youtube_page(path)
            canonical = _YT_CANONICAL.search(page)
            if not canonical or not _YT_VIDEO.search(canonical.group(1)):
                raise VideoError("not_live")
            return await self._youtube(canonical.group(1))
        if match := _YT_LIST.search(url):
            query = f"playlist_id={match.group(1)}"
        else:
            channel = _YT_CHANNEL.search(url)
            found = channel.group(1) if channel else self._yt_channels.get(path)
            if not found:  # „@name“ – die Kanalseite ist ~2 MB groß, daher merken
                match = _YT_PAGE_CHANNEL.search(await self._youtube_page(path))
                if not match:
                    raise VideoError("no_video")
                found = self._yt_channels[path] = match.group(1)
            query = f"channel_id={found}"
        data = await self._get(f"https://www.youtube.com/feeds/videos.xml?{query}")
        video = await self.hass.async_add_executor_job(parse_youtube_feed, data)
        if not video:
            raise VideoError("no_video")
        return {**video, "kind": "youtube"}

    async def async_check_video(self, address: str) -> dict[str, Any]:
        """Probeabruf für das Studio: Was würde das Display unter dieser Adresse zeigen?"""
        try:
            video = await self._find_video(address)
        except VideoError as err:
            return {"ok": False, "error": str(err)}
        except aiohttp.ClientResponseError as err:
            return {"ok": False, "error": "http", "status": err.status}
        except (aiohttp.ClientError, TimeoutError):
            return {"ok": False, "error": "unreachable"}
        except (ET.ParseError, ValueError):
            return {"ok": False, "error": "no_video"}
        if not video:
            return {"ok": False, "error": "no_video"}
        return {"ok": True, "kind": video["kind"], "name": video["name"], "latest": video["title"]}

    async def _local_video(self, source: str, video: dict[str, Any]) -> dict[str, Any]:
        """Neue Ausgabe einmal nach HA laden (alte überschreiben) und von dort ausliefern – sonst direkt von der Quelle."""
        edition = re.sub(r"\D", "", video.get("edition") or "")
        remote = video.get("source_url") or video["url"]
        if not edition:
            return video
        async with self._video_lock:
            if self._local_editions.get(source) != edition:
                try:
                    await self._download(remote, self.video_dir / f"{source}.mp4")
                except (aiohttp.ClientError, TimeoutError, OSError) as err:
                    _LOGGER.debug("Ambiframe: could not download video %s, playing it directly: %s", remote, err)
                    # Mit der alten Datei weiterzumachen hieße eine veraltete Ausgabe unter neuem Datum
                    self._local_editions.pop(source, None)
                    return {**video, "url": remote}
                self._local_editions[source] = edition
        # Ausgabe im Namen: neue Folge = neue Adresse, damit kein Browser die alte aus seinem Zwischenspeicher nimmt
        return {**video, "url": f"/api/{DOMAIN}/video/{self.video_token}/{source}-{edition}.mp4", "source_url": remote}

    async def _download(self, url: str, target: Path) -> None:
        """Erst in eine Hilfsdatei, dann umbenennen – wer die alte gerade abspielt, liest sie ungestört zu Ende."""
        await self.hass.async_add_executor_job(lambda: target.parent.mkdir(parents=True, exist_ok=True))
        part = target.with_suffix(".part")
        session = async_get_clientsession(self.hass)
        async with session.get(url, headers=_HEADERS, timeout=aiohttp.ClientTimeout(total=180)) as resp:
            resp.raise_for_status()
            fh = await self.hass.async_add_executor_job(part.open, "wb")
            try:
                size = 0
                async for chunk in resp.content.iter_chunked(1 << 20):
                    size += len(chunk)
                    if size > MAX_VIDEO_BYTES:
                        raise OSError("video too large")
                    await self.hass.async_add_executor_job(fh.write, chunk)
            finally:
                await self.hass.async_add_executor_job(fh.close)
        await self.hass.async_add_executor_job(os.replace, part, target)

    def video_file(self, name: str) -> Path | None:
        """Datei zu einer Adresse aus _local_video – nur die aktuelle Ausgabe einer bekannten Quelle."""
        m = _VIDEO_NAME.match(name)
        if not m or self._local_editions.get(m.group(1)) != m.group(2):
            return None
        return self.video_dir / f"{m.group(1)}.mp4"

    @staticmethod
    def resolve(feed: str) -> tuple[str, str]:
        """Feed-Angabe (Preset-ID oder Adresse) → (Name, Adresse)."""
        feed = feed.strip()  # beim Einfügen kommt leicht ein Leerzeichen mit – dann hieße die Quelle „https:“
        if feed in PRESETS:
            name, url, _lang = PRESETS[feed]
            return name, url
        host = re.sub(r"^https?://(www\.)?", "", feed).split("/")[0]
        return host, feed

    async def _outside(self, url: str, own: str) -> bool:
        """Führt eine Adresse aus einem Feed ins Internet oder zum Rechner des Feeds selbst – nicht zu Geräten im Heimnetz?

        shortcut: ein Server, der seinen Namen zwischen Prüfung und Abruf umleitet, käme noch durch; dann im Resolver prüfen.
        """
        host = _host(url)
        if not host or host == own:
            return bool(host)
        try:
            found = await self.hass.loop.getaddrinfo(host, None)
        except (OSError, UnicodeError):  # unbekannter oder ungültiger Name
            return False
        return not any(is_local(ip) or is_invalid(ip) for ip in (ip_address(entry[4][0]) for entry in found))

    async def _get(self, url: str, own: str | None = None, limit: int = MAX_BYTES) -> bytes:
        """Seite holen; own = Rechner des Feeds, aus dem die Adresse stammt. Ohne own ist sie selbst gewählt und gilt immer –
        eine Weiterleitung zu einem anderen Gerät im Heimnetz trotzdem nicht."""
        allowed = _host(url) if own is None else own

        async def guard(req: aiohttp.ClientRequest, handler: aiohttp.ClientHandlerType) -> aiohttp.ClientResponse:
            if not await self._outside(str(req.url), allowed):  # läuft auch vor jeder Weiterleitung
                raise aiohttp.ClientError(f"{req.url.host} liegt im Heimnetz")
            return await handler(req)

        session = async_get_clientsession(self.hass)
        async with session.get(url, headers=_HEADERS, timeout=aiohttp.ClientTimeout(total=15), middlewares=(guard,)) as resp:
            resp.raise_for_status()
            # Feeds und Webseiten sind klein – ein versehentlicher Download-Link soll HA nicht füllen
            data = bytearray()
            async for chunk in resp.content.iter_chunked(65536):
                data += chunk
                if len(data) >= limit:
                    break
            return bytes(data[:limit])

    async def _fetch(self, url: str, own: str | None = None) -> bytes | None:
        try:
            return await self._get(url, own)
        except (aiohttp.ClientError, TimeoutError) as err:
            _LOGGER.debug("Ambiframe: could not fetch %s: %s", url, err)
            return None

    async def async_check(self, feed: str) -> dict[str, Any]:
        """Probeabruf für den Editor: erreichbar? gültiger Feed? wie viele Meldungen, welche ist die neueste?"""
        name, url = self.resolve(feed)
        if not url.startswith(("http://", "https://")):
            return {"ok": False, "error": "address"}
        try:
            data = await self._get(url)
        except aiohttp.ClientResponseError as err:
            return {"ok": False, "error": "http", "status": err.status}
        except (aiohttp.ClientError, TimeoutError):
            return {"ok": False, "error": "unreachable"}
        try:
            items = await self.hass.async_add_executor_job(parse_feed, data, name)
        except ET.ParseError:
            return {"ok": False, "error": "not_feed"}
        if not items:
            return {"ok": False, "error": "empty"}
        latest = max(items, key=lambda i: i["published"] or "")
        return {"ok": True, "name": name, "count": len(items), "latest": latest["title"]}

    async def _og_image(self, link: str, own: str) -> str:
        if link in self._og:
            return self._og[link]
        page = await self._fetch(link, own)
        match = _OG_IMAGE.search(page.decode("utf-8", "replace")) if page else None
        image = html.unescape(match.group(1)) if match else ""
        if len(self._og) > 500:
            self._og.clear()
        self._og[link] = image
        return image

    async def _feed(self, feed: str) -> list[dict[str, Any]]:
        name, url = self.resolve(feed)
        cached = self._feeds.get(url)
        if cached and time.monotonic() - cached[0] < FEED_CACHE_SECONDS:
            return cached[1]
        data = await self._fetch(url)
        if data is None:
            return cached[1] if cached else []
        try:
            items = await self.hass.async_add_executor_job(parse_feed, data, name)
        except ET.ParseError as err:
            _LOGGER.warning("Ambiframe: feed %s is not valid RSS/Atom: %s", url, err)
            return cached[1] if cached else []
        # Kleine Bilder (z. B. SPIEGEL 520 px) durch das große Artikelbild ersetzen – nur für die neuesten Meldungen
        small = [item for item in items[:IMAGE_LOOKUPS_PER_FEED] if item["link"] and (not item["image"] or _small(item["image"]))]
        own = _host(url)
        for item, image in zip(small, await asyncio.gather(*(self._og_image(i["link"], own) for i in small)), strict=True):
            if image:
                item["image"] = image
        # Bilder laden die Displays selbst – auch sie sollen keine Geräte im Heimnetz ansprechen
        hosts = {_host(item["image"]): item["image"] for item in items if item["image"]}
        good = dict(zip(hosts, await asyncio.gather(*(self._outside(image, own) for image in hosts.values())), strict=True))
        for item in items:
            if item["image"] and not good[_host(item["image"])]:
                item["image"] = ""
        self._feeds[url] = (time.monotonic(), items)
        return items

    async def _icon(self, link: str, own: str) -> str:
        """Logo der Seite hinter einer Meldung – einmal je Website."""
        if not link.startswith(("http://", "https://")) or not await self._outside(link, own):
            return ""
        parts = urlsplit(link)
        origin = f"{parts.scheme}://{parts.netloc}/"
        if origin not in self._icons:
            page = await self._fetch(origin, own)
            if not page:  # nicht merken – beim nächsten Abruf des Feeds noch einmal versuchen
                return urljoin(origin, "/favicon.ico")
            icon = parse_icon(page[:300_000].decode("utf-8", "replace"), origin)
            if not await self._outside(icon, own):
                return ""
            self._icons[origin] = icon
        return self._icons[origin]

    async def _add_icon(self, items: list[dict[str, Any]], own: str) -> None:
        """Logo an die Meldungen eines Feeds hängen (einmal je zwischengespeicherter Liste)."""
        if items and "icon" not in items[0]:
            icon = await self._icon(next((i["link"] for i in items if i["link"]), ""), own)
            for item in items:
                item["icon"] = icon

    async def async_items(self, feeds: list[str], limit: int = 30) -> list[dict[str, Any]]:
        async with self._lock:
            results = await asyncio.gather(*(self._feed(f) for f in feeds))
        # Logos außerhalb der Sperre: eine langsame Startseite hält die Meldungen anderer Displays nicht auf
        await asyncio.gather(*(self._add_icon(r, _host(self.resolve(f)[1])) for f, r in zip(feeds, results, strict=True)))
        seen: set[str] = set()
        merged: list[dict[str, Any]] = []
        for item in sorted((i for r in results for i in r), key=lambda i: i["published"] or "", reverse=True):
            key = item["title"].lower()
            if key not in seen:
                seen.add(key)
                merged.append(item)
        return merged[:limit]


class NewsVideoView(HomeAssistantView):
    """Zwischengespeicherte Video-Nachrichten für die Displays.

    Ohne Anmeldung: ein <video> kann keinen Token mitschicken. Geschützt über einen zufälligen Schlüssel je HA-Start
    (bekommt nur, wer per WebSocket angemeldet fragt); der Inhalt ist ohnehin eine öffentliche Sendung.
    """

    url = f"/api/{DOMAIN}/video/{{token}}/{{name}}"
    name = f"api:{DOMAIN}:video"
    requires_auth = False

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request: web.Request, token: str, name: str) -> web.StreamResponse:
        store = self.hass.data.get(DOMAIN)
        news: NewsService | None = getattr(store, "news", None)
        if news is None or not secrets.compare_digest(token.encode(), news.video_token.encode()):
            return web.Response(status=404)
        path = news.video_file(name)
        if path is None or not await self.hass.async_add_executor_job(path.is_file):
            return web.Response(status=404)
        # Die Ausgabe steckt in der Adresse – der Browser darf sie behalten; FileResponse kann Range (Vorspulen, iPad)
        return web.FileResponse(path, headers={"Cache-Control": "private, max-age=86400"})
