#!/usr/bin/env python3
"""Ambiframe in einem echten, leeren Home Assistant: einrichten, speichern, neu starten, aktualisieren, entfernen.

  python scripts/fresh_install.py                       → Neuinstallation
  python scripts/fresh_install.py --old PFAD            → erst die alte Fassung mit einer vollen Konfiguration, dann das Update
  … --new PFAD      Fassung, die geprüft wird (Standard: custom_components/ambiframe in diesem Repository)
  … --shots ORDNER  Bilder von Studio und Display dort ablegen

Läuft nur auf 127.0.0.1 in einem Wegwerf-Ordner; Konto und Passwort entstehen beim Start und verschwinden mit ihm.
Braucht `homeassistant` und `home-assistant-frontend` (siehe requirements_test*.txt). Mit Chrome (CHROME, google-chrome)
wird zusätzlich geprüft, ob Studio und Display wirklich etwas zeigen; ohne Chrome entfällt dieser Teil mit Hinweis.
"""

from __future__ import annotations

import argparse
import asyncio
import base64
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
import json
import os
from pathlib import Path
import re
import secrets
import shutil
import signal
import socket
import sys
import tempfile
from typing import Any

import aiohttp

ROOT = Path(__file__).resolve().parents[1]
MAC_CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
#: HA weist bei jeder eigenen Integration darauf hin, dass sie nicht von HA geprüft ist
HARMLESS = "We found a custom integration ambiframe"

failures: list[str] = []


def check(ok: Any, what: str) -> None:
    print(f"{'✓' if ok else '✗'} {what}", flush=True)
    if not ok:
        failures.append(what)


def free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


class Ha:
    """Ein laufendes Home Assistant mit angemeldetem Konto."""

    def __init__(self, port: int, session: aiohttp.ClientSession, tokens: dict[str, Any], log: Path) -> None:
        self.base = f"http://127.0.0.1:{port}"
        self.session = session
        self.tokens = tokens
        self.log = log
        self._ws: aiohttp.ClientWebSocketResponse | None = None
        self._id = 0

    async def post(self, path: str, data: Any = None, form: dict[str, str] | None = None) -> Any:
        headers = {"Authorization": f"Bearer {self.tokens['access_token']}"} if self.tokens else {}
        kwargs: dict[str, Any] = {"data": form} if form else {"json": data or {}}
        async with self.session.post(self.base + path, headers=headers, **kwargs) as resp:
            if resp.status >= 400:
                raise RuntimeError(f"{path}: {resp.status} {await resp.text()}")
            return await resp.json()

    async def onboard(self) -> None:
        """Erstes Konto anlegen, wie im Willkommen-Dialog."""
        client_id = f"{self.base}/"
        user = {"client_id": client_id, "name": "Test", "username": "test", "password": secrets.token_urlsafe(16), "language": "de"}
        code = (await self.post("/api/onboarding/users", user))["auth_code"]
        got = await self.post("/auth/token", form={"client_id": client_id, "grant_type": "authorization_code", "code": code})
        self.tokens.update(got, clientId=client_id, hassUrl=self.base)

    async def refresh(self) -> None:
        got = await self.post("/auth/token", form={"client_id": self.tokens["clientId"], "grant_type": "refresh_token", "refresh_token": self.tokens["refresh_token"]})
        self.tokens.update(got, hassUrl=self.base)

    async def ws(self, type_: str, **msg: Any) -> dict[str, Any]:
        if self._ws is None or self._ws.closed:
            self._ws = await self.session.ws_connect(f"{self.base}/api/websocket", max_msg_size=0)
            await self._ws.receive_json()
            await self._ws.send_json({"type": "auth", "access_token": self.tokens["access_token"]})
            assert (await self._ws.receive_json())["type"] == "auth_ok"
        self._id += 1
        await self._ws.send_json({"id": self._id, "type": type_, **msg})
        while (answer := await self._ws.receive_json()).get("id") != self._id or answer["type"] != "result":
            pass
        return answer

    async def add_ambiframe(self) -> str:
        flow = await self.post("/api/config/config_entries/flow", {"handler": "ambiframe"})
        done = await self.post(f"/api/config/config_entries/flow/{flow['flow_id']}", {})
        check(done["type"] == "create_entry", "Einrichtung ohne Eingaben, ein Klick genügt")
        return done["result"]["entry_id"]


@asynccontextmanager
async def running(config: Path, port: int, tokens: dict[str, Any], log: Path) -> AsyncIterator[Ha]:
    """Home Assistant starten, auf „läuft“ warten und am Ende sauber beenden (damit es alles schreibt)."""
    # cwd: sonst fände Python custom_components im aktuellen Ordner – und prüfte immer dieselbe Fassung
    with log.open("w") as out:
        proc = await asyncio.create_subprocess_exec(sys.executable, "-m", "homeassistant", "-c", str(config), "--skip-pip", stdout=out, stderr=out, cwd=config)
    session = aiohttp.ClientSession()
    ha = Ha(port, session, tokens, log)
    try:
        for _ in range(240):
            if proc.returncode is not None:
                raise RuntimeError(f"Home Assistant startet nicht:\n{log.read_text()[-3000:]}")
            try:
                async with session.get(f"{ha.base}/manifest.json") as resp:
                    if resp.status == 200:
                        break
            except aiohttp.ClientError:
                pass
            await asyncio.sleep(0.25)
        else:
            raise RuntimeError("Home Assistant antwortet nicht")
        if tokens:
            await ha.refresh()
        else:
            await ha.onboard()
        for _ in range(120):
            if (await ha.ws("get_config"))["result"]["state"] == "RUNNING":
                break
            await asyncio.sleep(0.25)
        yield ha
    except Exception:
        print("\n".join(log.read_text().splitlines()[-40:]))
        raise
    finally:
        await session.close()
        if proc.returncode is None:
            proc.send_signal(signal.SIGTERM)
            try:
                await asyncio.wait_for(proc.wait(), 60)
            except TimeoutError:
                proc.kill()


async def check_files(ha: Ha, component: Path) -> None:
    """Jede Datei des Frontends kommt an – ein fehlendes Kachelpaket sähe man sonst erst auf der betroffenen Seite."""
    folder = component / "frontend"
    files = [p for p in folder.rglob("*") if p.is_file() and not p.name.startswith(".")]
    bad = []
    for p in files:
        async with ha.session.get(f"{ha.base}/ambiframe_static/{p.relative_to(folder).as_posix()}") as resp:
            if resp.status != 200 or (size := len(await resp.read())) != p.stat().st_size:
                bad.append(f"{p.name} ({resp.status}, {size if resp.status == 200 else 0} statt {p.stat().st_size})")
    check(files and not bad, f"alle {len(files)} Dateien des Frontends erreichbar{': ' + ', '.join(bad) if bad else ''}")
    js = {p.name: p.read_text(encoding="utf-8") for p in files if p.suffix == ".js"}
    wanted = {name for text in js.values() for name in re.findall(r"""["']\./([\w-]+\.js)["']""", text)}
    check(wanted <= set(js), f"keines der {len(wanted)} nachgeladenen Pakete fehlt{': ' + ', '.join(sorted(wanted - set(js))) if wanted - set(js) else ''}")


def lost(old: Any, new: Any, path: str = "") -> list[str]:
    """Was von der alten Konfiguration nicht mehr da oder anders ist."""
    if isinstance(old, dict) and isinstance(new, dict):
        return [x for k, v in old.items() for x in (lost(v, new[k], f"{path}/{k}") if k in new else [f"{path}/{k} fehlt"])]
    if isinstance(old, list) and isinstance(new, list) and len(old) == len(new):
        return [x for i, (a, b) in enumerate(zip(old, new, strict=True)) for x in lost(a, b, f"{path}/{i}")]
    return [] if old == new else [f"{path}: {old!r} → {new!r}"]


def switched_on(old: Any, new: Any, path: str = "") -> list[str]:
    """Neue Schlüssel, die etwas einschalten – ein Update soll nichts tun, was niemand gewählt hat."""
    if isinstance(new, dict):
        base = old if isinstance(old, dict) else {}
        return [x for k, v in new.items() for x in (switched_on(base[k], v, f"{path}/{k}") if k in base else [f"{path}/{k} = {v!r}"] if v not in (None, False, "", [], {}) else [])]
    if isinstance(old, list) and isinstance(new, list):
        return [x for i, (a, b) in enumerate(zip(old, new, strict=False)) for x in switched_on(a, b, f"{path}/{i}")]
    return []


class Browser:
    """Chrome ohne Fenster, bei Home Assistant angemeldet."""

    def __init__(self, session: aiohttp.ClientSession, ws: aiohttp.ClientWebSocketResponse) -> None:
        self.ws = ws
        self._id = 0
        self.errors: list[str] = []

    async def send(self, method: str, **params: Any) -> dict[str, Any]:
        self._id += 1
        await self.ws.send_json({"id": self._id, "method": method, "params": params})
        while True:
            msg = await self.ws.receive_json()
            # Fehler der HA-Oberfläche selbst (fehlende Integrationen, ihre Überblendungen) zählen nicht
            if msg.get("method") == "Runtime.exceptionThrown" and "ambiframe_static" in json.dumps(details := msg["params"]["exceptionDetails"]):
                self.errors.append(str(details.get("exception", {}).get("description", details))[:300])
            if msg.get("id") == self._id:
                return msg.get("result", {})

    async def js(self, code: str) -> Any:
        return (await self.send("Runtime.evaluate", expression=code, awaitPromise=True, returnByValue=True)).get("result", {}).get("value")

    async def until(self, code: str, seconds: float = 40) -> bool:
        for _ in range(int(seconds * 4)):
            if await self.js(code):
                return True
            await asyncio.sleep(0.25)
        return False


#: Alle Elemente der Seite, auch in Shadow-DOMs
DEEP = "const all=(r)=>[...r.querySelectorAll('*')].flatMap((e)=>[e,...(e.shadowRoot?all(e.shadowRoot):[])]);"


async def look(ha: Ha, label: str, display: str, shots: Path | None) -> None:
    chrome = next((c for c in (os.environ.get("CHROME"), MAC_CHROME, shutil.which("google-chrome"), shutil.which("chromium")) if c and Path(c).exists()), None)
    if not chrome:
        print("– ohne Chrome: ob Studio und Display etwas zeigen, bleibt ungeprüft")
        return
    if not (await ha.ws("get_services"))["success"]:
        # requirements_test.txt installiert alles; lokal fehlt oft hassil – auf GitHub darf das nicht still durchgehen
        print("– die Oberfläche von Home Assistant startet hier nicht (Pakete aus requirements_test.txt fehlen): Studio und Display ungeprüft")
        print("".join(f"    {x}\n" for x in dict.fromkeys(re.findall(r"^\w*Error: .*", ha.log.read_text(), re.M))), end="")
        if os.environ.get("CI"):
            failures.append("Oberfläche von Home Assistant")
        return
    profile = tempfile.mkdtemp(prefix="ambiframe-chrome-")
    port = free_port()
    proc = await asyncio.create_subprocess_exec(
        chrome, "--headless=new", f"--remote-debugging-port={port}", "--remote-allow-origins=*", f"--user-data-dir={profile}", "--no-first-run", "--hide-scrollbars", "--window-size=1280,800",
        *(["--no-sandbox"] if os.environ.get("CI") else []), "about:blank", stdout=asyncio.subprocess.DEVNULL, stderr=asyncio.subprocess.DEVNULL,
    )  # fmt: skip
    try:
        for _ in range(80):
            try:
                async with ha.session.get(f"http://127.0.0.1:{port}/json/list") as resp:
                    page = next(t for t in await resp.json(content_type=None) if t["type"] == "page")
                break
            except (aiohttp.ClientError, StopIteration):
                await asyncio.sleep(0.25)
        async with ha.session.ws_connect(page["webSocketDebuggerUrl"], max_msg_size=0) as ws:
            b = Browser(ha.session, ws)
            await b.send("Page.enable")
            await b.send("Runtime.enable")
            await b.send("Page.navigate", url=f"{ha.base}/manifest.json")
            await b.until("location.pathname === '/manifest.json'")
            await b.js(f"localStorage.setItem('hassTokens', JSON.stringify({{...{json.dumps(ha.tokens)}, expires: Date.now() + 1.7e6}}))")
            for name, path, ready in (
                ("Display", f"/ambiframe-display?display={display}", "all(document).some((e) => e.localName === 'af-page' && all(e.shadowRoot).some((x) => x.localName.startsWith('af-') && x.shadowRoot?.textContent.trim()))"),
                ("Studio", "/ambiframe", "all(document).some((e) => e.localName === 'ambiframe-studio' && e.shadowRoot?.querySelector('button'))"),
            ):
                b.errors.clear()
                await b.send("Page.navigate", url=ha.base + path)
                shown = await b.until(f"(() => {{ {DEEP} return {ready}; }})()")
                await asyncio.sleep(2)
                check(shown and not b.errors, f"{label}: {name} zeigt etwas{' – ' + '; '.join(b.errors) if b.errors else ''}")
                if shots:
                    shot = await b.send("Page.captureScreenshot", format="png")
                    shots.mkdir(parents=True, exist_ok=True)
                    (shots / f"{label}-{name}.png".lower().replace(" ", "-")).write_bytes(base64.b64decode(shot["data"]))
    finally:
        proc.terminate()
        await proc.wait()
        shutil.rmtree(profile, ignore_errors=True)


def _version(text: str) -> list[int]:
    return [int(x) for x in text.split(".")]


def put(component: Path, config: Path) -> None:
    target = config / "custom_components" / "ambiframe"
    shutil.rmtree(target, ignore_errors=True)
    shutil.copytree(component, target, ignore=shutil.ignore_patterns("__pycache__", ".*"))


def complaints(log: Path) -> list[str]:
    return [line for line in log.read_text().splitlines() if re.search(r"\b(ERROR|WARNING)\b", line) and "ambiframe" in line.lower() and HARMLESS not in line]


async def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--new", type=Path, default=ROOT / "custom_components" / "ambiframe")
    parser.add_argument("--old", type=Path)
    parser.add_argument("--shots", type=Path)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="ambiframe-ha-") as tmp:
        config, port, tokens = Path(tmp) / "config", free_port(), {}
        config.mkdir()
        # ohne default_config: keine Suche im Netzwerk, nichts nach draußen
        (config / "configuration.yaml").write_text(f"homeassistant:\n  time_zone: Europe/Berlin\nhttp:\n  server_host: 127.0.0.1\n  server_port: {port}\nfrontend:\nrecorder:\nhistory:\nenergy:\n")
        # Die übrigen Schritte des Willkommens-Assistenten (Standort, Statistik, Geräte) gelten als erledigt – sonst zeigt HA nur ihn
        (config / ".storage").mkdir()
        (config / ".storage" / "onboarding").write_text(json.dumps({"version": 4, "minor_version": 1, "key": "onboarding", "data": {"done": ["core_config", "analytics", "integration"]}}))
        put(args.old or args.new, config)
        log = Path(tmp) / "1.log"
        async with running(config, port, tokens, log) as ha:
            await ha.add_ambiframe()
            start = (await ha.ws("ambiframe/config"))["result"]
            check(start["pages"] and start["displays"], f"Startkonfiguration mit {len(start['pages'])} Seiten")
            panels = (await ha.ws("get_panels"))["result"]
            check({"ambiframe", "ambiframe-display"} <= set(panels), "Studio in der Seitenleiste, Display unter seiner Adresse")
            await check_files(ha, args.old or args.new)
            if args.old:
                check(not (await ha.ws("ambiframe/pin"))["success"] or args.old == args.new, "vor dem Update läuft wirklich die alte Fassung")
                # Konfiguration aus der Zeit dieser Fassung, sonst die jüngste davor
                version = json.loads((args.old / "manifest.json").read_text())["version"]
                known = sorted((ROOT / "tests" / "fixtures").glob("config-*.json"), key=lambda p: _version(p.stem.removeprefix("config-")))
                start = json.loads([p for p in known if _version(p.stem.removeprefix("config-")) <= _version(version)][-1].read_text())
            else:
                start["displays"][0]["name"] = "Flur"
            saved = await ha.ws("ambiframe/config/save", config=start)
            check(saved["success"], "Speichern im Studio")
            before = saved["result"]
            await look(ha, "Vor dem Update" if args.old else "Neu", before["displays"][0]["id"], args.shots)
        check(not complaints(log), "keine Fehler im Protokoll" + "".join(f"\n    {x}" for x in complaints(log)[:5]))

        put(args.new, config)
        log = Path(tmp) / "2.log"
        async with running(config, port, tokens, log) as ha:
            after = (await ha.ws("ambiframe/config"))["result"]
            gone, new = lost(before, after), switched_on(before, after)
            check(not gone, f"nach {'dem Update' if args.old else 'dem Neustart'} ist die ganze Konfiguration noch da" + "".join(f"\n    {x}" for x in gone[:10]))
            check(not new, "nichts hat sich von selbst eingeschaltet" + "".join(f"\n    {x}" for x in new[:10]))
            if args.old:
                await check_files(ha, args.new)
                check((await ha.ws("ambiframe/config/save", config=after))["success"], "die alte Konfiguration lässt sich weiter speichern")
                await look(ha, "Nach dem Update", after["displays"][0]["id"], args.shots)
            entry = next(e for e in (await ha.ws("config_entries/get", domain="ambiframe"))["result"])
            check(entry["state"] == "loaded", "Integration läuft")
            async with ha.session.delete(f"{ha.base}/api/config/config_entries/entry/{entry['entry_id']}", headers={"Authorization": f"Bearer {ha.tokens['access_token']}"}) as resp:
                check(resp.status == 200, "Entfernen")
            left = {p for p in (await ha.ws("get_panels"))["result"] if p.startswith("ambiframe")}
            left |= {e["entity_id"] for e in (await ha.ws("config/entity_registry/list"))["result"] if e["platform"] == "ambiframe"}
            check(not left, f"danach bleibt nichts in der Oberfläche zurück {left or ''}")
            check(not (await ha.ws("ambiframe/config"))["success"], "ohne Integration antwortet sie mit einer Meldung statt abzustürzen")
            await ha.add_ambiframe()
            # Löschen nimmt alles Gespeicherte mit (Deaktivieren behält es)
            check(lost(after["displays"], (await ha.ws("ambiframe/config"))["result"]["displays"]), "wieder eingerichtet beginnt Ambiframe von vorn")
        check(not complaints(log), "keine Fehler im Protokoll" + "".join(f"\n    {x}" for x in complaints(log)[:5]))
    print(f"\n{len(failures)} Fehler" if failures else "\nAlles in Ordnung")
    return bool(failures)


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
