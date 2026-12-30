"""Familienseiten: Häkchen und Sterne zählen richtig, Eltern-Sachen brauchen die PIN, alle Displays erfahren es sofort."""

from __future__ import annotations

from datetime import timedelta
from typing import Any

from pytest_homeassistant_custom_component.common import MockConfigEntry

from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from custom_components.ambiframe.const import DOMAIN
from custom_components.ambiframe.family import Family

from .test_integration import setup_ambiframe  # noqa: F401
from .test_pin import _ask


def _day(offset: int = 0) -> str:
    return (dt_util.now().date() + timedelta(days=offset)).isoformat()


async def test_ticks_and_stars(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    family = hass.data[DOMAIN].family
    tick = {"type": "ambiframe/family/tick", "day": _day(), "kid": "Mia", "task": "Zimmer", "stars": 2}

    # zwei Displays haken zugleich ab: zählt einmal
    for _ in range(2):
        assert (await _ask(client, **tick, on=True))["success"]
    assert family.data["stars"] == {"Mia": 2}

    # zurückgenommen gibt es genau die Sterne ab, die es gab
    assert (await _ask(client, **{**tick, "stars": 5}, on=False))["success"]
    assert family.data["stars"] == {"Mia": 0}

    await _ask(client, **{**tick, "stars": 5}, on=True)
    too_many = await _ask(client, type="ambiframe/family/stars", kid="Mia", stars=-6, text="Kino")
    assert too_many["error"]["code"] == "too_few"
    assert (await _ask(client, type="ambiframe/family/stars", kid="Mia", stars=-4, text="Kino"))["success"]
    assert family.data["stars"] == {"Mia": 1}
    assert [(x["kid"], x["stars"], x["text"]) for x in family.data["log"]] == [("Mia", -4, "Kino")]

    # schon ausgegeben: bleibt abgehakt – sonst gäbe es dieselben Sterne beim nächsten Abhaken noch einmal
    assert (await _ask(client, **tick, on=False))["error"]["code"] == "spent"
    assert family.data["stars"] == {"Mia": 1}
    assert family.data["done"][_day()]["Mia"] == {"Zimmer": 5}


async def test_a_renamed_child_keeps_its_stars(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    store = hass.data[DOMAIN]
    await _ask(client, type="ambiframe/family/tick", day=_day(), kid="Mia", task="Zimmer", stars=5, on=True)
    await _ask(client, type="ambiframe/family/tick", day=_day(), kid="Mia L.", task="Bett", stars=1, on=True)
    await _ask(client, type="ambiframe/family/stars", kid="Mia", stars=-2, text="Eis")

    # abgelehnte Konfiguration: niemand zieht um
    assert not (await _ask(client, type="ambiframe/config/save", config={"pages": "kaputt"}, renamed=[["Mia", "Mia L."]]))["success"]
    assert store.family.data["stars"] == {"Mia": 3, "Mia L.": 1}

    assert (await _ask(client, type="ambiframe/config/save", config=store.config, renamed=[["Mia", "Mia L."], ["Unbekannt", "Neu"]]))["success"]
    assert store.family.data["stars"] == {"Mia L.": 4}
    assert store.family.data["done"][_day()] == {"Mia L.": {"Zimmer": 5, "Bett": 1}}
    assert [x["kid"] for x in store.family.data["log"]] == ["Mia L."]

    # zwei Kinder tauschen den Namen: beide behalten ihre eigenen Sterne
    await _ask(client, type="ambiframe/family/stars", kid="Tom", stars=2)
    assert (await _ask(client, type="ambiframe/config/save", config=store.config, renamed=[["Mia L.", "Tom"], ["Tom", "Mia L."]]))["success"]
    assert store.family.data["stars"] == {"Tom": 4, "Mia L.": 2}


async def test_parents_need_the_pin(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    await _ask(client, type="ambiframe/pin/set", pin="2580")
    tick = {"type": "ambiframe/family/tick", "kid": "Mia", "task": "Zimmer", "stars": 1, "on": True}

    assert (await _ask(client, **tick, day=_day()))["success"]
    assert (await _ask(client, **tick, day=_day(-1)))["error"]["code"] == "pin"
    assert (await _ask(client, **tick, day=_day(-1), pin="2580"))["success"]
    for day in (_day(1), _day(-8)):
        assert (await _ask(client, **tick, day=day, pin="2580"))["error"]["code"] == "invalid_format"

    gift = {"type": "ambiframe/family/stars", "kid": "Mia", "stars": 3}
    assert (await _ask(client, **gift))["error"]["code"] == "pin"
    assert (await _ask(client, **gift, pin="2580"))["success"]
    assert hass.data[DOMAIN].family.data["stars"] == {"Mia": 5}


async def test_meals_reach_every_display_and_survive_a_restart(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client, other = await hass_ws_client(hass), await hass_ws_client(hass)
    await other.send_json_auto_id({"type": "ambiframe/family/subscribe"})
    assert (await other.receive_json())["success"]
    assert (await other.receive_json())["event"]["meals"] == {}

    assert (await _ask(client, type="ambiframe/family/meal", day=_day(1), text="  Pizza "))["success"]
    assert (await other.receive_json())["event"]["meals"] == {_day(1): "Pizza"}
    assert not (await _ask(client, type="ambiframe/family/meal", day=_day(500), text="Pizza"))["success"]

    again = Family(hass)
    await again.async_load()
    assert again.data["meals"] == {_day(1): "Pizza"}

    await _ask(client, type="ambiframe/family/meal", day=_day(1), text="")
    assert (await other.receive_json())["event"]["meals"] == {}


async def test_old_entries_go(hass: HomeAssistant, setup_ambiframe: MockConfigEntry) -> None:  # noqa: F811
    family = hass.data[DOMAIN].family
    family.data["meals"] = {_day(-400): "alt", _day(-300): "vom Frühling"}
    family.data["done"] = {_day(-61): {"Mia": {"Zimmer": 1}}, _day(-59): {"Mia": {"Zimmer": 1}}}
    family.data["stars"] = {"Mia": 7}
    await family.async_set_meal(dt_util.now().date(), "Suppe")
    assert list(family.data["meals"].values()) == ["vom Frühling", "Suppe"]
    assert list(family.data["done"]) == [_day(-59)]
    assert family.data["stars"] == {"Mia": 7}
