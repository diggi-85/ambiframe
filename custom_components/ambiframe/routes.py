"""Streckenverlauf zu einem Reisezeit-Sensor (Waze, Google, HERE) für die Karte.

Die Sensoren liefern nur Fahrzeit und Namen der Strecke, keinen Verlauf. Start und Ziel (Adresse, „Breite,Länge“ oder
eine Entität mit Standort) werden einmal über Nominatim in Koordinaten umgerechnet, der Verlauf kommt von OSRM.
OSRM kennt keinen Stau: Von seinen Alternativen gilt die, deren Straßen der Sensor gerade nennt (Attribut route).
Beides sind freie OpenStreetMap-Dienste – nur für geringe Nutzung gedacht, daher großzügig zwischengespeichert.
"""

from __future__ import annotations

import logging
import re
import time
from typing import Any

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .photosources import TIMEOUT, USER_AGENT

_LOGGER = logging.getLogger(__name__)

ROUTE_CACHE_SECONDS = 6 * 3600
MAX_ROUTES = 20  # unterwegs ändert sich der Start laufend – nur die neuesten behalten
# shortcut: öffentliche Demo-Instanzen von OSRM/Nominatim, bei vielen Nutzern eigene Instanz oder Schlüssel-Dienst nehmen
OSRM = "https://router.project-osrm.org/route/v1/driving/{a};{b}"
NOMINATIM = "https://nominatim.openstreetmap.org/search"
MAX_POINTS = 400
MAX_STEPS = 6
_COORDS = re.compile(r"^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$")

Point = tuple[float, float]


def thin(path: list[Point], limit: int = MAX_POINTS) -> list[Point]:
    """Höchstens limit Punkte, Anfang und Ende bleiben – reicht für eine Linie auf dem Display."""
    if len(path) <= limit:
        return path
    step = (len(path) - 1) / (limit - 1)
    return [path[round(i * step)] for i in range(limit)]


def road_of(step: dict[str, Any]) -> str:
    """Straße eines Abschnitts: Nummer vor Name – „A 42; E 34“ → „A42“."""
    ref = str(step.get("ref") or "").split(";")[0].replace(" ", "")
    return ref or str(step.get("name") or "").strip()


def steps_of(route: dict[str, Any]) -> list[dict[str, Any]]:
    """Wegbeschreibung: die längsten Straßen in Fahrtrichtung – {road, turn (Abbiegen dorthin), km, at (Mitte)}."""
    out: list[dict[str, Any]] = []
    for step in (s for leg in route.get("legs") or [] for s in leg.get("steps") or []):
        road, meters = road_of(step), float(step.get("distance") or 0)
        if not road or not meters:
            continue
        coords = (step.get("geometry") or {}).get("coordinates") or []
        middle = [coords[len(coords) // 2][1], coords[len(coords) // 2][0]] if coords else None
        if out and out[-1]["road"] == road:
            last = out[-1]
            last["m"] += meters
            if meters > last["longest"]:
                last["longest"], last["at"] = meters, middle
            continue
        turn = (step.get("maneuver") or {}).get("modifier") or "straight"
        out.append({"road": road, "turn": turn if out else "straight", "m": meters, "longest": meters, "at": middle})
    keep = sorted(range(len(out)), key=lambda i: -out[i]["m"])[:MAX_STEPS]
    return [{"road": s["road"], "turn": s["turn"], "km": round(s["m"] / 1000, 1), "at": s["at"]} for i, s in enumerate(out) if i in keep]


def matches(steps: list[dict[str, Any]], via: str) -> float:
    """Kilometer auf Straßen, die der Sensor nennt („A12“, „Nordring Neustadt“)."""
    text = re.sub(r"\b([ABLK])\s+(\d)", r"\1\2", via).lower()
    return sum(s["km"] for s in steps if re.search(rf"(?<!\w){re.escape(s['road'].lower())}(?!\w)", text))


class RouteService:
    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._places: dict[str, Point | None] = {}
        self._routes: dict[tuple[Point, Point], tuple[float, list[dict[str, Any]]]] = {}

    async def _place(self, value: str) -> Point | None:
        """Ort aus Entität, „Breite,Länge“ oder Adresse (Adressen einmal nachschlagen und merken)."""
        value = value.strip()
        if state := self.hass.states.get(value):
            lat, lon = state.attributes.get("latitude"), state.attributes.get("longitude")
            return (float(lat), float(lon)) if lat is not None and lon is not None else None
        if m := _COORDS.match(value):
            return (float(m[1]), float(m[2]))
        if value in self._places:
            return self._places[value]
        session = async_get_clientsession(self.hass)
        try:
            async with session.get(
                NOMINATIM, params={"q": value, "format": "json", "limit": "1"}, headers={"User-Agent": USER_AGENT}, timeout=TIMEOUT
            ) as resp:
                resp.raise_for_status()
                hits = await resp.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError, ValueError) as err:
            _LOGGER.debug("Ambiframe: could not resolve the address: %s", err)
            return None
        place = (float(hits[0]["lat"]), float(hits[0]["lon"])) if hits else None
        self._places[value] = place
        return place

    async def async_route(self, entity_id: str) -> dict[str, Any] | None:
        """Verlauf zum Reisezeit-Sensor: {path: [[lat, lon], …], steps, others, start, end} oder None."""
        state = self.hass.states.get(entity_id)
        if not state:
            return None
        origin, destination = state.attributes.get("origin"), state.attributes.get("destination")
        if not origin or not destination:
            return None
        # Unbekannte Startadresse (fehlt z. B. in OpenStreetMap): Pendelstrecken beginnen praktisch immer zu Hause
        start = await self._place(str(origin)) or await self._place("zone.home")
        end = await self._place(str(destination))
        if not start or not end:
            return None
        cached = self._routes.get((start, end))
        if cached and time.monotonic() - cached[0] < ROUTE_CACHE_SECONDS:
            found = cached[1]
        else:
            session = async_get_clientsession(self.hass)
            url = OSRM.format(a=f"{start[1]},{start[0]}", b=f"{end[1]},{end[0]}")
            try:
                async with session.get(
                    url, params={"overview": "full", "geometries": "geojson", "steps": "true", "alternatives": "3"}, headers={"User-Agent": USER_AGENT}, timeout=TIMEOUT
                ) as resp:
                    resp.raise_for_status()
                    data = await resp.json(content_type=None)
                found = [
                    {"path": thin([(lat, lon) for lon, lat in r["geometry"]["coordinates"]]), "steps": steps_of(r)} for r in data["routes"]
                ]
                if not found:
                    raise ValueError("no route")
            except (aiohttp.ClientError, TimeoutError, ValueError, KeyError, IndexError) as err:
                _LOGGER.debug("Ambiframe: could not fetch the route: %s", err)
                # Ohne Verlauf wenigstens die Luftlinie, damit Start und Ziel zu sehen sind
                found = cached[1] if cached else [{"path": [start, end], "steps": []}]
            else:
                self._routes.pop((start, end), None)  # rückt damit ans Ende
                self._routes[(start, end)] = (time.monotonic(), found)
                if len(self._routes) > MAX_ROUTES:
                    del self._routes[next(iter(self._routes))]
        via = str(state.attributes.get("route") or "")
        best = max(found, key=lambda r: matches(r["steps"], via))
        return {
            "path": [list(p) for p in best["path"]],
            "steps": best["steps"],
            "others": [[list(p) for p in r["path"]] for r in found if r is not best],
            "start": list(start),
            "end": list(end),
        }
