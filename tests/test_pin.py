"""PIN: nie lesbar gespeichert, gebremst bei Fehlversuchen, und Kinder- und Gäste-Modus lassen sich ohne sie nicht beenden."""

from __future__ import annotations

import json
from typing import Any
from unittest.mock import patch

from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant

from custom_components.ambiframe.const import DOMAIN
from custom_components.ambiframe.pin import MAX_TRIES

from .conftest import minimal_config
from .test_integration import setup_ambiframe  # noqa: F401


async def _ask(client: Any, **msg: Any) -> dict[str, Any]:
    await client.send_json_auto_id(msg)
    return await client.receive_json()


async def test_pin_guards_the_way_out(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_storage: dict[str, Any]) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    hub = hass.data[DOMAIN].hub
    # ohne PIN wie bisher
    for mode in ("guest", "kids"):
        for on in (True, False):
            assert (await _ask(client, type=f"ambiframe/{mode}", on=on))["success"]
            assert getattr(hub, mode) is on

    assert (await _ask(client, type="ambiframe/pin/set", pin="2580"))["result"] == {"length": 4}
    assert (await _ask(client, type="ambiframe/pin"))["result"] == {"length": 4}
    assert hub.hello("kueche")["pin"] == 4
    assert "2580" not in json.dumps(hass_storage)

    for mode in ("guest", "kids"):
        assert (await _ask(client, type=f"ambiframe/{mode}", on=True))["success"]
        for wrong in ({}, {"pin": "0000"}):
            assert (await _ask(client, type=f"ambiframe/{mode}", on=False, **wrong))["error"]["code"] == "pin"
            assert getattr(hub, mode) is True
        assert (await _ask(client, type=f"ambiframe/{mode}", on=False, pin="2580"))["success"]
        assert getattr(hub, mode) is False

    # auf Wunsch schützt sie nur Schlösser
    assert (await _ask(client, type="ambiframe/config/save", config={**minimal_config(), "pin": {"leave": False}}))["success"]
    await _ask(client, type="ambiframe/kids", on=True)
    assert (await _ask(client, type="ambiframe/kids", on=False))["success"]

    assert (await _ask(client, type="ambiframe/pin/set", pin=None))["result"] == {"length": 0}
    assert (await _ask(client, type="ambiframe/pin/check", pin="egal"))["result"] == {"ok": True, "wait": 0}


async def test_wrong_tries_are_slowed_down(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    await _ask(client, type="ambiframe/pin/set", pin="123456")
    with patch("custom_components.ambiframe.pin.time.monotonic", return_value=1000.0) as now:
        for _ in range(MAX_TRIES):  # ganz ohne PIN: abgelehnt, zählt aber nicht als falscher Versuch
            assert (await _ask(client, type="ambiframe/guest", on=False))["error"]["code"] == "pin"
        waits = [(await _ask(client, type="ambiframe/pin/check", pin="000000"))["result"]["wait"] for _ in range(MAX_TRIES)]
        assert waits == [0] * (MAX_TRIES - 1) + [30]
        # solange gesperrt ist, hilft auch die richtige nicht
        assert (await _ask(client, type="ambiframe/pin/check", pin="123456"))["result"] == {"ok": False, "wait": 30}
        now.return_value = 1031.0
        assert (await _ask(client, type="ambiframe/pin/check", pin="000000"))["result"]["wait"] == 60
        now.return_value = 1092.0
        assert (await _ask(client, type="ambiframe/pin/check", pin="123456"))["result"] == {"ok": True, "wait": 0}


async def test_only_admins_set_a_valid_pin(
    hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any, hass_read_only_access_token: str  # noqa: F811
) -> None:
    client = await hass_ws_client(hass)
    for bad in ("123", "123456789", "12a4", "1234\n", "", 1234):
        assert not (await _ask(client, type="ambiframe/pin/set", pin=bad))["success"], bad
    tablet = await hass_ws_client(hass, hass_read_only_access_token)
    assert (await _ask(tablet, type="ambiframe/pin/set", pin="1234"))["error"]["code"] == "unauthorized"
    assert (await _ask(tablet, type="ambiframe/pin/check", pin="1234"))["success"]
