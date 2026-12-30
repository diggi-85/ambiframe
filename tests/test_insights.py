"""Was der Verlauf verrät: Akku-Vorhersage, Abweichungen und übliche Läufe – mit neutralen Zahlen."""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any
from unittest.mock import patch

from homeassistant.components.recorder.models import StatisticMeanType
from homeassistant.components.recorder.statistics import async_import_statistics
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.helpers.entity_component import async_update_entity
from homeassistant.util import dt as dt_util
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.components.recorder.common import async_wait_recording_done

from custom_components.ambiframe.const import DOMAIN
from custom_components.ambiframe.insights import Insights, battery_forecast, deviation, find_runs, open_limit, usual_run

from .conftest import minimal_config
from .test_integration import setup_ambiframe  # noqa: F401
from .test_pin import _ask

NOW = datetime(2026, 10, 30, 9, 30, tzinfo=dt_util.UTC)


def _days(values: list[float]) -> list[tuple[datetime, float]]:
    return [(NOW - timedelta(days=len(values) - i), v) for i, v in enumerate(values)]


def _until(values: list[float]) -> int | None:
    found = battery_forecast(_days(values), values[-1], NOW)
    return round((found["until"] - NOW).total_seconds() / 86400) if found and "until" in found else None


def test_battery_falls_steadily() -> None:
    # 100 → 41 %, ein Prozent am Tag: noch 36 Tage bis 5 %
    assert _until([100.0 - i for i in range(60)]) == 36


def test_battery_plateau_at_full_does_not_stretch_the_date() -> None:
    assert _until([100.0] * 90 + [100.0 - i for i in range(60)]) == 36


def test_battery_counts_from_the_last_change() -> None:
    assert _until([40.0 - i / 2 for i in range(60)] + [100.0 - i for i in range(40)]) == 56


def test_battery_outside_wobbles_with_the_cold() -> None:
    wobble = [6.0, -5.0, 0.0, 4.0, -6.0]
    days = _until([90 - i * 0.5 + wobble[i % 5] for i in range(100)])
    assert days is not None and 55 < days < 85


@pytest.mark.parametrize(
    "values",
    [
        [100.0] * 100,  # unverändert voll
        [100.0 - i for i in range(8)],  # zu kurz
        [40.0] * 40 + [100.0] * 5,  # frisch gewechselt
        [20.0 + (i % 20) * 4 for i in range(100)],  # wird ständig geladen
        [],
    ],
)
def test_battery_without_a_forecast(values: list[float]) -> None:
    assert battery_forecast(_days(values), values[-1] if values else 50, NOW) is None


def test_battery_far_away_and_just_replaced() -> None:
    assert battery_forecast(_days([95.0 - i / 25 for i in range(150)]), 89, NOW) == {"far": True}
    # Statistik kennt nur den alten Stand, der Sensor meldet schon den neuen Akku
    assert battery_forecast(_days([60.0 - i for i in range(50)]), 100, NOW) is None


def test_deviation() -> None:
    usual = [60.0, 61, 62, 59, 60, 63, 58, 61, 60, 62, 61, 60]
    assert deviation("humidity", 62, usual) is None
    assert deviation("humidity", 65, usual) is None  # ungewohnt, aber zu wenig, um es zu sagen
    off = deviation("humidity", 72, usual)
    assert off and off["usual"] == 60.5 and off["score"] > 1
    assert deviation("humidity", 72, usual[:5]) is None  # noch nicht genug gelernt
    # An jedem dritten Tag wird gewaschen: ein Waschtag ist nichts Besonderes
    assert deviation("energy", 1.9, [0.0, 0, 2.0] * 9) is None
    assert deviation("energy", 5.0, [0.0, 0, 2.0] * 9) is not None


def test_open_limit() -> None:
    assert open_limit([]) == 180
    assert open_limit([5, 20]) == 60
    assert open_limit([5, 240]) == 240


def _power(*parts: tuple[int, float]) -> list[tuple[datetime, float]]:
    watts = [w for n, w in parts for _ in range(n)]
    return [(NOW + timedelta(minutes=5 * i), w) for i, w in enumerate(watts)]


WASH = ((4, 2000.0), (10, 70.0))


def test_runs_back_to_back_and_with_a_pause() -> None:
    two = find_runs(_power((60, 4.0), *WASH, (1, 5.0), *WASH, (60, 4.0)))
    assert [len(r) for r in two] == [14, 14]
    # Pause vor dem letzten Abpumpen gehört noch zum selben Lauf
    one = find_runs(_power((60, 4.0), *WASH, (2, 4.0), (2, 60.0), (60, 4.0)))
    assert len(one) == 1
    assert usual_run(_power((60, 4.0), *WASH, (2, 4.0), (2, 60.0), (60, 4.0)))["minutes"] == 90


def test_runs_ignore_standby_and_the_current_one() -> None:
    assert find_runs(_power((300, 4.8))) == []
    assert find_runs(_power((60, 4.0), *WASH)) == []
    assert usual_run([]) == {"runs": 0}
    run = usual_run(_power((60, 4.0), *WASH, (60, 4.0)))
    assert run["runs"] == 1 and run["minutes"] == 70 and run["kwh"] == pytest.approx(0.725, abs=0.01)
    assert sum(run["shape"]) == pytest.approx(1, abs=0.01)


# ───────── mit echter Datenbank ─────────


def _room(hass: HomeAssistant) -> None:
    """Keller mit Raumfühler, dazu eine Steckdose, die nur sich selbst misst."""
    entry = MockConfigEntry(domain="test")
    entry.add_to_hass(hass)
    area = ar.async_get(hass).async_create("Keller")
    devices, entities = dr.async_get(hass), er.async_get(hass)
    for name, classes in (("fuehler", ("temperature", "humidity")), ("steckdose", ("temperature", "humidity", "power"))):
        device = devices.async_get_or_create(config_entry_id=entry.entry_id, identifiers={("test", name)})
        devices.async_update_device(device.id, area_id=area.id)
        for kind in classes:
            entities.async_get_or_create("sensor", "test", f"{name}_{kind}", suggested_object_id=f"{name}_{kind}", device_id=device.id, original_device_class=kind)


def _import(hass: HomeAssistant, sid: str, unit: str, values: list[tuple[datetime, float]]) -> None:
    async_import_statistics(
        hass,
        {"has_sum": False, "mean_type": StatisticMeanType.ARITHMETIC, "name": None, "source": "recorder", "statistic_id": sid, "unit_class": None, "unit_of_measurement": unit},
        [{"start": at, "mean": v, "min": v, "max": v} for at, v in values],
    )


class TestWithDatabase:
    @pytest.fixture(autouse=True)
    def auto_enable_custom_integrations(self, recorder_mock: Any, enable_custom_integrations: None) -> None:
        """Der Recorder muss vor Home Assistant stehen."""

    async def test_insights_read_the_statistics(self, hass: HomeAssistant) -> None:
        _room(hass)
        hour = dt_util.utcnow().replace(minute=0, second=0, microsecond=0)
        hours = [(hour - timedelta(hours=i), 60.0 + i % 5) for i in range(24 * 20, 0, -1)]
        for name in ("fuehler", "steckdose"):
            _import(hass, f"sensor.{name}_humidity", "%", hours)
            hass.states.async_set(f"sensor.{name}_humidity", "80", {"device_class": "humidity", "state_class": "measurement", "unit_of_measurement": "%"})
        _import(hass, "sensor.fuehler_battery", "%", [(hour - timedelta(days=60 - i), 90.0 - i) for i in range(60)])
        hass.states.async_set("sensor.fuehler_battery", "31", {"device_class": "battery", "state_class": "measurement", "unit_of_measurement": "%"})
        await async_wait_recording_done(hass)

        config: dict[str, Any] = {"pages": []}
        insights = Insights(hass, lambda: config)
        found = await insights.async_unusual()
        assert [(i["id"], i["area"], i["value"]) for i in found["items"]] == [("sensor.fuehler_humidity", "Keller", 80.0)]
        assert found["items"][0]["usual"] == 62
        assert found["checked"] == 1

        batteries = await insights.async_batteries()
        until = dt_util.parse_datetime(batteries["sensor.fuehler_battery"]["until"])
        assert until and 20 < (until - dt_util.now()).days < 32

        # In der Kachel ausgenommen: zählt nirgends mehr
        config["pages"] = [{"widgets": [{"type": "unusual", "options": {"exclude": ["sensor.fuehler_humidity"]}}]}]
        assert (await insights.async_unusual())["items"] == []


async def test_insights_without_a_recorder(hass: HomeAssistant) -> None:
    _room(hass)
    hass.states.async_set("sensor.fuehler_humidity", "80", {"device_class": "humidity", "state_class": "measurement"})
    insights = Insights(hass, dict)
    assert await insights.async_unusual() == {"items": [], "checked": 0}
    assert await insights.async_batteries() == {}
    assert await insights.async_runs(["sensor.waschmaschine"]) == {"sensor.waschmaschine": {"runs": 0}}


async def test_the_unusual_sensor_only_works_for_its_tile(hass: HomeAssistant, setup_ambiframe: MockConfigEntry, hass_ws_client: Any) -> None:  # noqa: F811
    client = await hass_ws_client(hass)
    entity = next(e.entity_id for e in er.async_get(hass).entities.values() if e.unique_id == "ambiframe_unusual")
    with patch.object(hass.data[DOMAIN].insights, "async_unusual", return_value={"items": [], "checked": 0}) as learn:
        await async_update_entity(hass, entity)
        assert hass.states.get(entity).state == "unknown"
        learn.assert_not_called()

        config = minimal_config()
        config["pages"][0]["widgets"].append({"id": "anders", "type": "unusual", "x": 0, "y": 2, "w": 8, "h": 5})
        assert (await _ask(client, type="ambiframe/config/save", config=config))["success"]
        await hass.async_block_till_done()
        assert hass.states.get(entity).state == "0"
