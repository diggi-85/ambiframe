"""Look zum Foto: Gemini (ai_task) schlägt aus den Hauptfarben eines Fotos Stil, Akzent und Atmosphäre vor."""

from __future__ import annotations

import logging
import re
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError

from .const import THEMES

_LOGGER = logging.getLogger(__name__)

# Nur die ruhigen Animationen, die das Studio noch anbietet
CALM_AMBIENTS = ("none", "particles", "glitter", "flow", "hue", "aurora", "bokeh", "mist", "lava", "waves", "fire")
# Stile, die nicht zu einem Foto passen (E-Ink, Jahreszeit, HA-Theme)
_SKIP = {"eink", "saisonal", "ha_theme", "nachtwache"}
_HEX = re.compile(r"^#[0-9a-fA-F]{6}$")


def clean(answer: Any, colors: list[str]) -> dict[str, Any] | None:
    """KI-Antwort prüfen: nur bekannte Stile/Animationen, Akzent als Hex – sonst die erste Fotofarbe."""
    if not isinstance(answer, dict):
        return None
    theme = answer.get("theme")
    if theme not in THEMES or theme in _SKIP:
        return None
    accent = str(answer.get("accent") or "").strip()
    ambient = answer.get("ambient")
    return {
        "theme": theme,
        "accent": accent if _HEX.match(accent) else colors[0],
        "ambient": ambient if ambient in CALM_AMBIENTS else "none",
        "reason": str(answer.get("reason") or "").strip()[:200],
    }


async def async_suggest(hass: HomeAssistant, ai_task: str | None, colors: list[str], language: str) -> dict[str, Any] | None:
    """Vorschlag holen; None, wenn keine KI da ist oder die Antwort nicht passt."""
    if not ai_task:
        _LOGGER.warning("Ambiframe: keine KI für den Look gefunden (ai_task mit Gemini einrichten)")
        return None
    themes = [t for t in THEMES if t not in _SKIP]
    instructions = (
        "Ein Wand-Display zeigt ein Foto mit diesen Hauptfarben (wichtigste zuerst): "
        + ", ".join(colors)
        + ". Wähle einen Stil, eine Akzentfarbe (Hex, passend zum Foto, gut lesbar) und eine ruhige Hintergrund-Animation, "
        "damit Uhr und Kacheln wie aus einem Guss mit dem Foto wirken. Begründe in einem kurzen Satz "
        + ("auf Deutsch." if language == "de" else f"in der Sprache mit dem Code „{language}“.")
    )
    structure = {
        "theme": {"selector": {"select": {"options": themes}}, "required": True},
        "accent": {"selector": {"text": {}}, "required": True},
        "ambient": {"selector": {"select": {"options": list(CALM_AMBIENTS)}}, "required": True},
        "reason": {"selector": {"text": {}}},
    }
    try:
        response = await hass.services.async_call(
            "ai_task",
            "generate_data",
            {"task_name": "Ambiframe Look", "instructions": instructions, "entity_id": ai_task, "structure": structure},
            blocking=True,
            return_response=True,
        )
    except HomeAssistantError as err:
        _LOGGER.warning("Ambiframe: Look-Vorschlag fehlgeschlagen: %s", err)
        return None
    result = clean((response or {}).get("data"), colors)
    if result is None:
        _LOGGER.warning("Ambiframe: KI-Antwort zum Look nicht verwertbar: %s", str(response)[:200])
    return result
