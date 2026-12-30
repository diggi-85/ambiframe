"""„Zeig mir das Wetter“: Seiten per Sprache öffnen – am Display, in der HA-App oder über jeden Sprachassistenten im Haus.

Dafür meldet Ambiframe eigene Sätze bei Home Assistant an, so wie eine Automation mit Satz-Auslöser. Die Sätze nennen nur
Seiten, die es gibt: alles andere geht weiter an den Sprachassistenten.
"""

from __future__ import annotations

import logging
import re
import time
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, device_registry as dr
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.script import ScriptRunResult
from homeassistant.helpers.trigger import async_initialize_triggers, async_validate_trigger_config
from homeassistant.setup import async_when_setup

from .const import DOMAIN, SIGNAL_CONFIG_UPDATED
from .hub import DisplayHub
from .lang import resolve_lang

_LOGGER = logging.getLogger(__name__)

# So lange nach dem Tipp auf „Sprechen“ ist mit „zeig mir …“ dieses Display gemeint
_LISTEN_SECONDS = 60

# {p} = die Seiten, {w} = wo, {und} = Bindewort in Seitennamen („Wetter & Regen“). „Öffne“ nur mit „Seite“ – sonst wären es Rollläden
_SENTENCES = {
    "de": ["zeig[e] [mir|uns] [bitte] {w} [die|das|den|dem] [seite] {p} [an] {w} [an]", "öffne [bitte] {w} [die] seite {p} {w}"],
    "en": ["show [me|us] {w} [the] [page] {p} [page] {w}", "open {w} the {p} page {w}"],
    "fr": ["(montre|affiche)[-moi|-nous| moi| nous] {w} [la page] [le |la |les |l']{p} {w}", "ouvre la page {p} {w}"],
    "nl": ["(toon|laat) [mij|me|ons] {w} [de|het] [pagina] {p} [zien] {w} [zien]", "open {w} [de] pagina {p} {w}"],
}
_WHERE = {
    "de": "[(auf|in|im|am) [dem|der|den|die] [display] ({d}) [display]]",
    "en": "[(on|in) [the] [display] ({d}) [display]]",
    "fr": "[(sur|dans|à) [l'écran ][de ][le |la |les |l']({d})]",
    "nl": "[(op|in) [de|het] [display] ({d}) [display]]",
}
_AND = {"de": "und", "en": "and", "fr": "et", "nl": "en"}
_ANSWERS = {
    "de": ("{page} ist da.", "Diese Seite ist gerade ausgeblendet.", "{display} ist gerade nicht verbunden.", "Auf welchem Display? Sag zum Beispiel: Zeig mir {page} auf {display}."),
    "en": ("Here is {page}.", "This page is hidden right now.", "{display} is not connected right now.", "On which display? Say for example: Show me {page} on {display}."),
    "fr": ("Voici {page}.", "Cette page est masquée pour le moment.", "{display} n’est pas connecté pour le moment.", "Sur quel écran ? Dites par exemple : Montre-moi {page} sur {display}."),
    "nl": ("Hier is {page}.", "Deze pagina is nu verborgen.", "{display} is nu niet verbonden.", "Op welk display? Zeg bijvoorbeeld: Toon {page} op {display}."),
}


def _words(text: str, lang: str = "de") -> str:
    """Nur Buchstaben, Ziffern und einzelne Leerzeichen – Klammern und Ähnliches hätten in den Sätzen eine Bedeutung."""
    return " ".join(re.sub(r"[\W_]+", " ", re.sub(r"\s*[&+]\s*", f" {_AND[lang]} ", text.lower())).split())


def _spoken(text: str, lang: str) -> list[str]:
    """Wie ein Name im erkannten Text stehen kann: „Foto-Rätsel“ auch getrennt oder zusammen."""
    if not (spaced := _words(text, lang)):
        return []
    parts = [_words(p, lang) for p in re.split(r"(?<=\w)-(?=\w)", text)]
    return [spaced, "-".join(parts), "".join(parts)] if len(parts) > 1 else [spaced]


def page_names(config: dict[str, Any], lang: str, display: dict[str, Any] | None = None) -> dict[str, dict[str, Any]]:
    """Gesprochener Name → Seite. Seiten aus der Wiedergabeliste des Displays gehen vor, ganze Namen vor Teilen."""
    used = {item.get("page") for item in (display or {}).get("playlist", [])}
    pages = sorted(config.get("pages", []), key=lambda p: p["id"] not in used)
    names: dict[str, dict[str, Any]] = {}
    for page in pages:
        for name in (*str(page.get("say") or "").split(","), page["name"]):
            for spoken in _spoken(name, lang):
                names.setdefault(spoken, page)
    # „Wetter & Regen“ kommt auch bei „Wetter“ und bei „Regen“ – wenn keine Seite genau so heißt
    for page in pages:
        for part in re.split(rf"[&+/,:]|\b{_AND[lang]}\b", page["name"], flags=re.IGNORECASE):
            for spoken in _spoken(part, lang):
                if len(spoken) > 2:
                    names.setdefault(spoken, page)
    return names


class VoicePages:
    def __init__(self, hass: HomeAssistant, hub: DisplayHub) -> None:
        self.hass = hass
        self.hub = hub
        self._ready = False
        self._sentences: list[str] = []
        self._unsub: CALLBACK_TYPE | None = None
        self._unsub_config: CALLBACK_TYPE | None = None
        # Display, an dem gerade jemand auf „Sprechen“ getippt hat, und wann
        self._listening: tuple[str, float] = ("", 0.0)

    @property
    def _config(self) -> dict[str, Any]:
        return self.hub.store.config

    @callback
    def async_start(self) -> None:
        self._unsub_config = async_dispatcher_connect(self.hass, SIGNAL_CONFIG_UPDATED, self._config_updated)

        async def ready(_hass: HomeAssistant, _component: str) -> None:
            self._ready = self._unsub_config is not None
            await self._async_update()

        async_when_setup(self.hass, "conversation", ready)

    @callback
    def async_stop(self) -> None:
        self._ready = False
        if self._unsub_config:
            self._unsub_config()
            self._unsub_config = None
        self._forget()

    @callback
    def _forget(self) -> None:
        self._sentences = []
        if self._unsub:
            self._unsub()
            self._unsub = None

    @callback
    def _config_updated(self, _config: dict[str, Any]) -> None:
        self.hass.async_create_task(self._async_update())

    @callback
    def listening(self, display_id: str) -> None:
        """Am Display wurde „Sprechen“ geöffnet: Was jetzt kommt, meint dieses."""
        self._listening = (display_id, time.monotonic())

    def _displays(self, lang: str) -> dict[str, dict[str, Any]]:
        """Gesprochener Name → Display: sein Name und der Raum, in dem es hängt."""
        names: dict[str, dict[str, Any]] = {}
        displays = self._config.get("displays", [])
        areas = ar.async_get(self.hass)
        for display in displays:
            for spoken in _spoken(display["name"], lang):
                names.setdefault(spoken, display)
        for display in displays:
            if (area_id := self._area(display)) and (area := areas.async_get_area(area_id)):
                for spoken in _spoken(area.name, lang):
                    names.setdefault(spoken, display)
        return names

    def _area(self, display: dict[str, Any]) -> str | None:
        # über die eigenen Einträge suchen: async_get_device fällt mit HA 2027.8 weg
        registry = dr.async_get(self.hass)
        devices = [d for entry in self.hass.config_entries.async_entries(DOMAIN) for d in dr.async_entries_for_config_entry(registry, entry.entry_id)]
        device = next((d for d in devices if (DOMAIN, display["id"]) in d.identifiers), None)
        return display.get("room") or (device.area_id if device else None)

    def sentences(self) -> list[str]:
        """Sätze für Home Assistant; leer, solange es nicht eingeschaltet ist."""
        lang = resolve_lang(self.hass, self._config)
        pages = page_names(self._config, lang)
        if not self._config.get("voice_pages") or not pages:
            return []
        displays = self._displays(lang)
        where = _WHERE[lang].replace("{d}", "|".join(displays)) if displays else ""
        return [" ".join(s.replace("{p}", f"({'|'.join(pages)})").replace("{w}", where).split()) for s in _SENTENCES[lang]]

    async def _async_update(self) -> None:
        sentences = self.sentences() if self._ready else []
        if sentences == self._sentences:
            return
        self._forget()
        if not sentences:
            return
        self._sentences = sentences

        def log(level: int, msg: str, **kwargs: Any) -> None:
            _LOGGER.log(level if level >= logging.WARNING else logging.DEBUG, "Ambiframe: pages by voice: %s", msg, **kwargs)

        try:
            trigger = await async_validate_trigger_config(self.hass, [{"platform": "conversation", "command": sentences}])
            unsub = await async_initialize_triggers(self.hass, trigger, self.async_handle, DOMAIN, "Ambiframe", log)
        except Exception as err:  # noqa: BLE001 – Sprache ist Zugabe: daran darf Ambiframe nicht scheitern
            log(logging.WARNING, str(err))
            return
        if self._sentences is sentences:
            self._unsub = unsub
        elif unsub:  # währenddessen kam schon die nächste Fassung
            unsub()

    def _meant(self, sentence: str, lang: str) -> tuple[str, dict[str, Any] | None] | None:
        """Welche Seite und welches Display? Es gilt, was am meisten vom Satz erklärt: „Klima Küche“ vor „Klima“ in der „Küche“."""
        said = f" {_words(sentence, lang)} "
        best: tuple[int, str, dict[str, Any] | None] | None = None
        displays = [(_words(name, lang), display) for name, display in self._displays(lang).items()]
        for name in page_names(self._config, lang):
            word = _words(name, lang)
            if f" {word} " not in said:
                continue
            rest = said.replace(f" {word} ", "  ", 1)
            size, target = max(((len(d), display) for d, display in displays if f" {d} " in rest), key=lambda x: x[0], default=(0, None))
            if best is None or len(word) + size > best[0]:
                best = (len(word) + size, word, target)
        return best and best[1:]

    def _display(self, trigger: dict[str, Any]) -> dict[str, Any] | None:
        """Keines genannt: das, an dem gerade gesprochen wird, sonst das im selben Raum, sonst das einzige."""
        displays = self._config.get("displays", [])
        display_id, since = self._listening
        if time.monotonic() - since < _LISTEN_SECONDS and (here := next((d for d in displays if d["id"] == display_id), None)):
            return here
        device = dr.async_get(self.hass).async_get(trigger.get("device_id") or "")
        near = [d for d in displays if device and device.area_id and self._area(d) == device.area_id]
        online = [d for d in near or displays if self.hub.online(d["id"])]
        return online[0] if len(online) == 1 else near[0] if len(near) == 1 else None

    async def async_handle(self, run: dict[str, Any], _context: Any = None) -> ScriptRunResult | None:
        """Satz erkannt → Seite zeigen und kurz antworten."""
        trigger = run["trigger"]
        lang = resolve_lang(self.hass, self._config)
        if (meant := self._meant(trigger["sentence"], lang)) is None:
            return None
        word, target = meant
        display = target or self._display(trigger)
        page = page_names(self._config, lang, display)[word]
        shown, hidden, offline, which = _ANSWERS[lang]
        if not self.hub.page_allowed(page):
            answer = hidden
        elif display is None:
            answer = which.format(page=page["name"], display=next((d["name"] for d in self._config.get("displays", [])), "Ambiframe"))
        elif not self.hub.online(display["id"]):
            answer = offline.format(display=display["name"])
        else:
            answer = shown.format(page=page["name"])
            self.hub.show_page(display["id"], page["id"], voice=True)
        return ScriptRunResult(answer, None, {})
