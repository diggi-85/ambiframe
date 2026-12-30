"""Registriert das Frontend: Editor in der Seitenleiste und die Vollbild-Anzeige."""

from __future__ import annotations

from typing import Any
from urllib.parse import quote

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback

from .const import (
    CARD_MODULE,
    DATA_CARD_LOADER,
    DATA_CARD_URL,
    DATA_STATIC_REGISTERED,
    ELEMENT_DISPLAY,
    ELEMENT_EDITOR,
    FRONTEND_DIR,
    FRONTEND_MODULE,
    PANEL_DISPLAY,
    PANEL_EDITOR,
    URL_BASE,
)


# Lädt ein iPad sein Dashboard, während HA noch startet, fehlt der Karte ihr Skript – und nichts reicht es nach. Diese
# Dashboard-Ressource liegt der Seite dagegen immer bei: Sie wartet auf Ambiframe und holt die Karte dann; HA baut sie ein.
# Als data-Adresse, weil auch /ambiframe_static erst da ist, wenn Ambiframe läuft.
_LOADER_MARK = "data:text/javascript,/*ambiframe*/"
CARD_LOADER = _LOADER_MARK + quote(
    """(()=>{let n=0;const go=async()=>{
if(customElements.get("ambiframe-card")||n++>360)return;
const r=await fetch("%(base)s/version.json",{cache:"no-store"}).catch(()=>null);
if(!r||!r.ok)return void setTimeout(go,5000);
const s=document.createElement("script");s.type="module";s.onerror=()=>setTimeout(go,5000);
s.src="%(base)s/%(card)s?v="+encodeURIComponent((await r.json()).version);document.head.append(s)};
setTimeout(go,3000)})()"""
    % {"base": URL_BASE, "card": CARD_MODULE},
    safe="",
)


def _bundle_version() -> str:
    """Änderungszeit des Bundles als Cache-Schlüssel, damit Updates sofort ankommen."""
    try:
        return str(int((FRONTEND_DIR / FRONTEND_MODULE).stat().st_mtime))
    except OSError:
        return "0"


async def async_register_panels(hass: HomeAssistant) -> None:
    if not hass.data.get(DATA_STATIC_REGISTERED):
        await hass.http.async_register_static_paths([StaticPathConfig(URL_BASE, str(FRONTEND_DIR), cache_headers=False)])
        hass.data[DATA_STATIC_REGISTERED] = True

    version = await hass.async_add_executor_job(_bundle_version)
    module_url = f"{URL_BASE}/{FRONTEND_MODULE}?v={version}"
    # Dashboard-Karte „Ambiframe“ (klein; lädt das Bündel erst, wenn die Karte gezeigt wird) – gleiche Version wie oben,
    # damit Karte und Panel dasselbe Bündel nutzen
    card_url = f"{URL_BASE}/{CARD_MODULE}?v={version}"
    if hass.data.get(DATA_CARD_URL) != card_url:
        if old := hass.data.get(DATA_CARD_URL):
            frontend.remove_extra_js_url(hass, old)
        frontend.add_extra_js_url(hass, card_url)
        hass.data[DATA_CARD_URL] = card_url

    # Beim Neuladen der Integration ohne Lücke ersetzen – fehlt die Seite einen Moment, springt HA auf den Tablets weg
    async_unregister_panels(hass)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_EDITOR,
        webcomponent_name=ELEMENT_EDITOR,
        sidebar_title="Ambiframe",
        sidebar_icon="mdi:image-frame",
        module_url=module_url,
        require_admin=True,
        config={},
    )
    # Ohne Seitenleisten-Eintrag: wird direkt auf dem Tablet/TV geöffnet
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_DISPLAY,
        webcomponent_name=ELEMENT_DISPLAY,
        module_url=module_url,
        require_admin=False,
        config={},
    )


@callback
def async_unregister_panels(hass: HomeAssistant) -> None:
    for path in (PANEL_EDITOR, PANEL_DISPLAY):
        frontend.async_remove_panel(hass, path, warn_if_unknown=False)


def _dashboard_resources(hass: HomeAssistant) -> Any | None:
    """Ressourcen der Dashboards; None, wenn sie in YAML stehen."""
    resources = getattr(hass.data.get("lovelace"), "resources", None)
    return resources if hasattr(resources, "async_create_item") else None


async def async_add_card_loader(hass: HomeAssistant) -> None:
    """Einmal, sobald ein Display als Dashboard-Karte läuft: den Starter als Ressource anlegen oder erneuern."""
    if hass.data.get(DATA_CARD_LOADER) or (resources := _dashboard_resources(hass)) is None:
        return
    hass.data[DATA_CARD_LOADER] = True
    await resources.async_get_info()  # lädt die Liste, falls noch kein Dashboard offen war
    mine = [item for item in resources.async_items() if item["url"].startswith(_LOADER_MARK)]
    data = {"res_type": "module", "url": CARD_LOADER}
    if not mine:
        await resources.async_create_item(data)
    elif mine[0]["url"] != CARD_LOADER:
        await resources.async_update_item(mine[0]["id"], data)


async def async_remove_card_loader(hass: HomeAssistant) -> None:
    hass.data.pop(DATA_CARD_LOADER, None)
    if (resources := _dashboard_resources(hass)) is None:
        return
    await resources.async_get_info()
    for item in list(resources.async_items()):
        if item["url"].startswith(_LOADER_MARK):
            await resources.async_delete_item(item["id"])
