"""Was der Verlauf verrät: wie lange Akkus reichen, was heute anders ist und wie lange Geräte laufen.

Oben steht die reine Rechnung (Zeilen rein, Ergebnis raus), unten der Zugriff auf die Statistik von Home Assistant.
"""

from __future__ import annotations

import asyncio
from collections.abc import Callable, Iterable
from datetime import datetime, timedelta
import logging
from statistics import median
import time
from typing import Any

from homeassistant.core import HomeAssistant, State, split_entity_id
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.util import dt as dt_util

from .const import all_tiles

_LOGGER = logging.getLogger(__name__)

type Row = tuple[datetime, float]

# ───────── Akkus ─────────

BATTERY_DAYS = 180
# So viel dauerhaft mehr heißt: geladen oder gewechselt (draußen schwankt die Anzeige mit der Kälte um gut 10)
REFILL = 20.0
WEEK = 5
# Darunter geben die meisten Geräte auf – lieber etwas zu früh erinnern
EMPTY = 5.0
MIN_DAYS = 14
MIN_DROP = 3.0
FAR_DAYS = 365


def _slope(points: list[tuple[float, float]]) -> tuple[float, float]:
    """Steigung je Tag und wie gut die Gerade passt (Korrelation)."""
    n = len(points)
    mx, my = sum(x for x, _ in points) / n, sum(y for _, y in points) / n
    sxx = sum((x - mx) ** 2 for x, _ in points)
    syy = sum((y - my) ** 2 for _, y in points)
    sxy = sum((x - mx) * (y - my) for x, y in points)
    if not sxx or not syy:
        return 0.0, 0.0
    return sxy / sxx, sxy / (sxx * syy) ** 0.5


def _refills(values: list[float]) -> list[int]:
    """Tage, an denen der Akku geladen oder gewechselt wurde: danach liegt er dauerhaft höher als davor."""
    found: list[int] = []
    for i in range(1, len(values)):
        rise = median(values[i : i + WEEK]) - median(values[max(0, i - WEEK) : i])
        if rise < REFILL:
            continue
        if found and i - found[-1] < WEEK:  # derselbe Anstieg, einen Tag weiter: der größte Sprung zählt
            if values[i] - values[i - 1] > values[found[-1]] - values[found[-1] - 1]:
                found[-1] = i
        else:
            found.append(i)
    return found


def battery_forecast(rows: list[Row], level: float, now: datetime) -> dict[str, Any] | None:
    """Wann der Akku leer ist: {"until": Zeitpunkt} oder {"far": True} (über ein Jahr).

    None, wenn der Verlauf das nicht hergibt: unverändert voll, frisch gewechselt oder wird ständig geladen.
    """
    values = [v for _, v in rows]
    refills = _refills(values)
    if len(refills) > 2 or not values or level - median(values[-3:]) >= REFILL:
        return None
    start = refills[-1] if refills else 0
    # Solange die Anzeige noch auf dem Anfangswert steht, sagt sie nichts über das Tempo danach
    top = max(values[start:])
    start = max(i for i in range(start, len(values)) if values[i] >= top - 2)
    part = rows[start:]
    if len(part) < MIN_DAYS or values[start] - median(values[-3:]) < MIN_DROP:
        return None
    slope, fit = _slope([((at - part[0][0]).total_seconds() / 86400, v) for at, v in part])
    if slope >= 0 or fit > -0.6:
        return None
    days = max(0.0, level - EMPTY) / -slope
    return {"until": now + timedelta(days=days)} if days <= FAR_DAYS else {"far": True}


# ───────── Heute ist etwas anders ─────────

USUAL_DAYS = 28
MIN_SAMPLES = 10
# So weit muss es mindestens danebenliegen, damit es jemanden interessiert
NOTABLE = {"temperature": 1.5, "humidity": 6.0, "energy": 0.5}


def usual_band(values: list[float]) -> tuple[float, float, float] | None:
    """Üblicher Wert mit Unter- und Obergrenze aus den letzten Wochen."""
    if len(values) < MIN_SAMPLES:
        return None
    mid = median(values)
    spread = 1.4826 * median(abs(v - mid) for v in values)
    ranked = sorted(values)
    cut = len(ranked) // 10
    return mid, min(mid - 2 * spread, ranked[cut]), max(mid + 2 * spread, ranked[-1 - cut])


def deviation(kind: str, value: float, values: list[float]) -> dict[str, float] | None:
    """Wie ungewöhnlich ein Wert ist; None = im üblichen Rahmen. „score“ macht verschiedene Arten vergleichbar."""
    if (band := usual_band(values)) is None:
        return None
    mid, low, high = band
    off = value - mid
    if low <= value <= high or abs(off) < NOTABLE[kind]:
        return None
    if kind == "energy" and abs(off) < 0.4 * mid:
        return None
    return {"usual": round(mid, 2), "low": round(low, 2), "high": round(high, 2), "score": round(abs(off) / NOTABLE[kind], 2)}


def open_limit(spans: list[float]) -> float:
    """Ab wie vielen Minuten ein offenes Fenster auffällt: länger als sonst je in den letzten Tagen, mindestens eine Stunde."""
    return max(60.0, *spans) if spans else 180.0


# ───────── Übliche Läufe ─────────

RUN_DAYS = 10
STEP = 5  # Minuten je Zeile der Kurzzeitstatistik
# Kurze Pausen gehören zum Programm (Einweichen, Abpumpen) – außer danach heizt das Gerät neu auf
PAUSE_STEPS = 3
MIN_STEPS = 4
MIN_KWH = 0.05


def run_limit(rows: list[Row]) -> float:
    """Ab dieser Leistung läuft das Gerät (Bereitschaft liegt darunter)."""
    ranked = sorted(v for _, v in rows)
    idle = ranked[len(ranked) // 4]
    return max(idle * 2, idle + 8, 10)


def find_runs(rows: list[Row]) -> list[list[Row]]:
    """Läufe eines Geräts aus seiner Leistung (W, alle 5 Minuten). Ein noch laufender zählt nicht."""
    if not rows:
        return []
    limit = run_limit(rows)
    runs: list[list[Row]] = []
    for at, watt in rows:
        if watt <= limit:
            continue
        if runs and at - runs[-1][-1][0] <= timedelta(minutes=STEP):
            runs[-1].append((at, watt))
        else:
            runs.append([(at, watt)])
    whole: list[list[Row]] = []
    for part in runs:
        close = whole and part[0][0] - whole[-1][-1][0] <= timedelta(minutes=STEP * (PAUSE_STEPS + 1))
        # Zwei Teile mit je eigenem Aufheizen sind zwei Wäschen direkt nacheinander
        if close and min(_peak(part), _peak(whole[-1])) < max(_peak(part), _peak(whole[-1])) / 2:
            whole[-1] += part
        else:
            whole.append(part)
    if whole and rows[-1][0] - whole[-1][-1][0] <= timedelta(minutes=STEP * PAUSE_STEPS):
        whole.pop()
    return [r for r in whole if len(r) >= MIN_STEPS and _kwh(r) >= MIN_KWH]


def _peak(run: list[Row]) -> float:
    return max(w for _, w in run)


def _kwh(run: list[Row]) -> float:
    return sum(w for _, w in run) * STEP / 60 / 1000


def usual_run(rows: list[Row]) -> dict[str, Any]:
    """Typischer Lauf: Dauer, Verbrauch und wie er sich über die Zeit verteilt (Zehntel)."""
    runs = find_runs(rows)
    if not runs:
        return {"runs": 0}
    shape = [0.0] * 10
    for run in runs:
        total = sum(w for _, w in run)
        for i, (_, w) in enumerate(run):
            shape[min(9, i * 10 // len(run))] += w / total / len(runs)
    minutes = median((r[-1][0] - r[0][0]).total_seconds() / 60 + STEP for r in runs)
    return {"runs": len(runs), "minutes": round(minutes), "kwh": round(median(_kwh(r) for r in runs), 2), "shape": [round(s, 3) for s in shape]}


# ───────── Zugriff auf Home Assistant ─────────

OPENINGS = {"door", "window", "garage_door", "opening"}
OPEN_DAYS = 10
HOUR = 3600


def battery_ids(states: Iterable[State]) -> set[str]:
    """Akkus in Prozent, zu denen Home Assistant eine Statistik führt."""
    return {
        s.entity_id
        for s in states
        if s.attributes.get("device_class") == "battery" and s.attributes.get("unit_of_measurement") == "%" and s.attributes.get("state_class")
    }


def _number(state: State | None) -> float | None:
    try:
        value = float(state.state) if state else None
    except ValueError:
        return None
    return value if value is not None and value == value and abs(value) != float("inf") else None


class Insights:
    """Liest die Statistik von Home Assistant und merkt sich das Ergebnis – einmal für alle Displays."""

    def __init__(self, hass: HomeAssistant, config: Callable[[], dict[str, Any]]) -> None:
        self.hass = hass
        self._config = config
        self._cache: dict[Any, tuple[float, Any]] = {}
        self._lock = asyncio.Lock()

    async def _cached(self, key: Any, seconds: float, load: Callable[[], Any]) -> Any:
        async with self._lock:
            hit = self._cache.get(key)
            if hit is None or time.monotonic() - hit[0] > seconds:
                hit = (time.monotonic(), await load())
                self._cache[key] = hit
            return hit[1]

    async def _rows(self, ids: set[str], days: int, period: str, field: str, units: dict[str, str] | None = None) -> dict[str, list[Row]]:
        """Zeilen der Statistik je Sensor: Beginn (Ortszeit) und Wert."""
        if not ids or "recorder" not in self.hass.config.components:
            return {}
        from homeassistant.components.recorder import get_instance
        from homeassistant.components.recorder.statistics import statistics_during_period

        start = dt_util.start_of_local_day() - timedelta(days=days)
        found = await get_instance(self.hass).async_add_executor_job(statistics_during_period, self.hass, start, None, ids, period, units, {field})
        return {
            sid: [(dt_util.as_local(dt_util.utc_from_timestamp(r["start"])), float(r[field])) for r in rows if r.get(field) is not None]
            for sid, rows in found.items()
        }

    # Akkus

    async def async_batteries(self) -> dict[str, Any]:
        """Je Akku, wie lange er noch reicht: {"until": Zeitpunkt} oder {"far": True}. Fehlt einer, gibt sein Verlauf nichts her."""
        ids = battery_ids(self.hass.states.async_all("sensor"))
        rows = await self._cached("batteries", 6 * HOUR, lambda: self._rows(ids, BATTERY_DAYS, "day", "mean"))
        now = dt_util.now()
        out: dict[str, Any] = {}
        for sid, values in rows.items():
            level = _number(self.hass.states.get(sid))
            if level is not None and (found := battery_forecast(values, level, now)):
                out[sid] = {"until": found["until"].isoformat()} if "until" in found else found
        return out

    # Läufe

    async def async_runs(self, ids: list[str]) -> dict[str, Any]:
        """Typischer Lauf je Leistungssensor."""
        out: dict[str, Any] = {}
        for sid in ids:
            async def load(sid: str = sid) -> dict[str, Any]:
                rows = await self._rows({sid}, RUN_DAYS, "5minute", "mean", {"power": "W"})
                return usual_run(rows.get(sid, []))

            out[sid] = await self._cached(("run", sid), 3 * HOUR, load)
        return out

    # Heute ist etwas anders

    def _tiles(self, key: str) -> set[str]:
        """Einträge einer Einstellung aus allen Kacheln dieser Art – sie gelten für alle Displays und den Sensor."""
        found: set[str] = set()
        for widget in all_tiles(self._config()):
            if widget.get("type") == "unusual":
                found.update(i for i in (widget.get("options") or {}).get(key) or [] if isinstance(i, str))
        return found

    @property
    def wanted(self) -> bool:
        """Gibt es die Kachel überhaupt?"""
        return any(w.get("type") == "unusual" for w in all_tiles(self._config()))

    def _candidates(self) -> list[dict[str, str]]:
        """Welche Werte beobachtet werden: je Raum einer für Temperatur und Feuchte, dazu Fenster und Türen."""
        entities, devices, areas = er.async_get(self.hass), dr.async_get(self.hass), ar.async_get(self.hass)
        exclude, extra = self._tiles("exclude"), self._tiles("entities")
        siblings: dict[str, set[str]] = {}
        for entry in entities.entities.values():
            if entry.device_id:
                siblings.setdefault(entry.device_id, set()).add(entry.device_class or entry.original_device_class or split_entity_id(entry.entity_id)[0])
        best: dict[tuple[str, str], tuple[int, dict[str, str]]] = {}
        out: list[dict[str, str]] = []
        for state in self.hass.states.async_all(("sensor", "binary_sensor")):
            sid, kind = state.entity_id, state.attributes.get("device_class")
            entry = entities.async_get(sid)
            device = devices.async_get(entry.device_id) if entry and entry.device_id else None
            area_id = entry.area_id or (device.area_id if device else None) if entry else None
            area = areas.async_get_area(area_id) if area_id else None
            name = area.name if area else str(state.attributes.get("friendly_name") or sid)
            if sid in exclude or (sid not in extra and (not entry or entry.entity_category or entry.hidden_by)):
                continue
            if kind in OPENINGS and sid.startswith("binary_sensor."):
                if area or sid in extra:
                    out.append({"id": sid, "kind": "open", "area": name})
                continue
            if kind not in ("temperature", "humidity") or not state.attributes.get("state_class"):
                continue
            around = siblings.get(entry.device_id or "", set()) if entry else set()
            chosen = area is not None and sid in (area.temperature_entity_id, area.humidity_entity_id)
            # Ein Raumfühler misst beides. Steckdosen, Tablets und Akkus messen sich selbst, Wetterdienste nicht den Raum
            room = area is not None and {"temperature", "humidity"} <= around and not around & {"power", "energy", "weather"}
            if sid not in extra and not chosen and not room:
                continue
            rank = 0 if sid in extra else 1 if chosen else 2
            item = {"id": sid, "kind": kind, "area": name}
            if (key := (name, kind)) not in best or rank < best[key][0]:
                best[key] = (rank, item)
        return out + [item for _, item in best.values()]

    async def _consumers(self) -> dict[str, str]:
        """Einzelne Verbraucher aus dem Energie-Dashboard: Statistik → Name."""
        if "energy" not in self.hass.config.components:
            return {}
        from homeassistant.components.energy.data import async_get_manager

        data = (await async_get_manager(self.hass)).data or {}
        exclude = self._tiles("exclude")
        out = {}
        for device in data.get("device_consumption") or []:
            sid = device.get("stat_consumption")
            if sid and sid not in exclude:
                state = self.hass.states.get(sid)
                out[sid] = device.get("name") or str(state.attributes.get("friendly_name") if state else sid)
        return out

    async def _open_spans(self, ids: list[str]) -> dict[str, list[float]]:
        """Wie lange Fenster und Türen in den letzten Tagen offen standen (Minuten)."""
        if not ids or "recorder" not in self.hass.config.components:
            return {}
        from homeassistant.components.recorder import get_instance
        from homeassistant.components.recorder.history import get_significant_states

        start = dt_util.utcnow() - timedelta(days=OPEN_DAYS)
        found = await get_instance(self.hass).async_add_executor_job(get_significant_states, self.hass, start, None, ids, None, True, True, False, True)
        out: dict[str, list[float]] = {}
        for sid, states in found.items():
            spans = out.setdefault(sid, [])
            since: datetime | None = None
            for state in states:
                if state.state == "on" and since is None:
                    since = state.last_changed
                elif state.state == "off" and since is not None:
                    spans.append((state.last_changed - since).total_seconds() / 60)
                    since = None
        return out

    async def async_unusual(self) -> dict[str, Any]:
        """Was gerade vom Üblichen abweicht, das Auffälligste zuerst. „checked“ = so viele Werte sind schon gelernt."""
        found = self._candidates()
        names = await self._consumers()
        measured = {c["id"] for c in found if c["kind"] != "open"}
        doors = [c["id"] for c in found if c["kind"] == "open"]
        key = tuple(sorted(measured | set(names) | set(doors)))

        async def load() -> tuple[dict[str, list[Row]], dict[str, list[Row]], dict[str, list[float]]]:
            return (
                await self._rows(measured, USUAL_DAYS, "hour", "mean"),
                await self._rows(set(names), USUAL_DAYS, "hour", "change", {"energy": "kWh"}),
                await self._open_spans(doors),
            )

        for old in [k for k in self._cache if isinstance(k, tuple) and k[0] == "usual" and k[1] != key]:
            del self._cache[old]
        rooms, energy, spans = await self._cached(("usual", key), HOUR, load)
        now = dt_util.now()
        today = now.date()
        items: list[dict[str, Any]] = []
        checked = 0
        for c in found:
            state = self.hass.states.get(c["id"])
            if state is None:
                continue
            if c["kind"] == "open":
                checked += 1
                minutes = (dt_util.utcnow() - state.last_changed).total_seconds() / 60
                limit = open_limit(spans.get(c["id"], []))
                if state.state == "on" and minutes > limit:
                    name = str(state.attributes.get("friendly_name") or c["id"])
                    items.append({**c, "name": name, "value": round(minutes), "usual": round(max(spans.get(c["id"]) or [0])), "score": round(1 + minutes / limit, 2)})
                continue
            rows, value = rooms.get(c["id"], []), _number(state)
            by_hour: dict[int, list[float]] = {}
            for at, v in rows:
                if at.date() != today:
                    by_hour.setdefault(at.hour, []).append(v)
            if value is None or len(by_hour.get(now.hour, [])) < MIN_SAMPLES:
                continue
            checked += 1
            unit = str(state.attributes.get("unit_of_measurement") or "")
            # Grad Fahrenheit sind feiner geteilt – die Schwelle gilt in Celsius
            scale = 1.8 if unit == "°F" else 1.0
            if off := deviation(c["kind"], value / scale, [v / scale for v in by_hour[now.hour]]):
                off.update({k: round(off[k] * scale, 1) for k in ("usual", "low", "high")})
                band = [[round(x, 1) for x in b[1:]] if (b := usual_band(by_hour.get(h, []))) else None for h in range(24)]
                line = [[at.hour, round(v, 1)] for at, v in rows if at.date() == today]
                items.append({**c, "value": round(value, 1), "unit": unit, **off, "band": band, "today": [*line, [now.hour + now.minute / 60, round(value, 1)]]})
        for sid, rows in energy.items():
            days: dict[Any, float] = {}
            for at, v in rows:
                if at.hour <= now.hour:
                    days[at.date()] = days.get(at.date(), 0.0) + max(0.0, v)
            value = days.pop(today, 0.0)
            if len(days) < MIN_SAMPLES:
                continue
            checked += 1
            # Weniger als sonst ist beim Stromverbrauch keine Nachricht
            if (off := deviation("energy", value, list(days.values()))) and value > off["usual"]:
                items.append({"id": sid, "kind": "energy", "area": names[sid], "value": round(value, 1), "unit": "kWh", **off})
        items.sort(key=lambda i: -i["score"])
        return {"items": items, "checked": checked}
