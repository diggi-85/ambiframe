"""Konstanten für Ambiframe."""

from __future__ import annotations

from collections.abc import Iterator
from pathlib import Path
from typing import Any, Final

DOMAIN: Final = "ambiframe"

STORAGE_KEY: Final = DOMAIN
STORAGE_VERSION: Final = 1
# Alle eigenen Dateien in .storage – beim Löschen der Integration gehen sie mit
STORAGE_KEYS: Final = (
    STORAGE_KEY,
    *(f"{STORAGE_KEY}.{name}" for name in ("previous", "versions", "devices", "history", "stats", "summary")),
    *(f"{STORAGE_KEY}_{name}" for name in ("doorlog", "family", "hidden_photos", "pin")),
)
CONFIG_VERSION: Final = 1

FRONTEND_DIR: Final = Path(__file__).parent / "frontend"
URL_BASE: Final = "/ambiframe_static"
FRONTEND_MODULE: Final = "ambiframe.js"
CARD_MODULE: Final = "ambiframe-card.js"

PANEL_EDITOR: Final = "ambiframe"
PANEL_DISPLAY: Final = "ambiframe-display"
ELEMENT_EDITOR: Final = "ambiframe-panel"
ELEMENT_DISPLAY: Final = "ambiframe-display-panel"

SIGNAL_CONFIG_UPDATED: Final = f"{DOMAIN}_config_updated"

DATA_STATIC_REGISTERED: Final = f"{DOMAIN}_static_registered"
DATA_WS_REGISTERED: Final = f"{DOMAIN}_ws_registered"
DATA_CARD_LOADER: Final = f"{DOMAIN}_card_loader"
DATA_CARD_URL: Final = f"{DOMAIN}_card_url"
DATA_STREAM_VIEW: Final = f"{DOMAIN}_stream_view"

BING_URL: Final = "https://www.bing.com/HPImageArchive.aspx"
BING_CACHE_SECONDS: Final = 6 * 3600
# Sprachen von Anzeige, Editor und Zusammenfassung (Deutsch ist der Quelltext)
LANGUAGES: Final = ("de", "en", "nl", "fr")
# Regionen der Bing-Bilder, die im Editor wählbar sind (photos.bing_market); ohne Wahl: nach der HA-Sprache
BING_MARKETS: Final = ("de-DE", "de-AT", "de-CH", "en-US", "en-GB", "en-CA", "en-AU", "en-IN", "fr-FR", "es-ES", "it-IT", "nl-NL", "ja-JP", "zh-CN", "pt-BR")
# Platzhalter-Bilder, solange keine eigenen Fotos da sind (oder untergemischt): photos.placeholder
PLACEHOLDERS: Final = ("samples", "bing", "wikimedia", "art", "nasa", "picsum", "none")
# Kacheln: Kartenstil (Design/Display), Rahmen und Schatten (pro Widget)
CARD_STYLES: Final = ("solid", "glass", "outline", "none")
CARD_BORDERS: Final = ("none", "line", "accent")
CARD_SHADOWS: Final = ("none", "soft", "strong")
PRICE_CACHE_SECONDS: Final = 15 * 60

# Raster jeder Seite: 12 Spalten × 8 Zeilen
GRID_COLUMNS: Final = 12
GRID_ROWS: Final = 8
# Hochformat: 8 Spalten × 12 Zeilen
PORTRAIT_COLUMNS: Final = 8
PORTRAIT_ROWS: Final = 12

EVENT_KINDS: Final = ("alarm", "live", "info", "page", "media", "effect", "control")
# Diese Arten zeigen Titel/Ort und brauchen deshalb einen Titel
EVENT_KINDS_TITLED: Final = ("alarm", "live", "info")
THEMES: Final = ("signature", "ruhig", "klar", "glass", "daheim", "aurora", "editorial", "pixel", "arcade", "cockpit", "wohnapp", "axel", "klartext", "fallblatt", "bauhaus", "softui", "boho", "landhaus", "galerie", "papier", "analog", "eink", "artdeco", "terminal", "verspielt", "leitsystem", "swiss", "rams", "lobby", "bilderbuch", "saisonal", "hemma", "hemma_schlicht", "ha_theme", "roehre", "japandi", "liquid", "nachtwache", "farbfeld", "papierschnitt", "sternkarte")
# Zusammengelegte oder entfernte Stile → nächster Verwandter (alte Einstellungen laufen weiter)
MERGED_THEMES: Final = {
    "gold": "ruhig",
    "minimal": "klar",
    "weissgold": "ruhig",
    "pastell": "wohnapp",
    "tonal": "wohnapp",
    "kacheln": "daheim",
    "zeitung": "editorial",
    "weihnachten": "saisonal",
    "natur": "landhaus",
    "glanz": "glass",
    "millennium": "glass",
    "handheld": "pixel",
    "rgb": "arcade",
}
# Unbekannter Stil (z. B. aus einer neueren oder älteren Fassung) → der Stil der Marke
DEFAULT_THEME: Final = "signature"
THEME_MODES: Final = ("auto", "light", "dark")
AMBIENTS: Final = (
    "none",
    "signature",
    "scene",
    "particles",
    "snow",
    "stars",
    "glitter",
    "flow",
    "hue",
    "aurora",
    "bokeh",
    "mist",
    "raindrops",
    "wind",
    "clouds",
    "fireflies",
    "leaves",
    "blossoms",
    "bubbles",
    "lava",
    "waves",
    "fire",
    "matrix",
    "warp",
    "mystify",
    "logo",
    "pipes",
    "confetti",
    "fireworks",
    "hearts",
    "weather",
)
# Bewegte Bilder: für jeden Stil wählbar (gezeichnet in frontend/src/display/scene-draw.ts). Kennungen nie umbenennen
SCENES: Final = (
    "cutout", "frames", "bamboo", "crescent", "panes", "drops", "windows", "curtain",
    "glyphs", "dotwave", "horizon", "gauge", "voice", "switches", "border", "flaps",
    "discs", "relief", "arches", "weave", "gallery", "fold", "misprint", "fan",
    "log", "toys", "arrows", "columns", "knob", "floors", "storybook", "sliding",
    "planes", "tubes", "enso", "breath", "fields", "chart", "network", "garland",
    "sparks", "heartlines", "eggs", "bats", "petals", "parasol", "lanterns", "crystal",
)
PALETTES: Final = (
    "salbei", "leinen", "nebel", "nordisch", "graphit", "terrakotta",
    "honig", "kakao", "pfirsich", "abendrot", "retro",
    "ozean", "minze", "smaragd", "flieder", "mocha",
    "kobalt", "kirsche", "beere", "vampir", "nachtstadt", "mitternacht",
    "tagesverlauf", "eigen",
    # nur für ein Display: Farben des Stils, obwohl alle anderen eine Palette haben
    "stil",
)
TRANSITIONS: Final = ("fade", "blur", "slide", "zoom", "cube", "flip", "page", "curtain", "circle", "rise", "morph", "depth", "light", "cascade", "random")


def all_tiles(config: dict[str, Any]) -> Iterator[dict[str, Any]]:
    """Alle Kacheln der Konfiguration: die der Seiten und die festen, die auf jeder Seite stehen."""
    for page in config.get("pages", []):
        yield from page.get("widgets", [])
    yield from config.get("fixed", [])
