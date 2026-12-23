"""Update ohne Neuanfang: Was 1.2.0 gespeichert hat, kommt in der aktuellen Fassung Wert für Wert wieder heraus."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.ambiframe.const import DOMAIN, STORAGE_KEY, STORAGE_VERSION

# Von 1.2.0 selbst geprüft und so gespeichert (examples/beispiel.yaml)
OLD = json.loads((Path(__file__).parent / "fixtures" / "config-1.2.0.json").read_text(encoding="utf-8"))


def lost(old: Any, new: Any, path: str = "") -> list[str]:
    """Pfade, deren alter Wert fehlt oder anders ist (neue Felder sind erlaubt)."""
    if isinstance(old, dict) and isinstance(new, dict):
        return [p for k, v in old.items() for p in (lost(v, new[k], f"{path}/{k}") if k in new else [f"{path}/{k}"])]
    if isinstance(old, list) and isinstance(new, list) and len(old) == len(new):
        return [p for i, v in enumerate(old) for p in lost(v, new[i], f"{path}/{i}")]
    return [] if old == new else [path]


async def test_stored_config_from_1_2_0_survives_the_update(hass: HomeAssistant, hass_storage: dict[str, Any], hass_ws_client: Any) -> None:
    hass_storage[STORAGE_KEY] = {"version": STORAGE_VERSION, "minor_version": 1, "key": STORAGE_KEY, "data": OLD}
    entry = MockConfigEntry(domain=DOMAIN)
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": "ambiframe/config"})
    loaded = (await client.receive_json())["result"]
    assert lost(OLD, loaded) == []
    # einmal unverändert speichern (Studio) darf ebenfalls nichts verlieren
    await client.send_json_auto_id({"type": "ambiframe/config/save", "config": loaded})
    assert (await client.receive_json())["success"]
    await client.send_json_auto_id({"type": "ambiframe/config"})
    assert lost(OLD, (await client.receive_json())["result"]) == []
