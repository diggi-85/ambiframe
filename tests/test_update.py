"""Update ohne Neuanfang: Was 1.2.0 und 1.3.0 gespeichert haben, kommt in der aktuellen Fassung Wert für Wert wieder heraus."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pytest
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.ambiframe.const import DOMAIN, STORAGE_KEY, STORAGE_VERSION

# Von der alten Fassung selbst geprüft und so gespeichert (examples/beispiel.yaml)
FIXTURES = Path(__file__).parent / "fixtures"


def lost(old: Any, new: Any, path: str = "") -> list[str]:
    """Pfade, deren alter Wert fehlt oder anders ist (neue Felder sind erlaubt)."""
    if isinstance(old, dict) and isinstance(new, dict):
        return [p for k, v in old.items() for p in (lost(v, new[k], f"{path}/{k}") if k in new else [f"{path}/{k}"])]
    if isinstance(old, list) and isinstance(new, list) and len(old) == len(new):
        return [p for i, v in enumerate(old) for p in lost(v, new[i], f"{path}/{i}")]
    return [] if old == new else [path]


@pytest.mark.parametrize("version", ["1.2.0", "1.3.0"])
async def test_stored_config_survives_the_update(version: str, hass: HomeAssistant, hass_storage: dict[str, Any], hass_ws_client: Any) -> None:
    old = json.loads((FIXTURES / f"config-{version}.json").read_text(encoding="utf-8"))
    hass_storage[STORAGE_KEY] = {"version": STORAGE_VERSION, "minor_version": 1, "key": STORAGE_KEY, "data": old}
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config"})
    loaded = (await client.receive_json())["result"]
    assert lost(old, loaded) == []
    # einmal unverändert speichern (Studio) darf ebenfalls nichts verlieren
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": loaded})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/config"})
    assert lost(old, (await client.receive_json())["result"]) == []
