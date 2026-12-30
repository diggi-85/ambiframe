"""Jede Galerie-Datei muss sich in eine gültige Konfiguration einfügen lassen – sonst scheitert „Übernehmen“."""

import json
from pathlib import Path

import yaml

from custom_components.ambiframe.defaults import build_default_config
from custom_components.ambiframe.validation import validate_config

GALLERY = Path(__file__).parent.parent / "gallery"


async def test_gallery_items_are_valid(hass):
    items = json.loads((GALLERY / "index.json").read_text())["items"]
    assert items
    for item in items:
        data = yaml.safe_load((GALLERY / item["file"]).read_text())
        config = build_default_config(hass)
        if item["kind"] == "page":
            config["pages"].append({**data["ambiframe_page"], "id": "galerie"})
        elif item["kind"] == "style":
            config["design"] = {**config["design"], **data["ambiframe_style"]}
        else:
            config["events"].append({**data["ambiframe_moment"], "id": "galerie"})
        validate_config(config)


async def test_new_install_shows_no_photos(hass):
    """Fotos sind ab Werk aus – die Fotoseite liegt nur bereit."""
    config = validate_config(build_default_config(hass))
    photo = {p["id"] for p in config["pages"] if p["background"]["type"] == "photo"}
    assert photo
    assert not photo & {x["page"] for d in config["displays"] for x in d["playlist"]}
    assert config["pages"][0]["id"] not in photo


async def test_default_config_without_rooms_has_no_empty_tile(hass):
    home = next(p for p in build_default_config(hass)["pages"] if p["id"] == "zuhause")
    assert "rooms" not in [w["type"] for w in home["widgets"]]
    assert next(w for w in home["widgets"] if w["type"] == "status")["w"] == 12
